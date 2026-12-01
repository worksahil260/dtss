'use strict';

const { publishing, authorship, timestamps, seo, image } = require('../utils/migration-columns');

// WHY THIS TABLE
// Replaces the `caseStudies` array in resources-data.js. These are sales
// collateral — new ones appear whenever a client signs off on one, which is
// exactly the cadence a CMS exists for.

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('case_studies', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },

      slug: { type: Sequelize.STRING(191), allowNull: false, unique: true },
      title: { type: Sequelize.STRING(255), allowNull: false },

      // which industry practice it belongs to. free text matching the industry
      // names on the site, so the listing can filter without a join
      sector: { type: Sequelize.STRING(80), allowNull: true },
      summary: { type: Sequelize.TEXT, allowNull: true },

      // Three fixed-shape repeaters, stored as JSON:
      //   key_details    [{ label, value }]            e.g. "Total area" / "0.4 mn sq. ft."
      //   scope          [{ title, description }]      services delivered
      //   transformations[{ challenge, solution, value[] }]  the before/after story
      //
      // Each has one known shape, so the admin UI is a repeater field per
      // section, and nothing is ever queried from inside them.
      key_details: { type: Sequelize.JSON, allowNull: true },
      scope: { type: Sequelize.JSON, allowNull: true },
      transformations: { type: Sequelize.JSON, allowNull: true },

      ...image(Sequelize, 'cover_'),
      ...seo(Sequelize),
      ...publishing(Sequelize),
      ...authorship(Sequelize),
      ...timestamps(Sequelize),
    });

    await queryInterface.addIndex('case_studies', ['status', 'published_at'], {
      name: 'case_studies_status_published_idx',
    });
    await queryInterface.addIndex('case_studies', ['sector'], { name: 'case_studies_sector_idx' });
    await queryInterface.addIndex('case_studies', ['slug'], { name: 'case_studies_slug_idx' });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('case_studies');
  },
};
