const crypto = require("crypto");
const jwt = require("jsonwebtoken");

// loaded here as well as in src/index.js: this module reads its secrets at
// require time, and it can be pulled in before index.js runs dotenv (by a
// seeder, a script, or the middleware chain)
require("dotenv").config();

// TWO TOKENS, DIFFERENT JOBS
//
// access token  — short-lived (15m), sent in the JSON body, held in memory by
//                 the frontend and attached as `Authorization: Bearer ...`.
//                 Verified by signature alone, so no database hit per request.
//
// refresh token — long-lived (7d), sent as an httpOnly cookie the JavaScript
//                 cannot read, so an XSS bug cannot steal it. Its SHA-256 is
//                 stored in refresh_tokens, which is what lets us revoke it.
//
// This split is what src/store/auth/index.js on the frontend already expects:
// it reads `data.accessToken` from the body and POSTs to /auth/refresh with
// `withCredentials: true` and no body.

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET;
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;
const ACCESS_EXPIRES_IN = process.env.JWT_ACCESS_EXPIRES_IN || "15m";
const REFRESH_EXPIRES_IN = process.env.JWT_REFRESH_EXPIRES_IN || "7d";

// fail at boot, not on the first login attempt in production
if (!ACCESS_SECRET || !REFRESH_SECRET) {
  throw new Error(
    "JWT_ACCESS_SECRET and JWT_REFRESH_SECRET must be set in .env — see .env.example"
  );
}

// the payload is readable by anyone holding the token, so it carries an id and
// a role and nothing sensitive
const signAccessToken = (user) =>
  jwt.sign({ sub: user.id, role: user.role, email: user.email }, ACCESS_SECRET, {
    expiresIn: ACCESS_EXPIRES_IN,
  });

// `jti` is essential, not decoration. Without it, two refresh tokens signed for
// the same user within the same second are byte-identical JWTs — identical
// header, payload and signature. Their SHA-256 then collides with the row we
// just revoked during rotation, and the unique index on token_hash rejects the
// insert. A random id per token makes every one distinct.
const signRefreshToken = (user) =>
  jwt.sign({ sub: user.id, type: "refresh", jti: crypto.randomUUID() }, REFRESH_SECRET, {
    expiresIn: REFRESH_EXPIRES_IN,
  });

const verifyAccessToken = (token) => jwt.verify(token, ACCESS_SECRET);
const verifyRefreshToken = (token) => jwt.verify(token, REFRESH_SECRET);

// what goes in the refresh_tokens table. sha-256 is right here (unlike bcrypt
// for passwords): the input is already high-entropy, and we need the lookup to
// be a fast indexed equality check, not a slow deliberate comparison
const hashToken = (token) => crypto.createHash("sha256").update(token).digest("hex");

// turns "7d" into a Date, so expires_at in the table matches the JWT's own exp
const refreshExpiryDate = () => {
  const match = String(REFRESH_EXPIRES_IN).match(/^(\d+)([smhd])$/);
  const multipliers = { s: 1000, m: 60000, h: 3600000, d: 86400000 };
  const ms = match ? Number(match[1]) * multipliers[match[2]] : 7 * 86400000;
  return new Date(Date.now() + ms);
};

// the cookie the browser stores the refresh token in
const refreshCookieOptions = () => ({
  httpOnly: true, // JavaScript cannot read it
  secure: process.env.NODE_ENV === "production", // https only in prod
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  // Scoped to the auth routes so it is not attached to every request. Derived
  // from API_PREFIX, because a hardcoded path silently breaks the refresh flow
  // the moment the API is mounted anywhere other than /api.
  path: `${process.env.API_PREFIX || "/api"}/v1/auth`,
  maxAge: refreshExpiryDate().getTime() - Date.now(),
});

module.exports = {
  signAccessToken,
  signRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
  hashToken,
  refreshExpiryDate,
  refreshCookieOptions,
  REFRESH_COOKIE_NAME: "dtss_refresh_token",
};
