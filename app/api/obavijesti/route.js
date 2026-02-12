import { spojiNaBazu } from '@/lib/mongodb';
import { provjeriToken } from '@/lib/autentifikacija';
import Obavijest from '@/modeli/Obavijest';

export async function GET(req) {
  try {
    const korisnik = provjeriToken(req);
    await spojiNaBazu();

    const obavijesti = await Obavijest.find({ korisnik: korisnik.korisnikId })
      .populate('od', 'korisnickoIme')
      .populate('recept', 'naziv')
      .sort({ datum: -1 });

    return new Response(JSON.stringify(obavijesti), { status: 200 });

  } catch (err) {
    return new Response(JSON.stringify({ greska: err.message }), { status: 401 });
  }
}
