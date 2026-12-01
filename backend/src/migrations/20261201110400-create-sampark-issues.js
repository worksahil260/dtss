'use strict';

const { publishing, authorship, timestamps, image } = require('../utils/migration-columns');

// WHY THIS TABLE
// Replaces samparkIssues in media-data.js. The company newsletter: one row per
// quarterly issue, each with a cover image and a PDF. Published four times a
// year, which is exactly often enough to resent doing it in code.

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('sampark_issues', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },

      slug: { type: Sequelize.STRING(191), allowNull: false, unique: true },
      title: { type: Sequelize.STRING(200), allowNull: false },

      // financial year label as printed on the issue, e.g. "2026-27"
      year: { type: Sequelize.STRING(20), allowNull: true },
      quarter: { type: Sequelize.STRING(10), allowNull: true },

      description: { type: Sequelize.TEXT, allowNull: true },

      // the cover thumbnail
      ...image(Sequelize, 'cover_'),

      // the PDF itself. same two-column pattern — pdf_file_id for an upload,
      // pdf_url for the issues already hosted on dtss.in
      pdf_file_id: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: { model: 'files', key: 'id' },
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE',
      },
      pdf_url: { type: Sequelize.STRING(500), allowNull: true },

      ...publishing(Sequelize),
      ...authorship(Sequelize),
      ...timestamps(Sequelize),
    });

    await queryInterface.addIndex('sampark_issues', ['status', 'published_at'], {
      name: 'sampark_issues_status_published_idx',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('sampark_issues');
  },
};
