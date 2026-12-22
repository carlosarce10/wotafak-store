import type { ReactNode } from 'react';
import { ThemeSwitch } from '@/ui/ThemeSwitch';

interface AppShellProps {
  children: ReactNode;
}

/** El marco de toda pantalla, también la de error: la pantalla y el pie con el tema. */
export function AppShell({ children }: AppShellProps) {
  return (
    <div className="l-app">
      <main className="l-page">{children}</main>
      <footer className="l-footer">
        <ThemeSwitch />
      </footer>
    </div>
  );
}
