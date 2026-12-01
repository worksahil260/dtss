const { StatusCodes } = require("http-status-codes");
const AppError = require("../utils/AppError");
const { ContentService } = require("./content-service");
const { JobOpeningRepo } = require("../repositories");

const repo = new JobOpeningRepo();

class JobOpeningService extends ContentService {
  constructor() {
    super(repo, "Job opening");
  }

  // feeds the position dropdown on the resume form
  async openPositions() {
    return repo.openPositions();
  }

  // Validates that an application's job_opening_id points at a role that is
  // actually open. Called from application-service, so someone cannot apply to
  // a closed or draft vacancy by guessing an id.
  async assertOpen(id) {
    if (!id) return null;
    const opening = await repo.model.findOne({ where: { id, ...repo.publishedWhere() } });
    if (!opening) {
      throw new AppError("That position is no longer open", StatusCodes.BAD_REQUEST);
    }
    return opening;
  }
}

module.exports = new JobOpeningService();
