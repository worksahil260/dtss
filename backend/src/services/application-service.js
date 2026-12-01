const { StatusCodes } = require("http-status-codes");
const AppError = require("../utils/AppError");
const { JobApplicationRepo } = require("../repositories");
const fileService = require("./file-service");

const applicationRepo = new JobApplicationRepo();

const sanitise = (value) =>
  typeof value === "string" ? value.replace(/[<>]/g, "").trim() : value;

// ---- public ----
const createApplication = async (payload, multerFile, context = {}) => {
  let resumeFileId = null;

  // The CV is optional at the database level on purpose. If the upload fails
  // we still capture the applicant — a lead with no attachment beats no lead,
  // and HR can ask for the CV by email.
  if (multerFile) {
    const file = await fileService.saveUploadedFile(multerFile, { purpose: "resume" });
    resumeFileId = file.id;
  }

  const application = await applicationRepo.create({
    name: sanitise(payload.name),
    email: payload.email,
    phone: sanitise(payload.phone),
    position: sanitise(payload.position),
    experience: sanitise(payload.experience) || null,
    location: sanitise(payload.location) || null,
    coverNote: sanitise(payload.coverNote) || null,
    resumeFileId,
    ip: context.ip || null,
    status: "new",
  });

  return applicationRepo.getWithResume(application.id);
};

// ---- admin ----
const listApplications = async (query) => applicationRepo.listApplications(query);

const getApplication = async (id) => {
  const application = await applicationRepo.getWithResume(id);
  if (!application) throw new AppError("Application not found", StatusCodes.NOT_FOUND);
  return application;
};

const updateApplication = async (id, payload) => {
  await getApplication(id);
  await applicationRepo.update(id, payload);
  return getApplication(id);
};

const deleteApplication = async (id) => {
  const application = await getApplication(id);

  // delete the CV too. keeping a stranger's personal document after their
  // application is removed is a data-protection problem, not a feature
  if (application.resumeFileId) {
    await fileService.deleteFile(application.resumeFileId).catch(() => {});
  }

  await applicationRepo.destroy(id);
  return true;
};

const getApplicationStats = async () => {
  const [total, newCount, shortlisted, positions] = await Promise.all([
    applicationRepo.count(),
    applicationRepo.count({ status: "new" }),
    applicationRepo.count({ status: "shortlisted" }),
    applicationRepo.distinctPositions(),
  ]);

  return { total, new: newCount, shortlisted, positions };
};

module.exports = {
  createApplication,
  listApplications,
  getApplication,
  updateApplication,
  deleteApplication,
  getApplicationStats,
};
