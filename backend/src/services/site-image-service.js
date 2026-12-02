const { StatusCodes } = require("http-status-codes");
const AppError = require("../utils/AppError");
const { SiteImageRepo } = require("../repositories");
const fileService = require("./file-service");

const repo = new SiteImageRepo();

const getPublicMap = async () => repo.publicMap();

const listGrouped = async () => repo.listGrouped();

const getOne = async (id) => {
  const image = await repo.get(id);
  if (!image) throw new AppError("Image slot not found", StatusCodes.NOT_FOUND);
  return image;
};

// Setting an override. Either an uploaded file or a URL — one of the two must
// be present, or there is nothing to override with.
const setOverride = async (id, { multerFile, imageUrl, altText }, actingUserId) => {
  const image = await getOne(id);

  let fileId = image.fileId;

  if (multerFile) {
    const file = await fileService.saveUploadedFile(multerFile, {
      purpose: "image",
      uploadedBy: actingUserId,
    });
    fileId = file.id;

    // the previous upload is now unreferenced; remove it so the uploads folder
    // does not grow by one file every time an image is swapped
    if (image.fileId) await fileService.deleteFile(image.fileId).catch(() => {});
  }

  if (!multerFile && !imageUrl && !image.fileId && !image.imageUrl) {
    throw new AppError("Provide an image file or an image URL", StatusCodes.BAD_REQUEST);
  }

  await repo.update(id, {
    fileId: multerFile ? fileId : image.fileId,
    imageUrl: imageUrl !== undefined ? imageUrl || null : image.imageUrl,
    altText: altText !== undefined ? altText : image.altText,
    updatedBy: actingUserId,
  });

  return getOne(id);
};

// Clears the override, so the page falls back to the default shipped in the
// frontend config. This is the undo button for "I replaced the wrong image".
const clearOverride = async (id) => {
  const image = await getOne(id);

  if (image.fileId) await fileService.deleteFile(image.fileId).catch(() => {});

  await repo.update(id, { fileId: null, imageUrl: null });
  return getOne(id);
};

// The frontend reports which image slots it has, so the admin list is built
// from the live site rather than a hand-maintained list that drifts.
const syncSlots = async (slots = []) => {
  const results = await Promise.all(slots.map((slot) => repo.upsertSlot(slot)));
  return { synced: results.length };
};

module.exports = { getPublicMap, listGrouped, getOne, setOverride, clearOverride, syncSlots };
