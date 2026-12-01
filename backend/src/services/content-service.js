const { StatusCodes } = require("http-status-codes");
const AppError = require("../utils/AppError");

// Rules shared by every content type. Concrete services extend this and add
// only what is genuinely theirs.

// "Our ESG Journey — FY 2024/25!" -> "our-esg-journey-fy-2024-25"
const slugify = (text) =>
  String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 180);

class ContentService {
  constructor(repo, label) {
    this.repo = repo;
    this.label = label; // used in error messages: "Blog post not found"
  }

  // ---------- public ----------
  async listPublished(query = {}) {
    return this.repo.listPublished(query);
  }

  async getPublishedBySlug(slug, include = []) {
    const row = await this.repo.findPublishedBySlug(slug, include);
    // 404 rather than 403 for a draft: the public should not be able to learn
    // that an unpublished URL exists
    if (!row) throw new AppError(`${this.label} not found`, StatusCodes.NOT_FOUND);
    return row;
  }

  // ---------- admin ----------
  async listAll(query = {}) {
    return this.repo.listAll(query);
  }

  async getById(id, include = []) {
    const row = await this.repo.get(id, include);
    if (!row) throw new AppError(`${this.label} not found`, StatusCodes.NOT_FOUND);
    return row;
  }

  // Generates a slug from the title when none is supplied, and guarantees
  // uniqueness by appending -2, -3 … Checked here rather than left to the
  // unique index so the caller gets a usable slug instead of a 500.
  async ensureSlug(desired, title, excludeId = null) {
    const base = slugify(desired || title);

    if (!base) throw new AppError("A title is required", StatusCodes.BAD_REQUEST);

    let candidate = base;
    let suffix = 1;

    while (await this.repo.slugExists(candidate, excludeId)) {
      suffix += 1;
      candidate = `${base}-${suffix}`;
    }

    return candidate;
  }

  async create(payload, actingUserId) {
    const slug = await this.ensureSlug(payload.slug, payload.title);

    return this.repo.create({
      ...payload,
      slug,
      createdBy: actingUserId,
      updatedBy: actingUserId,
      // publishing through create is allowed, but published_at must be set or
      // the `published` scope (published_at <= now) would never match it
      publishedAt:
        payload.status === "published" ? payload.publishedAt || new Date() : payload.publishedAt || null,
    });
  }

  async update(id, payload, actingUserId) {
    await this.getById(id);

    const data = { ...payload, updatedBy: actingUserId };

    // only recompute the slug when the caller actually sent one
    if (payload.slug) {
      data.slug = await this.ensureSlug(payload.slug, payload.title, id);
    }

    if (payload.status === "published" && !payload.publishedAt) {
      const current = await this.repo.get(id);
      data.publishedAt = current.publishedAt || new Date();
    }

    await this.repo.update(id, data);
    return this.getById(id);
  }

  async publish(id) {
    const row = await this.repo.publish(id);
    if (!row) throw new AppError(`${this.label} not found`, StatusCodes.NOT_FOUND);
    return row;
  }

  async unpublish(id, status = "draft") {
    const row = await this.repo.unpublish(id, status);
    if (!row) throw new AppError(`${this.label} not found`, StatusCodes.NOT_FOUND);
    return row;
  }

  // soft delete — the row is hidden, not destroyed, and can be restored
  async remove(id) {
    await this.getById(id);
    await this.repo.destroy(id);
    return true;
  }

  async restore(id) {
    const row = await this.repo.restore(id);
    if (!row) throw new AppError(`${this.label} not found`, StatusCodes.NOT_FOUND);
    return row;
  }
}

module.exports = { ContentService, slugify };
