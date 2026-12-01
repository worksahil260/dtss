const dotenv = require("dotenv");

dotenv.config();

// Single source of truth for database credentials.
//
// Both the app (src/models/index.js) and sequelize-cli (via .sequelizerc) read
// this file, so credentials live in .env only — there is no config.json to keep
// in sync or to accidentally commit.
//
// DB_DIALECT decides the driver: "postgres" | "mysql" | "mariadb".
// Switching between them is a one-line change in .env; nothing in the code
// below is dialect-specific.

const toInt = (value, fallback) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isNaN(parsed) ? fallback : parsed;
};

const dialect = process.env.DB_DIALECT || "postgres";

const defaultPorts = {
  postgres: 5432,
  mysql: 3306,
  mariadb: 3306,
};

const base = {
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  host: process.env.DB_HOST || "127.0.0.1",
  port: toInt(process.env.DB_PORT, defaultPorts[dialect] || 5432),
  dialect,

  // console.log is noisy in dev and useless in prod; Logger handles what we care about
  logging: process.env.DB_LOGGING === "true" ? console.log : false,

  // snake_case columns in the database, camelCase attributes in JS
  define: {
    underscored: true,
    timestamps: true,
  },

  pool: {
    max: toInt(process.env.DB_POOL_MAX, 10),
    min: toInt(process.env.DB_POOL_MIN, 0),
    acquire: 30000,
    idle: 10000,
  },
};

// managed databases (Neon, RDS, PlanetScale, most cPanel remote hosts) require TLS
const ssl =
  process.env.DB_SSL === "true"
    ? {
        dialectOptions: {
          ssl: {
            require: true,
            // shared hosts often present self-signed certs
            rejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED === "true",
          },
        },
      }
    : {};

const config = { ...base, ...ssl };

// sequelize-cli expects an object keyed by NODE_ENV. The app reads the same
// values, so development/test/production stay identical apart from the database
// name, which .env supplies per environment.
module.exports = {
  development: config,
  test: { ...config, database: process.env.DB_NAME_TEST || `${process.env.DB_NAME}_test` },
  production: config,
};
