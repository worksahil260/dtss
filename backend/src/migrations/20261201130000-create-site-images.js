'use strict';

// WHY THIS TABLE
// Most of the website's imagery is NOT in any content table. Hero banners,
// industry cards, service icons and section photographs live as hardcoded URLs
// in the frontend's src/config/*.js — roughly 40 images that previously needed
// a developer, a build and a deploy to change.
//
// This is the override layer. The config file still supplies the DEFAULT image,
// so the site works with an empty table and nothing breaks if a row is deleted.
// When a row exists for a key, it wins.
//
// Chosen over moving every page's content into the database (the page/block CMS
// we decided against): it solves the actual problem — swapping artwork — without
// making page structure editable, which is a far larger undertaking for content
// that changes twice a year.

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('site_images', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },

      // A stable dotted path naming the slot: "home.hero",
      // "industry.manufacturing.banner", "service.soft-services.icon".
      //
      // The frontend asks for a key, not an id, so a row can be deleted and
      // recreated without the page losing its image.
      image_key: { type: Sequelize.STRING(191), allowNull: false, unique: true },

      // human-readable, shown in the admin list — "Homepage hero"
      label: { type: Sequelize.STRING(191), allowNull: false },

      // groups the admin screen: "Homepage", "Industries", "Services"
      group_name: { type: Sequelize.STRING(80), allowNull: true },

      // the override itself — an upload or an absolute URL, same pattern as
      // every other asset in phase 2
      file_id: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: { model: 'files', key: 'id' },
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE',
      },
      image_url: { type: Sequelize.STRING(500), allowNull: true },

      // what the frontend config ships, recorded so the admin screen can show
      // "currently using the default" and offer a revert
      default_url: { type: Sequelize.STRING(500), allowNull: true },

      alt_text: { type: Sequelize.STRING(255), allowNull: true },

      updated_by: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: { model: 'users', key: 'id' },
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE',
      },

      created_at: { allowNull: false, type: Sequelize.DATE },
      updated_at: { allowNull: false, type: Sequelize.DATE },
    });

    await queryInterface.addIndex('site_images', ['image_key'], { name: 'site_images_key_idx' });
    await queryInterface.addIndex('site_images', ['group_name'], { name: 'site_images_group_idx' });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('site_images');
  },
};
