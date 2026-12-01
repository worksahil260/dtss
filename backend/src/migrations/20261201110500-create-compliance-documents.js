'use strict';

const { publishing, authorship, timestamps } = require('../utils/migration-columns');

// WHY TWO TABLES
// Replaces the compliance library currently hardcoded in the frontend's
// ifm-data.js — roughly 60 PDFs organised by financial year across CSR, annual
// reports, client statutory filings and policies.
//
// This is the single strongest case for a CMS on the whole site: it grows every
// financial year, by law, and today adding one PDF means a developer edits a
// config file, rebuilds and redeploys.
//
// Normalised into group + document because that is exactly how it is displayed
// (an accordion of groups, each containing files) and how it is maintained
// (add one PDF to one year).

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('document_groups', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },

      // which section of the compliance page this group belongs to. an ENUM
      // because these four sections are defined by the page layout, not by an
      // editor — a fifth would be a design change, not a data entry
      category: {
        type: Sequelize.ENUM('csr', 'annual_reports', 'client_statutory', 'policies'),
        allowNull: false,
      },

      // the accordion heading: "FY 2024-25", "February 2024", "Governance"
      title: { type: Sequelize.STRING(150), allowNull: false },
      description: { type: Sequelize.TEXT, allowNull: true },

      // for client_statutory groups: which client the filings belong to
      // (currently "Indraprastha Medical Corporation, Delhi")
      client_name: { type: Sequelize.STRING(200), allowNull: true },

      ...publishing(Sequelize),
      ...authorship(Sequelize),
      ...timestamps(Sequelize),
    });

    // the page loads one category at a time, in curated order
    await queryInterface.addIndex('document_groups', ['category', 'sort_order'], {
      name: 'document_groups_category_order_idx',
    });

    await queryInterface.createTable('documents', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },

      group_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'document_groups', key: 'id' },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },

      // the link text: "Annual Return FY 25"
      label: { type: Sequelize.STRING(255), allowNull: false },

      // uploaded through the panel, or an existing dtss.in URL
      file_id: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: { model: 'files', key: 'id' },
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE',
      },
      file_url: { type: Sequelize.STRING(500), allowNull: true },

      sort_order: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },

      created_at: { allowNull: false, type: Sequelize.DATE },
      updated_at: { allowNull: false, type: Sequelize.DATE },
      deleted_at: { allowNull: true, type: Sequelize.DATE },
    });

    await queryInterface.addIndex('documents', ['group_id', 'sort_order'], {
      name: 'documents_group_order_idx',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('documents');
    await queryInterface.dropTable('document_groups');
  },
};
