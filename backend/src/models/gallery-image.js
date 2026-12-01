'use strict';

const { Model } = require('sequelize');
const { assetField } = require('./_content-mixin');

module.exports = (sequelize, DataTypes) => {
  class GalleryImage extends Model {
    static associate(models) {
      this.belongsTo(models.GalleryAlbum, { foreignKey: 'albumId', as: 'album' });
      this.belongsTo(models.File, { foreignKey: 'fileId', as: 'file' });
    }

  }

  GalleryImage.init(
    {
      albumId: { type: DataTypes.INTEGER, allowNull: false },
      fileId: { type: DataTypes.INTEGER, allowNull: true },
      imageUrl: { type: DataTypes.STRING(500), allowNull: true },
      image: assetField(DataTypes, 'fileId', 'imageUrl'),
      altText: { type: DataTypes.STRING(255), allowNull: true },
      caption: { type: DataTypes.STRING(500), allowNull: true },
      sortOrder: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    },
    {
      sequelize,
      modelName: 'GalleryImage',
      tableName: 'gallery_images',
      paranoid: true,
      defaultScope: { order: [['sort_order', 'ASC'], ['id', 'ASC']] },
    }
  );

  return GalleryImage;
};
