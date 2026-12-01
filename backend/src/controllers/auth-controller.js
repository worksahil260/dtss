const { StatusCodes } = require("http-status-codes");
const ApiRes = require("../utils/api-response");
const catchAsync = require("../utils/catch-async");
const { authService } = require("../services");
const { refreshCookieOptions, REFRESH_COOKIE_NAME } = require("../utils/jwt");

// CONTROLLERS shape the response and nothing else. No rules, no queries.
// catchAsync forwards any thrown AppError to the global handler, so there is
// not a single try/catch in this file.

// the request context every auth action records, for the sessions list
const context = (req) => ({
  userAgent: req.headers["user-agent"],
  ip: req.ip,
});

exports.login = catchAsync(async (req, res) => {
  const { user, accessToken, refreshToken } = await authService.login(req.body, context(req));

  // The refresh token goes in an httpOnly cookie and is NOT in the body. The
  // frontend never needs to read it — the browser attaches it automatically on
  // the /auth/refresh call. Keeping it out of JavaScript's reach is what makes
  // an XSS bug unable to steal a long-lived session.
  res.cookie(REFRESH_COOKIE_NAME, refreshToken, refreshCookieOptions());

  // `{ user, accessToken }` is exactly what src/store/auth/index.js reads from
  // response.data.data — do not reshape this without changing the frontend.
  res
    .status(StatusCodes.OK)
    .json(new ApiRes(StatusCodes.OK, true, "Logged in successfully", { user, accessToken }));
});

exports.refresh = catchAsync(async (req, res) => {
  const token = req.cookies?.[REFRESH_COOKIE_NAME];

  const { user, accessToken, refreshToken } = await authService.refresh(token, context(req));

  // rotation: the old cookie is replaced with the new token
  res.cookie(REFRESH_COOKIE_NAME, refreshToken, refreshCookieOptions());

  res
    .status(StatusCodes.OK)
    .json(new ApiRes(StatusCodes.OK, true, "Token refreshed", { user, accessToken }));
});

exports.logout = catchAsync(async (req, res) => {
  await authService.logout(req.cookies?.[REFRESH_COOKIE_NAME]);

  // clearCookie must be given the same path the cookie was set with, or the
  // browser keeps it
  res.clearCookie(REFRESH_COOKIE_NAME, { ...refreshCookieOptions(), maxAge: undefined });

  res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Logged out", null));
});

exports.logoutAll = catchAsync(async (req, res) => {
  await authService.logoutAllDevices(req.user.id);
  res.clearCookie(REFRESH_COOKIE_NAME, { ...refreshCookieOptions(), maxAge: undefined });

  res
    .status(StatusCodes.OK)
    .json(new ApiRes(StatusCodes.OK, true, "Logged out of all devices", null));
});

exports.me = catchAsync(async (req, res) => {
  const user = await authService.getProfile(req.user.id);
  res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Current user", { user }));
});

exports.changePassword = catchAsync(async (req, res) => {
  await authService.changePassword(req.user.id, req.body);

  // every session was revoked, so the cookie we hold is dead
  res.clearCookie(REFRESH_COOKIE_NAME, { ...refreshCookieOptions(), maxAge: undefined });

  res
    .status(StatusCodes.OK)
    .json(
      new ApiRes(StatusCodes.OK, true, "Password changed — please log in again", null)
    );
});
