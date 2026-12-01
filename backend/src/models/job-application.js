'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class JobApplication extends Model {
    static associate(models) {
      this.belongsTo(models.File, { foreignKey: 'resumeFileId', as: 'resume' });
    }
  }

  JobApplication.init(
    {
      name: { type: DataTypes.STRING(120), allowNull: false },
      email: {
        type: DataTypes.STRING(191),
        allowNull: false,
        set(value) {
          this.setDataValue('email', String(value || '').trim().toLowerCase());
        },
      },
      phone: { type: DataTypes.STRING(30), allowNull: false },
      position: { type: DataTypes.STRING(150), allowNull: false },
      experience: { type: DataTypes.STRING(100), allowNull: true },
      location: { type: DataTypes.STRING(120), allowNull: true },
      coverNote: { type: DataTypes.TEXT, allowNull: true },

      resumeFileId: { type: DataTypes.INTEGER, allowNull: true },

      status: {
        type: DataTypes.ENUM('new', 'shortlisted', 'interviewing', 'rejected', 'hired'),
        allowNull: false,
        defaultValue: 'new',
      },
      adminNotes: { type: DataTypes.TEXT, allowNull: true },
      ip: { type: DataTypes.STRING(45), allowNull: true },
    },
    {
      sequelize,
      modelName: 'JobApplication',
      tableName: 'job_applications',
      defaultScope: {
        order: [['createdAt', 'DESC']],
      },
    }
  );

  return JobApplication;
};
