const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "blogdb",      // nombre base de datos
  "postgres",    // usuario
  "1234",    // contraseña
  {
    host: "localhost",
    dialect: "postgres"
  }
);

module.exports = sequelize;