import { provjeriToken } from './jwt';
import { headers } from 'next/headers';

export async function dohvatiPrijavljenogKorisnika() {
  const headerList = await headers();
  const cookie = headerList.get('cookie') || '';
  const match = cookie.match(/token=([^;]+)/);

  if (!match) return null;

  const token = match[1];
  const payload = await provjeriToken(token);
  return payload || null;
}
