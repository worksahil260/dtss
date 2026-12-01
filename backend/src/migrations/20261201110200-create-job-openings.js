'use strict';

const { publishing, authorship, timestamps } = require('../utils/migration-columns');

// WHY THIS TABLE
// Replaces the hardcoded `vacancies.items` in careers-data.js. This is the
// cheapest real CMS win on the site: roles open and close constantly, and right
// now closing one requires a developer, a build and a deploy.
//
// It also lets job_applications link to a real opening instead of a free-text
// position string — see the FK added at the end of this migration.

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('job_openings', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },

      slug: { type: Sequelize.STRING(191), allowNull: false, unique: true },
      title: { type: Sequelize.STRING(150), allowNull: false },

      // mirrors the current card: industry / location / experience
      industry: { type: Sequelize.STRING(120), allowNull: true },
      location: { type: Sequelize.STRING(255), allowNull: true },
      experience: { type: Sequelize.STRING(120), allowNull: true },

      employment_type: {
        type: Sequelize.ENUM('full_time', 'part_time', 'contract', 'internship'),
        allowNull: false,
        defaultValue: 'full_time',
      },

      description: { type: Sequelize.TEXT, allowNull: true },
      // [{ ... }] bullet lists for responsibilities and requirements
      responsibilities: { type: Sequelize.JSON, allowNull: true },
      requirements: { type: Sequelize.JSON, allowNull: true },

      // after this date the role stops appearing on the site even if nobody
      // remembered to archive it. HR will forget; the date will not.
      closes_at: { type: Sequelize.DATE, allowNull: true },

      ...publishing(Sequelize),
      ...authorship(Sequelize),
      ...timestamps(Sequelize),
    });

    await queryInterface.addIndex('job_openings', ['status', 'published_at'], {
      name: 'job_openings_status_published_idx',
    });

    // Phase 1 left job_applications.position as free text because this table
    // did not exist yet. Now it does, so applications can point at a real
    // opening. NULLABLE and SET NULL: existing applications keep working, and
    // deleting an old vacancy must not delete the people who applied to it.
    await queryInterface.addColumn('job_applications', 'job_opening_id', {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: { model: 'job_openings', key: 'id' },
      onDelete: 'SET NULL',
      onUpdate: 'CASCADE',
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('job_applications', 'job_opening_id');
    await queryInterface.dropTable('job_openings');
  },
};
