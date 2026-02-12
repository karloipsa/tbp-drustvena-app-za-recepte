import mongoose from 'mongoose';

const ReceptSchema = new mongoose.Schema({
  naziv: String,
  sastojci: [{
    sastojak: { type: mongoose.Schema.Types.ObjectId, ref: 'Sastojak' },
    kolicina: String
  }],
  opis: String,
  koraciPripreme: [String],
  autor: { type: mongoose.Schema.Types.ObjectId, ref: 'Korisnik' },
  lajkovi: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Korisnik' }],
  vrijemePripreme: String,
  slika: String,
  datumObjave: { type: Date, default: Date.now }
});

ReceptSchema.index({ naziv: 'text' });

export default mongoose.models.Recept || mongoose.model('Recept', ReceptSchema);