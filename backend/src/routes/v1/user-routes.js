const express = require("express");
const router = express.Router();

const { UserController } = require("../../controllers");
const { authenticate, authorize, validate } = require("../../middlewares");
const { authValidation, commonValidation } = require("../../validations");

// Team management. Nothing public — there is no self-signup for the admin
// panel; accounts are created by an admin.
//
// Everything is authorize("admin"), which super_admin also passes.

router.post("/", authenticate, authorize("admin"), validate(authValidation.createUserSchema), UserController.create);

router.get(
  "/",
  authenticate,
  authorize("admin"),
  validate(commonValidation.paginationSchema, "query"),
  UserController.list
);

router.get(
  "/:id",
  authenticate,
  authorize("admin"),
  validate(commonValidation.idParamSchema, "params"),
  UserController.getOne
);

router.patch(
  "/:id",
  authenticate,
  authorize("admin"),
  validate(commonValidation.idParamSchema, "params"),
  validate(authValidation.updateUserSchema),
  UserController.update
);

// resetting someone else's password is a super_admin action
router.patch(
  "/:id/password",
  authenticate,
  authorize("super_admin"),
  validate(commonValidation.idParamSchema, "params"),
  UserController.resetPassword
);

router.delete(
  "/:id",
  authenticate,
  authorize("super_admin"),
  validate(commonValidation.idParamSchema, "params"),
  UserController.remove
);

module.exports = router;
