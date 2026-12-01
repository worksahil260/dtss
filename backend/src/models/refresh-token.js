'use strict';

const { Model, Op } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class RefreshToken extends Model {
    static associate(models) {
      this.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
    }

    // a token is usable only if it has not been revoked and has not expired
    get isUsable() {
      return !this.revokedAt && this.expiresAt > new Date();
    }
  }

  RefreshToken.init(
    {
      userId: { type: DataTypes.INTEGER, allowNull: false },
      tokenHash: { type: DataTypes.STRING(64), allowNull: false, unique: true },
      expiresAt: { type: DataTypes.DATE, allowNull: false },
      revokedAt: { type: DataTypes.DATE, allowNull: true },
      userAgent: { type: DataTypes.STRING(255), allowNull: true },
      ip: { type: DataTypes.STRING(45), allowNull: true },
    },
    {
      sequelize,
      modelName: 'RefreshToken',
      tableName: 'refresh_tokens',
      scopes: {
        // RefreshToken.scope('active').findOne({ where: { tokenHash } })
        active: {
          where: {
            revokedAt: null,
            expiresAt: { [Op.gt]: new Date() },
          },
        },
      },
    }
  );

  return RefreshToken;
};
