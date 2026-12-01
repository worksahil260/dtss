const buildContentRoutes = require("./_content-routes");
const { BlogController } = require("../../controllers");
const { contentValidation } = require("../../validations");

module.exports = buildContentRoutes(BlogController, {
  createSchema: contentValidation.createBlogSchema,
  updateSchema: contentValidation.updateBlogSchema,
});
