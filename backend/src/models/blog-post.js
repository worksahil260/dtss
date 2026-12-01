'use strict';

const { Model } = require('sequelize');
const { contentOptions, contentAssociations, assetField, jsonField } = require('./_content-mixin');

module.exports = (sequelize, DataTypes) => {
  class BlogPost extends Model {
    static associate(models) {
      contentAssociations(this, models);
      this.belongsTo(models.File, { foreignKey: 'coverFileId', as: 'coverFile' });
    }

  }

  BlogPost.init(
    {
      slug: { type: DataTypes.STRING(191), allowNull: false, unique: true },
      title: { type: DataTypes.STRING(255), allowNull: false },
      tag: { type: DataTypes.STRING(80), allowNull: true },
      readTime: { type: DataTypes.STRING(30), allowNull: true },
      excerpt: { type: DataTypes.TEXT, allowNull: true },
      sections: jsonField(DataTypes, 'sections'),

      coverFileId: { type: DataTypes.INTEGER, allowNull: true },
      coverImageUrl: { type: DataTypes.STRING(500), allowNull: true },
      // one field the frontend reads, whichever of the two above is set
      coverImage: assetField(DataTypes, 'coverFileId', 'coverImageUrl'),

      metaTitle: { type: DataTypes.STRING(180), allowNull: true },
      metaDescription: { type: DataTypes.STRING(300), allowNull: true },

      status: {
        type: DataTypes.ENUM('draft', 'published', 'archived'),
        allowNull: false,
        defaultValue: 'draft',
      },
      publishedAt: { type: DataTypes.DATE, allowNull: true },
      sortOrder: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },

      createdBy: { type: DataTypes.INTEGER, allowNull: true },
      updatedBy: { type: DataTypes.INTEGER, allowNull: true },
    },
    { sequelize, modelName: 'BlogPost', tableName: 'blog_posts', ...contentOptions() }
  );

  return BlogPost;
};
