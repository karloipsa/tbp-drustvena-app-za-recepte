'use client';

export default function SastojakLista({ sastojci }) {
  return (
    <ul className="list-disc pl-5 space-y-1">
      {sastojci.map((s, i) => (
        <li key={i}>
          {s.kolicina} – {s.naziv}
        </li>
      ))}
    </ul>
  );
}
