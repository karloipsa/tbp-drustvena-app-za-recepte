// app/api/korisnici/[id]/prati/route.js
import { NextResponse } from 'next/server';
import { spojiNaBazu } from '@/lib/mongodb';
import { dohvatiPrijavljenogKorisnika } from '@/lib/autentifikacija';
import Korisnik from '@/modeli/Korisnik';
import Obavijest from '@/modeli/Obavijest';

export async function POST(req, context) {
  const { id: korisnikId } = await context.params;
  if (!korisnikId) {
    return NextResponse.json({ poruka: 'Nije proslijeđen ID korisnika.' }, { status: 400 });
  }

  await spojiNaBazu();
  const prijavljeni = await dohvatiPrijavljenogKorisnika(req);
  if (!prijavljeni || prijavljeni.id === korisnikId) {
    return NextResponse.json({ poruka: 'Neispravan zahtjev.' }, { status: 400 });
  }

  const ja = await Korisnik.findById(prijavljeni.id);
  const on = await Korisnik.findById(korisnikId);
  if (!on) {
    return NextResponse.json({ poruka: 'Korisnik ne postoji.' }, { status: 404 });
  }

  const vecPrati = ja.prati.map(String).includes(korisnikId);
  if (vecPrati) {
    ja.prati.pull(korisnikId);
    on.pratitelji.pull(prijavljeni.id);
  } else {
    ja.prati.push(korisnikId);
    on.pratitelji.push(prijavljeni.id);
    await Obavijest.create({
      korisnik: korisnikId,
      od: prijavljeni.id,
      tip: 'prati'
    });
  }

  await ja.save();
  await on.save();

  return NextResponse.json(
    { poruka: vecPrati ? 'Prestali ste pratiti' : 'Počeli ste pratiti korisnika' },
    { status: 200 }
  );
}
