const express = require("express");
const router = express.Router();

const { DashboardController } = require("../../controllers");
const { authenticate, authorize } = require("../../middlewares");

router.get("/summary", authenticate, authorize("admin", "editor"), DashboardController.summary);

module.exports = router;
