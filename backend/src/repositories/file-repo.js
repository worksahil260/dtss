const CrudRepository = require("./crud-repo");
const { File } = require("../models");

class FileRepo extends CrudRepository {
  constructor() {
    super(File);
  }

  // the download endpoint needs storedName and storagePath, which the model's
  // toJSON strips. `raw: false` keeps the instance; we read the attributes
  // directly rather than serialising it.
  async getForDownload(id) {
    return this.model.findByPk(id);
  }

  async listByPurpose({ page, limit, purpose }) {
    return this.findPaginated({ page, limit, where: purpose ? { purpose } : {} });
  }
}

module.exports = FileRepo;
