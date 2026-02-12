import { NextResponse } from "next/server";
import { spojiNaBazu } from "@/lib/mongodb";
import { dohvatiPrijavljenogKorisnika } from "@/lib/autentifikacija";
import Recept from "@/modeli/Recept";
import Sastojak from "@/modeli/Sastojak";
import { writeFile } from "fs/promises";
import path from "path";
import { v4 as uuidv4 } from "uuid";

export const dynamic = "force-dynamic";

export async function POST(req) {
  await spojiNaBazu();

  const korisnik = await dohvatiPrijavljenogKorisnika(req);
  if (!korisnik) {
    return new Response(JSON.stringify({ greska: "Niste prijavljeni." }), { status: 401 });
  }

  const formData = await req.formData();

  const naziv = formData.get("naziv");
  const opis = formData.get("opis");
  const vrijemePripreme = formData.get("vrijemePripreme");
  const koraci = [];

  for (let i = 0; ; i++) {
    const korak = formData.get(`koraciPripreme[${i}]`);
    if (korak === null) break;
    koraci.push(korak);
  }

  const sastojci = [];
  for (let i = 0; ; i++) {
    const nazivS = formData.get(`sastojci[${i}][naziv]`);
    const kolicina = formData.get(`sastojci[${i}][kolicina]`);
    if (nazivS === null) break;

    let s = await Sastojak.findOne({ naziv: nazivS });
    if (!s) s = await Sastojak.create({ naziv: nazivS });

    sastojci.push({ sastojak: s._id, kolicina });
  }

  let slikaUrl = "";
  const file = formData.get("slika");
  if (file && typeof file === "object") {
    const buffer = Buffer.from(await file.arrayBuffer());
    const fileName = `${uuidv4()}-${file.name}`;
    const filePath = path.join(process.cwd(), "public", "uploads", fileName);
    await writeFile(filePath, buffer);
    slikaUrl = `/uploads/${fileName}`;
  }

  const novi = new Recept({
    naziv,
    opis,
    vrijemePripreme,
    sastojci,
    koraciPripreme: koraci,
    slika: slikaUrl,
    autor: korisnik.id,
    datumObjave: new Date(),
  });

  await novi.save();

  return NextResponse.json({ poruka: "Recept spremljen." }, { status: 201 });
}
