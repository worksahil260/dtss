const Joi = require("joi");

// Joi schemas describe what a REQUEST may contain. The model validates what the
// DATABASE will accept. They overlap deliberately — this layer rejects nonsense
// early with a readable message, the model is the last line of defence.
//
// Note what is absent from registerSchema: `role`. Combined with
// stripUnknown in the validate middleware, a caller cannot post
// { role: "super_admin" } and promote themselves. Role is set by an admin
// through a separate endpoint.

const email = Joi.string().email().max(191).required().messages({
  "string.email": "Email must be a valid email address",
  "any.required": "Email is required",
});

const password = Joi.string().min(8).max(72).required().messages({
  "string.min": "Password must be at least 8 characters",
  // bcrypt silently ignores anything past 72 bytes, so a longer password is a
  // false sense of security
  "string.max": "Password must be at most 72 characters",
  "any.required": "Password is required",
});

const loginSchema = Joi.object({
  email,
  password: Joi.string().required().messages({ "any.required": "Password is required" }),
});

const registerSchema = Joi.object({
  name: Joi.string().trim().min(2).max(120).required(),
  email,
  password,
});

const changePasswordSchema = Joi.object({
  currentPassword: Joi.string().required(),
  newPassword: password,
});

// admin-only: creating a team member, where role IS allowed
const createUserSchema = Joi.object({
  name: Joi.string().trim().min(2).max(120).required(),
  email,
  password,
  role: Joi.string().valid("super_admin", "admin", "editor").default("editor"),
});

const updateUserSchema = Joi.object({
  name: Joi.string().trim().min(2).max(120),
  role: Joi.string().valid("super_admin", "admin", "editor"),
  isActive: Joi.boolean(),
}).min(1); // reject an empty PATCH rather than doing nothing silently

module.exports = {
  loginSchema,
  registerSchema,
  changePasswordSchema,
  createUserSchema,
  updateUserSchema,
};
