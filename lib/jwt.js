import jwt from 'jsonwebtoken';

const tajna = process.env.JWT_SECRET;

export function kreirajToken(korisnik) {
  if (!korisnik || !korisnik._id) {
    throw new Error('Neispravan korisnik za JWT.');
  }

  return jwt.sign(
    {
      id: korisnik._id.toString(),
      korisnickoIme: korisnik.korisnickoIme,
      slika: korisnik.slika || '',
    },
    tajna,
    { expiresIn: '7d' }
  );
}

export function provjeriToken(token) {
  return new Promise((resolve, reject) => {
    jwt.verify(token, tajna, (err, decoded) => {
      if (err) {
        reject(err);
      } else {
        resolve(decoded);
      }
    });
  });
}
