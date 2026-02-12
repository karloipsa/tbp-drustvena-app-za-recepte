'use client';

import Link from 'next/link';
import { Heart, MessageSquare, Clock } from 'lucide-react';
import AutorKartica from './AutorKartica';
import useLike from '@/lib/kuke/useLike';
import { cn } from '@/lib/utils';

export default function ReceptKartica({ recept }) {
  const {
    id,
    naziv,
    opis,
    slika,
    vrijemePripreme,
    autor,
    brojKomentara,
    brojLajkova,
    jeLajkao,
    jePratioAutor
  } = recept;

  const followerCount = autor.pratiteljiCount ?? 0;
  const { count, liked, toggle } = useLike(id, brojLajkova, jeLajkao);

  return (
    <div className="bg-card text-card-foreground rounded-lg shadow p-4 flex flex-col space-y-4">
      <AutorKartica
        autor={autor}
        jePratioAutor={jePratioAutor}
        followerCount={followerCount}
      />

      <h2 className="text-lg font-semibold hover:underline">
        <Link href={`/recept/${id}`}>{naziv}</Link>
      </h2>

      {slika && (
        <div className="relative w-full h-48 rounded overflow-hidden">
          <img src={slika} alt={naziv} className="object-cover w-full h-full" />
        </div>
      )}

      <p className="text-sm text-muted-foreground line-clamp-3">{opis}</p>

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center space-x-1 text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span>{vrijemePripreme} min</span>
        </div>
        <div className="flex items-center space-x-4">
          <button
            onClick={toggle}
            className={cn(
              'flex items-center space-x-1 font-medium transition-colors',
              liked ? 'text-red-500' : 'text-muted-foreground'
            )}
          >
            <Heart className="w-5 h-5 fill-current" />
            <span>{count}</span>
          </button>
          <div className="flex items-center space-x-1 text-muted-foreground">
            <MessageSquare className="w-5 h-5" />
            <span>{brojKomentara}</span>
          </div>
        </div>
      </div>

      {/* Žuti gumb s tamno-smeđim tekstom */}
      <Link
        href={`/recept/${id}`}
        className="w-full bg-yellow-500 text-yellow-800 rounded-lg py-2 text-center font-medium hover:bg-yellow-600 transition-colors"
      >
        Prikaži detalje
      </Link>
    </div>
  );
}
