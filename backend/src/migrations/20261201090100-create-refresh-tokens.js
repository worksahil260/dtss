'use strict';

// WHY THIS TABLE
// Your frontend (src/store/auth/index.js) expects a short-lived access token in
// the JSON body and a refresh token in an httpOnly cookie. The access token is
// a plain JWT and needs no storage — it verifies by signature alone.
//
// The refresh token DOES need a row, because a JWT cannot be cancelled once
// issued. Without this table "log out" and "revoke this device" are impossible:
// a stolen refresh token would stay valid until it expired on its own.
//
// We store a SHA-256 of the token, not the token. If the database leaks, the
// hashes cannot be replayed as logins.

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('refresh_tokens', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        // delete the user, their sessions go too — no orphaned valid tokens
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
      // sha-256 hex is always 64 chars
      token_hash: {
        type: Sequelize.STRING(64),
        allowNull: false,
        unique: true,
      },
      expires_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      // set when the user logs out or the token is rotated. a row with a value
      // here is dead, which is what makes revocation possible
      revoked_at: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      // shown in a "your active sessions" screen, and useful when investigating
      // a suspicious login
      user_agent: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      ip: {
        type: Sequelize.STRING(45), // 45 = longest possible IPv6 string
        allowNull: true,
      },
      created_at: { allowNull: false, type: Sequelize.DATE },
      updated_at: { allowNull: false, type: Sequelize.DATE },
    });

    // every refresh looks the token up by its hash
    await queryInterface.addIndex('refresh_tokens', ['token_hash'], {
      name: 'refresh_tokens_hash_idx',
    });
    // "log out everywhere" and the cleanup job both filter by user
    await queryInterface.addIndex('refresh_tokens', ['user_id'], {
      name: 'refresh_tokens_user_idx',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('refresh_tokens');
  },
};
