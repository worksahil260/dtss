const paths = {
  HOME: "/",

  // company
  ABOUT: "/about",
  SIS_GROUP: "/sis-group",

  // industries we serve (detail pages use INDUSTRY + slug)
  INDUSTRIES: "/industries",
  INDUSTRY: "/industries/:slug",

  // our solutions / service lines (detail pages use SERVICE + slug)
  SERVICES: "/services",
  SERVICE: "/services/:slug",

  // ifm 2.0 (esg, digitisation, automation, contract models, cost optimisation, compliance)
  IFM: "/ifm",
  IFM_PAGE: "/ifm/:slug",

  // resources
  CASE_STUDIES: "/case-studies",
  CASE_STUDY: "/case-studies/:slug",
  BLOGS: "/blogs",
  BLOG: "/blogs/:slug",

  // media
  GALLERY: "/gallery",
  SAMPARK: "/sampark",

  // careers
  CAREERS: "/careers",
  RESUME_UPLOAD: "/careers/apply",

  // contact
  LOCATIONS: "/locations",
  LOCATION: "/locations/:slug",

  CONTACT: "/contact",

  // legal
  PRIVACY_POLICY: "/privacy-policy",
  COOKIE_POLICY: "/cookie-policy",

  LOGIN: "/login",
  REGISTER: "/register",

  // ---------- admin panel ----------
  // everything under /admin is lazy-loaded and behind AuthGuard, so a public
  // visitor never downloads it
  ADMIN: "/admin",
  ADMIN_DASHBOARD: "/admin",
  ADMIN_ENQUIRIES: "/admin/enquiries",
  ADMIN_APPLICATIONS: "/admin/applications",
  ADMIN_REPORT_LEADS: "/admin/report-downloads",
  ADMIN_BLOGS: "/admin/blogs",
  ADMIN_CASE_STUDIES: "/admin/case-studies",
  ADMIN_JOB_OPENINGS: "/admin/job-openings",
  ADMIN_GALLERY: "/admin/gallery",
  ADMIN_SAMPARK: "/admin/sampark",
  ADMIN_DOCUMENTS: "/admin/documents",
  ADMIN_SITE_IMAGES: "/admin/site-images",
  ADMIN_USERS: "/admin/users",
};

// detail / edit urls inside the admin panel
export const adminEditPath = (section, id) => `/admin/${section}/${id}`;
export const adminNewPath = (section) => `/admin/${section}/new`;

// helpers to build detail urls from a slug
export const industryPath = (slug) => `${paths.INDUSTRIES}/${slug}`;
export const servicePath = (slug) => `${paths.SERVICES}/${slug}`;
export const ifmPath = (slug) => `${paths.IFM}/${slug}`;
export const caseStudyPath = (slug) => `${paths.CASE_STUDIES}/${slug}`;
export const blogPath = (slug) => `${paths.BLOGS}/${slug}`;
export const locationPath = (slug) => `${paths.LOCATIONS}/${slug}`;

export default paths;
