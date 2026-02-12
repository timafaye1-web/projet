const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});

// Middleware pour hasher le mot de passe avant sauvegarde
UserSchema.pre('save', function (next) {
  const user = this;

  // Si le mot de passe n'a pas été modifié, passer
  if (!user.isModified('password')) return next();

  // Générer le hash
  bcrypt.genSalt(10, (err, salt) => {
    if (err) return next(err);

    bcrypt.hash(user.password, salt, (err, hash) => {
      if (err) return next(err);

      user.password = hash;
      next();
    });
  });
});

module.exports = mongoose.model('User', UserSchema);
