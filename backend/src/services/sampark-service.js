const { ContentService } = require("./content-service");
const { SamparkIssueRepo } = require("../repositories");

const repo = new SamparkIssueRepo();

class SamparkService extends ContentService {
  constructor() {
    super(repo, "Sampark issue");
  }

  async listPublishedWithYears(query) {
    const [issues, years] = await Promise.all([this.listPublished(query), repo.distinctYears()]);
    return { ...issues, years };
  }
}

module.exports = new SamparkService();
