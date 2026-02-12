'use client';

import { Card, CardHeader, CardContent } from '@/components/ui/card';
import ReceptZaglavlje from './ReceptZaglavlje';
import SastojakLista from './SastojakLista';
import KorakLista from './KorakLista';

export default function ReceptDetalji({ recept }) {
  return (
    <Card className="overflow-hidden">
      {/* Slika */}
      {recept.slika && (
        <img
          src={recept.slika}
          alt={recept.naziv}
          className="w-full h-64 object-cover"
        />
      )}

      {/* Naziv */}
      <CardHeader className="px-6 pt-4 pb-2">
        <h1 className="text-2xl font-bold">{recept.naziv}</h1>
      </CardHeader>

      {/* Sve o autoru + meta */}
      <ReceptZaglavlje recept={recept} />

      {/* Opis, sastojci, koraci */}
      <CardContent className="px-6 pb-6 space-y-6">
        <p className="text-muted-foreground">{recept.opis}</p>

        <section>
          <h2 className="font-semibold mb-2">Sastojci</h2>
          <SastojakLista sastojci={recept.sastojci} />
        </section>

        <section>
          <h2 className="font-semibold mb-2">Koraci pripreme</h2>
          <KorakLista koraci={recept.koraciPripreme} />
        </section>
      </CardContent>
    </Card>
  );
}
