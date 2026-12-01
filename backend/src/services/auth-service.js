const { StatusCodes } = require("http-status-codes");
const AppError = require("../utils/AppError");
const { UserRepo, RefreshTokenRepo } = require("../repositories");
const {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  hashToken,
  refreshExpiryDate,
} = require("../utils/jwt");

const userRepo = new UserRepo();
const refreshTokenRepo = new RefreshTokenRepo();

// SERVICES hold the rules. They never touch req or res — that is the
// controller's job — and they never write SQL — that is the repository's.
// When a rule is broken they throw an AppError with the right status, and the
// global error handler turns it into the ApiRes shape.

// Issues the pair and records the refresh token so it can be revoked later.
const issueTokens = async (user, { userAgent, ip } = {}) => {
  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);

  await refreshTokenRepo.create({
    userId: user.id,
    // the hash, never the token — a leaked table cannot be replayed as logins
    tokenHash: hashToken(refreshToken),
    expiresAt: refreshExpiryDate(),
    userAgent: userAgent ? String(userAgent).slice(0, 255) : null,
    ip,
  });

  return { accessToken, refreshToken };
};

const login = async ({ email, password }, context = {}) => {
  const user = await userRepo.findByEmail(email);

  // One message for "no such user" and for "wrong password". Saying which is
  // wrong tells an attacker whether an email is registered, which is how
  // account lists get harvested.
  const invalid = new AppError("Invalid email or password", StatusCodes.UNAUTHORIZED);

  if (!user) throw invalid;
  if (!(await user.verifyPassword(password))) throw invalid;

  if (!user.isActive) {
    throw new AppError("This account has been deactivated", StatusCodes.FORBIDDEN);
  }

  await userRepo.touchLastLogin(user.id);

  const tokens = await issueTokens(user, context);

  // the shape the frontend's auth store expects: { user, accessToken }
  return { user, ...tokens };
};

// Called by the frontend's axios interceptor when a request returns 401.
const refresh = async (refreshToken, context = {}) => {
  if (!refreshToken) {
    throw new AppError("Refresh token missing", StatusCodes.UNAUTHORIZED);
  }

  let payload;
  try {
    payload = verifyRefreshToken(refreshToken);
  } catch {
    throw new AppError("Invalid or expired refresh token", StatusCodes.UNAUTHORIZED);
  }

  // Signature alone is not enough — the row proves it has not been revoked.
  // This is the whole reason refresh_tokens exists.
  const stored = await refreshTokenRepo.findActiveByHash(hashToken(refreshToken));

  if (!stored) {
    throw new AppError("Refresh token is no longer valid", StatusCodes.UNAUTHORIZED);
  }

  const user = await userRepo.get(payload.sub);

  if (!user || !user.isActive) {
    throw new AppError("Account is no longer active", StatusCodes.UNAUTHORIZED);
  }

  // ROTATION: burn the token we just used and issue a fresh pair. If a token is
  // ever stolen and used, the legitimate user's next refresh fails and the
  // theft surfaces instead of going unnoticed for a week.
  await refreshTokenRepo.revokeByHash(stored.tokenHash);

  const tokens = await issueTokens(user, context);

  return { user, ...tokens };
};

const logout = async (refreshToken) => {
  // No error if the token is already gone — logging out twice is not a failure,
  // and the caller's cookie gets cleared either way.
  if (refreshToken) {
    await refreshTokenRepo.revokeByHash(hashToken(refreshToken));
  }
  return true;
};

const logoutAllDevices = async (userId) => {
  await refreshTokenRepo.revokeAllForUser(userId);
  return true;
};

// `req.user` is already the row, but this re-reads it so the admin panel always
// shows current values after a role change
const getProfile = async (userId) => {
  const user = await userRepo.get(userId);
  if (!user) throw new AppError("User not found", StatusCodes.NOT_FOUND);
  return user;
};

const changePassword = async (userId, { currentPassword, newPassword }) => {
  const user = await userRepo.get(userId);
  if (!user) throw new AppError("User not found", StatusCodes.NOT_FOUND);

  if (!(await user.verifyPassword(currentPassword))) {
    throw new AppError("Current password is incorrect", StatusCodes.UNAUTHORIZED);
  }

  // the virtual `password` field triggers the hashing hook on the model
  user.password = newPassword;
  await user.save();

  // Every existing session is now suspect — if the password was changed because
  // it leaked, leaving old refresh tokens alive defeats the point.
  await refreshTokenRepo.revokeAllForUser(userId);

  return true;
};

module.exports = {
  login,
  refresh,
  logout,
  logoutAllDevices,
  getProfile,
  changePassword,
};
