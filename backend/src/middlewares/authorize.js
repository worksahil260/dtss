const { StatusCodes } = require("http-status-codes");
const AppError = require("../utils/AppError");

// Proves WHAT the caller may do. Always runs after authenticate:
//
//   router.delete("/:id", authenticate, authorize("super_admin"), ctrl.remove)
//
// 403 not 401 — the caller is known, they simply are not allowed. Returning
// 401 here would make the frontend try to refresh a perfectly good token in a
// loop.
const authorize =
  (...allowedRoles) =>
  (req, res, next) => {
    if (!req.user) {
      return next(new AppError("Authentication required", StatusCodes.UNAUTHORIZED));
    }

    // super_admin is never locked out of anything, so adding a new role to the
    // system cannot accidentally leave nobody able to administer it
    if (req.user.role === "super_admin") return next();

    if (!allowedRoles.includes(req.user.role)) {
      return next(
        new AppError("You do not have permission to perform this action", StatusCodes.FORBIDDEN)
      );
    }

    next();
  };

module.exports = authorize;
