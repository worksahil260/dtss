const express = require("express");
const router = express.Router();

// ----------------- DECLARE ROUTES -----------------//
const sampleUserRoutes = require("./sample-user-routes");
const authRoutes = require("./auth-routes");
const userRoutes = require("./user-routes");
const enquiryRoutes = require("./enquiry-routes");
const applicationRoutes = require("./application-routes");
const reportDownloadRoutes = require("./report-download-routes");
const fileRoutes = require("./file-routes");
const dashboardRoutes = require("./dashboard-routes");
// ----------------- DECLARE ROUTES -----------------//

// ----------------- ROUTES -----------------//
router.use("/sample", sampleUserRoutes);

// auth
router.use("/auth", authRoutes);
router.use("/users", userRoutes);

// public form capture (each also exposes /admin/* for the panel)
router.use("/enquiries", enquiryRoutes);
router.use("/applications", applicationRoutes);
router.use("/report-downloads", reportDownloadRoutes);

// admin only
router.use("/files", fileRoutes);
router.use("/dashboard", dashboardRoutes);
// ----------------- ROUTES -----------------//

module.exports = router;
