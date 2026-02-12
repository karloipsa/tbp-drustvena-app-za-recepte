// app/(root)/recept/[id]/page.jsx
export const dynamic = 'force-dynamic';

import React from 'react';
import { spojiNaBazu } from '@/lib/mongodb';
import ReceptModel from '@/modeli/Recept';
import KorisnikModel from '@/modeli/Korisnik';
import KomentarModel from '@/modeli/Komentar';
import { dohvatiPrijavljenogKorisnika } from '@/lib/autentifikacija';
import { headers } from 'next/headers';

import ReceptDetalji from '@/komponente/detalji/ReceptDetalji';
import KomentariLista from '@/komponente/detalji/KomentariLista';
import KomentarForma from '@/komponente/forme/KomentarForma';
import PreporuceniRecepti from '@/komponente/detalji/PreporuceniRecepti';

export default async function ReceptPage({ params }) {
  const { id } = await params;

  await spojiNaBazu();

  const hdr = await headers();
  const payload = await dohvatiPrijavljenogKorisnika({
    headers: { get: () => hdr.get('cookie') || '' },
  });

  const mojPratim = payload
    ? (await KorisnikModel.findById(payload.id).select('prati'))
        .prati.map(String)
    : [];

  const receptDoc = await ReceptModel.findById(id)
    .populate('autor', 'korisnickoIme slikaProfila pratitelji')
    .populate('sastojci.sastojak', 'naziv')
    .lean();
  if (!receptDoc) {
    return <p>Recept nije pronađen.</p>;
  }

  const brojKomentara = await KomentarModel.countDocuments({ recept: id });

  const autorDoc = receptDoc.autor;
  const pratiteljiCount = autorDoc.pratitelji?.length ?? 0;
  const jePratioAutor = payload
    ? mojPratim.includes(autorDoc._id.toString())
    : false;

  const brojLajkova = receptDoc.lajkovi?.length ?? 0;
  const jeLajkao = payload
    ? receptDoc.lajkovi.map(String).includes(payload.id)
    : false;

  const recept = {
    id: receptDoc._id.toString(),
    naziv: receptDoc.naziv,
    opis: receptDoc.opis,
    slika: receptDoc.slika,
    vrijemePripreme: receptDoc.vrijemePripreme,
    datumObjave: receptDoc.datumObjave.toISOString(),
    brojKomentara,
    brojLajkova,
    jeLajkao,
    autor: {
      id: autorDoc._id.toString(),
      korisnickoIme: autorDoc.korisnickoIme,
      slikaProfila: autorDoc.slikaProfila,
      pratiteljiCount,
      jePratioAutor,
    },
    sastojci: receptDoc.sastojci.map((s) => ({
      naziv: s.sastojak.naziv,
      kolicina: s.kolicina,
    })),
    koraciPripreme: receptDoc.koraciPripreme,
  };

  const komentariDocs = await KomentarModel.find({ recept: id })
    .populate('korisnik', 'korisnickoIme slikaProfila')
    .sort({ datum: -1 })
    .lean();
  const komentari = komentariDocs.map((k) => ({
    id: k._id.toString(),
    tekst: k.tekst,
    korisnik: {
      id: k.korisnik._id.toString(),
      korisnickoIme: k.korisnik.korisnickoIme,
      slikaProfila: k.korisnik.slikaProfila,
    },
    datum: k.datum.toISOString(),
  }));

  return (
    <main className="p-4 space-y-6">
      <ReceptDetalji recept={recept} />
      <KomentariLista komentari={komentari} />
      <KomentarForma receptId={recept.id} />
      <PreporuceniRecepti
        sastojciIds={receptDoc.sastojci.map((s) =>
          typeof s.sastojak === 'object'
            ? s.sastojak._id.toString()
            : s.sastojak
        )}
      />
    </main>
  );
}
