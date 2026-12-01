const { StatusCodes } = require("http-status-codes");
const ApiRes = require("../utils/api-response");
const catchAsync = require("../utils/catch-async");
const contentHandlers = require("./_content-controller");
const { caseStudyService } = require("../services");

const base = contentHandlers(caseStudyService, "Case study");

module.exports = {
  ...base,

  publicList: catchAsync(async (req, res) => {
    const result = await caseStudyService.listPublishedWithFacets(req.query);
    res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Case studies", result));
  }),
};
