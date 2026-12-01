const express = require("express");
const router = express.Router();

const { FileController } = require("../../controllers");
const { authenticate, authorize, validate } = require("../../middlewares");
const { commonValidation } = require("../../validations");

// PUBLIC: content assets only (purpose = image | document). The controller
// refuses anything else, so a resume cannot be fetched by guessing an id.
router.get(
  "/:id/raw",
  validate(commonValidation.idParamSchema, "params"),
  FileController.raw
);

// Everything below is authenticated. Uploaded files are NOT served as static
// assets — a CV behind a guessable URL would be a privacy breach — so the only
// way to read one is through this endpoint, which checks the caller first.
router.get(
  "/:id/download",
  authenticate,
  authorize("admin", "editor"),
  validate(commonValidation.idParamSchema, "params"),
  FileController.download
);

router.delete(
  "/:id",
  authenticate,
  authorize("admin"),
  validate(commonValidation.idParamSchema, "params"),
  FileController.remove
);

module.exports = router;
