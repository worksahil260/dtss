'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class File extends Model {
    static associate(models) {
      this.belongsTo(models.User, { foreignKey: 'uploadedBy', as: 'uploader' });
    }

    // storedName and storagePath describe where the file sits on our disk.
    // Nothing outside the server needs that, and exposing it invites someone
    // to try fetching it directly, so both are stripped from API responses.
    toJSON() {
      const values = { ...this.get() };
      delete values.storedName;
      delete values.storagePath;
      return values;
    }
  }

  File.init(
    {
      originalName: { type: DataTypes.STRING(255), allowNull: false },
      storedName: { type: DataTypes.STRING(255), allowNull: false, unique: true },
      mimeType: { type: DataTypes.STRING(127), allowNull: false },
      sizeBytes: { type: DataTypes.INTEGER, allowNull: false },
      storagePath: { type: DataTypes.STRING(500), allowNull: false },
      purpose: {
        type: DataTypes.ENUM('resume', 'document', 'image', 'other'),
        allowNull: false,
        defaultValue: 'other',
      },
      uploadedBy: { type: DataTypes.INTEGER, allowNull: true },
    },
    {
      sequelize,
      modelName: 'File',
      tableName: 'files',
    }
  );

  return File;
};
