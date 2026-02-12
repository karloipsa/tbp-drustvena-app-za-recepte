import mongoose from 'mongoose';

const ObavijestSchema = new mongoose.Schema({
  korisnik: { type: mongoose.Schema.Types.ObjectId, ref: 'Korisnik' },
  tip: String, // 'lajk', 'komentar', 'prati'
  od: { type: mongoose.Schema.Types.ObjectId, ref: 'Korisnik' },
  recept: { type: mongoose.Schema.Types.ObjectId, ref: 'Recept', required: false },
  procitano: { type: Boolean, default: false },
  datum: { type: Date, default: Date.now }
});

export default mongoose.models.Obavijest || mongoose.model('Obavijest', ObavijestSchema);
