'use strict';

const { Model } = require('sequelize');
const { contentOptions, contentAssociations, jsonField } = require('./_content-mixin');

module.exports = (sequelize, DataTypes) => {
  class JobOpening extends Model {
    static associate(models) {
      contentAssociations(this, models);
      this.hasMany(models.JobApplication, { foreignKey: 'jobOpeningId', as: 'applications' });
    }
  }

  JobOpening.init(
    {
      slug: { type: DataTypes.STRING(191), allowNull: false, unique: true },
      title: { type: DataTypes.STRING(150), allowNull: false },
      industry: { type: DataTypes.STRING(120), allowNull: true },
      location: { type: DataTypes.STRING(255), allowNull: true },
      experience: { type: DataTypes.STRING(120), allowNull: true },
      employmentType: {
        type: DataTypes.ENUM('full_time', 'part_time', 'contract', 'internship'),
        allowNull: false,
        defaultValue: 'full_time',
      },
      description: { type: DataTypes.TEXT, allowNull: true },
      responsibilities: jsonField(DataTypes, 'responsibilities'),
      requirements: jsonField(DataTypes, 'requirements'),
      closesAt: { type: DataTypes.DATE, allowNull: true },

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
    {
      sequelize,
      modelName: 'JobOpening',
      tableName: 'job_openings',
      // the closing-date rule lives in JobOpeningRepo.publishedWhere(), where it
      // is rebuilt per query rather than frozen at module load
      ...contentOptions(),
    }
  );

  return JobOpening;
};
