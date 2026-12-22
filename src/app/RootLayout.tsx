import { Outlet } from 'react-router';

export function RootLayout() {
  return (
    <main className="l-page">
      <Outlet />
    </main>
  );
}
