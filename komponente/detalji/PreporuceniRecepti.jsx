'use client';

import { useEffect, useState, useMemo } from 'react';
import ReceptKartica from '@/komponente/kartice/ReceptKartica';
import { Toaster, toast } from 'sonner';

export default function PreporuceniRecepti({ sastojciIds, trenutniId }) {
  const [recepti, setRecepti] = useState([]);
  const [loading, setLoading] = useState(false);

  const sastojciKey = useMemo(() => sastojciIds?.join(',') || '', [sastojciIds]);

  useEffect(() => {
    if (!sastojciKey) return;
    (async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams({ sastojci: sastojciKey });
        if (trenutniId) params.set('trenutni', trenutniId);

        const res = await fetch(`/api/recepti/preporuceni?${params}`);
        if (!res.ok) throw new Error('Greška pri dohvaćanju preporuka');
        setRecepti(await res.json());
      } catch (err) {
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [sastojciKey, trenutniId]);

  if (loading) return <p className="text-center mt-4">Učitavanje preporuka…</p>;
  if (recepti.length === 0)
    return <p className="text-center mt-4">Nema sličnih recepata.</p>;

  return (
    <section className="container mx-auto px-4 py-6 space-y-6">
      <Toaster />
      <h2 className="text-lg font-semibold">Moglo bi vam se svidjeti</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {recepti.map((r) => (
          <ReceptKartica key={r.id} recept={r} />
        ))}
      </div>
    </section>
  );
}
