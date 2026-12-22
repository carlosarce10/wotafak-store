import { useSyncExternalStore } from 'react';

type Theme = 'dark' | 'light';

// La misma clave que lee el script de index.html antes de pintar (DECISIONS → D-5).
const STORAGE_KEY = 'wotafak23:theme';

const root = document.documentElement;

function readTheme(): Theme {
  return root.dataset.theme === 'light' ? 'light' : 'dark';
}

function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(root, { attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

function setTheme(theme: Theme) {
  if (theme === 'light') root.dataset.theme = 'light';
  else delete root.dataset.theme;
  try {
    if (theme === 'light') localStorage.setItem(STORAGE_KEY, 'light');
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Sin almacenamiento (modo privado estricto), el tema dura lo que la visita.
  }
}

/** El tema de la página: oscuro salvo que la persona elija el claro (D-5). */
export function useTheme() {
  const theme = useSyncExternalStore(subscribeTheme, readTheme);
  return [theme, setTheme] as const;
}
