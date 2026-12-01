'use strict';

const bcrypt = require('bcrypt');
const { Model } = require('sequelize');

// The JS description of the `users` table. The migration decides what the
// database allows; this decides what the application sees and does.
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      // one user has many login sessions
      this.hasMany(models.RefreshToken, { foreignKey: 'userId', as: 'refreshTokens' });
      // enquiries this user is working on
      this.hasMany(models.ContactEnquiry, { foreignKey: 'assignedTo', as: 'assignedEnquiries' });
    }

    // instance method so services read naturally:
    //   if (!(await user.verifyPassword(password))) throw new AppError(...)
    async verifyPassword(plainPassword) {
      return bcrypt.compare(plainPassword, this.passwordHash);
    }

    // Sequelize calls toJSON on every res.json(). Overriding it here means the
    // password hash can never leak through a controller that forgot to strip
    // it — the safe default is enforced in one place.
    toJSON() {
      const values = { ...this.get() };
      delete values.passwordHash;
      return values;
    }
  }

  User.init(
    {
      name: {
        type: DataTypes.STRING(120),
        allowNull: false,
        validate: { notEmpty: { msg: 'Name is required' } },
      },
      email: {
        type: DataTypes.STRING(191),
        allowNull: false,
        unique: true,
        // lowercased on write so Admin@dtss.in and admin@dtss.in are one account
        set(value) {
          this.setDataValue('email', String(value || '').trim().toLowerCase());
        },
        validate: { isEmail: { msg: 'Must be a valid email address' } },
      },
      passwordHash: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      // not a column. lets a service write `user.password = '...'` and have the
      // hash produced by the hook below, so hashing can never be forgotten
      password: {
        type: DataTypes.VIRTUAL,
        set(value) {
          this.setDataValue('password', value);
        },
      },
      role: {
        type: DataTypes.ENUM('super_admin', 'admin', 'editor'),
        allowNull: false,
        defaultValue: 'editor',
      },
      isActive: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
      lastLoginAt: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'User',
      tableName: 'users',
      hooks: {
        // hashing lives here, not in the service, so EVERY path that sets a
        // password gets it — create, update, password reset, a seeder.
        //
        // beforeValidate, not beforeSave: Sequelize validates before the save
        // hooks run, so with beforeSave the `passwordHash cannot be null`
        // check fires while the hash has not been produced yet.
        beforeValidate: async (user) => {
          const plain = user.getDataValue('password');
          if (plain) {
            user.passwordHash = await bcrypt.hash(plain, 10);
            user.setDataValue('password', undefined);
          }
        },
      },
      // `defaultScope` would hide the hash from every query including login,
      // where we need it. toJSON above is the safer place to strip it.
    }
  );

  return User;
};
