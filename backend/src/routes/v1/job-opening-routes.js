const express = require("express");
const buildContentRoutes = require("./_content-routes");
const { JobOpeningController } = require("../../controllers");
const { contentValidation } = require("../../validations");

const router = express.Router();

// Registered BEFORE the generic routes. Express matches in registration order,
// and the builder ends with GET /:slug — so anything mounted after it would be
// matched as a slug and 404 as "Job opening not found".
router.get("/open-positions", JobOpeningController.openPositions);

router.use(
  "/",
  buildContentRoutes(JobOpeningController, {
    createSchema: contentValidation.createJobOpeningSchema,
    updateSchema: contentValidation.updateJobOpeningSchema,
  })
);

module.exports = router;
