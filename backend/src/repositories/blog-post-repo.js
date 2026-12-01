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
    const rows = await BlogPost.findAll({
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
