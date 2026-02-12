import mongoose from 'mongoose';

const KomentarSchema = new mongoose.Schema({
  recept: { type: mongoose.Schema.Types.ObjectId, ref: 'Recept' },
  korisnik: { type: mongoose.Schema.Types.ObjectId, ref: 'Korisnik' },
  tekst: String,
  datum: { type: Date, default: Date.now }
});

export default mongoose.models.Komentar || mongoose.model('Komentar', KomentarSchema);
