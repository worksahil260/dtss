const { StatusCodes } = require("http-status-codes");
const AppError = require("../utils/AppError");
const { UserRepo, RefreshTokenRepo } = require("../repositories");

const userRepo = new UserRepo();
const refreshTokenRepo = new RefreshTokenRepo();

// Team management inside the admin panel: who can log in, and as what.

const createUser = async (payload) => {
  const existing = await userRepo.findByEmail(payload.email);

  // Checked here rather than relying on the unique index, so the caller gets a
  // 409 with a clear message instead of a 500 from a constraint violation.
  if (existing) {
    throw new AppError("A user with this email already exists", StatusCodes.CONFLICT);
  }

  // `password` is the virtual field; the model hook hashes it
  return userRepo.create({
    name: payload.name,
    email: payload.email,
    password: payload.password,
    role: payload.role || "editor",
  });
};

const listUsers = async (query) => userRepo.listUsers(query);

const getUser = async (id) => {
  const user = await userRepo.get(id);
  if (!user) throw new AppError("User not found", StatusCodes.NOT_FOUND);
  return user;
};

const updateUser = async (id, payload, actingUser) => {
  const user = await getUser(id);

  // Guard rails that only make sense as business rules, which is why they live
  // in the service and not in Joi or the model:

  // 1. nobody can change their own role or lock themselves out
  if (actingUser && actingUser.id === user.id) {
    if (payload.role && payload.role !== user.role) {
      throw new AppError("You cannot change your own role", StatusCodes.FORBIDDEN);
    }
    if (payload.isActive === false) {
      throw new AppError("You cannot deactivate your own account", StatusCodes.FORBIDDEN);
    }
  }

  // 2. the last active super_admin must remain. without this, one careless
  //    edit can leave the panel with nobody able to administer it
  const losingSuperAdmin =
    user.role === "super_admin" &&
    ((payload.role && payload.role !== "super_admin") || payload.isActive === false);

  if (losingSuperAdmin) {
    const remaining = await userRepo.count({ role: "super_admin", isActive: true });
    if (remaining <= 1) {
      throw new AppError(
        "Cannot remove the last active super admin",
        StatusCodes.CONFLICT
      );
    }
  }

  await userRepo.update(id, payload);

  // deactivating someone must end their sessions immediately, not whenever
  // their refresh token happens to expire
  if (payload.isActive === false) {
    await refreshTokenRepo.revokeAllForUser(id);
  }

  return getUser(id);
};

// admin-set password, no `currentPassword` needed — used when someone is locked
// out. Distinct from changePassword in auth-service, which is self-service.
const resetPassword = async (id, newPassword) => {
  const user = await getUser(id);
  user.password = newPassword;
  await user.save();
  await refreshTokenRepo.revokeAllForUser(id);
  return true;
};

const deleteUser = async (id, actingUser) => {
  const user = await getUser(id);

  if (actingUser && actingUser.id === user.id) {
    throw new AppError("You cannot delete your own account", StatusCodes.FORBIDDEN);
  }

  if (user.role === "super_admin") {
    const remaining = await userRepo.count({ role: "super_admin", isActive: true });
    if (remaining <= 1) {
      throw new AppError("Cannot delete the last super admin", StatusCodes.CONFLICT);
    }
  }

  // Hard delete. refresh_tokens cascades, and contact_enquiries.assigned_to is
  // ON DELETE SET NULL, so enquiries survive with no assignee rather than
  // vanishing with the user.
  await userRepo.destroy(id);
  return true;
};

module.exports = {
  createUser,
  listUsers,
  getUser,
  updateUser,
  resetPassword,
  deleteUser,
};
