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
  CONTACT: "/contact",

  // legal
  PRIVACY_POLICY: "/privacy-policy",
  COOKIE_POLICY: "/cookie-policy",

  LOGIN: "/login",
  REGISTER: "/register",
};

// helpers to build detail urls from a slug
export const industryPath = (slug) => `${paths.INDUSTRIES}/${slug}`;
export const servicePath = (slug) => `${paths.SERVICES}/${slug}`;
export const ifmPath = (slug) => `${paths.IFM}/${slug}`;
export const caseStudyPath = (slug) => `${paths.CASE_STUDIES}/${slug}`;
export const blogPath = (slug) => `${paths.BLOGS}/${slug}`;

export default paths;
