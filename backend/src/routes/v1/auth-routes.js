const express = require("express");
const router = express.Router();

const { AuthController } = require("../../controllers");
const { authenticate, validate } = require("../../middlewares");
const { Limiter, authValidation } = require("../../validations");

// ROUTES declare the path and the middleware chain. No logic here — if you find
// yourself writing an `if` in this file, it belongs in a service.
//
// Chain order matters and is always:
//   rate limiter -> validate -> authenticate -> authorize -> controller
// Validation before authentication means a malformed request is rejected
// cheaply, without a database lookup for the user.

// ---------- public ----------

// loginLimiter, not the global apiLimiter: 5 attempts a minute, so a stolen
// email cannot be brute-forced for a password
router.post("/login", Limiter.loginLimiter, validate(authValidation.loginSchema), AuthController.login);

// reads the httpOnly cookie, so there is no body to validate
router.post("/refresh", AuthController.refresh);

router.post("/logout", AuthController.logout);

// ---------- authenticated ----------
router.get("/me", authenticate, AuthController.me);

router.post("/logout-all", authenticate, AuthController.logoutAll);

router.patch(
  "/change-password",
  authenticate,
  validate(authValidation.changePasswordSchema),
  AuthController.changePassword
);

module.exports = router;
