'use client';

import { Fragment } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Clock, User } from 'lucide-react';

// Highlight helper
function highlightText(text = '', highlight = '') {
  if (!highlight) return text;
  const re = new RegExp(`(${highlight})`, 'gi');
  return text.split(re).map((part, i) =>
    re.test(part)
      ? <span key={i} className="text-yellow-500">{part}</span>
      : part
  );
}

export default function RezultatiPretrage({ data, query }) {
  if (!data) return null;
  const { recepti = [], korisnici = [] } = data;

  if (recepti.length === 0 && korisnici.length === 0) {
    return (
      <div className="absolute z-50 mt-2 w-full bg-popover border border-border rounded-lg shadow-lg p-4">
        <p className="text-center text-sm text-muted-foreground">
          Nema rezultata
        </p>
      </div>
    );
  }

  return (
    <div className="absolute z-50 mt-2 w-full bg-popover border border-border rounded-lg shadow-lg overflow-hidden">
      <ul>
        {/** RECEPTI **/}
        {recepti.map((r) => (
          <li key={r._id}>
            <Link
              href={`/recept/${r._id}`}
              className="block cursor-pointer"
            >
              <div className="flex flex-col gap-1 p-2 hover:bg-muted transition-colors rounded">
                <div className="flex items-center gap-3">
                  {r.slika
                    ? <Image
                        src={r.slika}
                        alt={r.naziv}
                        width={40}
                        height={40}
                        className="rounded-md object-cover"
                      />
                    : <div className="w-10 h-10 bg-muted rounded-md" />
                  }
                  <div className="flex-1">
                    <p className="text-sm font-medium line-clamp-1">
                      {highlightText(r.naziv, query)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {highlightText(r.autor?.korisnickoIme || 'Nepoznati autor', query)}
                    </p>
                  </div>
                  <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{r.vrijemePripreme}′</span>
                  </div>
                </div>
                {r.sastojci?.length > 0 && (
                  <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                    Sastojci:{' '}
                    {r.sastojci.map((s, i) => (
                      <Fragment key={i}>
                        {highlightText(s.sastojak?.naziv ?? '', query)}
                        {i < r.sastojci.length - 1 ? ', ' : ''}
                      </Fragment>
                    ))}
                  </p>
                )}
              </div>
            </Link>
          </li>
        ))}

        {/** AUTORI **/}
        {korisnici.map((k) => (
          <li key={k._id}>
            <Link
              href={`/korisnik/${k._id}`}
              className="block cursor-pointer"
            >
              <div className="flex items-center gap-3 p-2 hover:bg-muted transition-colors rounded">
                <Avatar className="w-10 h-10">
                  <AvatarFallback>
                    {k.korisnickoIme?.[0]?.toUpperCase() || '?'}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm font-medium">
                    {highlightText(k.korisnickoIme, query)}
                  </p>
                </div>
                <User className="w-5 h-5 text-muted-foreground" />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
