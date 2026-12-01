const Joi = require("joi");

// Mirrors contactSection.form.fields in the frontend's src/config/home-data.js.
// If a field is added there, it is added here.

const createEnquirySchema = Joi.object({
  name: Joi.string().trim().min(2).max(120).required().messages({
    "any.required": "Name is required",
  }),
  email: Joi.string().email().max(191).required().messages({
    "string.email": "Email must be a valid email address",
  }),
  // deliberately loose: Indian landline, mobile, with or without +91, with
  // spaces or dashes. A strict pattern rejects real numbers and loses leads.
  phone: Joi.string().trim().min(7).max(30).required().messages({
    "any.required": "Phone number is required",
  }),
  company: Joi.string().trim().max(150).allow("", null),
  sector: Joi.string().trim().max(80).allow("", null),
  city: Joi.string().trim().max(100).allow("", null),
  message: Joi.string().trim().max(5000).allow("", null),
  sourcePage: Joi.string().trim().max(255).allow("", null),
});

// admin side
const updateEnquirySchema = Joi.object({
  status: Joi.string().valid("new", "contacted", "qualified", "closed", "spam"),
  assignedTo: Joi.number().integer().positive().allow(null),
  adminNotes: Joi.string().max(5000).allow("", null),
}).min(1);

// query string for the admin list. `convert: true` in the validate middleware
// turns ?page=2 into a number, so the repo receives real integers
const listEnquiriesSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(20),
  status: Joi.string().valid("new", "contacted", "qualified", "closed", "spam"),
  assignedTo: Joi.number().integer().positive(),
  search: Joi.string().trim().max(120).allow(""),
});

module.exports = { createEnquirySchema, updateEnquirySchema, listEnquiriesSchema };
