const { StatusCodes } = require("http-status-codes");
const ApiRes = require("../utils/api-response");
const catchAsync = require("../utils/catch-async");
const contentHandlers = require("./_content-controller");
const { samparkService } = require("../services");

const base = contentHandlers(samparkService, "Sampark issue");

module.exports = {
  ...base,

  publicList: catchAsync(async (req, res) => {
    const result = await samparkService.listPublishedWithYears(req.query);
    res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Sampark issues", result));
  }),
};
