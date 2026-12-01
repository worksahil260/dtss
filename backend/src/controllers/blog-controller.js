const { StatusCodes } = require("http-status-codes");
const ApiRes = require("../utils/api-response");
const catchAsync = require("../utils/catch-async");
const contentHandlers = require("./_content-controller");
const { blogService } = require("../services");

const base = contentHandlers(blogService, "Blog post");

module.exports = {
  ...base,

  // overrides the generic public list: the blog index also needs the tag chips
  publicList: catchAsync(async (req, res) => {
    const result = await blogService.listPublishedWithFacets(req.query);
    res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Blog posts", result));
  }),

  // a post plus its related reading, in one request
  publicDetail: catchAsync(async (req, res) => {
    const { post, related } = await blogService.getPublishedPost(req.params.slug);
    res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Blog post", { post, related }));
  }),
};
