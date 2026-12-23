import type { ReactNode } from 'react';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

interface AppShellProps {
  children: ReactNode;
}

/** El marco de toda pantalla, también la de error: el encabezado, la pantalla y el pie. */
export function AppShell({ children }: AppShellProps) {
  return (
    <div className="l-app">
      <a className="c-skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <SiteHeader />
      <main id="contenido" className="l-page" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
