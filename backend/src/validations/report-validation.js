const Joi = require("joi");

// The gated ESG download. The revised content deck specifies exactly three
// fields, so exactly three are accepted.

const createReportDownloadSchema = Joi.object({
  name: Joi.string().trim().min(2).max(120).required(),
  contactNumber: Joi.string().trim().min(7).max(30).required().messages({
    "any.required": "Contact number is required",
  }),
  workEmail: Joi.string().email().max(191).required().messages({
    "string.email": "Please enter a valid work email address",
  }),
  // which report. a key the frontend sends, e.g. "esg-report-fy-2024-25"
  reportKey: Joi.string().trim().max(120).required(),
});

const listReportDownloadsSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(20),
  reportKey: Joi.string().trim().max(120),
  search: Joi.string().trim().max(120).allow(""),
});

module.exports = { createReportDownloadSchema, listReportDownloadsSchema };
