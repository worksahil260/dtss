"use strict";

// Seeds the Phase 2 content tables from the frontend's static config.
//
// WHY THIS EXISTS
// The public pages render from src/config/*.js in the frontend — hard-coded
// arrays of blogs, case studies, vacancies, gallery years and Sampark issues.
// The admin panel and the public API read the database instead, so until the
// two hold the same content, publishing in the panel has no visible effect.
// This copies the config into the database so both sides start from the same
// material.
//
// THE INPUT IS GENERATED, NOT HAND-WRITTEN. scripts/static-content.json comes
// from the frontend (see the header inside that file for the command), loaded
// through Vite so the "@/..." aliases and import.meta.env.BASE_URL resolve to
// the same URLs the live site uses.
//
//   node scripts/seed-static-content.js --dry-run   # print the plan, write nothing
//   node scripts/seed-static-content.js             # apply it
//
// SAFE TO RE-RUN. Every row is matched on its slug: found means update, absent
// means create. Nothing is ever deleted, and rows whose slug is not in the JSON
// are left completely alone.

require("dotenv").config();

const path = require("path");
const fs = require("fs");

const db = require("../src/models");

const DRY_RUN = process.argv.includes("--dry-run");

// The author recorded against every seeded row. Falls back to the lowest-id
// admin if the env var is not set.
const AUTHOR_EMAIL = process.env.SEED_AUTHOR_EMAIL || "admin@dtss.in";

const DATA_FILE = path.resolve(__dirname, "static-content.json");

// ---------------------------------------------------------------------------
// helpers
// ---------------------------------------------------------------------------

// Mirrors the slugs the frontend already uses in its URLs where the config
// supplies one; vacancies and Sampark issues have none, so they get one built
// from the title. Must stay stable between runs or re-seeding would duplicate.
const slugify = (value) =>
  String(value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    // en/em dashes read as word separators, not as characters to drop
    .replace(/[\u2010-\u2015]/g, "-")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 191);

const counts = { created: 0, updated: 0, unchanged: 0 };
const plan = [];

// One upsert for every content model: match on slug, never delete.
const upsert = async (Model, slug, fields, label) => {
  // paranoid: true means a soft-deleted row with this slug would be invisible
  // here while still holding the unique index — so look past the scope and
  // revive it rather than crashing on a duplicate key.
  const existing = await Model.findOne({ where: { slug }, paranoid: false });

  if (!existing) {
    plan.push(`  CREATE  ${label}  ${slug}`);
    counts.created += 1;
    if (!DRY_RUN) await Model.create({ slug, ...fields });
    return null;
  }

  plan.push(`  UPDATE  ${label}  ${slug}${existing.deletedAt ? "  (restoring soft-deleted row)" : ""}`);
  counts.updated += 1;
  if (!DRY_RUN) {
    if (existing.deletedAt) await existing.restore();
    await existing.update(fields);
  }
  return existing;
};

// ---------------------------------------------------------------------------

const run = async () => {
  if (!fs.existsSync(DATA_FILE)) {
    throw new Error(`Missing ${DATA_FILE} — regenerate it from the frontend first`);
  }

  const data = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));

  const author = await db.User.findOne({ where: { email: AUTHOR_EMAIL } });
  if (!author) {
    throw new Error(
      `No user ${AUTHOR_EMAIL} to record as the author. Set SEED_AUTHOR_EMAIL to an existing admin.`
    );
  }

  // Published, not draft: this content is already live on the public pages, so
  // a draft would misrepresent its state. One timestamp for the whole run.
  const publishedAt = new Date();
  const base = {
    status: "published",
    publishedAt,
    createdBy: author.id,
    updatedBy: author.id,
  };

  console.log(`${DRY_RUN ? "DRY RUN — nothing will be written" : "Seeding"}; author ${author.email} (id ${author.id})\n`);

  // ----------------------------------------------------------------- blogs
  for (const [index, post] of data.blogs.entries()) {
    await upsert(
      db.BlogPost,
      post.slug,
      {
        title: post.title,
        tag: post.tag || null,
        readTime: post.readTime || null,
        excerpt: post.excerpt || null,
        sections: post.sections || null,
        coverImageUrl: post.image || null,
        sortOrder: index,
        ...base,
      },
      "blog        "
    );
  }

  // ---------------------------------------------------------- case studies
  for (const [index, study] of data.caseStudies.entries()) {
    await upsert(
      db.CaseStudy,
      study.slug,
      {
        title: study.title,
        sector: study.sector || null,
        summary: study.summary || null,
        keyDetails: study.keyDetails || null,
        scope: study.scope || null,
        transformations: study.transformations || null,
        coverImageUrl: study.image || null,
        sortOrder: index,
        ...base,
      },
      "case study  "
    );
  }

  // ---------------------------------------------------------- job openings
  for (const [index, role] of data.vacancies.entries()) {
    await upsert(
      db.JobOpening,
      slugify(role.title),
      {
        title: role.title,
        industry: role.industry || null,
        location: role.location || null,
        experience: role.experience || null,
        // The config carries no contract type; every listed role is a staff
        // position, which is the column default anyway.
        employmentType: "full_time",
        sortOrder: index,
        ...base,
      },
      "vacancy     "
    );
  }

  // --------------------------------------------------------------- gallery
  //
  // The config groups images by year, which is exactly an album. The cover is
  // the first image of the year rather than a separate asset, because the
  // config has no cover of its own and an album with no cover renders a gap.
  for (const [yearIndex, group] of data.galleryYears.entries()) {
    const slug = `gallery-${group.year}`;
    const album = await upsert(
      db.GalleryAlbum,
      slug,
      {
        title: group.label || group.year,
        year: String(group.year),
        coverImageUrl: group.images?.[0]?.src || null,
        sortOrder: yearIndex,
        ...base,
      },
      "album       "
    );

    if (DRY_RUN) {
      plan.push(`            └─ ${group.images.length} images`);
      continue;
    }

    const albumId = album ? album.id : (await db.GalleryAlbum.findOne({ where: { slug } })).id;

    // Images are matched on their URL within the album, so re-running does not
    // stack duplicates and a photo removed from the config is simply left in
    // place rather than silently deleted.
    for (const [imageIndex, image] of group.images.entries()) {
      const [, created] = await db.GalleryImage.findOrCreate({
        where: { albumId, imageUrl: image.src },
        defaults: {
          albumId,
          imageUrl: image.src,
          altText: image.alt || null,
          sortOrder: imageIndex,
        },
      });
      if (created) counts.created += 1;
      else counts.unchanged += 1;
    }
    plan.push(`            └─ ${group.images.length} images reconciled`);
  }

  // --------------------------------------------------------------- sampark
  for (const [index, issue] of data.samparkIssues.entries()) {
    // "Sampark Q1 26-27" -> quarter "Q1"
    const quarter = (issue.title.match(/\bQ[1-4]\b/i) || [null])[0];

    await upsert(
      db.SamparkIssue,
      slugify(issue.title),
      {
        title: issue.title,
        year: issue.year || null,
        quarter: quarter ? quarter.toUpperCase() : null,
        coverImageUrl: issue.cover || null,
        pdfUrl: issue.file || null,
        sortOrder: index,
        ...base,
      },
      "sampark     "
    );
  }

  console.log(plan.join("\n"));
  console.log(
    `\n${DRY_RUN ? "Would create" : "Created"} ${counts.created}, ` +
      `${DRY_RUN ? "would update" : "updated"} ${counts.updated}` +
      (counts.unchanged ? `, ${counts.unchanged} gallery images already present` : "") +
      ".\nNothing was deleted."
  );
};

run()
  .then(() => db.sequelize.close())
  .then(() => process.exit(0))
  .catch(async (error) => {
    console.error("\nSeed failed:", error.message);
    await db.sequelize.close().catch(() => {});
    process.exit(1);
  });
