'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class ReportDownload extends Model {}

  ReportDownload.init(
    {
      name: { type: DataTypes.STRING(120), allowNull: false },
      contactNumber: { type: DataTypes.STRING(30), allowNull: false },
      workEmail: {
        type: DataTypes.STRING(191),
        allowNull: false,
        set(value) {
          this.setDataValue('workEmail', String(value || '').trim().toLowerCase());
        },
      },
      reportKey: { type: DataTypes.STRING(120), allowNull: false },
      ip: { type: DataTypes.STRING(45), allowNull: true },
      userAgent: { type: DataTypes.STRING(255), allowNull: true },
    },
    {
      sequelize,
      modelName: 'ReportDownload',
      tableName: 'report_downloads',
      defaultScope: {
        order: [['createdAt', 'DESC']],
      },
    }
  );

  return ReportDownload;
};
