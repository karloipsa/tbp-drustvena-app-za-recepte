import { NextResponse } from 'next/server';
import { spojiNaBazu } from '@/lib/mongodb';
import Komentar from '@/modeli/Komentar';
import { dohvatiPrijavljenogKorisnika } from '@/lib/autentifikacija';

export const dynamic = 'force-dynamic';

export async function POST(req, context) {
  const id = context?.params?.id;

  await spojiNaBazu();

  const korisnik = await dohvatiPrijavljenogKorisnika(req);
  if (!korisnik) {
    return new Response('Niste prijavljeni.', { status: 401 });
  }

  const { tekst } = await req.json();

  if (!tekst || tekst.trim() === '') {
    return new Response('Komentar ne može biti prazan.', { status: 400 });
  }

  const novi = new Komentar({
    tekst,
    recept: id,
    korisnik: korisnik.id,
    datum: new Date(),
  });

  await novi.save();

  return NextResponse.json(novi, { status: 201 });
}
