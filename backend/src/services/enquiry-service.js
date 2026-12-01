const { StatusCodes } = require("http-status-codes");
const AppError = require("../utils/AppError");
const { ContactEnquiryRepo, UserRepo } = require("../repositories");

const enquiryRepo = new ContactEnquiryRepo();
const userRepo = new UserRepo();

// strips angle brackets so a pasted <script> is stored as text rather than
// markup. helmet and the frontend escape output too — this is defence in depth
// for the admin panel, which will render these values
const sanitise = (value) =>
  typeof value === "string" ? value.replace(/[<>]/g, "").trim() : value;

// ---- public ----
const createEnquiry = async (payload, context = {}) => {
  const enquiry = await enquiryRepo.create({
    name: sanitise(payload.name),
    email: payload.email,
    phone: sanitise(payload.phone),
    company: sanitise(payload.company) || null,
    sector: sanitise(payload.sector) || null,
    city: sanitise(payload.city) || null,
    message: sanitise(payload.message) || null,
    sourcePage: payload.sourcePage || null,
    ip: context.ip || null,
    userAgent: context.userAgent ? String(context.userAgent).slice(0, 255) : null,
    status: "new",
  });

  // TODO(phase 1 follow-up): email the sales inbox here. Deliberately not
  // awaited into the response path once added — a slow SMTP server must never
  // make the visitor's form hang or fail.

  return enquiry;
};

// ---- admin ----
const listEnquiries = async (query) => enquiryRepo.listEnquiries(query);

const getEnquiry = async (id) => {
  const enquiry = await enquiryRepo.getWithAssignee(id);
  if (!enquiry) throw new AppError("Enquiry not found", StatusCodes.NOT_FOUND);
  return enquiry;
};

const updateEnquiry = async (id, payload) => {
  await getEnquiry(id); // 404 before we try to update nothing

  // assigning to a user who does not exist would leave a dangling id that
  // renders as blank in the panel
  if (payload.assignedTo) {
    const assignee = await userRepo.get(payload.assignedTo);
    if (!assignee) {
      throw new AppError("Assigned user not found", StatusCodes.BAD_REQUEST);
    }
    if (!assignee.isActive) {
      throw new AppError("Cannot assign to a deactivated user", StatusCodes.BAD_REQUEST);
    }
  }

  await enquiryRepo.update(id, payload);
  return getEnquiry(id);
};

const deleteEnquiry = async (id) => {
  await getEnquiry(id);
  await enquiryRepo.destroy(id);
  return true;
};

// dashboard tile
const getEnquiryStats = async () => {
  const byStatus = await enquiryRepo.countByStatus();
  return {
    total: Object.values(byStatus).reduce((sum, n) => sum + n, 0),
    byStatus,
  };
};

module.exports = {
  createEnquiry,
  listEnquiries,
  getEnquiry,
  updateEnquiry,
  deleteEnquiry,
  getEnquiryStats,
};
