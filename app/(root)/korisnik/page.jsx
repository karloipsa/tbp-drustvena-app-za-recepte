// app/(root)/korisnik/page.jsx
'use client';

import { useState, useEffect } from 'react';
import AutorKartica from '@/komponente/kartice/AutorKartica';
import ReceptKartica from '@/komponente/kartice/ReceptKartica';
import { Toaster } from '@/components/ui/sonner';

export default function MojProfilPage() {
  const [me, setMe] = useState(null);
  const [recepti, setRecepti] = useState([]);
  const [loadingRecepti, setLoadingRecepti] = useState(true);

  useEffect(() => {
    async function load() {
      // 1) dohvaća prijavljenog korisnika
      const userRes = await fetch('/api/korisnici/tko-sam-ja');
      const userData = await userRes.json();
      setMe(userData);

      // 2) dohvatim recepte s ispravnim ID-jem
      const userId = userData._id;                
      const recRes = await fetch(`/api/korisnici/${userId}/recepti`);
      const recData = await recRes.json();
      setRecepti(recData);
      setLoadingRecepti(false);
    }
    load();
  }, []);

  if (!me) return <p>Učitavanje profila…</p>;

  return (
    <main className="container mx-auto p-6">
      <AutorKartica
        autor={{
          id: me._id,                           
          korisnickoIme: me.korisnickoIme,
          slikaProfila: me.slikaProfila,
          opis: me.opis                       
        }}
        isMe={true}
        followerCount={me.pratitelji?.length ?? 0}
      />

      <Toaster />

      <section className="mt-10">
        <h2 className="text-2xl font-semibold mb-4">Moji recepti</h2>

        {loadingRecepti ? (
          <p>Učitavanje recepata…</p>
        ) : recepti.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recepti.map((r) => (
              <ReceptKartica key={r._id} recept={r} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">
            Još nemaš objavljenih recepata.
          </p>
        )}
      </section>
    </main>
  );
}
