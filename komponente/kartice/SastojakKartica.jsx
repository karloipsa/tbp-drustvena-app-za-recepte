"use client";

export default function SastojakKartica({ naziv, kolicina, onNazivChange, onKolicinaChange, onRemove }) {
  return (
    <div className="flex flex-col sm:flex-row gap-2 items-center border border-[var(--border)] rounded-md p-3 mb-2 bg-transparent">
      <input
        type="text"
        placeholder="Sastojak"
        value={naziv}
        onChange={(e) => onNazivChange(e.target.value)}
        className="flex-1 p-2 border rounded focus:outline-none focus:border-yellow-400 bg-transparent"
      />
      <input
        type="text"
        placeholder="Količina"
        value={kolicina}
        onChange={(e) => onKolicinaChange(e.target.value)}
        className="w-32 p-2 border rounded focus:outline-none focus:border-yellow-400 bg-transparent"
      />
      <button
        type="button"
        onClick={onRemove}
        className="text-destructive hover:underline ml-2"
      >
        Ukloni
      </button>
    </div>
  );
}
