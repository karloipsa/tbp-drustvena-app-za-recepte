'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Registracija() {
  const [korisnickoIme, setKorisnickoIme] = useState('');
  const [email, setEmail] = useState('');
  const [lozinka, setLozinka] = useState('');
  const [greska, setGreska] = useState('');
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGreska('');

    const res = await fetch('/api/korisnici', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ korisnickoIme, email, lozinka }),
    });

    if (res.ok) {
      alert('Uspješna registracija! Možete se sada prijaviti.');
      router.push('/prijava');
    } else {
      let data;
      try { data = await res.json(); } catch { /* noop */ }
      setGreska(data?.greska || 'Greška pri registraciji.');
    }
  };

  return (
    <main className="h-screen flex items-center justify-center bg-[var(--background)] text-[var(--foreground)] px-4">
      <div className="w-full max-w-sm space-y-6">
        <h1 className="text-3xl font-bold text-center">Registracija</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            placeholder="Korisničko ime"
            className="border border-[var(--input)] bg-transparent p-3 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
            value={korisnickoIme}
            onChange={(e) => setKorisnickoIme(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            className="border border-[var(--input)] bg-transparent p-3 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Lozinka"
            className="border border-[var(--input)] bg-transparent p-3 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
            value={lozinka}
            onChange={(e) => setLozinka(e.target.value)}
            required
          />
          {greska && (
            <p className="text-red-600 text-sm text-center">{greska}</p>
          )}
          <button
            type="submit"
            className="bg-yellow-400 text-black font-semibold py-3 px-4 rounded-md w-full hover:bg-yellow-300 transition"
          >
            Registriraj se
          </button>
        </form>
        <p className="text-sm text-center">
          Već imate račun?{' '}
          <Link href="/prijava" className="text-yellow-500 hover:underline">
            Prijavite se
          </Link>
        </p>
      </div>
    </main>
  );
}
