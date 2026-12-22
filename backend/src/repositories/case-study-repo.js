const ContentRepository = require("./content-repo");
const { CaseStudy } = require("../models");

class CaseStudyRepo extends ContentRepository {
  constructor() {
    super(CaseStudy, { searchFields: ["title", "summary", "sector"] });
  }

  // the sector filter on the case studies index
  async distinctSectors() {
    // UNSCOPED, NOT findAll(). The model's defaultScope orders by
    // sort_order/published_at/created_at and that ordering is merged into
    // every query — producing SELECT DISTINCT(sector) ... ORDER BY sort_order.
    // MySQL 8 rejects ordering by a column outside a DISTINCT select list;
    // MariaDB allows it, so this passed locally and 500'd on the server.
    // Passing `order: []` does not help: Sequelize merges scope options
    // instead of replacing them. unscoped() is what actually drops it, and
    // `paranoid` is a model option so soft-deleted rows stay excluded.
    const rows = await CaseStudy.unscoped().findAll({
      where: this.publishedWhere(),
      attributes: [[CaseStudy.sequelize.fn("DISTINCT", CaseStudy.sequelize.col("sector")), "sector"]],
      raw: true,
    });
    return rows.map((r) => r.sector).filter(Boolean);
  }
}

module.exports = CaseStudyRepo;
