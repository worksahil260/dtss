const ContentRepository = require("./content-repo");
const { DocumentGroup, Document } = require("../models");

class DocumentGroupRepo extends ContentRepository {
  constructor() {
    super(DocumentGroup, { searchFields: ["title", "clientName"] });
  }

  withDocuments() {
    return [{ model: Document, as: "documents" }];
  }

  // The compliance page renders one accordion per category, each group with its
  // files. This returns the whole category in a single query rather than the
  // frontend fetching each group separately.
  async listByCategory(category) {
    return DocumentGroup.findAll({
      where: { category, ...this.publishedWhere() },
      include: this.withDocuments(),
    });
  }
}

class DocumentRepo extends ContentRepository {
  constructor() {
    super(Document, { searchFields: ["label"] });
  }

  async listForGroup(groupId) {
    return Document.findAll({ where: { groupId } });
  }

  async nextSortOrder(groupId) {
    const max = await Document.max("sortOrder", { where: { groupId } });
    return Number.isFinite(max) ? max + 1 : 0;
  }
}

module.exports = { DocumentGroupRepo, DocumentRepo };
