const express = require("express");
const router = express.Router();

const { ReportDownloadController } = require("../../controllers");
const { authenticate, authorize, validate } = require("../../middlewares");
const { reportValidation } = require("../../validations");

// ---------- public: the gated ESG download ----------
router.post(
  "/",
  validate(reportValidation.createReportDownloadSchema),
  ReportDownloadController.create
);

// ---------- admin ----------
router.get("/admin/stats", authenticate, authorize("admin"), ReportDownloadController.stats);

router.get(
  "/admin",
  authenticate,
  authorize("admin", "editor"),
  validate(reportValidation.listReportDownloadsSchema, "query"),
  ReportDownloadController.list
);

module.exports = router;
