import { Outlet, ScrollRestoration } from 'react-router';
import { AppShell } from './AppShell';

export function RootLayout() {
  return (
    <AppShell>
      <Outlet />
      <ScrollRestoration />
    </AppShell>
  );
}
