'use strict';

// Moves the content that currently lives in the frontend's src/config/*.js into
// the database, so the admin panel starts with the real site content instead of
// an empty shell.
//
// Everything is inserted as `published` with its existing dtss.in URLs in the
// *_image_url / file_url columns — no files are uploaded. New content uploaded
// through the panel will use file_id instead; the API resolves either.
//
// Idempotent: re-running skips rows whose slug already exists.

require('dotenv').config();

const now = new Date();

const JOB_OPENINGS = [
  { slug: 'manager-business-development', title: 'Manager — Business Development', industry: 'Facility management', location: 'Bangalore, Mumbai, Delhi, Chennai, Hyderabad, Pune', experience: '5–8 years from a similar industry' },
  { slug: 'manager-operations', title: 'Manager — Operations', industry: 'Facility management', location: 'Bangalore, Mumbai, Delhi, Chennai, Hyderabad, Pune', experience: '5–8 years from a similar industry' },
  { slug: 'sr-manager-operations', title: 'Sr. Manager — Operations', industry: 'Facility management', location: 'Bangalore, Mumbai, Delhi, Chennai, Hyderabad, Pune', experience: '8–12 years from a similar industry' },
];

const SAMPARK = [
  { slug: 'sampark-q1-26-27', title: 'Sampark Q1 26-27', year: '2026-27', quarter: 'Q1', cover: 'https://dtss.in/img/sampark/SAMPARK_Q1FY27.png', pdf: 'https://dtss.in/img/sampark/SAMPARK_Q1FY27.pdf' },
];

// the compliance library, by category
const DOCUMENT_GROUPS = [
  {
    category: 'csr', title: 'CSR policy', sort: 0,
    documents: [{ label: 'Policy on Corporate Social Responsibility', url: 'https://dtss.in/img/compliance/csr/Policy%20on%20Corporate%20Social%20Responsibility.pdf' }],
  },
  {
    category: 'csr', title: 'FY 2025-26', sort: 1,
    documents: [
      { label: 'Approved CSR Projects FY 26', url: 'https://dtss.in/img/compliance/csr/Approved%20CSR%20Projects-FY%2026.pdf' },
      { label: 'CSR Expenses FY 26', url: 'https://dtss.in/img/compliance/csr/CSR%20Expesnes%20FY%2026.pdf' },
    ],
  },
  {
    category: 'annual_reports', title: 'FY 2024-25', sort: 0,
    documents: [
      { label: 'Annual Return FY 25', url: 'https://dtss.in/img/compliance/corporate-social-responsibility-compliance/Annual%20Return%20FY%2025.pdf' },
      { label: 'Directors Report FY 25', url: 'https://dtss.in/img/compliance/corporate-social-responsibility-compliance/Directors%20Report%20-%20FY25.pdf' },
      { label: 'AGM Notice FY 25', url: 'https://dtss.in/img/compliance/corporate-social-responsibility-compliance/AGM%20Notice%20-%20FY25.pdf' },
    ],
  },
  {
    category: 'policies', title: 'Governance', sort: 0,
    documents: [
      { label: 'Whistle Blower Policy', url: 'https://dtss.in/img/compliance/csr/Whistle%20Blower%20Policy%20-%20DTSS.pdf' },
      { label: 'POSH Policy', url: 'https://dtss.in/Posh-Policy.pdf' },
    ],
  },
];

const exists = async (qi, table, slug) => {
  const [rows] = await qi.sequelize.query(`SELECT id FROM ${table} WHERE slug = ? LIMIT 1`, {
    replacements: [slug],
  });
  return rows.length > 0;
};

module.exports = {
  async up(queryInterface) {
    // ---- job openings ----
    for (const job of JOB_OPENINGS) {
      if (await exists(queryInterface, 'job_openings', job.slug)) continue;
      await queryInterface.bulkInsert('job_openings', [{
        slug: job.slug, title: job.title, industry: job.industry,
        location: job.location, experience: job.experience,
        employment_type: 'full_time',
        status: 'published', published_at: now, sort_order: 0,
        created_at: now, updated_at: now,
      }]);
    }

    // ---- sampark issues ----
    for (const issue of SAMPARK) {
      if (await exists(queryInterface, 'sampark_issues', issue.slug)) continue;
      await queryInterface.bulkInsert('sampark_issues', [{
        slug: issue.slug, title: issue.title, year: issue.year, quarter: issue.quarter,
        cover_image_url: issue.cover, pdf_url: issue.pdf,
        status: 'published', published_at: now, sort_order: 0,
        created_at: now, updated_at: now,
      }]);
    }

    // ---- compliance documents ----
    for (const group of DOCUMENT_GROUPS) {
      const [existing] = await queryInterface.sequelize.query(
        'SELECT id FROM document_groups WHERE category = ? AND title = ? LIMIT 1',
        { replacements: [group.category, group.title] }
      );
      if (existing.length > 0) continue;

      await queryInterface.bulkInsert('document_groups', [{
        category: group.category, title: group.title,
        status: 'published', published_at: now, sort_order: group.sort,
        created_at: now, updated_at: now,
      }]);

      const [[inserted]] = await queryInterface.sequelize.query(
        'SELECT id FROM document_groups WHERE category = ? AND title = ? LIMIT 1',
        { replacements: [group.category, group.title] }
      );

      await queryInterface.bulkInsert(
        'documents',
        group.documents.map((doc, index) => ({
          group_id: inserted.id, label: doc.label, file_url: doc.url,
          sort_order: index, created_at: now, updated_at: now,
        }))
      );
    }

    console.log('Seeder: migrated job openings, Sampark issues and compliance documents');
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('documents', null, {});
    await queryInterface.bulkDelete('document_groups', null, {});
    await queryInterface.bulkDelete('sampark_issues', null, {});
    await queryInterface.bulkDelete('job_openings', null, {});
  },
};
