const { StatusCodes } = require("http-status-codes");
const ApiRes = require("../utils/api-response");
const catchAsync = require("../utils/catch-async");
const { applicationService } = require("../services");

// ---- public ----
exports.create = catchAsync(async (req, res) => {
  // multer puts the CV on req.file and the text fields on req.body
  const application = await applicationService.createApplication(req.body, req.file, {
    ip: req.ip,
  });

  res.status(StatusCodes.CREATED).json(
    new ApiRes(StatusCodes.CREATED, true, "Application received — our talent team will review it", {
      id: application.id,
      resumeAttached: Boolean(application.resumeFileId),
    })
  );
});

// ---- admin ----
exports.list = catchAsync(async (req, res) => {
  const result = await applicationService.listApplications(req.query);
  res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Applications", result));
});

exports.getOne = catchAsync(async (req, res) => {
  const application = await applicationService.getApplication(req.params.id);
  res
    .status(StatusCodes.OK)
    .json(new ApiRes(StatusCodes.OK, true, "Application", { application }));
});

exports.update = catchAsync(async (req, res) => {
  const application = await applicationService.updateApplication(req.params.id, req.body);
  res
    .status(StatusCodes.OK)
    .json(new ApiRes(StatusCodes.OK, true, "Application updated", { application }));
});

exports.remove = catchAsync(async (req, res) => {
  await applicationService.deleteApplication(req.params.id);
  res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Application deleted", null));
});

exports.stats = catchAsync(async (req, res) => {
  const stats = await applicationService.getApplicationStats();
  res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Application stats", stats));
});
