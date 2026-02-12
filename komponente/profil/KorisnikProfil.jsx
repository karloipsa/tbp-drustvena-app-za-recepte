'use client';

import ReceptKartica from '../kartice/ReceptKartica';
import FollowButton from '@/komponente/ui/FollowButton';
import Image from 'next/image';

export default function KorisnikProfil({ korisnik, recepti, isMe = false }) {
  const inicijal = korisnik.korisnickoIme[0]?.toUpperCase() || '?';
  const brPratilaca = korisnik.pratitelji?.length || 0;

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="flex flex-col items-center space-y-2">
        {korisnik.slikaProfila ? (
          <Image
            src={korisnik.slikaProfila}
            alt={korisnik.korisnickoIme}
            width={100}
            height={100}
            className="rounded-full object-cover"
          />
        ) : (
          <div className="w-24 h-24 rounded-full bg-yellow-400 text-yellow-950 flex items-center justify-center text-3xl font-bold">
            {inicijal}
          </div>
        )}
        <h1 className="text-2xl font-semibold">{korisnik.korisnickoIme}</h1>
        <p className="text-sm text-muted-foreground">
          {brPratilaca} {brPratilaca === 1 ? 'pratitelj' : 'pratitelja'}
        </p>
        {!isMe && (
          <FollowButton
            userId={korisnik.id}
            initialFollow={korisnik.jePratimo}
          />
        )}
      </div>

      <hr />

      {/* RECEPTI */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {recepti.length > 0 ? (
          recepti.map((r) => <ReceptKartica key={r.id} recept={r} />)
        ) : (
          <p className="col-span-full text-center text-muted-foreground">
            Još nije objavio recepte.
          </p>
        )}
      </div>
    </div>
  );
}
