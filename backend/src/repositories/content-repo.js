const { Op } = require("sequelize");
const CrudRepository = require("./crud-repo");

// Base for every Phase 2 content repository. Sits between CrudRepository and
// the concrete repos, holding the queries all published content shares.
//
//   CrudRepository  -> create/get/update/destroy/findPaginated/findOne/count
//   ContentRepository -> + published lists, slug lookup, publish/unpublish
//   BlogPostRepo    -> + whatever is unique to blogs
//
// Without this, the same "status = published AND published_at <= now" filter
// would be copy-pasted into six repositories, and the seventh would get it
// subtly wrong.
class ContentRepository extends CrudRepository {
  constructor(model, { searchFields = ["title"] } = {}) {
    super(model);
    this.searchFields = searchFields;
  }

  // What "published" means, built FRESH on every call.
  //
  // This deliberately is not a Sequelize scope: a scope object is evaluated once
  // when the model module loads, so `new Date()` inside one freezes at server
  // start and every item published afterwards stays invisible until a restart.
  //
  // Subclasses override this to add their own conditions — JobOpeningRepo adds
  // the closing date.
  publishedWhere() {
    return {
      status: "published",
      publishedAt: { [Op.lte]: new Date() },
    };
  }

  // ---------- public site ----------

  // Uses the model's `published` scope, so scheduled-for-later rows stay hidden
  // and (for job openings, which override it) closed roles drop out too.
  async listPublished({ page, limit, search, filters = {}, include = [] } = {}) {
    const where = { ...this.publishedWhere(), ...filters };

    if (search) {
      where[Op.or] = this.searchFields.map((field) => ({ [field]: { [Op.like]: `%${search}%` } }));
    }

    const safeLimit = Math.min(Math.max(Number(limit) || 12, 1), 100);
    const safePage = Math.max(Number(page) || 1, 1);

    const { count, rows } = await this.model.findAndCountAll({
      where,
      include,
      limit: safeLimit,
      offset: (safePage - 1) * safeLimit,
      distinct: true,
    });

    return {
      currentPage: safePage,
      totalPages: Math.ceil(count / safeLimit) || 0,
      totalCount: count,
      data: rows,
    };
  }

  // the detail page. returns null for a draft, so an unpublished URL 404s for
  // the public exactly as if it did not exist
  async findPublishedBySlug(slug, include = []) {
    return this.model.findOne({ where: { slug, ...this.publishedWhere() }, include });
  }

  // ---------- admin ----------

  // drafts and archived rows included — that is the point of the admin list
  async listAll({ page, limit, search, status, filters = {}, include = [] } = {}) {
    const where = { ...filters };
    if (status) where.status = status;

    if (search) {
      where[Op.or] = this.searchFields.map((field) => ({ [field]: { [Op.like]: `%${search}%` } }));
    }

    return this.findPaginated({ page, limit, where, include, order: this.model.options.defaultScope?.order });
  }

  async findBySlug(slug, include = []) {
    return this.model.findOne({ where: { slug }, include });
  }

  // slug uniqueness check that ignores the row being edited, so saving a post
  // without renaming it does not collide with itself
  async slugExists(slug, excludeId = null) {
    const where = { slug };
    if (excludeId) where.id = { [Op.ne]: excludeId };
    // paranoid: false — a soft-deleted row still holds the slug in the unique
    // index, so it must count as taken
    return Boolean(await this.model.findOne({ where, paranoid: false }));
  }

  // Publishing stamps published_at only the FIRST time, so re-publishing after
  // an edit does not jump the post to the top of the list.
  async publish(id) {
    const row = await this.model.findByPk(id);
    if (!row) return null;
    await row.update({
      status: "published",
      publishedAt: row.publishedAt || new Date(),
    });
    return row;
  }

  async unpublish(id, status = "draft") {
    const row = await this.model.findByPk(id);
    if (!row) return null;
    await row.update({ status });
    return row;
  }

  // soft-deleted rows, for a "restore" screen
  async listDeleted({ page, limit } = {}) {
    return this.findPaginated({
      page,
      limit,
      where: { deletedAt: { [Op.ne]: null } },
      order: [["deleted_at", "DESC"]],
    });
  }

  async restore(id) {
    const row = await this.model.findByPk(id, { paranoid: false });
    if (!row) return null;
    await row.restore();
    return row;
  }
}

module.exports = ContentRepository;
