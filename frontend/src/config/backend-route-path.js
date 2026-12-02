// Every API endpoint the frontend talks to, in one place.
//
// Mirrors the backend's route table. Keeping them here rather than inline in
// service functions means a path change is one edit, and a typo is visible.

const paths = {
  auth: {
    login: "/auth/login",
    refresh: "/auth/refresh",
    logout: "/auth/logout",
    logoutAll: "/auth/logout-all",
    me: "/auth/me",
    changePassword: "/auth/change-password",
  },

  dashboard: {
    summary: "/dashboard/summary",
  },

  // ---------- form capture (public writes, admin reads) ----------
  enquiries: {
    create: "/enquiries",
    list: "/enquiries/admin",
    stats: "/enquiries/admin/stats",
    detail: (id) => `/enquiries/admin/${id}`,
  },

  applications: {
    create: "/applications",
    list: "/applications/admin",
    stats: "/applications/admin/stats",
    detail: (id) => `/applications/admin/${id}`,
  },

  reportDownloads: {
    create: "/report-downloads",
    list: "/report-downloads/admin",
    stats: "/report-downloads/admin/stats",
  },

  files: {
    // public — images and documents only; the backend refuses resumes here
    raw: (id) => `/files/${id}/raw`,
    // authenticated — the only way to read a CV
    download: (id) => `/files/${id}/download`,
    remove: (id) => `/files/${id}`,
  },

  users: {
    list: "/users",
    create: "/users",
    detail: (id) => `/users/${id}`,
    password: (id) => `/users/${id}/password`,
  },

  siteImages: {
    // public: every override as one { key: url } map
    publicMap: "/site-images",
    list: "/site-images/admin",
    sync: "/site-images/admin/sync",
    detail: (id) => `/site-images/admin/${id}`,
  },

  // ---------- content ----------
  // Every content type exposes an identical endpoint set, so one helper builds
  // them all. Adding a seventh type is one line.
  content: (type) => ({
    publicList: `/${type}`,
    publicDetail: (slug) => `/${type}/${slug}`,
    list: `/${type}/admin`,
    create: `/${type}/admin`,
    detail: (id) => `/${type}/admin/${id}`,
    publish: (id) => `/${type}/admin/${id}/publish`,
    unpublish: (id) => `/${type}/admin/${id}/unpublish`,
    restore: (id) => `/${type}/admin/${id}/restore`,
  }),
};

// the six content types, by their API segment
export const CONTENT_TYPES = {
  blogs: "blogs",
  caseStudies: "case-studies",
  jobOpenings: "job-openings",
  gallery: "gallery",
  sampark: "sampark",
  documents: "documents",
};

// endpoints that exist only on one content type
export const contentExtras = {
  jobOpenings: {
    openPositions: "/job-openings/open-positions",
  },
  gallery: {
    images: (albumId) => `/gallery/admin/${albumId}/images`,
    reorder: (albumId) => `/gallery/admin/${albumId}/images/reorder`,
    image: (imageId) => `/gallery/admin/images/${imageId}`,
  },
  documents: {
    all: "/documents/all",
    byCategory: (category) => `/documents/category/${category}`,
    files: (groupId) => `/documents/admin/${groupId}/documents`,
    file: (documentId) => `/documents/admin/documents/${documentId}`,
  },
};

export default paths;
