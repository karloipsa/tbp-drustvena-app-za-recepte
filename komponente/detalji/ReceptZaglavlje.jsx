// komponente/detalji/ReceptZaglavlje.jsx
'use client';

import { Clock, Calendar, Heart, MessageSquare } from 'lucide-react';
import FollowButton from '@/komponente/ui/FollowButton';
import useLike from '@/lib/kuke/useLike';
import { cn } from '@/lib/utils';

export default function ReceptZaglavlje({ recept }) {
  const {
    id,
    autor,
    datumObjave,
    vrijemePripreme,
    brojKomentara,
    brojLajkova,
    jeLajkao
  } = recept;

  const { count, liked, toggle } = useLike(id, brojLajkova, jeLajkao);

  return (
    <div className="flex items-center justify-between px-6 py-4 border-t border-b">
      {/* Autor + Follow */}
      <div className="flex items-center space-x-4">
        {autor.slikaProfila ? (
          <img
            src={autor.slikaProfila}
            alt={autor.korisnickoIme}
            className="w-10 h-10 rounded-full object-cover cursor-pointer"
            onClick={() => window.location.href = `/korisnik/${autor.id}`}
          />
        ) : (
          <div
            className="w-10 h-10 bg-yellow-400 text-yellow-900 rounded-full flex items-center justify-center font-bold text-lg cursor-pointer"
            onClick={() => window.location.href = `/korisnik/${autor.id}`}
          >
            {autor.korisnickoIme[0].toUpperCase()}
          </div>
        )}
        <div onClick={() => window.location.href = `/korisnik/${autor.id}`} className="cursor-pointer">
          <div className="font-medium">{autor.korisnickoIme}</div>
          <div className="text-sm text-muted-foreground">
            {autor.pratiteljiCount} pratitelja
          </div>
        </div>
        <FollowButton
          userId={autor.id}
          initialFollow={autor.jePratioAutor}
        />
      </div>

      {/* Meta */}
      <div className="flex items-center space-x-6">
        <div className="flex items-center text-sm text-muted-foreground space-x-1">
          <Calendar className="w-4 h-4" />
          <span>{new Date(datumObjave).toLocaleDateString()}</span>
        </div>
        <div className="flex items-center text-sm text-muted-foreground space-x-1">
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
          <button className="flex items-center space-x-1 text-muted-foreground">
            <MessageSquare className="w-5 h-5" />
            <span>{brojKomentara}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
