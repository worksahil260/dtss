'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class ContactEnquiry extends Model {
    static associate(models) {
      this.belongsTo(models.User, { foreignKey: 'assignedTo', as: 'assignee' });
    }
  }

  ContactEnquiry.init(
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
      company: { type: DataTypes.STRING(150), allowNull: true },
      sector: { type: DataTypes.STRING(80), allowNull: true },
      city: { type: DataTypes.STRING(100), allowNull: true },
      message: { type: DataTypes.TEXT, allowNull: true },

      sourcePage: { type: DataTypes.STRING(255), allowNull: true },
      ip: { type: DataTypes.STRING(45), allowNull: true },
      userAgent: { type: DataTypes.STRING(255), allowNull: true },

      status: {
        type: DataTypes.ENUM('new', 'contacted', 'qualified', 'closed', 'spam'),
        allowNull: false,
        defaultValue: 'new',
      },
      assignedTo: { type: DataTypes.INTEGER, allowNull: true },
      adminNotes: { type: DataTypes.TEXT, allowNull: true },
    },
    {
      sequelize,
      modelName: 'ContactEnquiry',
      tableName: 'contact_enquiries',
      // the admin inbox is always newest-first; making it the default means no
      // list endpoint can forget to order and show enquiries in random order
      defaultScope: {
        order: [['createdAt', 'DESC']],
      },
    }
  );

  return ContactEnquiry;
};
