const { Op } = require("sequelize");
const CrudRepository = require("./crud-repo");
const { JobApplication, File } = require("../models");

class JobApplicationRepo extends CrudRepository {
  constructor() {
    super(JobApplication);
  }

  async listApplications({ page, limit, status, position, search }) {
    const where = {};

    if (status) where.status = status;
    if (position) where.position = position;

    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
        { phone: { [Op.like]: `%${search}%` } },
      ];
    }

    return this.findPaginated({
      page,
      limit,
      where,
      // the resume row comes along so the list can show "CV attached" and link
      // to the download without another request
      include: [
        {
          model: File,
          as: "resume",
          attributes: ["id", "originalName", "mimeType", "sizeBytes"],
        },
      ],
    });
  }

  async getWithResume(id) {
    return this.model.findByPk(id, {
      include: [{ model: File, as: "resume" }],
    });
  }

  // populates the "filter by role" dropdown from roles people actually applied
  // for, rather than a hardcoded list that drifts
  async distinctPositions() {
    const rows = await this.model.findAll({
      attributes: [[this.model.sequelize.fn("DISTINCT", this.model.sequelize.col("position")), "position"]],
      raw: true,
    });
    return rows.map((row) => row.position).filter(Boolean);
  }
}

module.exports = JobApplicationRepo;
