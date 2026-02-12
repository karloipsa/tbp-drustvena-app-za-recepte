// app/api/korisnici/postavke/route.js

import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { spojiNaBazu } from '@/lib/mongodb';
import { dohvatiPrijavljenogKorisnika } from '@/lib/autentifikacija';
import Korisnik from '@/modeli/Korisnik';

export const config = {
  api: {
    bodyParser: false,
  },
};

export async function PUT(request) {
  await spojiNaBazu();

  const prijavljen = await dohvatiPrijavljenogKorisnika();
  if (!prijavljen) {
    return NextResponse.json({ error: 'Niste prijavljeni' }, { status: 401 });
  }
  const userId = prijavljen.id || prijavljen._id;

  const formData = await request.formData();
  const korisnickoIme = formData.get('korisnickoIme')?.toString();
  const email        = formData.get('email')?.toString();
  const opis         = formData.get('opis')?.toString();
  const staraLozinka = formData.get('staraLozinka')?.toString();
  const novaLozinka  = formData.get('novaLozinka')?.toString();
  const fajl         = formData.get('slikaProfila');

  const update = { korisnickoIme, email, opis };

  if (staraLozinka && novaLozinka) {
    const k = await Korisnik.findById(userId).select('lozinka');
    const match = await bcrypt.compare(staraLozinka, k.lozinka);
    if (!match) {
      return NextResponse.json({ error: 'Stara lozinka nije točna' }, { status: 400 });
    }
    const salt = await bcrypt.genSalt(10);
    update.lozinka = await bcrypt.hash(novaLozinka, salt);
  }

  if (fajl && fajl instanceof File) {
    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

    const arrayBuffer = await fajl.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const ext = path.extname(fajl.name) || '.png';
    const fileName = `${userId}_${Date.now()}${ext}`;
    const filePath = path.join(uploadDir, fileName);
    fs.writeFileSync(filePath, buffer);
    update.slikaProfila = `/uploads/${fileName}`;
  }

  const korisnikDoc = await Korisnik.findById(userId);
  if (!korisnikDoc) {
    return NextResponse.json({ error: 'Korisnik nije pronađen' }, { status: 404 });
  }
  Object.assign(korisnikDoc, update);
  await korisnikDoc.save();

  return NextResponse.json({ message: 'Postavke spremljene', korisnik: korisnikDoc });
}
