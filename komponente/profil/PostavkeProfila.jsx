// komponente/profil/PostavkeProfila.jsx
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function PostavkeProfila() {
  const [ime, setIme] = useState('');
  const [email, setEmail] = useState('');
  const [opis, setOpis] = useState('');
  const [slika, setSlika] = useState(null);
  const [staraLozinka, setStaraLozinka] = useState('');
  const [novaLozinka, setNovaLozinka] = useState('');
  const [loading, setLoading] = useState(false);

  // Čuvamo inicijalne podatke za dirty-check
  const [initial, setInitial] = useState({ ime: '', email: '', opis: '' });

  useEffect(() => {
    fetch('/api/korisnici/tko-sam-ja')
      .then((res) => res.json())
      .then((data) => {
        setIme(data.korisnickoIme ?? '');
        setEmail(data.email ?? '');
        setOpis(data.opis ?? '');
        setSlika(data.slikaProfila ?? null);
        setInitial({
          ime: data.korisnickoIme ?? '',
          email: data.email ?? '',
          opis: data.opis ?? ''
        });
      })
      .catch(() => {});
  }, []);

  const inicijal = ime?.[0]?.toUpperCase() || 'K';

  // Provjera je li bilo promjena
  const isDirty =
    ime !== initial.ime ||
    email !== initial.email ||
    opis !== initial.opis ||
    slika instanceof File ||
    (staraLozinka && novaLozinka);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isDirty) return;
    if (novaLozinka && !staraLozinka) {
      toast.error('Unesite staru lozinku prije postavljanja nove.');
      return;
    }
    setLoading(true);

    const formData = new FormData();
    formData.append('korisnickoIme', ime);
    formData.append('email', email);
    formData.append('opis', opis);
    if (slika instanceof File) formData.append('slikaProfila', slika);
    if (staraLozinka && novaLozinka) {
      formData.append('staraLozinka', staraLozinka);
      formData.append('novaLozinka', novaLozinka);
    }

    try {
      const res = await fetch('/api/korisnici/postavke', {
        method: 'PUT',
        body: formData,
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Greška pri spremanju');
      toast.success('Postavke spremljene.');
      // Resetiramo inicijalne podatke nakon uspjeha
      setInitial({ ime, email, opis });
      setStaraLozinka('');
      setNovaLozinka('');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader className="flex flex-col items-center space-y-2">
        <div className="relative w-16 h-16 rounded-full overflow-hidden">
          {slika && !(slika instanceof File) ? (
            <Image
              src={slika}
              alt={ime}
              fill
              className="object-cover"
            />
          ) : slika instanceof File ? (
            <img
              src={URL.createObjectURL(slika)}
              alt="Preview slike"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-yellow-400 text-yellow-950 flex items-center justify-center font-bold text-xl">
              {inicijal}
            </div>
          )}
        </div>
        <CardTitle className="mt-2">{ime}</CardTitle>
        <p className="text-sm text-muted-foreground">{email}</p>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Upload profilne slike */}
          <div>
            <Label>Promijeni profilnu sliku</Label>
            <Input
              type="file"
              accept="image/*"
              onChange={(e) => setSlika(e.target.files?.[0] || slika)}
              className="mt-2 file:text-yellow-600 file:font-medium"
            />
          </div>

          {/* Korisničko ime */}
          <div>
            <Label htmlFor="korIme">Korisničko ime</Label>
            <Input
              id="korIme"
              value={ime}
              onChange={(e) => setIme(e.target.value)}
            />
          </div>

          {/* Email */}
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Opis */}
          <div>
            <Label htmlFor="opis">Opis</Label>
            <Textarea
              id="opis"
              value={opis}
              onChange={(e) => setOpis(e.target.value)}
              rows={3}
            />
          </div>

          {/* Promjena lozinke */}
          <div className="border-t pt-4 space-y-4">
            <CardTitle>Promijeni lozinku</CardTitle>
            <div>
              <Label htmlFor="staraLozinka">Stara lozinka</Label>
              <Input
                id="staraLozinka"
                type="password"
                value={staraLozinka}
                onChange={(e) => setStaraLozinka(e.target.value)}
                placeholder="Unesi trenutnu lozinku"
              />
            </div>
            <div>
              <Label htmlFor="novaLozinka">Nova lozinka</Label>
              <Input
                id="novaLozinka"
                type="password"
                value={novaLozinka}
                onChange={(e) => setNovaLozinka(e.target.value)}
                placeholder="Unesi novu lozinku"
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={!isDirty || loading}
            className="w-full bg-yellow-500 text-yellow-800 hover:bg-yellow-600"
          >
            {loading
              ? 'Spremanje...'
              : isDirty
              ? 'Spremi promjene'
              : 'Nema promjena'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
