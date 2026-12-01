const { StatusCodes } = require("http-status-codes");
const ApiRes = require("../utils/api-response");
const catchAsync = require("../utils/catch-async");
const { enquiryService } = require("../services");

// ---- public ----
exports.create = catchAsync(async (req, res) => {
  const enquiry = await enquiryService.createEnquiry(req.body, {
    ip: req.ip,
    userAgent: req.headers["user-agent"],
  });

  // The visitor gets back only an id and a thank-you. Echoing the whole row
  // would leak the internal status and admin fields to anyone who submits.
  res.status(StatusCodes.CREATED).json(
    new ApiRes(StatusCodes.CREATED, true, "Thank you — we will be in touch within one working day", {
      id: enquiry.id,
    })
  );
});

// ---- admin ----
exports.list = catchAsync(async (req, res) => {
  const result = await enquiryService.listEnquiries(req.query);
  res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Enquiries", result));
});

exports.getOne = catchAsync(async (req, res) => {
  const enquiry = await enquiryService.getEnquiry(req.params.id);
  res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Enquiry", { enquiry }));
});

exports.update = catchAsync(async (req, res) => {
  const enquiry = await enquiryService.updateEnquiry(req.params.id, req.body);
  res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Enquiry updated", { enquiry }));
});

exports.remove = catchAsync(async (req, res) => {
  await enquiryService.deleteEnquiry(req.params.id);
  res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Enquiry deleted", null));
});

exports.stats = catchAsync(async (req, res) => {
  const stats = await enquiryService.getEnquiryStats();
  res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Enquiry stats", stats));
});
