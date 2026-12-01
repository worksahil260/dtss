'use strict';

// WHY THIS TABLE
// One place for every uploaded file, rather than a `resume_path` string on
// job_applications and another path column on the next table that needs one.
//
// Two reasons it is its own table:
//   1. `purpose` lets the same mechanism serve resumes now and gallery images,
//      compliance PDFs and Sampark issues in phase 2 — no new upload code.
//   2. The real filename is never exposed. Files are served through
//      /api/v1/files/:id, which checks the caller is an admin first. A resume
//      sitting at a guessable public URL would be a privacy problem.

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('files', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      // what the visitor called it — shown in the admin panel and used as the
      // download filename
      original_name: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      // what we called it on disk: a random name, so two people uploading
      // "resume.pdf" cannot overwrite each other and nobody can guess a URL
      stored_name: {
        type: Sequelize.STRING(255),
        allowNull: false,
        unique: true,
      },
      mime_type: {
        type: Sequelize.STRING(127),
        allowNull: false,
      },
      size_bytes: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      // path relative to the uploads root. relative, so moving the folder or
      // switching to S3 later does not invalidate every row
      storage_path: {
        type: Sequelize.STRING(500),
        allowNull: false,
      },
      // which feature the file belongs to. drives retention and access rules
      purpose: {
        type: Sequelize.ENUM('resume', 'document', 'image', 'other'),
        allowNull: false,
        defaultValue: 'other',
      },
      // null for public uploads (a visitor attaching a CV), set when an admin
      // uploads through the panel
      uploaded_by: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: { model: 'users', key: 'id' },
        // keep the file if the admin who uploaded it is deleted
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE',
      },
      created_at: { allowNull: false, type: Sequelize.DATE },
      updated_at: { allowNull: false, type: Sequelize.DATE },
    });

    await queryInterface.addIndex('files', ['purpose'], { name: 'files_purpose_idx' });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('files');
  },
};
