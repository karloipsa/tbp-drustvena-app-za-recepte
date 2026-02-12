// lib/kuke/useLike.js
'use client';

import { useState } from 'react';
import { toast } from 'sonner';

export default function useLike(receptId, pocetniBrojLajkova = 0, pocetnoJeLajkao = false) {
  const [count, setCount] = useState(pocetniBrojLajkova);
  const [liked, setLiked] = useState(pocetnoJeLajkao);
  const [loading, setLoading] = useState(false);

  const lajkaj = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/recepti/${receptId}/lajk`, { method: 'PUT' });
      if (!res.ok) throw new Error();
      const data = await res.json();
      // postavi točno iz baze
      setCount(data.brojLajkova);
      setLiked(data.lajkao);
    } catch {
      toast.error('Greška pri lajkanju recepta.');
    } finally {
      setLoading(false);
    }
  };

  const makniLajk = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/recepti/${receptId}/lajk`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setCount(data.brojLajkova);
      setLiked(data.lajkao);
    } catch {
      toast.error('Greška pri uklanjanju lajka.');
    } finally {
      setLoading(false);
    }
  };

  const toggle = async () => {
    if (loading) return;
    if (liked) await makniLajk();
    else await lajkaj();
  };

  return { count, liked, toggle, loading };
}
