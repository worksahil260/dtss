const { StatusCodes } = require("http-status-codes");
const ApiRes = require("../utils/api-response");
const catchAsync = require("../utils/catch-async");
const AppError = require("../utils/AppError");
const { fileService } = require("../services");
const { PUBLIC_PURPOSES } = require("../middlewares/upload");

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

// Public serving for content assets — gallery photos, compliance PDFs, Sampark
// issues. These are meant to be seen by anyone visiting the website, so they
// cannot sit behind authenticate.
//
// The purpose check is what keeps that safe: ONLY files uploaded as `image` or
// `document` are served here. A resume has purpose `resume` and is refused,
// even if someone guesses its id. That is the single rule separating public
// content from private applicant data, so it lives in one place.
exports.raw = catchAsync(async (req, res) => {
  const { file, absolutePath } = await fileService.getFileForDownload(req.params.id);

  if (!PUBLIC_PURPOSES.includes(file.purpose)) {
    throw new AppError("This file is not publicly available", StatusCodes.FORBIDDEN);
  }

  // long cache: the id maps to immutable bytes — replacing an image creates a
  // new file row with a new id rather than overwriting this one
  res.set("Cache-Control", "public, max-age=31536000, immutable");
  res.type(file.mimeType);
  res.sendFile(absolutePath);
});
