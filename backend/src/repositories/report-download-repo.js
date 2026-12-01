const { Op } = require("sequelize");
const CrudRepository = require("./crud-repo");
const { ReportDownload } = require("../models");

class ReportDownloadRepo extends CrudRepository {
  constructor() {
    super(ReportDownload);
  }

  async listDownloads({ page, limit, reportKey, search }) {
    const where = {};

    if (reportKey) where.reportKey = reportKey;

    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { workEmail: { [Op.like]: `%${search}%` } },
        { contactNumber: { [Op.like]: `%${search}%` } },
      ];
    }

    return this.findPaginated({ page, limit, where });
  }

  // "which report is pulling leads" — a grouped count for the dashboard
  async countByReport() {
    const rows = await this.model.findAll({
      attributes: [
        "reportKey",
        [this.model.sequelize.fn("COUNT", this.model.sequelize.col("id")), "count"],
      ],
      group: ["reportKey"],
      raw: true,
    });

    return rows.reduce((acc, row) => ({ ...acc, [row.reportKey]: Number(row.count) }), {});
  }
}

module.exports = ReportDownloadRepo;
