const { StatusCodes } = require("http-status-codes");
const AppError = require("../utils/AppError");
const { errorjoiFromat } = require("../utils/joi-error-clean-format");

// Rejects bad input BEFORE it reaches a controller, so services can assume the
// shape of their input and stop re-checking it.
//
// Validating here rather than in the service also means the error message is
// about the request ("Email must be a valid email address"), not about an
// internal rule.
//
//   router.post("/", validate(createEnquirySchema), ctrl.create)
//
// `property` picks what to check: "body" (default), "query" or "params".
const validate =
  (schema, property = "body") =>
  (req, res, next) => {
    const { error, value } = schema.validate(req[property], {
      abortEarly: false, // report every problem at once, not one per round trip
      stripUnknown: true, // drop fields nobody asked for — stops a caller
      // setting `role: "super_admin"` on a signup payload
      convert: true, // "2" -> 2 for query params
    });

    if (error) {
      // errorjoiFromat was already in utils; it turns joi's quoted messages
      // into a single readable sentence
      return next(new AppError(errorjoiFromat(error), StatusCodes.BAD_REQUEST));
    }

    // write the cleaned value back, so the controller receives the stripped,
    // type-converted version rather than the raw input
    req[property] = value;
    next();
  };

module.exports = validate;
