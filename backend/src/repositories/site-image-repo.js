const CrudRepository = require("./crud-repo");
const { SiteImage } = require("../models");

class SiteImageRepo extends CrudRepository {
  constructor() {
    super(SiteImage);
  }

  async findByKey(imageKey) {
    return this.findOne({ imageKey });
  }

  // The public endpoint returns every override at once as a flat
  // { key: url } map. The frontend loads it once and looks up each image
  // locally — far better than one request per image.
  async publicMap() {
    const rows = await this.model.findAll({ raw: false });
    return rows.reduce((acc, row) => {
      const resolved = row.resolved;
      if (resolved) acc[row.imageKey] = resolved;
      return acc;
    }, {});
  }

  async listGrouped() {
    const rows = await this.model.findAll({
      order: [["group_name", "ASC"], ["label", "ASC"]],
    });

    return rows.reduce((acc, row) => {
      const group = row.groupName || "Other";
      acc[group] = acc[group] || [];
      acc[group].push(row);
      return acc;
    }, {});
  }

  // Registers a slot the first time the frontend reports it, so the admin list
  // is populated from the site itself rather than a list maintained by hand.
  async upsertSlot({ imageKey, label, groupName, defaultUrl }) {
    const existing = await this.findByKey(imageKey);
    if (existing) {
      // refresh the metadata but never touch an override someone has set
      await existing.update({ label, groupName, defaultUrl });
      return existing;
    }
    return this.create({ imageKey, label, groupName, defaultUrl });
  }
}

module.exports = SiteImageRepo;
