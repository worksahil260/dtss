const { StatusCodes } = require("http-status-codes");
const ApiRes = require("../utils/api-response");
const catchAsync = require("../utils/catch-async");
const { fileService } = require("../services");

// Admin-only. This is why files are not served as static assets: the route is
// behind authenticate, so a CV cannot be fetched by guessing a URL.
exports.download = catchAsync(async (req, res) => {
  const { file, absolutePath } = await fileService.getFileForDownload(req.params.id);

  // res.download sets Content-Disposition, so the browser saves it under the
  // name the applicant used rather than our random stored name
  res.download(absolutePath, file.originalName);
});

exports.remove = catchAsync(async (req, res) => {
  await fileService.deleteFile(req.params.id);
  res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "File deleted", null));
});
