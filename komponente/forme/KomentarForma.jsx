// app/komponente/forme/KomentarForma.jsx
'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function KomentarForma({ receptId }) {
  const [tekst, setTekst] = useState('');
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!tekst.trim()) return;

    const res = await fetch(`/api/recepti/${receptId}/komentari`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tekst }),
    });

    if (res.ok) {
      setTekst('');
      router.refresh();
    } else {
      const msg = await res.text();
      alert(`Greška pri slanju komentara: ${msg}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <textarea
        value={tekst}
        onChange={(e) => setTekst(e.target.value)}
        placeholder="Napišite komentar..."
        className="w-full border p-2 rounded"
        rows={3}
        required
      />
      <button
        type="submit"
        className="bg-yellow-400 text-black px-4 py-2 rounded hover:bg-yellow-300"
      >
        Pošalji komentar
      </button>
    </form>
  );
}
