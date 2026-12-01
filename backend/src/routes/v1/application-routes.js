const express = require("express");
const router = express.Router();

const { ApplicationController } = require("../../controllers");
const { authenticate, authorize, validate, upload } = require("../../middlewares");
const { applicationValidation, commonValidation } = require("../../validations");

// ---------- public: the resume form ----------
//
// The order here is specific: multer must run BEFORE validate. A
// multipart/form-data body is an empty object until multer has parsed it, so
// validating first would reject every submission as missing its fields.
router.post(
  "/",
  upload.setPurpose("resume"),
  upload.uploadResume.single("resume"),
  upload.handleUploadErrors,
  validate(applicationValidation.createApplicationSchema),
  ApplicationController.create
);

// ---------- admin ----------
router.get("/admin/stats", authenticate, authorize("admin"), ApplicationController.stats);

router.get(
  "/admin",
  authenticate,
  authorize("admin", "editor"),
  validate(applicationValidation.listApplicationsSchema, "query"),
  ApplicationController.list
);

router.get(
  "/admin/:id",
  authenticate,
  authorize("admin", "editor"),
  validate(commonValidation.idParamSchema, "params"),
  ApplicationController.getOne
);

router.patch(
  "/admin/:id",
  authenticate,
  authorize("admin", "editor"),
  validate(commonValidation.idParamSchema, "params"),
  validate(applicationValidation.updateApplicationSchema),
  ApplicationController.update
);

// also deletes the stored CV — admin only
router.delete(
  "/admin/:id",
  authenticate,
  authorize("admin"),
  validate(commonValidation.idParamSchema, "params"),
  ApplicationController.remove
);

module.exports = router;
