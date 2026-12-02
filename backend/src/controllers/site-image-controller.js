const { StatusCodes } = require("http-status-codes");
const ApiRes = require("../utils/api-response");
const catchAsync = require("../utils/catch-async");
const { siteImageService } = require("../services");

// ---- public ----
// One request returning every override as { key: url }. The frontend fetches it
// once at startup and resolves images locally.
exports.publicMap = catchAsync(async (req, res) => {
  const images = await siteImageService.getPublicMap();

  // safe to cache briefly: swapping an image is not time-critical, and this is
  // requested on every page load
  res.set("Cache-Control", "public, max-age=60");
  res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Site images", { images }));
});

// ---- admin ----
exports.list = catchAsync(async (req, res) => {
  const groups = await siteImageService.listGrouped();
  res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Site images", { groups }));
});

exports.setOverride = catchAsync(async (req, res) => {
  const image = await siteImageService.setOverride(
    req.params.id,
    { multerFile: req.file, ...req.body },
    req.user.id
  );
  res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Image updated", { image }));
});

exports.clearOverride = catchAsync(async (req, res) => {
  const image = await siteImageService.clearOverride(req.params.id);
  res
    .status(StatusCodes.OK)
    .json(new ApiRes(StatusCodes.OK, true, "Reverted to the default image", { image }));
});

exports.sync = catchAsync(async (req, res) => {
  const result = await siteImageService.syncSlots(req.body.slots);
  res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Image slots synced", result));
});
