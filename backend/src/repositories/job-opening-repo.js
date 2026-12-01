const { Op } = require("sequelize");
const ContentRepository = require("./content-repo");
const { JobOpening } = require("../models");

class JobOpeningRepo extends ContentRepository {
  constructor() {
    super(JobOpening, { searchFields: ["title", "industry", "location"] });
  }

  // A role is only open if it is published AND has not passed its closing date.
  // HR forgets to archive roles; the date does not.
  publishedWhere() {
    return {
      ...super.publishedWhere(),
      [Op.or]: [{ closesAt: null }, { closesAt: { [Op.gt]: new Date() } }],
    };
  }

  // populates the position dropdown on the resume form from roles that are
  // genuinely open right now, rather than the hardcoded list in careers-data.js
  async openPositions() {
    return JobOpening.findAll({
      where: this.publishedWhere(),
      attributes: ["id", "slug", "title"],
      raw: true,
    });
  }
}

module.exports = JobOpeningRepo;
