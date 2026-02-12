'use client';

import ReceptForma from '@/komponente/forme/ReceptForma';

export default function ObjaviRecept() {
  return (
    <div className="flex justify-center items-start h-full p-4 bg-[var(--background)] text-[var(--foreground)] overflow-auto">
      <div className="w-full max-w-2xl space-y-6">
        <h1 className="text-3xl font-bold text-center">Objavi recept</h1>
        <ReceptForma />
      </div>
    </div>
  );
}
