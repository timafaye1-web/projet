require('dotenv').config();
const express = require('express');
const session = require('express-session');
const path = require('path');
const mongoose = require('mongoose');

const authRoutes = require('./routes/auth');
const dossierRoutes = require('./routes/dossier');

const app = express();

// MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connecté"))
  .catch(err => console.error("Erreur MongoDB :", err));

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Static + views
app.use(express.static('public'));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Session
app.use(
  session({
    secret: 'secret-medecin',
    resave: false,
    saveUninitialized: false
  })
);

// Routes
app.use('/', authRoutes);
app.use('/dossiers', dossierRoutes);

// Home
app.get('/', (req, res) => res.redirect('/login'));

// Lancer serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Serveur lancé sur http://localhost:${PORT}`));
