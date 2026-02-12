// app/api/korisnici/feed/route.js

import { NextResponse } from 'next/server';
import { spojiNaBazu } from '@/lib/mongodb';
import { dohvatiPrijavljenogKorisnika } from '@/lib/autentifikacija';
import Korisnik from '@/modeli/Korisnik';
import Recept from '@/modeli/Recept';
import Komentar from '@/modeli/Komentar';

export async function GET(req) {
  await spojiNaBazu();
  const prijavljeni = await dohvatiPrijavljenogKorisnika(req);
  if (!prijavljeni) {
    return new Response('Niste prijavljeni.', { status: 401 });
  }

  // 1) Dohvaća koga korisnik prati
  const k = await Korisnik.findById(prijavljeni.id).select('prati');
  const pratiIds = k.prati.map(String);

  // 2) Dohvati recepte od tih autora
  const recepti = await Recept.find({ autor: { $in: pratiIds } })
    .sort({ datumObjave: -1 })
    .populate('autor', 'korisnickoIme slikaProfila pratitelji')  // <-- dodano `pratitelji`
    .lean();

  // 3) Priprema JSON za klijenta
  const podaci = await Promise.all(
    recepti.map(async (r) => {
      const brojKomentara = await Komentar.countDocuments({ recept: r._id });
      const brojLajkova   = r.lajkovi.length;
      const jeLajkao      = r.lajkovi.map(String).includes(prijavljeni.id);
      const jePratioAutor = pratiIds.includes(r.autor._id.toString());

      const autorDTO = {
        id:             r.autor._id.toString(),
        korisnickoIme:  r.autor.korisnickoIme,
        slikaProfila:   r.autor.slikaProfila,
        pratiteljiCount: r.autor.pratitelji?.length ?? 0
      };

      return {
        id:              r._id.toString(),
        naziv:           r.naziv,
        opis:            r.opis,
        slika:           r.slika,
        vrijemePripreme: r.vrijemePripreme,
        datumObjave:     r.datumObjave,
        autor:           autorDTO,
        brojKomentara,
        brojLajkova,
        jeLajkao,
        jePratioAutor,
      };
    })
  );

  return NextResponse.json(podaci);
}
