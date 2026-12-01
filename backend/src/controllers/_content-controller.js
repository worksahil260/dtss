const { StatusCodes } = require("http-status-codes");
const ApiRes = require("../utils/api-response");
const catchAsync = require("../utils/catch-async");

// Factory producing the seven handlers every content type needs identically.
// A concrete controller spreads these and overrides only what differs:
//
//   const base = contentHandlers(blogService, "Blog post");
//   module.exports = { ...base, list: customListWithTags };
//
// Written once so "create returns 201 with the row" cannot drift between six
// controllers.
const contentHandlers = (service, label) => ({
  // ---- public ----
  publicList: catchAsync(async (req, res) => {
    const result = await service.listPublished(req.query);
    res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, `${label} list`, result));
  }),

  publicDetail: catchAsync(async (req, res) => {
    const item = await service.getPublishedBySlug(req.params.slug);
    res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, label, { item }));
  }),

  // ---- admin ----
  list: catchAsync(async (req, res) => {
    const result = await service.listAll(req.query);
    res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, `${label} list`, result));
  }),

  getOne: catchAsync(async (req, res) => {
    const item = await service.getById(req.params.id);
    res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, label, { item }));
  }),

  create: catchAsync(async (req, res) => {
    const item = await service.create(req.body, req.user.id);
    res
      .status(StatusCodes.CREATED)
      .json(new ApiRes(StatusCodes.CREATED, true, `${label} created`, { item }));
  }),

  update: catchAsync(async (req, res) => {
    const item = await service.update(req.params.id, req.body, req.user.id);
    res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, `${label} updated`, { item }));
  }),

  publish: catchAsync(async (req, res) => {
    const item = await service.publish(req.params.id);
    res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, `${label} published`, { item }));
  }),

  unpublish: catchAsync(async (req, res) => {
    const item = await service.unpublish(req.params.id, req.body?.status || "draft");
    res
      .status(StatusCodes.OK)
      .json(new ApiRes(StatusCodes.OK, true, `${label} unpublished`, { item }));
  }),

  remove: catchAsync(async (req, res) => {
    await service.remove(req.params.id);
    res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, `${label} deleted`, null));
  }),

  restore: catchAsync(async (req, res) => {
    const item = await service.restore(req.params.id);
    res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, `${label} restored`, { item }));
  }),
});

module.exports = contentHandlers;
