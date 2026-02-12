// app/(root)/korisnik/[id]/page.jsx

import React from 'react';
import { notFound } from 'next/navigation';
import { cookies, headers } from 'next/headers';
import AutorKartica from '@/komponente/kartice/AutorKartica';
import ReceptKartica from '@/komponente/kartice/ReceptKartica';

export default async function DrugiProfilPage({ params }) {
  const { id } = params;

  if (!id || !/^[0-9a-fA-F]{24}$/.test(id)) {
    return (
      <div className="py-20 text-center text-red-500">
        Neispravan ili nedostupan korisnički profil.
      </div>
    );
  }

  const cookieStore = cookies();
  const token = cookieStore.get('token')?.value ?? '';
  const headerList = headers();
  const host = headerList.get('host');
  const proto = process.env.NODE_ENV === 'production' ? 'https' : 'http';
  const origin = `${proto}://${host}`;
  const fetchOpts = {
    headers: { cookie: `token=${token}` },
    cache: 'no-store',
  };

  let me = null;
  try {
    const meRes = await fetch(`${origin}/api/korisnici/tko-sam-ja`, fetchOpts);
    if (meRes.ok) {
      const payload = await meRes.json();
      const fullRes = await fetch(`${origin}/api/korisnici/${payload._id}`, fetchOpts);
      if (fullRes.ok) me = await fullRes.json();
    }
  } catch {
    // ignori
  }

  const [userRes, recRes] = await Promise.all([
    fetch(`${origin}/api/korisnici/${id}`, fetchOpts),
    fetch(`${origin}/api/korisnici/${id}/recepti`, fetchOpts),
  ]);

  if (!userRes.ok) {
    notFound();
  }

  const korisnik = await userRes.json();
  const recepti = recRes.ok ? await recRes.json() : [];

  const isMe = me?._id === id;
  const jePratio = me?.prati?.map(String).includes(id) ?? false;
  const followerCount = korisnik.pratitelji?.length ?? 0;

  return (
    <section className="space-y-8">
      <AutorKartica
        autor={{
          id,
          korisnickoIme: korisnik.korisnickoIme,
          slikaProfila: korisnik.slikaProfila,
          opis: korisnik.opis || "", // Dodano: prosljeđivanje opisa
        }}
        isMe={isMe}
        jePratioAutor={jePratio}
        followerCount={followerCount}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-6">
        {recepti.length > 0 ? (
          recepti.map((r) => <ReceptKartica key={r._id} recept={r} />)
        ) : (
          <p className="col-span-full text-center text-muted-foreground">
            Još nije objavio recepte.
          </p>
        )}
      </div>
    </section>
  );
}
