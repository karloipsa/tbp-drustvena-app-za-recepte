import { NextResponse } from 'next/server';
import { kreirajToken } from '@/lib/jwt';
import { spojiNaBazu } from '@/lib/mongodb';
import Korisnik from '@/modeli/Korisnik';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';

export async function POST(req) {
  await spojiNaBazu();

  const { emailIliKorisnickoIme, lozinka } = await req.json();

  const korisnik = await Korisnik.findOne({
    $or: [
      { email: emailIliKorisnickoIme },
      { korisnickoIme: emailIliKorisnickoIme },
    ],
  });

  if (!korisnik) {
    return new Response('Pogrešan email ili korisničko ime.', { status: 401 });
  }

  const tocnaLozinka = await bcrypt.compare(lozinka, korisnik.lozinka);
  if (!tocnaLozinka) {
    return new Response('Pogrešna lozinka.', { status: 401 });
  }

  const token = kreirajToken({
    _id: korisnik._id,
    korisnickoIme: korisnik.korisnickoIme,
    slika: korisnik.slikaProfila || '',
  });

  const cookieStore = await cookies(); // ⬅ await ovdje!
  cookieStore.set({
    name: 'token',
    value: token,
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });

  return NextResponse.json({ poruka: 'Uspješna prijava.' });
}
