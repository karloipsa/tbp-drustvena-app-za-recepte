'use client';

import dohvatiRecepte from '@/lib/kuke/dohvatiRecepte';
import ReceptKartica from '@/komponente/kartice/ReceptKartica';

export default function Pocetna() {
  const { recepti, ucitavanje, greska } = dohvatiRecepte();

  if (ucitavanje) {
    return (
      <div className="flex justify-center items-center h-full">
        <span className="text-lg">Učitavanje recepata...</span>
      </div>
    );
  }

  if (greska) {
    return (
      <div className="flex justify-center items-center h-full">
        <span className="text-destructive">{greska}</span>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-start h-full">
      <div className="w-full max-w-3xl px-4 py-6 space-y-6">
        {recepti.map((r) => (
          <ReceptKartica key={r.id || r._id} recept={r} />
        ))}
      </div>
    </div>
  );
}
