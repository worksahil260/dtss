'use strict';

const { Model } = require('sequelize');
const { contentOptions, contentAssociations } = require('./_content-mixin');

module.exports = (sequelize, DataTypes) => {
  class DocumentGroup extends Model {
    static associate(models) {
      contentAssociations(this, models);
      this.hasMany(models.Document, { foreignKey: 'groupId', as: 'documents' });
    }
  }

  DocumentGroup.init(
    {
      category: {
        type: DataTypes.ENUM('csr', 'annual_reports', 'client_statutory', 'policies'),
        allowNull: false,
      },
      title: { type: DataTypes.STRING(150), allowNull: false },
      description: { type: DataTypes.TEXT, allowNull: true },
      clientName: { type: DataTypes.STRING(200), allowNull: true },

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
    { sequelize, modelName: 'DocumentGroup', tableName: 'document_groups', ...contentOptions() }
  );

  return DocumentGroup;
};
