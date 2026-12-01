const { StatusCodes } = require("http-status-codes");
const AppError = require("../utils/AppError");
const { ContentService } = require("./content-service");
const { DocumentGroupRepo, DocumentRepo } = require("../repositories");
const fileService = require("./file-service");

const groupRepo = new DocumentGroupRepo();
const documentRepo = new DocumentRepo();

const CATEGORIES = ["csr", "annual_reports", "client_statutory", "policies"];

class DocumentService extends ContentService {
  constructor() {
    super(groupRepo, "Document group");
  }

  // Groups have no slug — they are "FY 2024-25" under a category, and two
  // categories can legitimately both have a group by that name. So the base
  // class's slug handling is bypassed for create/update.
  async createGroup(payload, actingUserId) {
    if (!CATEGORIES.includes(payload.category)) {
      throw new AppError("Unknown document category", StatusCodes.BAD_REQUEST);
    }
    return groupRepo.create({ ...payload, createdBy: actingUserId, updatedBy: actingUserId });
  }

  async updateGroup(id, payload, actingUserId) {
    await this.getById(id);
    await groupRepo.update(id, { ...payload, updatedBy: actingUserId });
    return this.getById(id);
  }

  // ---------- public ----------
  // The compliance page asks for one category and gets every group in it with
  // its files, in one request.
  async listByCategory(category) {
    if (!CATEGORIES.includes(category)) {
      throw new AppError("Unknown document category", StatusCodes.BAD_REQUEST);
    }
    return groupRepo.listByCategory(category);
  }

  // the whole library at once, shaped by category — what /ifm/compliance needs
  async listAllCategories() {
    const results = await Promise.all(CATEGORIES.map((c) => groupRepo.listByCategory(c)));
    return CATEGORIES.reduce((acc, category, index) => ({ ...acc, [category]: results[index] }), {});
  }

  // ---------- admin: documents inside a group ----------
  async addDocument(groupId, { multerFile, fileUrl, label }, actingUserId) {
    await this.getById(groupId);

    let fileId = null;

    if (multerFile) {
      const file = await fileService.saveUploadedFile(multerFile, {
        purpose: "document",
        uploadedBy: actingUserId,
      });
      fileId = file.id;
    }

    if (!fileId && !fileUrl) {
      throw new AppError("Provide a file or a file URL", StatusCodes.BAD_REQUEST);
    }

    return documentRepo.create({
      groupId,
      label,
      fileId,
      fileUrl: fileUrl || null,
      sortOrder: await documentRepo.nextSortOrder(groupId),
    });
  }

  async removeDocument(documentId) {
    const doc = await documentRepo.get(documentId);
    if (!doc) throw new AppError("Document not found", StatusCodes.NOT_FOUND);

    if (doc.fileId) await fileService.deleteFile(doc.fileId).catch(() => {});

    await documentRepo.destroy(documentId);
    return true;
  }

  async listDocuments(groupId) {
    await this.getById(groupId);
    return documentRepo.listForGroup(groupId);
  }
}

module.exports = new DocumentService();
module.exports.CATEGORIES = CATEGORIES;
