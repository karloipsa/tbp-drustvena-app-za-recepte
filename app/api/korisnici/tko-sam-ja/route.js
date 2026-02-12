// app/api/korisnici/tko-sam-ja/route.js

import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { provjeriToken } from '@/lib/jwt';
import { spojiNaBazu } from '@/lib/mongodb';
import Korisnik from '@/modeli/Korisnik';

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;
  if (!token) {
    return NextResponse.json({ error: 'Niste prijavljeni' }, { status: 401 });
  }

  try {
    const payload = await provjeriToken(token);

    await spojiNaBazu();
    const user = await Korisnik
      .findById(payload.id)
      .select('-lozinka')
      .lean();

    if (!user) {
      return NextResponse.json({ error: 'Korisnik nije pronađen' }, { status: 404 });
    }

    return NextResponse.json(user);
  } catch (err) {
    return NextResponse.json({ error: 'Neispravan ili istekao token' }, { status: 401 });
  }
}
