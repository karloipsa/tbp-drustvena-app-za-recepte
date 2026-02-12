'use client';

import PostavkeProfila from '@/komponente/profil/PostavkeProfila';
import { Toaster } from '@/components/ui/sonner';

export default function PostavkePage() {
  return (
    <main className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Postavke korisničkog računa</h1>
      <PostavkeProfila />
      <Toaster />
    </main>
  );
}
