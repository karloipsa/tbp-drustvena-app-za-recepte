import mongoose from 'mongoose';

const KorisnikSchema = new mongoose.Schema({
  korisnickoIme: String,
  email: String,
  lozinka: String,
  slikaProfila: String,
  opis: String,
  pratitelji: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Korisnik' }],
  prati: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Korisnik' }]
});

KorisnikSchema.index({ korisnickoIme: 1 });

export default mongoose.models.Korisnik || mongoose.model('Korisnik', KorisnikSchema);
