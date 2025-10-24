const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "test_db"
});

connection.connect((err) => {
  if (err) {
    console.log("la connection avec la db a échoué.", err);
  } else {
    console.log("La connection a reussie !");
  }
});

module.exports = connection;