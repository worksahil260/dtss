const ContentRepository = require("./content-repo");
const { GalleryAlbum, GalleryImage } = require("../models");

class GalleryAlbumRepo extends ContentRepository {
  constructor() {
    super(GalleryAlbum, { searchFields: ["title", "year"] });
  }

  // an album is useless without its photos, so they always come along
  withImages() {
    return [{ model: GalleryImage, as: "images" }];
  }

  // the gallery page groups albums under year tabs
  async distinctYears() {
    // UNSCOPED, NOT findAll(). The model's defaultScope orders by
    // sort_order/published_at/created_at and that ordering is merged into
    // every query — producing SELECT DISTINCT(year) ... ORDER BY sort_order.
    // MySQL 8 rejects ordering by a column outside a DISTINCT select list;
    // MariaDB allows it, so this passed locally and 500'd on the server.
    // Passing `order: []` does not help: Sequelize merges scope options
    // instead of replacing them. unscoped() is what actually drops it, and
    // `paranoid` is a model option so soft-deleted rows stay excluded.
    const rows = await GalleryAlbum.unscoped().findAll({
      where: this.publishedWhere(),
      attributes: [[GalleryAlbum.sequelize.fn("DISTINCT", GalleryAlbum.sequelize.col("year")), "year"]],
      raw: true,
    });
    return rows.map((r) => r.year).filter(Boolean).sort().reverse();
  }
}

// images are managed individually inside an album, so they get their own repo
class GalleryImageRepo extends ContentRepository {
  constructor() {
    super(GalleryImage, { searchFields: ["altText", "caption"] });
  }

  async listForAlbum(albumId) {
    return GalleryImage.findAll({ where: { albumId } });
  }

  // drag-and-drop reordering in the admin panel sends the whole new order at
  // once; doing it row by row would leave the album briefly inconsistent
  async reorder(albumId, orderedIds) {
    const updates = orderedIds.map((id, index) =>
      GalleryImage.update({ sortOrder: index }, { where: { id, albumId } })
    );
    await Promise.all(updates);
    return this.listForAlbum(albumId);
  }

  // the next sort_order when appending a photo
  async nextSortOrder(albumId) {
    const max = await GalleryImage.max("sortOrder", { where: { albumId } });
    return Number.isFinite(max) ? max + 1 : 0;
  }
}

module.exports = { GalleryAlbumRepo, GalleryImageRepo };
