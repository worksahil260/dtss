const { StatusCodes } = require("http-status-codes");
const ApiRes = require("../utils/api-response");
const catchAsync = require("../utils/catch-async");
const contentHandlers = require("./_content-controller");
const { jobOpeningService } = require("../services");

const base = contentHandlers(jobOpeningService, "Job opening");

module.exports = {
  ...base,

  // feeds the position dropdown on /careers/apply, replacing the hardcoded
  // list in the frontend's careers-data.js
  openPositions: catchAsync(async (req, res) => {
    const positions = await jobOpeningService.openPositions();
    res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Open positions", { positions }));
  }),
};
