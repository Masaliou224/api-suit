const connection = require("../config/db");

// Récupérer tous les users
const getAllUsers = (callback) => {
  connection.query("SELECT * FROM persons", callback);
};

// Récupérer un user par son id
const getUserById = (id, callback) => {
  connection.query("SELECT * FROM persons WHERE id = ?", [id], callback);
};

// Ajouter un user
const addUser = (username, useremail, hashedPassword, callback) => {
  connection.query(
    "INSERT INTO persons (username, useremail, hashedPassword) VALUES (?, ?, ?)",
    [username, useremail, hashedPassword],
    callback
  );
}; 

// Connexion (login)
const findUserByEmail = (useremail, callback) => {
  connection.query(
    "SELECT * FROM persons WHERE useremail = ?", [useremail], callback
  );
};

module.exports = { getAllUsers, getUserById, addUser, findUserByEmail };