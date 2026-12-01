'use strict';

const { publishing, authorship, timestamps, image } = require('../utils/migration-columns');

// WHY TWO TABLES
// Replaces galleryYears in media-data.js, which nests images inside a year.
//
// Normalised rather than a JSON array of images, because unlike blog sections
// these ARE manipulated individually: an admin adds one photo, deletes another,
// reorders them, sets a caption. Each of those is a single-row operation on a
// child table, versus rewriting a whole JSON blob and hoping two editors never
// save at once.

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('gallery_albums', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },

      slug: { type: Sequelize.STRING(191), allowNull: false, unique: true },
      title: { type: Sequelize.STRING(200), allowNull: false },

      // the site groups the gallery by year, so this drives the year tabs.
      // a string not an integer: "2025-26" is a valid label too
      year: { type: Sequelize.STRING(20), allowNull: true },

      description: { type: Sequelize.TEXT, allowNull: true },

      // the album thumbnail. nullable — falls back to the first image
      ...image(Sequelize, 'cover_'),

      ...publishing(Sequelize),
      ...authorship(Sequelize),
      ...timestamps(Sequelize),
    });

    await queryInterface.addIndex('gallery_albums', ['status', 'year'], {
      name: 'gallery_albums_status_year_idx',
    });

    await queryInterface.createTable('gallery_images', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },

      album_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'gallery_albums', key: 'id' },
        // an image has no meaning without its album, so it goes with it
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },

      // same two-column pattern: uploaded file, or an existing dtss.in URL
      ...image(Sequelize),

      // the alt text. not optional in spirit even though it is nullable in the
      // column — the service defaults it from the album title, because an
      // image with no alt text is inaccessible
      alt_text: { type: Sequelize.STRING(255), allowNull: true },
      caption: { type: Sequelize.STRING(500), allowNull: true },

      sort_order: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },

      created_at: { allowNull: false, type: Sequelize.DATE },
      updated_at: { allowNull: false, type: Sequelize.DATE },
      deleted_at: { allowNull: true, type: Sequelize.DATE },
    });

    // an album page loads its images in display order — one indexed lookup
    await queryInterface.addIndex('gallery_images', ['album_id', 'sort_order'], {
      name: 'gallery_images_album_order_idx',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('gallery_images');
    await queryInterface.dropTable('gallery_albums');
  },
};
