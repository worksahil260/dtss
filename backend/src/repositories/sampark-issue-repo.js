const ContentRepository = require("./content-repo");
const { SamparkIssue } = require("../models");

class SamparkIssueRepo extends ContentRepository {
  constructor() {
    super(SamparkIssue, { searchFields: ["title", "year", "quarter"] });
  }

  async distinctYears() {
    const rows = await SamparkIssue.findAll({
      where: this.publishedWhere(),
      attributes: [[SamparkIssue.sequelize.fn("DISTINCT", SamparkIssue.sequelize.col("year")), "year"]],
      raw: true,
    });
    return rows.map((r) => r.year).filter(Boolean).sort().reverse();
  }
}

module.exports = SamparkIssueRepo;
