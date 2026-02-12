// lib/mongodb.js
import mongoose from 'mongoose';
import '../modeli/Korisnik';
import '../modeli/Recept';
import '../modeli/Sastojak';
import '../modeli/Komentar';

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  throw new Error("Nedostaje MONGODB_URI u .env.local");
}

let isSpojeno = false;

export const spojiNaBazu = async () => {
  if (isSpojeno) return;
  try {
    await mongoose.connect(MONGODB_URI);
    isSpojeno = true;
    console.log("Spojeno na MongoDB");
  } catch (err) {
    console.error("Greška pri spajanju na MongoDB:", err);
    throw err;
  }
};
