const { ContentService } = require("./content-service");
const { BlogPostRepo } = require("../repositories");

const repo = new BlogPostRepo();

// Thin on purpose — ContentService already covers listing, slugs, publishing
// and soft delete. Only blog-specific behaviour is added here.
class BlogService extends ContentService {
  constructor() {
    super(repo, "Blog post");
  }

  // the blog index needs the tag chips alongside the posts
  async listPublishedWithFacets(query) {
    const [posts, tags] = await Promise.all([this.listPublished(query), repo.distinctTags()]);
    return { ...posts, tags };
  }

  // a post page plus its "related reading"
  async getPublishedPost(slug) {
    const post = await this.getPublishedBySlug(slug);
    const related = await repo.related(post.id, post.tag, 3);
    return { post, related };
  }
}

module.exports = new BlogService();
