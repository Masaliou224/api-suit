const express = require('express');
const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/userRoutes");
const app = express();
const port = 3000;

app.use(express.json());

app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
  res.send("Welcome to my website.");
});



app.listen(port, () => {
  console.log(`Votre serveur est lancé sur ${port}`);
});