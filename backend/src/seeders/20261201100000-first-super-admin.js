'use strict';

const bcrypt = require('bcrypt');

// Creates the first login. There is no public signup for the admin panel — by
// design, since anyone could then create an account — so the very first user
// has to come from somewhere. This is that somewhere.
//
//   npx sequelize db:seed:all
//
// Credentials come from .env (SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD) so a real
// password is never committed. Change it after the first login.

require('dotenv').config();

const EMAIL = (process.env.SEED_ADMIN_EMAIL || 'admin@dtss.in').toLowerCase();
const PASSWORD = process.env.SEED_ADMIN_PASSWORD || 'ChangeMe123!';
const NAME = process.env.SEED_ADMIN_NAME || 'DTSS Administrator';

module.exports = {
  async up(queryInterface) {
    // re-running the seeder must not fail or create a duplicate
    const [existing] = await queryInterface.sequelize.query(
      'SELECT id FROM users WHERE email = ? LIMIT 1',
      { replacements: [EMAIL] }
    );

    if (existing.length > 0) {
      console.log(`Seeder: user ${EMAIL} already exists, skipping`);
      return;
    }

    // hashed here rather than through the model, because seeders talk to
    // queryInterface directly and the model's beforeValidate hook never runs
    const passwordHash = await bcrypt.hash(PASSWORD, 10);
    const now = new Date();

    await queryInterface.bulkInsert('users', [
      {
        name: NAME,
        email: EMAIL,
        password_hash: passwordHash,
        role: 'super_admin',
        is_active: true,
        created_at: now,
        updated_at: now,
      },
    ]);

    console.log(`Seeder: created super_admin ${EMAIL}`);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('users', { email: EMAIL });
  },
};
