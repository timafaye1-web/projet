const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');

router.get('/login', (req, res) => res.render('login'));


router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.send("Utilisateur non trouvé");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.send("Mot de passe incorrect");

  req.session.userId = user._id;
  res.redirect('/dossiers');
});


router.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/login');
});

module.exports = router;
