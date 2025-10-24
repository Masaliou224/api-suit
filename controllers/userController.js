const bcrypt = require("bcrypt");
const User = require("../models/userModel");

const getUsers = (req, res) => {
  User.getAllUsers((err, result) => {
    if (err) {
      return res.status(500).json({ Message : "Erreur de serveur."})
    }
    res.json(result);
  });
};

const getUser = (req, res) => {
  const { id } = req.params;
  User.getUserById(id, (err, result) => {
    if (err) {
      return res.status(500).json({ Message : "Erreur de serveur."});
    }
    res.json(result[0]);
  });
};

const register = async (req, res) => {
  try {
    const { username, useremail, password } = req.body;

    // Hashage du password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    User.addUser(username, useremail, hashedPassword, (err, result) => {
      if (err) {
        return res.status(500).json({ Message : "Erreur serveur.", err});
      }
      res.json({ Message : "User créé avec succès!"});
    });
  } catch (error) {
    res.status(500).send("Erreur de serveur au niveau de try.");
  }
};

const login = async (req, res) => {
  try {
    const { useremail, password } = req.body;

    // Validation des entrées
    if (!useremail || !password) {
      return res.status(400).json({ message: "Email et mot de passe requis." });
    }

    User.findUserByEmail(useremail, async (err, result) => {
      if (err) {
        return res.status(500).json({ message: "Erreur serveur.", error: err });
      }

      // Vérifier si l'utilisateur existe
      if (!result || result.length === 0) {
        return res.status(401).json({ message: "Email ou mot de passe incorrect." });
      }

      const user = result[0];

      // Vérifier si le mot de passe existe dans la base
      if (!user.hashedPassword) {
        return res.status(500).json({ message: "Erreur de configuration utilisateur." });
      }

      // Comparer avec await et le bon nom de champ
      const isMatch = await bcrypt.compare(password, user.hashedPassword);
      
      if (!isMatch) {
        return res.status(401).json({ message: "Email ou mot de passe incorrect." });
      }

      // Connexion réussie
      res.status(200).json({
        message: "Connexion réussie !",
        user: {
          id: user.id,
          username: user.username,
          email: user.useremail
        }
      });
    });
  } catch (error) {
    res.status(500).json({ message: "Erreur de serveur.", error: error.message });
  }
};

module.exports = { getUsers, getUser, register, login };