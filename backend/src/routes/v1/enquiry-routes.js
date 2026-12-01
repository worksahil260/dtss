const express = require("express");
const router = express.Router();

const { EnquiryController } = require("../../controllers");
const { authenticate, authorize, validate } = require("../../middlewares");
const { enquiryValidation, commonValidation } = require("../../validations");

// ---------- public: the contact form ----------
router.post("/", validate(enquiryValidation.createEnquirySchema), EnquiryController.create);

// ---------- admin ----------
// authenticate proves who; authorize proves they may. super_admin always passes.
router.get(
  "/admin/stats",
  authenticate,
  authorize("admin"),
  EnquiryController.stats
);

router.get(
  "/admin",
  authenticate,
  authorize("admin", "editor"),
  validate(enquiryValidation.listEnquiriesSchema, "query"),
  EnquiryController.list
);

router.get(
  "/admin/:id",
  authenticate,
  authorize("admin", "editor"),
  validate(commonValidation.idParamSchema, "params"),
  EnquiryController.getOne
);

router.patch(
  "/admin/:id",
  authenticate,
  authorize("admin", "editor"),
  validate(commonValidation.idParamSchema, "params"),
  validate(enquiryValidation.updateEnquirySchema),
  EnquiryController.update
);

// deleting a lead is destructive and audit-relevant, so it is admin-only
router.delete(
  "/admin/:id",
  authenticate,
  authorize("admin"),
  validate(commonValidation.idParamSchema, "params"),
  EnquiryController.remove
);

module.exports = router;
