const { StatusCodes } = require("http-status-codes");
const ApiRes = require("../utils/api-response");
const catchAsync = require("../utils/catch-async");
const contentHandlers = require("./_content-controller");
const { galleryService } = require("../services");

const base = contentHandlers(galleryService, "Album");

module.exports = {
  ...base,

  publicList: catchAsync(async (req, res) => {
    const result = await galleryService.listPublishedAlbums(req.query);
    res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Gallery albums", result));
  }),

  publicDetail: catchAsync(async (req, res) => {
    const album = await galleryService.getPublishedAlbum(req.params.slug);
    res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Album", { album }));
  }),

  // ---- images inside an album ----
  listImages: catchAsync(async (req, res) => {
    const images = await galleryService.listImages(req.params.id);
    res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Album images", { images }));
  }),

  addImage: catchAsync(async (req, res) => {
    const image = await galleryService.addImage(
      req.params.id,
      { multerFile: req.file, ...req.body },
      req.user.id
    );
    res
      .status(StatusCodes.CREATED)
      .json(new ApiRes(StatusCodes.CREATED, true, "Image added", { image }));
  }),

  updateImage: catchAsync(async (req, res) => {
    const image = await galleryService.updateImage(req.params.imageId, req.body);
    res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Image updated", { image }));
  }),

  removeImage: catchAsync(async (req, res) => {
    await galleryService.removeImage(req.params.imageId);
    res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Image deleted", null));
  }),

  reorderImages: catchAsync(async (req, res) => {
    const images = await galleryService.reorderImages(req.params.id, req.body.orderedIds);
    res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Images reordered", { images }));
  }),
};
