// app/api/recepti/preporuceni/route.js

import { NextResponse } from 'next/server';
import { spojiNaBazu } from '@/lib/mongodb';
import Recept from '@/modeli/Recept';
import Komentar from '@/modeli/Komentar';
import { dohvatiPrijavljenogKorisnika } from '@/lib/autentifikacija';
import Korisnik from '@/modeli/Korisnik';

export async function GET(req) {
  await spojiNaBazu();

  const { searchParams } = new URL(req.url);
  const sastojciParam = searchParams.get('sastojci') || '';
  const sastojciIds = sastojciParam.split(',').filter(Boolean);
  const trenutniId = searchParams.get('trenutni');

  const prijavljeni = await dohvatiPrijavljenogKorisnika(req);
  let pratiIds = [];
  if (prijavljeni) {
    const me = await Korisnik.findById(prijavljeni.id).select('prati');
    pratiIds = me.prati.map(String);
  }

  const recepti = await Recept.find({
    'sastojci.sastojak': { $in: sastojciIds },
    ...(trenutniId ? { _id: { $ne: trenutniId } } : {})
  })
    .sort({ datumObjave: -1 })
    .populate({
      path: 'autor',
      select: 'korisnickoIme slikaProfila pratitelji'
    })
    .lean();

  const podaci = await Promise.all(
    recepti.map(async (r) => {
      const brojKomentara = await Komentar.countDocuments({ recept: r._id });
      const brojLajkova   = r.lajkovi.length;
      const jeLajkao      = prijavljeni
        ? r.lajkovi.map(String).includes(prijavljeni.id)
        : false;
      const jePratioAutor = prijavljeni
        ? pratiIds.includes(r.autor._id.toString())
        : false;

      const autor = r.autor;
      const autorDTO = {
        id:               autor._id.toString(),
        korisnickoIme:    autor.korisnickoIme,
        slikaProfila:     autor.slikaProfila,
        pratiteljiCount:  autor.pratitelji?.length ?? 0,
        jePratioAutor
      };

      const zajednickiSastojci = r.sastojci
        .filter(s => sastojciIds.includes(s.sastojak.toString()))
        .map(s => s.sastojak);

      return {
        id:                 r._id.toString(),
        naziv:              r.naziv,
        opis:               r.opis,
        slika:              r.slika,
        vrijemePripreme:    r.vrijemePripreme,
        datumObjave:        r.datumObjave,
        autor:              autorDTO,
        brojKomentara,
        brojLajkova,
        jeLajkao,
        zajednickiSastojci
      };
    })
  );

  return NextResponse.json(podaci);
}
