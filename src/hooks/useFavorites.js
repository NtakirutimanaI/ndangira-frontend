import { useCallback, useEffect, useState } from 'react';

const KEY = 'isange:favorites';
const EVENT = 'favorites-updated';
const read = () => {
  try { const v = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(v) ? v : []; } catch { return []; }
};

// Saved listings live in this browser; the backend has no favourites endpoint.
export const useFavorites = () => {
  const [ids, setIds] = useState(read);
  useEffect(() => {
    const sync = () => setIds(read());
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => { window.removeEventListener(EVENT, sync); window.removeEventListener('storage', sync); };
  }, []);
  const toggle = useCallback((id) => {
    const now = read();
    localStorage.setItem(KEY, JSON.stringify(now.includes(id) ? now.filter((x) => x !== id) : [...now, id]));
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return { ids, toggle };
};
