'use strict';

// WHY THIS TABLE
// The contact form on the homepage and /contact. Today it only calls setState
// and shows a thank-you — every enquiry since launch has been lost.
//
// Columns mirror the form fields in src/config/home-data.js (contactSection.form)
// exactly, so nothing a visitor types is dropped.

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('contact_enquiries', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },

      // ---- what the visitor submitted ----
      name: { type: Sequelize.STRING(120), allowNull: false },
      email: { type: Sequelize.STRING(191), allowNull: false },
      phone: { type: Sequelize.STRING(30), allowNull: false },
      company: { type: Sequelize.STRING(150), allowNull: true },
      // free text, not an enum: the sector list on the site will change, and a
      // schema migration every time marketing edits a dropdown is not worth it
      sector: { type: Sequelize.STRING(80), allowNull: true },
      city: { type: Sequelize.STRING(100), allowNull: true },
      message: { type: Sequelize.TEXT, allowNull: true },

      // ---- context we capture, not the visitor ----
      // which page the form was on. tells marketing whether the ESG page or the
      // homepage actually generates enquiries
      source_page: { type: Sequelize.STRING(255), allowNull: true },
      ip: { type: Sequelize.STRING(45), allowNull: true },
      user_agent: { type: Sequelize.STRING(255), allowNull: true },

      // ---- how the team works the lead ----
      // without this the admin panel is a dead list and nobody knows which
      // enquiries have been dealt with
      status: {
        type: Sequelize.ENUM('new', 'contacted', 'qualified', 'closed', 'spam'),
        allowNull: false,
        defaultValue: 'new',
      },
      assigned_to: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: { model: 'users', key: 'id' },
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE',
      },
      // internal notes — never shown to the visitor
      admin_notes: { type: Sequelize.TEXT, allowNull: true },

      created_at: { allowNull: false, type: Sequelize.DATE },
      updated_at: { allowNull: false, type: Sequelize.DATE },
    });

    // the admin list is "newest first, filtered by status" — this composite
    // index serves exactly that query
    await queryInterface.addIndex('contact_enquiries', ['status', 'created_at'], {
      name: 'contact_enquiries_status_created_idx',
    });
    // used to spot the same person submitting repeatedly
    await queryInterface.addIndex('contact_enquiries', ['email'], {
      name: 'contact_enquiries_email_idx',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('contact_enquiries');
  },
};
