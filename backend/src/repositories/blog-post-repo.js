const { Op } = require("sequelize");
const ContentRepository = require("./content-repo");
const { BlogPost, File } = require("../models");

// Most content repos are this short — ContentRepository already provides the
// published lists, slug lookup and publish/unpublish. Only genuinely blog-
// specific queries go here.
class BlogPostRepo extends ContentRepository {
  constructor() {
    super(BlogPost, { searchFields: ["title", "excerpt", "tag"] });
  }

  // the tag filter chips on the blog index, built from tags actually in use
  async distinctTags() {
    // UNSCOPED, NOT findAll(). The model's defaultScope orders by
    // sort_order/published_at/created_at and that ordering is merged into
    // every query — producing SELECT DISTINCT(tag) ... ORDER BY sort_order.
    // MySQL 8 rejects ordering by a column outside a DISTINCT select list;
    // MariaDB allows it, so this passed locally and 500'd on the server.
    // Passing `order: []` does not help: Sequelize merges scope options
    // instead of replacing them. unscoped() is what actually drops it, and
    // `paranoid` is a model option so soft-deleted rows stay excluded.
    const rows = await BlogPost.unscoped().findAll({
      where: this.publishedWhere(),
      attributes: [[BlogPost.sequelize.fn("DISTINCT", BlogPost.sequelize.col("tag")), "tag"]],
      raw: true,
    });
    return rows.map((r) => r.tag).filter(Boolean);
  }

  // "you might also like" on a post page — same tag, excluding the current post
  async related(postId, tag, limit = 3) {
    return BlogPost.findAll({
      where: { ...this.publishedWhere(), id: { [Op.ne]: postId }, ...(tag ? { tag } : {}) },
      limit,
    });
  }
}

module.exports = BlogPostRepo;
