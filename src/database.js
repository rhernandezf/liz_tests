const mysql = require("mysql2/promise");
const config = require("./config/env");

const dbConfig = {
  host: config.DB_HOST,
  user: config.DB_USER,
  password: config.DB_PASS,
  database: config.DB_NAME
};

const pool = mysql.createPool(dbConfig);

// -- Verificar la conexión al iniciar la aplicación --
(async () => {
  try {
    const connection = await pool.getConnection();
    console.log("Successful connection to database");
    connection.release();
  } catch (error) {
    console.error("Something was wrong with connection.", error);
  }
})();

module.exports = pool;
