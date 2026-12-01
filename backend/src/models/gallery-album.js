'use strict';

const { Model } = require('sequelize');
const { contentOptions, contentAssociations, assetField } = require('./_content-mixin');

module.exports = (sequelize, DataTypes) => {
  class GalleryAlbum extends Model {
    static associate(models) {
      contentAssociations(this, models);
      this.hasMany(models.GalleryImage, { foreignKey: 'albumId', as: 'images' });
      this.belongsTo(models.File, { foreignKey: 'coverFileId', as: 'coverFile' });
    }

    // falls back to the first image when no cover was chosen, so an album never
    // renders as a blank card. toJSON is fine here (unlike on child models):
    // an album is always the top-level object being serialised.
    toJSON() {
      const values = { ...this.get({ plain: true }) };
      if (!values.coverImage && Array.isArray(values.images) && values.images.length) {
        values.coverImage = values.images[0].image || null;
      }
      return values;
    }
  }

  GalleryAlbum.init(
    {
      slug: { type: DataTypes.STRING(191), allowNull: false, unique: true },
      title: { type: DataTypes.STRING(200), allowNull: false },
      year: { type: DataTypes.STRING(20), allowNull: true },
      description: { type: DataTypes.TEXT, allowNull: true },
      coverFileId: { type: DataTypes.INTEGER, allowNull: true },
      coverImageUrl: { type: DataTypes.STRING(500), allowNull: true },
      coverImage: assetField(DataTypes, 'coverFileId', 'coverImageUrl'),

      status: {
        type: DataTypes.ENUM('draft', 'published', 'archived'),
        allowNull: false,
        defaultValue: 'draft',
      },
      publishedAt: { type: DataTypes.DATE, allowNull: true },
      sortOrder: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
      createdBy: { type: DataTypes.INTEGER, allowNull: true },
      updatedBy: { type: DataTypes.INTEGER, allowNull: true },
    },
    { sequelize, modelName: 'GalleryAlbum', tableName: 'gallery_albums', ...contentOptions() }
  );

  return GalleryAlbum;
};
