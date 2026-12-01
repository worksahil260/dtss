'use strict';

// WHY THIS TABLE
// The resume form at /careers/apply. Like the contact form it currently only
// calls setState — CVs are never received.
//
// `position` is free text rather than a foreign key because job_openings does
// not exist until phase 2. The column is deliberately sized to take an opening
// title as-is; phase 2 adds a nullable job_opening_id beside it, so old rows
// keep working and new ones can link properly.

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('job_applications', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },

      // ---- the applicant ----
      name: { type: Sequelize.STRING(120), allowNull: false },
      email: { type: Sequelize.STRING(191), allowNull: false },
      phone: { type: Sequelize.STRING(30), allowNull: false },
      position: { type: Sequelize.STRING(150), allowNull: false },
      experience: { type: Sequelize.STRING(100), allowNull: true },
      location: { type: Sequelize.STRING(120), allowNull: true },
      cover_note: { type: Sequelize.TEXT, allowNull: true },

      // ---- the CV ----
      // nullable so an application is still captured if the upload fails —
      // better a lead with no attachment than no lead at all
      resume_file_id: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: { model: 'files', key: 'id' },
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE',
      },

      // ---- hiring workflow ----
      status: {
        type: Sequelize.ENUM('new', 'shortlisted', 'interviewing', 'rejected', 'hired'),
        allowNull: false,
        defaultValue: 'new',
      },
      admin_notes: { type: Sequelize.TEXT, allowNull: true },

      ip: { type: Sequelize.STRING(45), allowNull: true },

      created_at: { allowNull: false, type: Sequelize.DATE },
      updated_at: { allowNull: false, type: Sequelize.DATE },
    });

    await queryInterface.addIndex('job_applications', ['status', 'created_at'], {
      name: 'job_applications_status_created_idx',
    });
    // HR filters by role when a vacancy is open
    await queryInterface.addIndex('job_applications', ['position'], {
      name: 'job_applications_position_idx',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('job_applications');
  },
};
