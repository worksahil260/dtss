'use strict';

// This migration is the structure of the table — database-level types and
// constraints (int, varchar, not null, defaults, indexes, foreign keys).
// The model file alongside it describes the same table in JavaScript terms.
//
// NAMING CONVENTION (set by `define.underscored` in src/config/db-config.js):
//   tables  -> lowercase plural snake_case   e.g. samples, contact_enquiries
//   columns -> snake_case                    e.g. created_at, user_id
// Sequelize maps these to camelCase attributes in JS, so models and services
// still read `createdAt` / `userId`. Every migration must follow this, or the
// model will look for a table or column that does not exist.

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('samples', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      name: {
        type: Sequelize.STRING,
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('samples');
  },
};
