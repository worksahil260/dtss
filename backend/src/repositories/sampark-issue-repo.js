const ContentRepository = require("./content-repo");
const { SamparkIssue } = require("../models");

class SamparkIssueRepo extends ContentRepository {
  constructor() {
    super(SamparkIssue, { searchFields: ["title", "year", "quarter"] });
  }

  async distinctYears() {
    // UNSCOPED, NOT findAll(). The model's defaultScope orders by
    // sort_order/published_at/created_at and that ordering is merged into
    // every query — producing SELECT DISTINCT(year) ... ORDER BY sort_order.
    // MySQL 8 rejects ordering by a column outside a DISTINCT select list;
    // MariaDB allows it, so this passed locally and 500'd on the server.
    // Passing `order: []` does not help: Sequelize merges scope options
    // instead of replacing them. unscoped() is what actually drops it, and
    // `paranoid` is a model option so soft-deleted rows stay excluded.
    const rows = await SamparkIssue.unscoped().findAll({
      where: this.publishedWhere(),
      attributes: [[SamparkIssue.sequelize.fn("DISTINCT", SamparkIssue.sequelize.col("year")), "year"]],
      raw: true,
    });
    return rows.map((r) => r.year).filter(Boolean).sort().reverse();
  }
}

module.exports = SamparkIssueRepo;
