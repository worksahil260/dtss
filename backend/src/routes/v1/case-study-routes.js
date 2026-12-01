const buildContentRoutes = require("./_content-routes");
const { CaseStudyController } = require("../../controllers");
const { contentValidation } = require("../../validations");

module.exports = buildContentRoutes(CaseStudyController, {
  createSchema: contentValidation.createCaseStudySchema,
  updateSchema: contentValidation.updateCaseStudySchema,
});
