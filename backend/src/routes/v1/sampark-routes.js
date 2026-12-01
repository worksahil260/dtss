const buildContentRoutes = require("./_content-routes");
const { SamparkController } = require("../../controllers");
const { contentValidation } = require("../../validations");

module.exports = buildContentRoutes(SamparkController, {
  createSchema: contentValidation.createSamparkSchema,
  updateSchema: contentValidation.updateSamparkSchema,
});
