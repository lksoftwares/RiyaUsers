// {
//   "development": {
//     "username": "sa",
//     "password": "Admin@12345",
//     "database": "testing",
//     "host": "localhost",
//     "dialect": "mssql"
//   }
// }
require('dotenv').config();

const isDocker = process.env.IS_DOCKER === "true";

module.exports = {
  development: {
    username: "sa",
    password: "Admin@12345",
    database: "testing",
    host: isDocker ? "host.docker.internal" : "localhost",  
    dialect: "mssql"
  }
};