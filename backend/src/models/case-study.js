'use strict';

const { Model } = require('sequelize');
const { contentOptions, contentAssociations, assetField, jsonField } = require('./_content-mixin');

module.exports = (sequelize, DataTypes) => {
  class CaseStudy extends Model {
    static associate(models) {
      contentAssociations(this, models);
      this.belongsTo(models.File, { foreignKey: 'coverFileId', as: 'coverFile' });
    }

  }

  CaseStudy.init(
    {
      slug: { type: DataTypes.STRING(191), allowNull: false, unique: true },
      title: { type: DataTypes.STRING(255), allowNull: false },
      sector: { type: DataTypes.STRING(80), allowNull: true },
      summary: { type: DataTypes.TEXT, allowNull: true },

      keyDetails: jsonField(DataTypes, 'keyDetails'),
      scope: jsonField(DataTypes, 'scope'),
      transformations: jsonField(DataTypes, 'transformations'),

      coverFileId: { type: DataTypes.INTEGER, allowNull: true },
      coverImageUrl: { type: DataTypes.STRING(500), allowNull: true },
      coverImage: assetField(DataTypes, 'coverFileId', 'coverImageUrl'),

      metaTitle: { type: DataTypes.STRING(180), allowNull: true },
      metaDescription: { type: DataTypes.STRING(300), allowNull: true },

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
    { sequelize, modelName: 'CaseStudy', tableName: 'case_studies', ...contentOptions() }
  );

  return CaseStudy;
};
