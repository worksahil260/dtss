const Joi = require("joi");

// Shared pieces, so every content type validates publishing the same way.

const publishing = {
  status: Joi.string().valid("draft", "published", "archived"),
  publishedAt: Joi.date().allow(null),
  sortOrder: Joi.number().integer().min(0),
};

const seo = {
  metaTitle: Joi.string().trim().max(180).allow("", null),
  metaDescription: Joi.string().trim().max(300).allow("", null),
};

const imageFields = (prefix = "") => ({
  [`${prefix}FileId`]: Joi.number().integer().positive().allow(null),
  [`${prefix}ImageUrl`]: Joi.string().uri().max(500).allow("", null),
});

// the public list query: ?page=1&limit=12&search=...
const publicListSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(12),
  search: Joi.string().trim().max(120).allow(""),
  tag: Joi.string().trim().max(80),
  sector: Joi.string().trim().max(80),
  year: Joi.string().trim().max(20),
});

// the admin list adds a status filter — the whole reason it is separate
const adminListSchema = publicListSchema.keys({
  status: Joi.string().valid("draft", "published", "archived"),
});

const slugParamSchema = Joi.object({
  slug: Joi.string().trim().max(191).required(),
});

// ---------- blog ----------
const blogBase = {
  title: Joi.string().trim().min(3).max(255),
  slug: Joi.string().trim().max(191),
  tag: Joi.string().trim().max(80).allow("", null),
  readTime: Joi.string().trim().max(30).allow("", null),
  excerpt: Joi.string().trim().max(2000).allow("", null),
  // [{ heading?, paragraphs: [string] }]
  sections: Joi.array().items(
    Joi.object({
      heading: Joi.string().trim().max(255).allow("", null),
      paragraphs: Joi.array().items(Joi.string().allow("")).default([]),
    })
  ),
  ...imageFields("cover"),
  ...seo,
  ...publishing,
};

const createBlogSchema = Joi.object(blogBase).fork(["title"], (s) => s.required());
const updateBlogSchema = Joi.object(blogBase).min(1);

// ---------- case study ----------
const caseStudyBase = {
  title: Joi.string().trim().min(3).max(255),
  slug: Joi.string().trim().max(191),
  sector: Joi.string().trim().max(80).allow("", null),
  summary: Joi.string().trim().max(2000).allow("", null),
  keyDetails: Joi.array().items(
    Joi.object({ label: Joi.string().max(120).required(), value: Joi.string().max(200).required() })
  ),
  scope: Joi.array().items(
    Joi.object({ title: Joi.string().max(150).required(), description: Joi.string().max(1000).allow("") })
  ),
  transformations: Joi.array().items(
    Joi.object({
      challenge: Joi.string().max(500).required(),
      solution: Joi.string().max(500).allow(""),
      value: Joi.array().items(Joi.string().max(300)).default([]),
    })
  ),
  ...imageFields("cover"),
  ...seo,
  ...publishing,
};

const createCaseStudySchema = Joi.object(caseStudyBase).fork(["title"], (s) => s.required());
const updateCaseStudySchema = Joi.object(caseStudyBase).min(1);

// ---------- job opening ----------
const jobOpeningBase = {
  title: Joi.string().trim().min(3).max(150),
  slug: Joi.string().trim().max(191),
  industry: Joi.string().trim().max(120).allow("", null),
  location: Joi.string().trim().max(255).allow("", null),
  experience: Joi.string().trim().max(120).allow("", null),
  employmentType: Joi.string().valid("full_time", "part_time", "contract", "internship"),
  description: Joi.string().trim().max(5000).allow("", null),
  responsibilities: Joi.array().items(Joi.string().max(500)),
  requirements: Joi.array().items(Joi.string().max(500)),
  closesAt: Joi.date().allow(null),
  ...publishing,
};

const createJobOpeningSchema = Joi.object(jobOpeningBase).fork(["title"], (s) => s.required());
const updateJobOpeningSchema = Joi.object(jobOpeningBase).min(1);

// ---------- gallery ----------
const albumBase = {
  title: Joi.string().trim().min(2).max(200),
  slug: Joi.string().trim().max(191),
  year: Joi.string().trim().max(20).allow("", null),
  description: Joi.string().trim().max(2000).allow("", null),
  ...imageFields("cover"),
  ...publishing,
};

const createAlbumSchema = Joi.object(albumBase).fork(["title"], (s) => s.required());
const updateAlbumSchema = Joi.object(albumBase).min(1);

// multipart, so the file itself is handled by multer not joi
const addImageSchema = Joi.object({
  imageUrl: Joi.string().uri().max(500).allow("", null),
  altText: Joi.string().trim().max(255).allow("", null),
  caption: Joi.string().trim().max(500).allow("", null),
});

const updateImageSchema = Joi.object({
  altText: Joi.string().trim().max(255).allow("", null),
  caption: Joi.string().trim().max(500).allow("", null),
  sortOrder: Joi.number().integer().min(0),
}).min(1);

const reorderSchema = Joi.object({
  orderedIds: Joi.array().items(Joi.number().integer().positive()).min(1).required(),
});

// ---------- sampark ----------
const samparkBase = {
  title: Joi.string().trim().min(2).max(200),
  slug: Joi.string().trim().max(191),
  year: Joi.string().trim().max(20).allow("", null),
  quarter: Joi.string().trim().max(10).allow("", null),
  description: Joi.string().trim().max(2000).allow("", null),
  ...imageFields("cover"),
  pdfFileId: Joi.number().integer().positive().allow(null),
  pdfUrl: Joi.string().uri().max(500).allow("", null),
  ...publishing,
};

const createSamparkSchema = Joi.object(samparkBase).fork(["title"], (s) => s.required());
const updateSamparkSchema = Joi.object(samparkBase).min(1);

// ---------- documents ----------
const groupBase = {
  category: Joi.string().valid("csr", "annual_reports", "client_statutory", "policies"),
  title: Joi.string().trim().min(2).max(150),
  description: Joi.string().trim().max(2000).allow("", null),
  clientName: Joi.string().trim().max(200).allow("", null),
  ...publishing,
};

const createGroupSchema = Joi.object(groupBase).fork(["category", "title"], (s) => s.required());
const updateGroupSchema = Joi.object(groupBase).min(1);

const addDocumentSchema = Joi.object({
  label: Joi.string().trim().min(1).max(255).required(),
  fileUrl: Joi.string().uri().max(500).allow("", null),
});

const categoryParamSchema = Joi.object({
  category: Joi.string().valid("csr", "annual_reports", "client_statutory", "policies").required(),
});

module.exports = {
  publicListSchema,
  adminListSchema,
  slugParamSchema,
  categoryParamSchema,
  createBlogSchema,
  updateBlogSchema,
  createCaseStudySchema,
  updateCaseStudySchema,
  createJobOpeningSchema,
  updateJobOpeningSchema,
  createAlbumSchema,
  updateAlbumSchema,
  addImageSchema,
  updateImageSchema,
  reorderSchema,
  createSamparkSchema,
  updateSamparkSchema,
  createGroupSchema,
  updateGroupSchema,
  addDocumentSchema,
};
