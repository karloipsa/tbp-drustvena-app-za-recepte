import { NextResponse } from 'next/server';
import { spojiNaBazu } from '@/lib/mongodb';
import Recept from '@/modeli/Recept';
import Korisnik from '@/modeli/Korisnik';
import Sastojak from '@/modeli/Sastojak';

export async function GET(req) {
  await spojiNaBazu();
  const { searchParams } = new URL(req.url);
  const q = searchParams.get('q')?.trim() || '';

  const regex = { $regex: q, $options: 'i' };

  const proj = {
    naziv: 1,
    slika: 1,
    vrijemePripreme: 1,
    autor: 1,
    'sastojci.sastojak': 1
  };

  const recNaziv = await Recept.find(
    { naziv: regex },
    proj
  )
    .limit(10)
    .populate('autor', 'korisnickoIme')
    .populate('sastojci.sastojak', 'naziv')
    .lean();

  const matchSast = await Sastojak.find({ naziv: regex }, { _id: 1 }).limit(5).lean();
  const sastojciIds = matchSast.map((s) => s._id);
  const recSast = sastojciIds.length
    ? await Recept.find(
        { 'sastojci.sastojak': { $in: sastojciIds } },
        proj
      )
        .limit(10)
        .populate('autor', 'korisnickoIme')
        .populate('sastojci.sastojak', 'naziv')
        .lean()
    : [];

  const mapa = new Map();
  [...recNaziv, ...recSast].forEach((r) =>
    mapa.set(r._id.toString(), r)
  );
  const recepti = Array.from(mapa.values());

  const korisnici = await Korisnik.find(
    { korisnickoIme: regex },
    { korisnickoIme: 1 }
  )
    .limit(10)
    .lean();

  return NextResponse.json({ recepti, korisnici });
}
