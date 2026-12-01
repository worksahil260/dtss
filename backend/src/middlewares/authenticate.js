const { StatusCodes } = require("http-status-codes");
const AppError = require("../utils/AppError");
const catchAsync = require("../utils/catch-async");
const { verifyAccessToken } = require("../utils/jwt");
const { UserRepo } = require("../repositories");

const userRepo = new UserRepo();

// Proves WHO is calling. Put this on every route that is not public.
//
// It reads the Bearer token the frontend's axios interceptor attaches
// (src/api/index.js), verifies the signature, and hangs the user on req.user
// so controllers and services can use it.
//
// It deliberately returns 401 — never 403 — for every failure. The axios
// response interceptor on the frontend watches for 401 and silently calls
// /auth/refresh, so getting this status right is what makes the token refresh
// flow work end to end.
const authenticate = catchAsync(async (req, res, next) => {
  const header = req.headers.authorization || "";

  if (!header.startsWith("Bearer ")) {
    throw new AppError("Authentication required", StatusCodes.UNAUTHORIZED);
  }

  const token = header.slice(7).trim();

  let payload;
  try {
    payload = verifyAccessToken(token);
  } catch (error) {
    // expired vs malformed are different causes but the same answer to the
    // caller: get a new access token
    const message =
      error.name === "TokenExpiredError" ? "Access token expired" : "Invalid access token";
    throw new AppError(message, StatusCodes.UNAUTHORIZED);
  }

  // The token may be valid while the account behind it is gone or disabled.
  // Checking the row costs one indexed lookup and means deactivating a user
  // takes effect immediately rather than when their token happens to expire.
  const user = await userRepo.get(payload.sub);

  if (!user || !user.isActive) {
    throw new AppError("Account is no longer active", StatusCodes.UNAUTHORIZED);
  }

  req.user = user;
  next();
});

module.exports = authenticate;
