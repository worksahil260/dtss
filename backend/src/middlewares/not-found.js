const { StatusCodes } = require("http-status-codes");
const AppError = require("../utils/AppError");

// Registered after all routes. Without it, a request to an unknown path falls
// through express and returns its default HTML error page — which breaks the
// frontend, since axios expects JSON for every response.
const notFound = (req, res, next) => {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, StatusCodes.NOT_FOUND));
};

module.exports = notFound;
