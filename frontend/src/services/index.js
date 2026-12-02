import axiosInstance from "@/api";
import backend_paths, { CONTENT_TYPES, contentExtras } from "@/config/backend-route-path";

// Every call returns `response.data.data` — the payload inside the API's
// { status, success, message, data } envelope — so components never have to
// unwrap it twice.
const unwrap = (response) => response?.data?.data;

// ---------------------------------------------------------------- auth
export const loginService = async (credentials) =>
  unwrap(await axiosInstance.post(backend_paths.auth.login, credentials));

export const logoutService = async () =>
  axiosInstance.post(backend_paths.auth.logout);

export const logoutAllService = async () =>
  axiosInstance.post(backend_paths.auth.logoutAll);

export const getMeService = async () => unwrap(await axiosInstance.get(backend_paths.auth.me));

export const changePasswordService = async (payload) =>
  unwrap(await axiosInstance.patch(backend_paths.auth.changePassword, payload));

// ---------------------------------------------------------------- dashboard
export const getDashboardSummary = async () =>
  unwrap(await axiosInstance.get(backend_paths.dashboard.summary));

// ---------------------------------------------------------------- enquiries
export const createEnquiry = async (payload) =>
  unwrap(await axiosInstance.post(backend_paths.enquiries.create, payload));

export const listEnquiries = async (params) =>
  unwrap(await axiosInstance.get(backend_paths.enquiries.list, { params }));

export const getEnquiry = async (id) =>
  unwrap(await axiosInstance.get(backend_paths.enquiries.detail(id)));

export const updateEnquiry = async (id, payload) =>
  unwrap(await axiosInstance.patch(backend_paths.enquiries.detail(id), payload));

export const deleteEnquiry = async (id) =>
  unwrap(await axiosInstance.delete(backend_paths.enquiries.detail(id)));

// ---------------------------------------------------------------- applications
export const createApplication = async (formData) =>
  unwrap(
    await axiosInstance.post(backend_paths.applications.create, formData, {
      // let the browser set the multipart boundary; setting it by hand breaks
      // the upload
      headers: { "Content-Type": "multipart/form-data" },
    })
  );

export const listApplications = async (params) =>
  unwrap(await axiosInstance.get(backend_paths.applications.list, { params }));

export const getApplication = async (id) =>
  unwrap(await axiosInstance.get(backend_paths.applications.detail(id)));

export const updateApplication = async (id, payload) =>
  unwrap(await axiosInstance.patch(backend_paths.applications.detail(id), payload));

export const deleteApplication = async (id) =>
  unwrap(await axiosInstance.delete(backend_paths.applications.detail(id)));

// Resumes are behind authenticate, so they cannot be a plain <a href>. Fetch as
// a blob with the auth header, then hand the browser a temporary object URL.
export const downloadResume = async (fileId, filename = "resume") => {
  const response = await axiosInstance.get(backend_paths.files.download(fileId), {
    responseType: "blob",
  });

  const objectUrl = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  // release the blob, or it is held in memory until the tab closes
  window.URL.revokeObjectURL(objectUrl);
};

// ---------------------------------------------------------------- report downloads
export const createReportDownload = async (payload) =>
  unwrap(await axiosInstance.post(backend_paths.reportDownloads.create, payload));

export const listReportDownloads = async (params) =>
  unwrap(await axiosInstance.get(backend_paths.reportDownloads.list, { params }));

// ---------------------------------------------------------------- users
export const listUsers = async (params) =>
  unwrap(await axiosInstance.get(backend_paths.users.list, { params }));

export const createUser = async (payload) =>
  unwrap(await axiosInstance.post(backend_paths.users.create, payload));

export const updateUser = async (id, payload) =>
  unwrap(await axiosInstance.patch(backend_paths.users.detail(id), payload));

export const deleteUser = async (id) =>
  unwrap(await axiosInstance.delete(backend_paths.users.detail(id)));

export const resetUserPassword = async (id, newPassword) =>
  unwrap(await axiosInstance.patch(backend_paths.users.password(id), { newPassword }));

// ---------------------------------------------------------------- site images
export const getSiteImageMap = async () =>
  unwrap(await axiosInstance.get(backend_paths.siteImages.publicMap));

export const listSiteImages = async () =>
  unwrap(await axiosInstance.get(backend_paths.siteImages.list));

export const syncSiteImageSlots = async (slots) =>
  unwrap(await axiosInstance.post(backend_paths.siteImages.sync, { slots }));

export const setSiteImage = async (id, formData) =>
  unwrap(
    await axiosInstance.patch(backend_paths.siteImages.detail(id), formData, {
      headers: { "Content-Type": "multipart/form-data" },
    })
  );

export const clearSiteImage = async (id) =>
  unwrap(await axiosInstance.delete(backend_paths.siteImages.detail(id)));

// ---------------------------------------------------------------- content
// All six content types share an endpoint shape, so one factory serves them all
// rather than six near-identical blocks.
//
//   const blogs = contentService(CONTENT_TYPES.blogs);
//   await blogs.list({ page: 1, status: "draft" });
export const contentService = (type) => {
  const routes = backend_paths.content(type);

  return {
    // public
    publicList: async (params) => unwrap(await axiosInstance.get(routes.publicList, { params })),
    publicDetail: async (slug) => unwrap(await axiosInstance.get(routes.publicDetail(slug))),

    // admin
    list: async (params) => unwrap(await axiosInstance.get(routes.list, { params })),
    get: async (id) => unwrap(await axiosInstance.get(routes.detail(id))),
    create: async (payload) => unwrap(await axiosInstance.post(routes.create, payload)),
    update: async (id, payload) => unwrap(await axiosInstance.patch(routes.detail(id), payload)),
    publish: async (id) => unwrap(await axiosInstance.patch(routes.publish(id))),
    unpublish: async (id) => unwrap(await axiosInstance.patch(routes.unpublish(id))),
    restore: async (id) => unwrap(await axiosInstance.patch(routes.restore(id))),
    remove: async (id) => unwrap(await axiosInstance.delete(routes.detail(id))),
  };
};

export const blogsApi = contentService(CONTENT_TYPES.blogs);
export const caseStudiesApi = contentService(CONTENT_TYPES.caseStudies);
export const jobOpeningsApi = contentService(CONTENT_TYPES.jobOpenings);
export const galleryApi = contentService(CONTENT_TYPES.gallery);
export const samparkApi = contentService(CONTENT_TYPES.sampark);
export const documentsApi = contentService(CONTENT_TYPES.documents);

// ---------------------------------------------------------------- content extras
export const getOpenPositions = async () =>
  unwrap(await axiosInstance.get(contentExtras.jobOpenings.openPositions));

export const listAlbumImages = async (albumId) =>
  unwrap(await axiosInstance.get(contentExtras.gallery.images(albumId)));

export const addAlbumImage = async (albumId, formData) =>
  unwrap(
    await axiosInstance.post(contentExtras.gallery.images(albumId), formData, {
      headers: { "Content-Type": "multipart/form-data" },
    })
  );

export const updateAlbumImage = async (imageId, payload) =>
  unwrap(await axiosInstance.patch(contentExtras.gallery.image(imageId), payload));

export const deleteAlbumImage = async (imageId) =>
  unwrap(await axiosInstance.delete(contentExtras.gallery.image(imageId)));

export const reorderAlbumImages = async (albumId, orderedIds) =>
  unwrap(await axiosInstance.patch(contentExtras.gallery.reorder(albumId), { orderedIds }));

export const getAllDocuments = async () =>
  unwrap(await axiosInstance.get(contentExtras.documents.all));

export const listGroupDocuments = async (groupId) =>
  unwrap(await axiosInstance.get(contentExtras.documents.files(groupId)));

export const addGroupDocument = async (groupId, formData) =>
  unwrap(
    await axiosInstance.post(contentExtras.documents.files(groupId), formData, {
      headers: { "Content-Type": "multipart/form-data" },
    })
  );

export const deleteGroupDocument = async (documentId) =>
  unwrap(await axiosInstance.delete(contentExtras.documents.file(documentId)));
