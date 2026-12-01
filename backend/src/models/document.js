'use strict';

const { Model } = require('sequelize');
const { assetField } = require('./_content-mixin');

module.exports = (sequelize, DataTypes) => {
  class Document extends Model {
    static associate(models) {
      this.belongsTo(models.DocumentGroup, { foreignKey: 'groupId', as: 'group' });
      this.belongsTo(models.File, { foreignKey: 'fileId', as: 'file' });
    }

  }

  Document.init(
    {
      groupId: { type: DataTypes.INTEGER, allowNull: false },
      label: { type: DataTypes.STRING(255), allowNull: false },
      fileId: { type: DataTypes.INTEGER, allowNull: true },
      fileUrl: { type: DataTypes.STRING(500), allowNull: true },
      // the link the compliance page renders. VIRTUAL so it survives being
      // serialised as a nested include inside a document group
      href: assetField(DataTypes, 'fileId', 'fileUrl'),
      sortOrder: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    },
    {
      sequelize,
      modelName: 'Document',
      tableName: 'documents',
      paranoid: true,
      defaultScope: { order: [['sort_order', 'ASC'], ['id', 'ASC']] },
    }
  );

  return Document;
};
