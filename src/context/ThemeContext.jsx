import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import api from '../services/api';
import { DEFAULT_THEME, isTheme } from '../theme/themes';

const ThemeContext = createContext(null);
const CACHE = 'isange:theme';
const PREVIEW = 'isange:theme-preview';

// "?theme=skyline" previews a theme in this tab only. It never changes what visitors see.
const readPreview = () => {
  const asked = new URLSearchParams(window.location.search).get('theme');
  if (isTheme(asked)) sessionStorage.setItem(PREVIEW, asked);
  const stored = sessionStorage.getItem(PREVIEW);
  return isTheme(stored) ? stored : null;
};

export const ThemeProvider = ({ children }) => {
  const [preview, setPreview] = useState(readPreview);
  const [active, setActive] = useState(() => { const c = localStorage.getItem(CACHE); return isTheme(c) ? c : null; });
  const theme = preview || active;

  const refresh = useCallback(() => api.get('/settings').then((res) => {
    const id = isTheme(res.data?.data?.theme) ? res.data.data.theme : DEFAULT_THEME;
    localStorage.setItem(CACHE, id);
    setActive(id);
  }), []);

  useEffect(() => {
    // First visit: wait briefly for the setting so the wrong theme does not flash up.
    const timer = setTimeout(() => setActive((a) => a || DEFAULT_THEME), 2500);
    refresh().catch(() => setActive((a) => a || DEFAULT_THEME));
    const onUpdate = () => refresh().catch(() => {});
    window.addEventListener('settings-updated', onUpdate);
    return () => { clearTimeout(timer); window.removeEventListener('settings-updated', onUpdate); };
  }, [refresh]);

  useLayoutEffect(() => { if (theme) document.documentElement.dataset.theme = theme; }, [theme]);

  const exitPreview = useCallback(() => { sessionStorage.removeItem(PREVIEW); setPreview(null); }, []);
  const value = useMemo(() => ({ theme, active, preview, exitPreview }), [theme, active, preview, exitPreview]);
  return <ThemeContext.Provider value={value}>{theme ? children : null}</ThemeContext.Provider>;
};

export const useTheme = () => useContext(ThemeContext);
