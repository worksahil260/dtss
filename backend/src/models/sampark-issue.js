'use strict';

const { Model } = require('sequelize');
const { contentOptions, contentAssociations, assetField } = require('./_content-mixin');

module.exports = (sequelize, DataTypes) => {
  class SamparkIssue extends Model {
    static associate(models) {
      contentAssociations(this, models);
      this.belongsTo(models.File, { foreignKey: 'coverFileId', as: 'coverFile' });
      this.belongsTo(models.File, { foreignKey: 'pdfFileId', as: 'pdfFile' });
    }

  }

  SamparkIssue.init(
    {
      slug: { type: DataTypes.STRING(191), allowNull: false, unique: true },
      title: { type: DataTypes.STRING(200), allowNull: false },
      year: { type: DataTypes.STRING(20), allowNull: true },
      quarter: { type: DataTypes.STRING(10), allowNull: true },
      description: { type: DataTypes.TEXT, allowNull: true },

      coverFileId: { type: DataTypes.INTEGER, allowNull: true },
      coverImageUrl: { type: DataTypes.STRING(500), allowNull: true },
      pdfFileId: { type: DataTypes.INTEGER, allowNull: true },
      pdfUrl: { type: DataTypes.STRING(500), allowNull: true },
      coverImage: assetField(DataTypes, 'coverFileId', 'coverImageUrl'),
      pdf: assetField(DataTypes, 'pdfFileId', 'pdfUrl'),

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
    { sequelize, modelName: 'SamparkIssue', tableName: 'sampark_issues', ...contentOptions() }
  );

  return SamparkIssue;
};
