const { Op } = require("sequelize");
const CrudRepository = require("./crud-repo");
const { User } = require("../models");

// Repositories own QUERIES only. No business rules, no AppError — those belong
// in the service. Anything CrudRepository already does (create/get/update/
// destroy/findPaginated/count) is inherited and not repeated here.
class UserRepo extends CrudRepository {
  constructor() {
    super(User);
  }

  // login path. the email setter on the model lowercases on write, so we
  // lowercase here too or a mixed-case login would miss the row
  async findByEmail(email) {
    return this.findOne({ email: String(email || "").trim().toLowerCase() });
  }

  // admin user list with a name/email search box
  async listUsers({ page, limit, search, role, isActive }) {
    const where = {};

    if (role) where.role = role;
    if (typeof isActive === "boolean") where.isActive = isActive;

    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
      ];
    }

    return this.findPaginated({ page, limit, where });
  }

  async touchLastLogin(id) {
    return this.model.update({ lastLoginAt: new Date() }, { where: { id } });
  }
}

module.exports = UserRepo;
