'use strict';

const { Model } = require('sequelize');
const { assetField } = require('./_content-mixin');

module.exports = (sequelize, DataTypes) => {
  class SiteImage extends Model {
    static associate(models) {
      this.belongsTo(models.File, { foreignKey: 'fileId', as: 'file' });
      this.belongsTo(models.User, { foreignKey: 'updatedBy', as: 'editor' });
    }
  }

  SiteImage.init(
    {
      imageKey: { type: DataTypes.STRING(191), allowNull: false, unique: true },
      label: { type: DataTypes.STRING(191), allowNull: false },
      groupName: { type: DataTypes.STRING(80), allowNull: true },

      fileId: { type: DataTypes.INTEGER, allowNull: true },
      imageUrl: { type: DataTypes.STRING(500), allowNull: true },
      defaultUrl: { type: DataTypes.STRING(500), allowNull: true },
      altText: { type: DataTypes.STRING(255), allowNull: true },
      updatedBy: { type: DataTypes.INTEGER, allowNull: true },

      // The override, if one is set. Null means "no override" — the frontend
      // then falls back to the value in its own config file.
      override: assetField(DataTypes, 'fileId', 'imageUrl'),

      // What the page should actually render: the override when present,
      // otherwise the recorded default. One field, so the frontend never has
      // to work out the precedence itself.
      resolved: {
        type: DataTypes.VIRTUAL(DataTypes.STRING, ['fileId', 'imageUrl', 'defaultUrl']),
        get() {
          const fileId = this.getDataValue('fileId');
          if (fileId) return `${process.env.API_PREFIX || '/api'}/v1/files/${fileId}/raw`;
          return this.getDataValue('imageUrl') || this.getDataValue('defaultUrl') || null;
        },
      },
    },
    { sequelize, modelName: 'SiteImage', tableName: 'site_images' }
  );

  return SiteImage;
};
