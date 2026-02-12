// app/api/recepti/[id]/route.js
import { NextResponse } from 'next/server';
import { spojiNaBazu } from '@/lib/mongodb';
import Recept from '@/modeli/Recept';
import Komentar from '@/modeli/Komentar';

export async function GET(req, { params }) {
  const { id } = params;
  await spojiNaBazu();

  const r = await Recept.findById(id)
    .populate('autor', 'korisnickoIme slikaProfila')
    .populate('sastojci.sastojak', 'naziv')
    .lean();

  if (!r) {
    return new Response(
      JSON.stringify({ greska: 'Recept nije pronađen.' }),
      { status: 404 }
    );
  }

  const brojKomentara = await Komentar.countDocuments({ recept: r._id });

  const dto = {
    id:                r._id.toString(),
    naziv:             r.naziv,
    opis:              r.opis,
    slika:             r.slika ? `/uploads/${r.slika}` : null,
    vrijemePripreme:   Number(r.vrijemePripreme),
    datumObjave:       r.datumObjave.toISOString(),
    autor: {
      id:             r.autor._id.toString(),
      ime:            r.autor.korisnickoIme,
      slika:          r.autor.slikaProfila
                       ? `/uploads/${r.autor.slikaProfila}`
                       : null
    },
    sastojci: r.sastojci.map(s => ({
      id:          s.sastojak._id.toString(),
      naziv:       s.sastojak.naziv,
      kolicina:    s.kolicina
    })),
    brojKomentara,
    brojLajkova:       r.lajkovi?.length || 0,
    lajkovi:           r.lajkovi.map(id => id.toString())
  };

  return NextResponse.json(dto);
}
