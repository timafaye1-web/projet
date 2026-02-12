const express = require('express');
const router = express.Router();
const Dossier = require('../models/Dossier');

// Middleware de protection
function isAuth(req, res, next) {
  if (req.session.userId) {
    return next();
  }
  res.redirect('/login');
}

// Afficher les dossiers
router.get('/', isAuth, async (req, res) => {
  const dossiers = await Dossier.find({
    createdBy: req.session.userId
  });
  res.render('dashboard', { dossiers });
});

// Formulaire ajout
router.get('/add', isAuth, (req, res) => {
  res.render('form-dossier');
});

// Ajouter un dossier
router.post('/add', isAuth, async (req, res) => {
  const { patient, age, sexe, description } = req.body;

  await Dossier.create({
    patient,
    age,
    sexe,
    description,
    createdBy: req.session.userId
  });

  res.redirect('/dossiers');
});

// Formulaire modification
router.get('/edit/:id', isAuth, async (req, res) => {
  const dossier = await Dossier.findOne({
    _id: req.params.id,
    createdBy: req.session.userId
  });

  if (!dossier) return res.redirect('/dossiers');

  res.render('edit-dossier', { dossier });
});

// Modifier un dossier
router.post('/edit/:id', isAuth, async (req, res) => {
  const { patient, age, sexe, description } = req.body;

  await Dossier.findOneAndUpdate(
    { _id: req.params.id, createdBy: req.session.userId },
    { patient, age, sexe, description }
  );

  res.redirect('/dossiers');
});

// Supprimer
router.post('/delete/:id', isAuth, async (req, res) => {
  await Dossier.findOneAndDelete({
    _id: req.params.id,
    createdBy: req.session.userId
  });

  res.redirect('/dossiers');
});

module.exports = router;
