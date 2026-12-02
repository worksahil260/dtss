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

// phase 2 — content
const blogRoutes = require("./blog-routes");
const caseStudyRoutes = require("./case-study-routes");
const jobOpeningRoutes = require("./job-opening-routes");
const galleryRoutes = require("./gallery-routes");
const samparkRoutes = require("./sampark-routes");
const documentRoutes = require("./document-routes");
const siteImageRoutes = require("./site-image-routes");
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

// content: each exposes public reads at / and /:slug, plus /admin/* for the panel
router.use("/blogs", blogRoutes);
router.use("/case-studies", caseStudyRoutes);
router.use("/job-openings", jobOpeningRoutes);
router.use("/gallery", galleryRoutes);
router.use("/sampark", samparkRoutes);
router.use("/documents", documentRoutes);
router.use("/site-images", siteImageRoutes);
// ----------------- ROUTES -----------------//

module.exports = router;
