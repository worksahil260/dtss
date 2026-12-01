'use strict';

// WHY THIS TABLE
// The gated ESG report form (the `download` block on /ifm/esg). The revised
// content deck specifies exactly three fields — Name, Contact Number, Work
// Email — so those are the three columns, nothing invented.
//
// Why not reuse contact_enquiries? Different intent and different follow-up.
// These are content-marketing leads: someone wanting a PDF, not someone asking
// for a quote. Mixing them would corrupt the enquiry pipeline's status counts.

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('report_downloads', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },

      name: { type: Sequelize.STRING(120), allowNull: false },
      contact_number: { type: Sequelize.STRING(30), allowNull: false },
      work_email: { type: Sequelize.STRING(191), allowNull: false },

      // which report was requested, e.g. "esg-report-fy-2024-25". a key rather
      // than a URL so the file can be moved without rewriting history
      report_key: { type: Sequelize.STRING(120), allowNull: false },

      ip: { type: Sequelize.STRING(45), allowNull: true },
      user_agent: { type: Sequelize.STRING(255), allowNull: true },

      created_at: { allowNull: false, type: Sequelize.DATE },
      updated_at: { allowNull: false, type: Sequelize.DATE },
    });

    // "how many people downloaded the FY25 report this quarter"
    await queryInterface.addIndex('report_downloads', ['report_key', 'created_at'], {
      name: 'report_downloads_key_created_idx',
    });
    await queryInterface.addIndex('report_downloads', ['work_email'], {
      name: 'report_downloads_email_idx',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('report_downloads');
  },
};
