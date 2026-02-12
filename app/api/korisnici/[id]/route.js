// app/api/korisnici/[id]/route.js

import { NextResponse } from 'next/server';
import { spojiNaBazu } from '@/lib/mongodb';
import Korisnik from '@/modeli/Korisnik';

export async function GET(request, context) {
  const { id } = await context.params;

  if (!id || !/^[0-9a-fA-F]{24}$/.test(id)) {
    return NextResponse.json(
      { error: 'Neispravan ili nedostupan ID korisnika' },
      { status: 400 }
    );
  }

  await spojiNaBazu();
  const korisnik = await Korisnik.findById(id)
    .select('-lozinka')
    .lean();

  if (!korisnik) {
    return NextResponse.json(
      { error: 'Korisnik nije pronađen' },
      { status: 404 }
    );
  }

  return NextResponse.json(korisnik);
}
