const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const multer = require("multer");
const { StatusCodes } = require("http-status-codes");
const AppError = require("../utils/AppError");

// Handles multipart/form-data for the resume upload.
//
// Files go to disk, outside the repo, under UPLOAD_DIR. Storing them in the
// database as blobs would bloat every backup and make the table slow to query;
// storing them inside the project folder would put CVs in version control.

const UPLOAD_ROOT = process.env.UPLOAD_DIR || path.resolve(process.cwd(), "uploads");

// subfolder per purpose, so resumes are easy to find, back up and purge
const ensureDir = (dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  return dir;
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const purpose = req.uploadPurpose || "other";
    cb(null, ensureDir(path.join(UPLOAD_ROOT, purpose)));
  },
  filename: (req, file, cb) => {
    // A random name, not the visitor's. Two people uploading "resume.pdf" must
    // not collide, and a guessable filename would let anyone fetch someone
    // else's CV. The real name is kept in files.original_name.
    const ext = path.extname(file.originalname).toLowerCase().slice(0, 10);
    cb(null, `${Date.now()}-${crypto.randomBytes(8).toString("hex")}${ext}`);
  },
});

// Allow-list, not a block-list. A block-list of "dangerous" types is always
// incomplete; naming the handful we accept is not.
const RESUME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/svg+xml"];

// documents an admin attaches to the compliance library or a Sampark issue
const DOCUMENT_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/zip",
];

// one factory, three allow-lists — adding a fourth upload kind is one line
const makeFilter = (allowed, label) => (req, file, cb) => {
  if (!allowed.includes(file.mimetype)) {
    return cb(new AppError(`Only ${label} are accepted`, StatusCodes.BAD_REQUEST));
  }
  cb(null, true);
};

const makeUploader = (allowed, label, maxBytes) =>
  multer({
    storage,
    fileFilter: makeFilter(allowed, label),
    limits: { fileSize: maxBytes, files: 1 },
  });

const MAX = Number(process.env.MAX_UPLOAD_BYTES || 5 * 1024 * 1024);

const uploadResume = makeUploader(RESUME_TYPES, "PDF and Word documents", MAX);
const uploadImage = makeUploader(IMAGE_TYPES, "JPEG, PNG, WebP, GIF and SVG images", MAX);
// documents are bigger — an annual report PDF easily exceeds 5 MB
const uploadDocument = makeUploader(
  DOCUMENT_TYPES,
  "PDF, Word, Excel and ZIP files",
  Number(process.env.MAX_DOCUMENT_BYTES || 25 * 1024 * 1024)
);

// tags the request so diskStorage knows which subfolder to use
const setPurpose = (purpose) => (req, res, next) => {
  req.uploadPurpose = purpose;
  next();
};

// multer throws its own error class, which the global handler would turn into
// a bare 500. This converts it into the AppError shape the rest of the app uses.
const handleUploadErrors = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    const message =
      err.code === "LIMIT_FILE_SIZE"
        ? "File is too large (maximum 5 MB)"
        : `Upload failed: ${err.message}`;
    return next(new AppError(message, StatusCodes.BAD_REQUEST));
  }
  next(err);
};

module.exports = {
  uploadResume,
  uploadImage,
  uploadDocument,
  setPurpose,
  handleUploadErrors,
  UPLOAD_ROOT,
  // which purposes may be served without authentication — see file-controller
  PUBLIC_PURPOSES: ["image", "document"],
};
