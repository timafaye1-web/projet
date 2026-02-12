require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User'); // Assure-toi que le chemin est correct

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB connecté");

    const passwordHash = await bcrypt.hash('motdepasse123', 10);

    const user = new User({
      email: 'medecin@test.com',
      password: passwordHash
    });

    await user.save();
    console.log("Utilisateur créé !");
    process.exit();
  })
  .catch(err => {
    console.error("Erreur MongoDB :", err);
  });
