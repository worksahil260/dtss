'use strict';

// Shared model configuration for every Phase 2 content table, so publishing
// behaves identically everywhere.

// NOTE ON SCOPES AND DATES
// There is deliberately NO `published` scope here, even though it looks like the
// obvious place for one. A scope object is built once when the module loads, so
// `publishedAt: { [Op.lte]: new Date() }` inside it freezes that date at server
// start — and every post published afterwards stays invisible until a restart.
// That bug is silent and very easy to miss.
//
// Instead, ContentRepository.publishedWhere() builds the clause fresh on every
// query. See src/repositories/content-repo.js.

const contentOptions = (extra = {}) => ({
  // destroy() sets deleted_at instead of issuing DELETE, and every normal query
  // skips soft-deleted rows
  paranoid: true,
  defaultScope: {
    order: [
      ['sort_order', 'ASC'],
      ['published_at', 'DESC'],
      ['created_at', 'DESC'],
    ],
  },
  ...extra,
});

const contentAssociations = (model, models) => {
  model.belongsTo(models.User, { foreignKey: 'createdBy', as: 'author' });
  model.belongsTo(models.User, { foreignKey: 'updatedBy', as: 'editor' });
};

// Resolves the "uploaded file OR legacy URL" pair into one usable address.
// Used for images and PDFs alike — an uploaded file wins when both are set.
const resolveAsset = (fileId, url) => {
  if (fileId) return `${process.env.API_PREFIX || '/api'}/v1/files/${fileId}/raw`;
  return url || null;
};

// Builds a VIRTUAL attribute exposing that resolved address.
//
// A VIRTUAL getter rather than a custom toJSON(), because Sequelize serialises
// nested includes with get({ plain: true }), which does NOT call a child
// model's toJSON. A document inside a group would then come back with no href,
// and a gallery image inside an album with no image. VIRTUAL attributes survive
// that path.
//
// The dependency array matters: without it Sequelize does not know the getter
// needs those two columns, and they can be absent from a narrowed SELECT.
const assetField = (DataTypes, fileIdField, urlField) => ({
  type: DataTypes.VIRTUAL(DataTypes.STRING, [fileIdField, urlField]),
  get() {
    return resolveAsset(this.getDataValue(fileIdField), this.getDataValue(urlField));
  },
});

// MariaDB has no native JSON type — its `JSON` is LONGTEXT with a validity
// check — so Sequelize writes objects correctly but reads them back as STRINGS.
// (On PostgreSQL and MySQL 5.7+ they parse automatically, which is why this is
// easy to miss until it reaches a MariaDB box.)
//
// This getter normalises that, so a service and the frontend always receive a
// real array or object no matter which driver is underneath.
const jsonField = (DataTypes, fieldName) => ({
  type: DataTypes.JSON,
  allowNull: true,
  get() {
    const raw = this.getDataValue(fieldName);
    if (typeof raw !== 'string') return raw;
    try {
      return JSON.parse(raw);
    } catch {
      // malformed JSON in the column: hand back the raw text rather than
      // throwing inside a serialiser, where the stack trace would be useless
      return raw;
    }
  },
});

module.exports = { contentOptions, contentAssociations, resolveAsset, assetField, jsonField };
