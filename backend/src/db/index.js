const { Logger } = require("../config");
const { sequelize } = require("../models");

// Connects and verifies the ONE Sequelize instance the models are built on
// (see src/models/index.js). The dialect — postgres | mysql | mariadb — comes
// from DB_DIALECT in .env, so nothing here is database-specific.

const ConnectDataBase = async () => {
  const { dialect, host, port, database } = sequelize.options;

  try {
    await sequelize.authenticate();
    Logger.info(`Database connected: ${dialect} ${host}:${port}/${database}`);
    console.log(`✅ Database connected  (${dialect} · ${host}:${port}/${database})`);
    return sequelize;
  } catch (error) {
    Logger.error(`Database connection failed: ${error.message}`);
    console.error(`❌ Database connection failed: ${error.message}`);
    console.error("   Check the DB_* values in .env, and that the server is running.");

    // an API that cannot reach its database serves nothing but 500s,
    // so fail loudly at boot instead of limping along
    process.exit(1);
  }
};

// closes the pool cleanly on shutdown so in-flight queries finish first
const DisconnectDataBase = async () => {
  try {
    await sequelize.close();
    Logger.info("Database connection closed");
  } catch (error) {
    Logger.error(`Error closing database connection: ${error.message}`);
  }
};

module.exports = { ConnectDataBase, DisconnectDataBase, sequelize };
