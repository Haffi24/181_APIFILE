const db = require('../models');

async function connectDatabase() {
  try {
    await db.sequelize.authenticate();
    await db.sequelize.sync({ alter: true });
  } catch (err) {
    process.exit(1);
  }
}

module.exports = connectDatabase;