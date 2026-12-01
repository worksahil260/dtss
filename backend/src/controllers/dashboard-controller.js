const { StatusCodes } = require("http-status-codes");
const ApiRes = require("../utils/api-response");
const catchAsync = require("../utils/catch-async");
const { enquiryService, applicationService, reportDownloadService } = require("../services");

// One call that fills the admin landing page, instead of the panel firing three
// requests and stitching them together.
exports.summary = catchAsync(async (req, res) => {
  const [enquiries, applications, reports] = await Promise.all([
    enquiryService.getEnquiryStats(),
    applicationService.getApplicationStats(),
    reportDownloadService.getReportStats(),
  ]);

  res
    .status(StatusCodes.OK)
    .json(new ApiRes(StatusCodes.OK, true, "Dashboard summary", { enquiries, applications, reports }));
});
