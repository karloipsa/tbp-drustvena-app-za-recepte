// komponente/detalji/KomentariLista.jsx
'use client';

import KomentarKartica from '../kartice/KomentarKartica';

export default function KomentariLista({ komentari }) {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">
        Komentari ({komentari.length})
      </h2>
      {komentari.length > 0 ? (
        komentari.map((c) => (
          <KomentarKartica key={c.id} komentar={c} />
        ))
      ) : (
        <p className="text-sm text-muted-foreground">
          Još nema komentara.
        </p>
      )}
    </section>
  );
}
