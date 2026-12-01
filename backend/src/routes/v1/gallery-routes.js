const express = require("express");
const buildContentRoutes = require("./_content-routes");
const { GalleryController } = require("../../controllers");
const { authenticate, authorize, validate, upload } = require("../../middlewares");
const { commonValidation, contentValidation } = require("../../validations");

const router = express.Router();

// ---------- images inside an album (admin) ----------
// Registered before the generic routes so these specific paths are matched
// ahead of the builder's GET /:slug.
router.get(
  "/admin/:id/images",
  authenticate,
  authorize("admin", "editor"),
  validate(commonValidation.idParamSchema, "params"),
  GalleryController.listImages
);

// multer first: a multipart body is empty until it has been parsed
router.post(
  "/admin/:id/images",
  authenticate,
  authorize("admin", "editor"),
  validate(commonValidation.idParamSchema, "params"),
  upload.setPurpose("image"),
  upload.uploadImage.single("image"),
  upload.handleUploadErrors,
  validate(contentValidation.addImageSchema),
  GalleryController.addImage
);

router.patch(
  "/admin/:id/images/reorder",
  authenticate,
  authorize("admin", "editor"),
  validate(commonValidation.idParamSchema, "params"),
  validate(contentValidation.reorderSchema),
  GalleryController.reorderImages
);

router.patch(
  "/admin/images/:imageId",
  authenticate,
  authorize("admin", "editor"),
  validate(contentValidation.updateImageSchema),
  GalleryController.updateImage
);

router.delete(
  "/admin/images/:imageId",
  authenticate,
  authorize("admin", "editor"),
  GalleryController.removeImage
);

// ---------- album CRUD + public ----------
router.use(
  "/",
  buildContentRoutes(GalleryController, {
    createSchema: contentValidation.createAlbumSchema,
    updateSchema: contentValidation.updateAlbumSchema,
  })
);

module.exports = router;
