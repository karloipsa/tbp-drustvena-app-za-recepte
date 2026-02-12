'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Prijava() {
  const [identifikator, setIdentifikator] = useState('');
  const [lozinka, setLozinka] = useState('');
  const [greska, setGreska] = useState('');
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGreska('');

    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        emailIliKorisnickoIme: identifikator,
        lozinka,
      }),
    });

    if (res.ok) {
      router.push('/pocetna');
    } else {
      setGreska('Neispravni podaci za prijavu.');
    }
  };

  return (
    <main className="h-screen flex items-center justify-center bg-[var(--background)] text-[var(--foreground)] px-4">
      <div className="w-full max-w-sm space-y-6">
        <h1 className="text-3xl font-bold text-center">Prijava</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            placeholder="Email ili korisničko ime"
            className="border border-[var(--input)] bg-transparent p-3 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
            value={identifikator}
            onChange={(e) => setIdentifikator(e.target.value)}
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
            Prijavi se
          </button>
        </form>
        <p className="text-sm text-center">
          Nemate račun?{' '}
          <Link href="/registracija" className="text-yellow-500 hover:underline">
            Registrirajte se
          </Link>
        </p>
      </div>
    </main>
  );
}
