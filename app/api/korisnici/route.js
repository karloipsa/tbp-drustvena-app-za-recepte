// app/api/korisnici/route.js
import { spojiNaBazu } from '@/lib/mongodb';
import Korisnik from '@/modeli/Korisnik';
import bcrypt from 'bcryptjs';

export async function GET() {
  try {
    await spojiNaBazu();
    const lista = await Korisnik.find().select('-lozinka');
    return new Response(JSON.stringify(lista), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ greska: err.message }), { status: 500 });
  }
}

export async function POST(req) {
  const { korisnickoIme, email, lozinka } = await req.json();
  if (!korisnickoIme || !email || !lozinka) {
    return new Response('Sva polja su obavezna!', { status: 400 });
  }

  await spojiNaBazu();
  const postoji = await Korisnik.findOne({
    $or: [{ korisnickoIme }, { email }]
  });
  if (postoji) {
    return new Response(
      'Korisnik s tim imenom ili emailom već postoji',
      { status: 409 }
    );
  }

  const hesiranaLozinka = await bcrypt.hash(lozinka, 10);
  const novi = new Korisnik({
    korisnickoIme,
    email,
    lozinka: hesiranaLozinka,
    prijatelji: [],
    prati: []
  });
  await novi.save();

  return new Response('Uspješna registracija!', { status: 201 });
}
