'use strict';

// WHY THIS TABLE
// Everyone who logs into the admin panel. The public website has no user
// accounts — visitors only submit forms — so this table is staff only.
//
// Conventions: table name is lowercase plural, columns are snake_case.
// See src/config/db-config.js (`define.underscored`).

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('users', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      name: {
        type: Sequelize.STRING(120),
        allowNull: false,
      },
      // 191 not 255: utf8mb4 uses 4 bytes per character and MySQL's index key
      // limit is 767 bytes, so a UNIQUE index on VARCHAR(255) would fail
      email: {
        type: Sequelize.STRING(191),
        allowNull: false,
        unique: true,
      },
      // the bcrypt hash, never the password itself. always 60 chars
      password_hash: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      // a single enum is enough while permissions are coarse. a roles table
      // only earns its place when a user can hold several roles at once
      role: {
        type: Sequelize.ENUM('super_admin', 'admin', 'editor'),
        allowNull: false,
        defaultValue: 'editor',
      },
      // lets you revoke access without deleting the row, which would orphan
      // every enquiry this person was assigned
      is_active: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
      last_login_at: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      created_at: { allowNull: false, type: Sequelize.DATE },
      updated_at: { allowNull: false, type: Sequelize.DATE },
    });

    // every login does WHERE email = ? — without this it is a full table scan
    await queryInterface.addIndex('users', ['email'], { name: 'users_email_idx' });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('users');
  },
};
