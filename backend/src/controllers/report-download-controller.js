const { StatusCodes } = require("http-status-codes");
const ApiRes = require("../utils/api-response");
const catchAsync = require("../utils/catch-async");
const { reportDownloadService } = require("../services");

// ---- public ----
exports.create = catchAsync(async (req, res) => {
  const { download } = await reportDownloadService.createReportDownload(req.body, {
    ip: req.ip,
    userAgent: req.headers["user-agent"],
  });

  // the link comes back in the response so the form can reveal the download
  // immediately — the lead row is recorded either way
  res
    .status(StatusCodes.CREATED)
    .json(new ApiRes(StatusCodes.CREATED, true, "Thank you — your report is ready", { download }));
});

// ---- admin ----
exports.list = catchAsync(async (req, res) => {
  const result = await reportDownloadService.listReportDownloads(req.query);
  res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Report downloads", result));
});

exports.stats = catchAsync(async (req, res) => {
  const stats = await reportDownloadService.getReportStats();
  res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Report download stats", stats));
});
