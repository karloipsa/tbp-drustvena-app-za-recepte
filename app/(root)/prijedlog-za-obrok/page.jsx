'use client';

import { useState, useEffect } from 'react';
import FilterPanel from '@/komponente/forme/FilterPanel';
import ReceptKartica from '@/komponente/kartice/ReceptKartica';

export default function PrijedlogZaObrokPage() {
  const [filter, setFilter] = useState({});
  const [recepti, setRecepti] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchRecepti = async (params = {}) => {
    setLoading(true);
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`/api/recepti?${query}`);
    const data = await res.json();
    setRecepti(data);
    setLoading(false);
  };

  // Prikazuje sve recepte prije učitavanja
  useEffect(() => {
    fetchRecepti();
  }, []);

  const handleApply = (f) => {
    setFilter(f);
    fetchRecepti(f);
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Prijedlog za obrok</h1>

      <FilterPanel onApply={handleApply} />

      {loading ? (
        <p className="text-center">Učitavanje recepata…</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {recepti.length > 0 ? (
            recepti.map((r) => (
              <ReceptKartica key={r.id} recept={r} />
            ))
          ) : (
            <p className="col-span-full text-center text-muted-foreground">
              Nema recepata za zadane filtre.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
