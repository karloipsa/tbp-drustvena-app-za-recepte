// app/api/korisnici/[id]/recepti/route.js

import { spojiNaBazu } from '@/lib/mongodb';
import Recept from '@/modeli/Recept';
import Korisnik from '@/modeli/Korisnik';
import Komentar from '@/modeli/Komentar';
import { dohvatiPrijavljenogKorisnika } from '@/lib/autentifikacija';

export async function GET(req, { params }) {
  const { id } = await params;
  await spojiNaBazu();

  // 1) Dohvati prijavljenog korisnika (ako postoji)
  const payload = await dohvatiPrijavljenogKorisnika(req);
  const ja = payload ? await Korisnik.findById(payload.id) : null;
  const mojaLista = ja ? ja.prati.map(String) : [];

  // 2) Dohvati sve recepte tog korisnika i populate autora
  const recepti = await Recept
    .find({ autor: id })
    .populate({
      path: 'autor',
      select: 'korisnickoIme slikaProfila pratitelji'
    })
    .lean();

  // 3) Za svaki recept izračunaj broj komentara i formatiraj DTO
  const data = await Promise.all(
    recepti.map(async (r) => {
      const brojKomentara = await Komentar.countDocuments({ recept: r._id });

      return {
        id: r._id.toString(),
        naziv: r.naziv,
        opis: r.opis,
        slika: r.slika,
        vrijemePripreme: r.vrijemePripreme,
        brojKomentara,
        brojLajkova: r.lajkovi?.length ?? 0,
        jeLajkao: ja ? r.lajkovi.map(String).includes(payload.id) : false,
        datumObjave: r.datumObjave,
        autor: {
          id: r.autor._id.toString(),
          korisnickoIme: r.autor.korisnickoIme,
          slikaProfila: r.autor.slikaProfila,
          pratiteljiCount: r.autor.pratitelji?.length ?? 0
        },
        jePratioAutor: mojaLista.includes(r.autor._id.toString())
      };
    })
  );

  return new Response(JSON.stringify(data), { status: 200 });
}
