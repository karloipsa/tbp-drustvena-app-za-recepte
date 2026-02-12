// komponente/kartice/KorisnikKartica.jsx
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { UserCircle } from 'lucide-react';

export default function KorisnikKartica() {
  const [korisnik, setKorisnik] = useState(null);

  useEffect(() => {
    fetch('/api/korisnici/tko-sam-ja')
      .then((res) => res.json())
      .then((data) => setKorisnik(data))
      .catch(() => setKorisnik(null));
  }, []);

  if (korisnik === null) {
    return (
      <div className="flex items-center gap-3 p-3 border rounded-lg bg-muted">
        <UserCircle className="w-8 h-8 text-muted-foreground" />
        <span className="text-sm text-muted-foreground">Učitavanje…</span>
      </div>
    );
  }

  const inicijal = korisnik.korisnickoIme?.[0]?.toUpperCase() || 'K';

  return (
    <div className="flex items-center gap-3 p-3 border rounded-lg bg-muted">
      {korisnik.slikaProfila ? (
        <div className="relative w-10 h-10 rounded-full overflow-hidden">
          <Image
            src={korisnik.slikaProfila}
            alt={korisnik.korisnickoIme}
            fill
            className="object-cover"
          />
        </div>
      ) : (
        <div className="w-10 h-10 rounded-full bg-yellow-400 text-yellow-950 flex items-center justify-center font-bold">
          {inicijal}
        </div>
      )}
      <div className="flex flex-col">
        <span className="text-sm font-medium">{korisnik.korisnickoIme}</span>
        <span className="text-xs text-muted-foreground">{korisnik.email}</span>
      </div>
    </div>
  );
}
