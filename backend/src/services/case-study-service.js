const { ContentService } = require("./content-service");
const { CaseStudyRepo } = require("../repositories");

const repo = new CaseStudyRepo();

class CaseStudyService extends ContentService {
  constructor() {
    super(repo, "Case study");
  }

  async listPublishedWithFacets(query) {
    const [items, sectors] = await Promise.all([
      this.listPublished(query),
      repo.distinctSectors(),
    ]);
    return { ...items, sectors };
  }
}

module.exports = new CaseStudyService();
