const Joi = require("joi");

// shared across modules so "is :id a positive integer" is written once
const idParamSchema = Joi.object({
  id: Joi.number().integer().positive().required().messages({
    "number.base": "Invalid id",
  }),
});

const paginationSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(20),
  search: Joi.string().trim().max(120).allow(""),
});

module.exports = { idParamSchema, paginationSchema };
