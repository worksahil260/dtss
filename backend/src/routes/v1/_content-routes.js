const express = require("express");
const { authenticate, authorize, validate } = require("../../middlewares");
const { commonValidation, contentValidation } = require("../../validations");

// Builds the route table every content type shares.
//
//   PUBLIC  GET /            published only, paginated
//           GET /:slug       published only
//
//   ADMIN   GET    /admin            everything, including drafts
//           POST   /admin            create
//           GET    /admin/:id
//           PATCH  /admin/:id
//           PATCH  /admin/:id/publish
//           PATCH  /admin/:id/unpublish
//           DELETE /admin/:id        soft delete
//           PATCH  /admin/:id/restore
//
// Route ORDER matters: /admin must be registered before /:slug, or express
// matches "admin" as a slug and every admin request 404s.
//
// Roles: editor may write content, admin may delete it. Deleting is the only
// destructive action here, and soft delete makes it recoverable anyway — but a
// restore screen is easier than explaining a missing page.
const buildContentRoutes = (controller, { createSchema, updateSchema, publicListSchema }) => {
  const router = express.Router();

  // ---------- admin (registered first) ----------
  router.get(
    "/admin",
    authenticate,
    authorize("admin", "editor"),
    validate(contentValidation.adminListSchema, "query"),
    controller.list
  );

  router.post(
    "/admin",
    authenticate,
    authorize("admin", "editor"),
    validate(createSchema),
    controller.create
  );

  router.get(
    "/admin/:id",
    authenticate,
    authorize("admin", "editor"),
    validate(commonValidation.idParamSchema, "params"),
    controller.getOne
  );

  router.patch(
    "/admin/:id",
    authenticate,
    authorize("admin", "editor"),
    validate(commonValidation.idParamSchema, "params"),
    validate(updateSchema),
    controller.update
  );

  router.patch(
    "/admin/:id/publish",
    authenticate,
    authorize("admin", "editor"),
    validate(commonValidation.idParamSchema, "params"),
    controller.publish
  );

  router.patch(
    "/admin/:id/unpublish",
    authenticate,
    authorize("admin", "editor"),
    validate(commonValidation.idParamSchema, "params"),
    controller.unpublish
  );

  router.patch(
    "/admin/:id/restore",
    authenticate,
    authorize("admin"),
    validate(commonValidation.idParamSchema, "params"),
    controller.restore
  );

  router.delete(
    "/admin/:id",
    authenticate,
    authorize("admin"),
    validate(commonValidation.idParamSchema, "params"),
    controller.remove
  );

  // ---------- public ----------
  router.get(
    "/",
    validate(publicListSchema || contentValidation.publicListSchema, "query"),
    controller.publicList
  );

  router.get(
    "/:slug",
    validate(contentValidation.slugParamSchema, "params"),
    controller.publicDetail
  );

  return router;
};

module.exports = buildContentRoutes;
