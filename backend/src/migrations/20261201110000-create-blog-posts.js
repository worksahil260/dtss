'use strict';

const { publishing, authorship, timestamps, seo, image } = require('../utils/migration-columns');

// WHY THIS TABLE
// Replaces the `blogs` array in the frontend's src/config/resources-data.js.
// Blogs are the clearest case for a CMS: marketing writes them, they are
// time-stamped, and a code deploy to publish one is absurd.

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('blog_posts', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },

      // the URL. 191 so it can carry a UNIQUE index under utf8mb4
      slug: { type: Sequelize.STRING(191), allowNull: false, unique: true },
      title: { type: Sequelize.STRING(255), allowNull: false },

      // the little label on the card ("Integrated FM"). free text, not an enum:
      // editors invent new ones and should not need a migration to do it
      tag: { type: Sequelize.STRING(80), allowNull: true },
      read_time: { type: Sequelize.STRING(30), allowNull: true },

      // shown on the listing card
      excerpt: { type: Sequelize.TEXT, allowNull: true },

      // The body, as the array of { heading?, paragraphs[] } the frontend
      // already renders.
      //
      // Stored as JSON rather than split into a blog_sections table because it
      // is written once and always read whole — nothing ever queries "find me
      // the third paragraph". A child table would add a join and an ordering
      // column for no gain.
      //
      // (This is NOT the same as the Phase 3 page_blocks question. These
      // sections have ONE fixed shape, so the admin editor is a simple
      // repeater. Page blocks are polymorphic, which is the hard part.)
      sections: { type: Sequelize.JSON, allowNull: true },

      ...image(Sequelize, 'cover_'),
      ...seo(Sequelize),
      ...publishing(Sequelize),
      ...authorship(Sequelize),
      ...timestamps(Sequelize),
    });

    // the public list is "published, newest first" — this serves it exactly
    await queryInterface.addIndex('blog_posts', ['status', 'published_at'], {
      name: 'blog_posts_status_published_idx',
    });
    await queryInterface.addIndex('blog_posts', ['slug'], { name: 'blog_posts_slug_idx' });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('blog_posts');
  },
};
