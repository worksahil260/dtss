const Joi = require("joi");

// The resume form at /careers/apply. The CV itself is handled by multer, not
// Joi — a multipart file never reaches req.body as a value we could validate.

const createApplicationSchema = Joi.object({
  name: Joi.string().trim().min(2).max(120).required(),
  email: Joi.string().email().max(191).required(),
  phone: Joi.string().trim().min(7).max(30).required(),
  position: Joi.string().trim().max(150).required().messages({
    "any.required": "Please select the position you are applying for",
  }),
  experience: Joi.string().trim().max(100).allow("", null),
  location: Joi.string().trim().max(120).allow("", null),
  coverNote: Joi.string().trim().max(5000).allow("", null),
});

const updateApplicationSchema = Joi.object({
  status: Joi.string().valid("new", "shortlisted", "interviewing", "rejected", "hired"),
  adminNotes: Joi.string().max(5000).allow("", null),
}).min(1);

const listApplicationsSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(20),
  status: Joi.string().valid("new", "shortlisted", "interviewing", "rejected", "hired"),
  position: Joi.string().trim().max(150),
  search: Joi.string().trim().max(120).allow(""),
});

module.exports = { createApplicationSchema, updateApplicationSchema, listApplicationsSchema };
