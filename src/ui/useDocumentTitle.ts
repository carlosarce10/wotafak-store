import { useEffect } from 'react';

// Con un efecto y no con <title>: el de index.html, que leen los buscadores y
// las vistas previas, va antes en el <head> y le gana al que añade React.
export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = `${title} · Wotafak23 Boutique`;
  }, [title]);
}
