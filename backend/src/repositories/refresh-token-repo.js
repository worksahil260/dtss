const { Op } = require("sequelize");
const CrudRepository = require("./crud-repo");
const { RefreshToken } = require("../models");

class RefreshTokenRepo extends CrudRepository {
  constructor() {
    super(RefreshToken);
  }

  // the `active` scope on the model filters out revoked and expired rows, so a
  // dead token simply does not come back and the service cannot mistakenly
  // accept it
  async findActiveByHash(tokenHash) {
    return RefreshToken.scope("active").findOne({ where: { tokenHash } });
  }

  // called on logout and on rotation (each refresh burns the old token)
  async revokeByHash(tokenHash) {
    return this.model.update(
      { revokedAt: new Date() },
      { where: { tokenHash, revokedAt: null } }
    );
  }

  // "log out of all devices", and used after a password change
  async revokeAllForUser(userId) {
    return this.model.update(
      { revokedAt: new Date() },
      { where: { userId, revokedAt: null } }
    );
  }

  // housekeeping: rows that are expired or revoked are dead weight
  async deleteExpired() {
    return this.model.destroy({
      where: {
        [Op.or]: [{ expiresAt: { [Op.lt]: new Date() } }, { revokedAt: { [Op.ne]: null } }],
      },
    });
  }
}

module.exports = RefreshTokenRepo;
