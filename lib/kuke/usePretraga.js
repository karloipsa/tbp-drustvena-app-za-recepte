import { useEffect, useState } from 'react';

export default function usePretraga(query) {
  const [rezultati, setRezultati] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (query === '') {
      setRezultati(null);
      return;
    }

    const timer = setTimeout(() => {
      setLoading(true);
      fetch(`/api/pretraga?q=${encodeURIComponent(query)}`)
        .then((res) => res.json())
        .then((data) => setRezultati(data))
        .finally(() => setLoading(false));
    }, 400);

    return () => clearTimeout(timer);
  }, [query]);

  return { rezultati, loading };
}
