'use client';

import { useState } from 'react';
import MobilnaNavigacija from './MobilnaNavigacija';
import PreklopnikTeme from '../provideri/PreklopnikTeme';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import usePretraga from '@/lib/kuke/usePretraga';
import RezultatiPretrage from '@/komponente/pretraga/RezultatiPretrage';

export default function GornjaNavigacija() {
  const [query, setQuery] = useState('');
  const { rezultati, loading } = usePretraga(query);

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between h-16 px-4 bg-background border-b border-border text-foreground">
      {/* Logo + mobilna navigacija */}
      <div className="flex items-center gap-4">
        <span className="hidden sm:block text-xl font-bold text-yellow-500">
          Foodie FOI
        </span>
        <MobilnaNavigacija />
      </div>

      {/* Pretraga */}
      <div className="relative flex-1 mx-4 max-w-xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Traži"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        {!loading && <RezultatiPretrage data={rezultati} query={query} />}
        {loading && (
          <div className="absolute z-50 mt-2 w-full bg-popover border border-border rounded-lg p-2 text-center text-sm">
            Učitavanje…
          </div>
        )}
      </div>

      {/* Tema */}
      <div className="flex items-center gap-2">
        <PreklopnikTeme />
      </div>
    </header>
  );
}
