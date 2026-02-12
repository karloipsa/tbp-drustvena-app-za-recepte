'use client';

import { useEffect, useState } from 'react';
import ReceptKartica from '@/komponente/kartice/ReceptKartica';
import { Toaster, toast } from 'sonner';

export default function FeedPage() {
  const [recepti, setRecepti] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFeed() {
      try {
        const res = await fetch('/api/korisnici/feed');
        if (!res.ok) throw new Error('Greška pri dohvaćanju feeda');
        const data = await res.json();
        setRecepti(data);
      } catch (err) {
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchFeed();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-full">
        <span className="text-lg">Učitavanje feeda...</span>
      </div>
    );
  }

  if (recepti.length === 0) {
    return (
      <div className="flex justify-center items-center h-full">
        <span className="text-center text-muted-foreground">
          Feed je prazan, počnite pratiti korisnike!
        </span>
      </div>
    );
  }

  return (
    <>
      <Toaster />
      <div className="flex justify-center items-start h-full">
        <div className="w-full max-w-3xl px-4 py-6 space-y-6">
          {recepti.map((r) => (
            <ReceptKartica key={r.id} recept={r} />
          ))}
        </div>
      </div>
    </>
  );
}
