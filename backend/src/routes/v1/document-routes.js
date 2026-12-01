const express = require("express");
const buildContentRoutes = require("./_content-routes");
const { DocumentController } = require("../../controllers");
const { authenticate, authorize, validate, upload } = require("../../middlewares");
const { commonValidation, contentValidation } = require("../../validations");

const router = express.Router();

// ---------- public ----------
// The compliance page wants the entire library in one request, grouped by
// category — not six round trips.
router.get("/all", DocumentController.publicAll);

router.get(
  "/category/:category",
  validate(contentValidation.categoryParamSchema, "params"),
  DocumentController.publicByCategory
);

// ---------- admin: documents inside a group ----------
router.get(
  "/admin/:id/documents",
  authenticate,
  authorize("admin", "editor"),
  validate(commonValidation.idParamSchema, "params"),
  DocumentController.listDocuments
);

router.post(
  "/admin/:id/documents",
  authenticate,
  authorize("admin", "editor"),
  validate(commonValidation.idParamSchema, "params"),
  upload.setPurpose("document"),
  upload.uploadDocument.single("file"),
  upload.handleUploadErrors,
  validate(contentValidation.addDocumentSchema),
  DocumentController.addDocument
);

router.delete(
  "/admin/documents/:documentId",
  authenticate,
  authorize("admin"),
  DocumentController.removeDocument
);

// ---------- group CRUD ----------
// Document groups have no slug, so the builder's public GET /:slug is unused
// here — the two public routes above replace it.
router.use(
  "/",
  buildContentRoutes(DocumentController, {
    createSchema: contentValidation.createGroupSchema,
    updateSchema: contentValidation.updateGroupSchema,
  })
);

module.exports = router;
