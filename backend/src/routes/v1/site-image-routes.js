const express = require("express");
const router = express.Router();

const { SiteImageController } = require("../../controllers");
const { authenticate, authorize, validate, upload } = require("../../middlewares");
const { commonValidation } = require("../../validations");

// ---------- public ----------
// every override, as one { key: url } map
router.get("/", SiteImageController.publicMap);

// ---------- admin ----------
router.get("/admin", authenticate, authorize("admin", "editor"), SiteImageController.list);

// registers the slots the frontend declares, so the admin list builds itself
router.post("/admin/sync", authenticate, authorize("admin"), SiteImageController.sync);

router.patch(
  "/admin/:id",
  authenticate,
  authorize("admin", "editor"),
  validate(commonValidation.idParamSchema, "params"),
  upload.setPurpose("image"),
  upload.uploadImage.single("image"),
  upload.handleUploadErrors,
  SiteImageController.setOverride
);

router.delete(
  "/admin/:id",
  authenticate,
  authorize("admin", "editor"),
  validate(commonValidation.idParamSchema, "params"),
  SiteImageController.clearOverride
);

module.exports = router;
