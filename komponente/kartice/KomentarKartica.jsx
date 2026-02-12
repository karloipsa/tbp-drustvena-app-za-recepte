'use client';

export default function KomentarKartica({ komentar }) {
  const datum = new Date(komentar.datum).toLocaleDateString('hr-HR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const ime = komentar.korisnik.korisnickoIme;
  const inicijal = ime.charAt(0).toUpperCase();

  return (
    <div className="border border-muted p-4 rounded-lg bg-background">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          {komentar.korisnik.slikaProfila ? (
            <img
              src={komentar.korisnik.slikaProfila}
              alt={ime}
              className="w-8 h-8 rounded-full object-cover"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm font-semibold text-muted-foreground">
              {inicijal}
            </div>
          )}
          <span className="font-medium">{ime}</span>
        </div>
        <span className="text-xs text-muted-foreground">{datum}</span>
      </div>
      <p>{komentar.tekst}</p>
    </div>
  );
}