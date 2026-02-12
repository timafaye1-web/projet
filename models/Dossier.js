const mongoose = require('mongoose');

const dossierSchema = new mongoose.Schema({
  patient: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true,
    min: 0
  },
  sexe: {
    type: String,
    enum: ['Homme', 'Femme'],
    required: true
  },
  description: {
    type: String
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Dossier', dossierSchema);
