import { useEffect, useState } from 'react';
import { izgradiUpit } from '../pomocnici/izgradiUpit';

const dohvatiRecepte = (sastojci = []) => {
  const [recepti, postaviRecepte] = useState([]);
  const [ucitavanje, postaviUcitavanje] = useState(true);
  const [greska, postaviGresku] = useState(null);

  useEffect(() => {
    const dohvati = async () => {
      try {
        const upit = izgradiUpit(sastojci);
        const odgovor = await fetch(`/api/recepti?${upit}`);
        if (!odgovor.ok) throw new Error('Greška prilikom dohvaćanja recepata');
        const podaci = await odgovor.json();
        postaviRecepte(podaci);
      } catch (err) {
        postaviGresku(err.message);
      } finally {
        postaviUcitavanje(false);
      }
    };

    dohvati();
  }, [sastojci]);

  return { recepti, ucitavanje, greska };
};

export default dohvatiRecepte;
