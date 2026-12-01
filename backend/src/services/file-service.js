const fs = require("fs");
const path = require("path");
const { StatusCodes } = require("http-status-codes");
const AppError = require("../utils/AppError");
const { FileRepo } = require("../repositories");
const { UPLOAD_ROOT } = require("../middlewares/upload");

const fileRepo = new FileRepo();

// Multer has already written the file to disk by the time this runs. This
// service's job is to record it, and to clean up the orphan if recording fails.

const saveUploadedFile = async (multerFile, { purpose = "other", uploadedBy = null } = {}) => {
  if (!multerFile) {
    throw new AppError("No file was uploaded", StatusCodes.BAD_REQUEST);
  }

  try {
    return await fileRepo.create({
      originalName: multerFile.originalname,
      storedName: multerFile.filename,
      mimeType: multerFile.mimetype,
      sizeBytes: multerFile.size,
      // relative to UPLOAD_ROOT, so moving the uploads folder (or switching to
      // S3) does not invalidate every row
      storagePath: path.relative(UPLOAD_ROOT, multerFile.path),
      purpose,
      uploadedBy,
    });
  } catch (error) {
    // the row failed, so the file on disk is now an orphan nothing references
    fs.promises.unlink(multerFile.path).catch(() => {});
    throw error;
  }
};

// Used by the admin download endpoint. Returns the absolute path plus the
// original filename, so the browser saves "Priya_Sharma_CV.pdf" rather than
// the random name we stored it under.
const getFileForDownload = async (id) => {
  const file = await fileRepo.getForDownload(id);

  if (!file) {
    throw new AppError("File not found", StatusCodes.NOT_FOUND);
  }

  const absolutePath = path.join(UPLOAD_ROOT, file.storagePath);

  // the row can outlive the file if someone cleared the uploads folder
  if (!fs.existsSync(absolutePath)) {
    throw new AppError("File is no longer available on the server", StatusCodes.GONE);
  }

  return { file, absolutePath };
};

const deleteFile = async (id) => {
  const file = await fileRepo.getForDownload(id);
  if (!file) throw new AppError("File not found", StatusCodes.NOT_FOUND);

  const absolutePath = path.join(UPLOAD_ROOT, file.storagePath);

  // remove the row first: a row pointing at a missing file is a clearer failure
  // than a file nothing references, which just silently wastes disk
  await fileRepo.destroy(id);
  await fs.promises.unlink(absolutePath).catch(() => {});

  return true;
};

module.exports = { saveUploadedFile, getFileForDownload, deleteFile };
