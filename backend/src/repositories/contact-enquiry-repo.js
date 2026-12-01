const { Op } = require("sequelize");
const CrudRepository = require("./crud-repo");
const { ContactEnquiry, User } = require("../models");

class ContactEnquiryRepo extends CrudRepository {
  constructor() {
    super(ContactEnquiry);
  }

  // the admin inbox: paged, filterable by status, searchable across the fields
  // a person would actually type into a search box
  async listEnquiries({ page, limit, status, search, assignedTo }) {
    const where = {};

    if (status) where.status = status;
    if (assignedTo) where.assignedTo = assignedTo;

    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
        { company: { [Op.like]: `%${search}%` } },
        { phone: { [Op.like]: `%${search}%` } },
      ];
    }

    return this.findPaginated({
      page,
      limit,
      where,
      // join the assignee so the table can show "Assigned to: Priya" without
      // the frontend making a second request per row
      include: [{ model: User, as: "assignee", attributes: ["id", "name", "email"] }],
    });
  }

  async getWithAssignee(id) {
    return this.model.findByPk(id, {
      include: [{ model: User, as: "assignee", attributes: ["id", "name", "email"] }],
    });
  }

  // dashboard tiles. one grouped query instead of five count() calls
  async countByStatus() {
    const rows = await this.model.findAll({
      attributes: [
        "status",
        [this.model.sequelize.fn("COUNT", this.model.sequelize.col("id")), "count"],
      ],
      group: ["status"],
      raw: true,
    });

    return rows.reduce((acc, row) => ({ ...acc, [row.status]: Number(row.count) }), {});
  }
}

module.exports = ContactEnquiryRepo;
