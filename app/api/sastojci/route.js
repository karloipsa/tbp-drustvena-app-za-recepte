import { spojiNaBazu } from '@/lib/mongodb';
import Sastojak from '@/modeli/Sastojak';

export async function GET() {
  try {
    await spojiNaBazu();

    const svi = await Sastojak.find().sort('naziv');

    return new Response(JSON.stringify(svi), { status: 200 });

  } catch (err) {
    return new Response(JSON.stringify({ greska: err.message }), { status: 500 });
  }
}
