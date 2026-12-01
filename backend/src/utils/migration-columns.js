'use strict';

// Column groups every Phase 2 content table shares. Written once here so the
// publishing workflow is identical across blogs, case studies, job openings,
// gallery albums, Sampark issues and the compliance library — and so adding a
// ninth content type later cannot accidentally invent its own conventions.
//
// Used from a migration as:
//   const { publishing, authorship, timestamps } = require('../utils/migration-columns');
//   await queryInterface.createTable('blog_posts', {
//     id: ..., title: ..., ...publishing(Sequelize), ...authorship(Sequelize), ...timestamps(Sequelize),
//   });

// Draft / published / archived, plus when it went live.
//
// Why a status column rather than just deleting unpublished rows: the admin
// panel needs somewhere to keep work in progress, and `archived` lets old
// content disappear from the site without being destroyed.
//
// Why published_at is separate from created_at: a post written in January and
// published in March should be listed under March. The public list orders by
// published_at, never created_at.
const publishing = (Sequelize) => ({
  status: {
    type: Sequelize.ENUM('draft', 'published', 'archived'),
    allowNull: false,
    defaultValue: 'draft',
  },
  published_at: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  // manual ordering for lists a human curates (featured posts, document groups).
  // lower numbers first; ties fall back to published_at
  sort_order: {
    type: Sequelize.INTEGER,
    allowNull: false,
    defaultValue: 0,
  },
});

// Who created and last edited the row.
//
// SET NULL rather than CASCADE: a blog post must not vanish because the person
// who wrote it left the company.
const authorship = (Sequelize) => ({
  created_by: {
    type: Sequelize.INTEGER,
    allowNull: true,
    references: { model: 'users', key: 'id' },
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE',
  },
  updated_by: {
    type: Sequelize.INTEGER,
    allowNull: true,
    references: { model: 'users', key: 'id' },
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE',
  },
});

// created_at / updated_at / deleted_at.
//
// deleted_at is soft delete (Sequelize `paranoid: true`). Content deletion in an
// admin panel is almost always a mistake someone wants undone, and a row that
// is merely flagged can be restored. It costs one nullable column now and is
// painful to retrofit once there are 22 tables.
const timestamps = (Sequelize) => ({
  created_at: { allowNull: false, type: Sequelize.DATE },
  updated_at: { allowNull: false, type: Sequelize.DATE },
  deleted_at: { allowNull: true, type: Sequelize.DATE },
});

// Search-engine fields. Nullable — when empty the service falls back to the
// title and excerpt, so an editor is never forced to fill them in.
const seo = (Sequelize) => ({
  meta_title: { type: Sequelize.STRING(180), allowNull: true },
  meta_description: { type: Sequelize.STRING(300), allowNull: true },
});

// How an image is attached to a content row. TWO nullable columns on purpose:
//
//   file_id    a file uploaded through the admin panel (FK into `files`)
//   image_url  an absolute URL — this is how all existing content is stored,
//              pointing at dtss.in
//
// Existing content migrates as image_url with no uploading, new content uses
// file_id, and the service resolves whichever is set into a single `image`
// field in the API response. Collapsing them into one string column would mean
// deleting a file silently leaves a dead link with nothing to detect it.
const image = (Sequelize, prefix = '') => ({
  [`${prefix}file_id`]: {
    type: Sequelize.INTEGER,
    allowNull: true,
    references: { model: 'files', key: 'id' },
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE',
  },
  [`${prefix}image_url`]: {
    type: Sequelize.STRING(500),
    allowNull: true,
  },
});

module.exports = { publishing, authorship, timestamps, seo, image };
