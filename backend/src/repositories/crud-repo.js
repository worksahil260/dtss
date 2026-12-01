const { Logger } = require("../config");

// this is the main class that directly talk with modal  , here we write any custome logic or query like join and custome inside it

class CrudRepository {
  constructor(model) {
    this.model = model;
  }

  // ----------------- CREATE FUNC -----------------//
  async create(data) {
    try {
      const res = await this.model.create(data);
      return res;
    } catch (error) {
      console.log(error);
      Logger.error("Somthing went wrong  in the Crud Repo : Create");
      throw error;
    }
  }
  // ----------------- CREATE FUNC -----------------//

  // ----------------- DELETE FUNC BY PK/ID -----------------//
  async destroy(data) {
    try {
      const res = await this.model.destroy({
        where: {
          id: data,
        },
      });
      return res;
    } catch (error) {
      console.log(error);
      Logger.error("Somthing went wrong  in the Crud Repo : Destroy");
      throw error;
    }
  }
  // ----------------- DELETE FUNC BY PK/ID -----------------//

  // ----------------- GET FUNC BASED ON PK(PRIMARY KEY)/ID -----------------//
  async get(data) {
    try {
      const res = await this.model.findByPk(data);
      return res;
    } catch (error) {
      console.log(error);
      Logger.error("Somthing went wrong  in the Crud Repo : Get");
      throw error;
    }
  }
  // ----------------- GET FUNC BASED ON PK/ID -----------------//

  // ----------------- GET ALL DATA  FUNC-----------------//
  async getAll() {
    try {
      const res = await this.model.findAll();
      return res;
    } catch (error) {
      console.log(error);
      Logger.error("Somthing went wrong  in the Crud Repo : Get");
      throw error;
    }
  }
  // ----------------- GET ALL DATA -----------------//

  // ----------------- UPDATE DATA BASED ON PK/ID -----------------//
  async update(id, data) {
    // data : {col : value , ...}
    try {
      const res = await this.model.update(data, {
        where: { id: id },
      });
      return res;
    } catch (error) {
      Logger.error("Something went wrong in Crud Repo : Update");
      throw error;
    }
  }
  // ----------------- UPDATE DATA BASED ON PK/ID -----------------//

  // ----------------- PAGINATED LIST -----------------//
  // Every admin screen is a table with paging, a status filter and a search box,
  // so that query lives here once instead of in six repositories.
  //
  // findAndCountAll returns { count, rows } in a single round trip, so we get
  // the page of records and the total for the pager without a second query.
  //
  //   where   : sequelize where clause, built by the calling repo
  //   include : associations to join (e.g. the assignee on an enquiry)
  //   order   : defaults to newest first
  async findPaginated({ page = 1, limit = 20, where = {}, include = [], order } = {}) {
    try {
      // clamp so ?limit=100000 cannot be used to pull the whole table down
      const safeLimit = Math.min(Math.max(Number(limit) || 20, 1), 100);
      const safePage = Math.max(Number(page) || 1, 1);
      const offset = (safePage - 1) * safeLimit;

      const { count, rows } = await this.model.findAndCountAll({
        where,
        include,
        order: order || [["created_at", "DESC"]],
        limit: safeLimit,
        offset,
        // without this, a join to a hasMany inflates `count` to the number of
        // joined rows rather than the number of records
        distinct: true,
      });

      return {
        currentPage: safePage,
        totalPages: Math.ceil(count / safeLimit) || 0,
        totalCount: count,
        data: rows,
      };
    } catch (error) {
      Logger.error(`Something went wrong in Crud Repo : findPaginated - ${error.message}`);
      throw error;
    }
  }
  // ----------------- PAGINATED LIST -----------------//

  // ----------------- FIND ONE BY ANY FIELD -----------------//
  // `get` only looks up by primary key, but login needs WHERE email = ? and the
  // refresh flow needs WHERE token_hash = ?
  async findOne(where, options = {}) {
    try {
      return await this.model.findOne({ where, ...options });
    } catch (error) {
      Logger.error(`Something went wrong in Crud Repo : findOne - ${error.message}`);
      throw error;
    }
  }
  // ----------------- FIND ONE BY ANY FIELD -----------------//

  // ----------------- COUNT -----------------//
  // powers the admin dashboard tiles ("12 new enquiries")
  async count(where = {}) {
    try {
      return await this.model.count({ where });
    } catch (error) {
      Logger.error(`Something went wrong in Crud Repo : count - ${error.message}`);
      throw error;
    }
  }
  // ----------------- COUNT -----------------//
}

module.exports = CrudRepository;
