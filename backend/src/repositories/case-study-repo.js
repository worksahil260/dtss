const ContentRepository = require("./content-repo");
const { CaseStudy } = require("../models");

class CaseStudyRepo extends ContentRepository {
  constructor() {
    super(CaseStudy, { searchFields: ["title", "summary", "sector"] });
  }

  // the sector filter on the case studies index
  async distinctSectors() {
    const rows = await CaseStudy.findAll({
      where: this.publishedWhere(),
      attributes: [[CaseStudy.sequelize.fn("DISTINCT", CaseStudy.sequelize.col("sector")), "sector"]],
      raw: true,
    });
    return rows.map((r) => r.sector).filter(Boolean);
  }
}

module.exports = CaseStudyRepo;
