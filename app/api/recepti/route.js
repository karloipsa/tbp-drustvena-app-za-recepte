// app/api/recepti/route.js

import { NextResponse } from 'next/server';
import { spojiNaBazu } from '@/lib/mongodb';
import Recept from '@/modeli/Recept';
import Komentar from '@/modeli/Komentar';
import { dohvatiPrijavljenogKorisnika } from '@/lib/autentifikacija';
import Korisnik from '@/modeli/Korisnik';

export async function GET(req) {
  await spojiNaBazu();

  const korisnik = await dohvatiPrijavljenogKorisnika(req);
  const { searchParams } = new URL(req.url);
  const sastojciParam = searchParams.get('sastojci');
  const vrijemeDoParam = searchParams.get('vrijemeDo');

  const filter = {};
  if (sastojciParam) {
    const ids = sastojciParam.split(',');
    filter['sastojci.sastojak'] = { $all: ids };
  }
  if (vrijemeDoParam) {
    filter.vrijemePripreme = { $lte: Number(vrijemeDoParam) };
  }

  const recepti = await Recept.find(filter)
    .sort({ datumObjave: -1 })
    .populate('autor', 'korisnickoIme slikaProfila pratitelji')
    .lean();

  let pratitelji = [];
  if (korisnik) {
    const k = await Korisnik.findById(korisnik.id).select('prati');
    pratitelji = k.prati.map(String);
  }

  const podaci = await Promise.all(
    recepti.map(async (r) => {
      const autor = r.autor;

      // ubacimo pratiteljiCount
      const autorDTO = {
        id: autor._id.toString(),
        korisnickoIme: autor.korisnickoIme,
        slikaProfila: autor.slikaProfila,
        pratiteljiCount: autor.pratitelji?.length ?? 0
      };

      const brojKomentara = await Komentar.countDocuments({ recept: r._id });
      const lajkoviCount  = r.lajkovi.length;
      const jeLajkao      = korisnik
        ? r.lajkovi.map(String).includes(korisnik.id)
        : false;
      const jePratioAutor = korisnik
        ? pratitelji.includes(autor._id.toString())
        : false;

      return {
        id: r._id.toString(),
        naziv: r.naziv,
        opis: r.opis,
        slika: r.slika,
        vrijemePripreme: r.vrijemePripreme,
        datumObjave: r.datumObjave,
        autor: autorDTO,
        brojKomentara,
        brojLajkova: lajkoviCount,
        jeLajkao,
        jePratioAutor
      };
    })
  );

  return NextResponse.json(podaci);
}
