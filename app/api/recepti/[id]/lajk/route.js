export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { spojiNaBazu } from '@/lib/mongodb';
import Recept from '@/modeli/Recept';
import { dohvatiPrijavljenogKorisnika } from '@/lib/autentifikacija';

export async function PUT(req, { params }) {
  const { id } = await params;
  if (!id) {
    return new Response(JSON.stringify({ greska: 'Nedostaje ID recepta.' }), { status: 400 });
  }

  await spojiNaBazu();

  const korisnik = await dohvatiPrijavljenogKorisnika(req);
  if (!korisnik) {
    return new Response(JSON.stringify({ greska: 'Niste prijavljeni.' }), { status: 401 });
  }

  const recept = await Recept.findById(id);
  if (!recept) {
    return new Response(JSON.stringify({ greska: 'Recept nije pronađen.' }), { status: 404 });
  }

  // Ako korisnik već lajk-ao, ne radimo ništa (idempotentno)
  if (!recept.lajkovi.includes(korisnik.id)) {
    recept.lajkovi.push(korisnik.id);
    await recept.save();
  }

  return NextResponse.json({
    brojLajkova: recept.lajkovi.length,
    lajkao: recept.lajkovi.includes(korisnik.id)
  });
}

export async function DELETE(req, { params }) {
  const { id } = await params;
  if (!id) {
    return new Response(JSON.stringify({ greska: 'Nedostaje ID recepta.' }), { status: 400 });
  }

  await spojiNaBazu();

  const korisnik = await dohvatiPrijavljenogKorisnika(req);
  if (!korisnik) {
    return new Response(JSON.stringify({ greska: 'Niste prijavljeni.' }), { status: 401 });
  }

  const recept = await Recept.findById(id);
  if (!recept) {
    return new Response(JSON.stringify({ greska: 'Recept nije pronađen.' }), { status: 404 });
  }

  // Ako korisnik nije lajk-ao, ne radimo ništa (idempotentno)
  if (recept.lajkovi.includes(korisnik.id)) {
    recept.lajkovi.pull(korisnik.id);
    await recept.save();
  }

  return NextResponse.json({
    brojLajkova: recept.lajkovi.length,
    lajkao: false
  });
}
