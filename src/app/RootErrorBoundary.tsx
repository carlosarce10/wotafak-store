import { isRouteErrorResponse, Link, useRouteError } from 'react-router';
import { AppShell } from './AppShell';

// Sin él, un error de render deja la página en blanco.
export function RootErrorBoundary() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <AppShell>
      <h1>{notFound ? 'Esta página no existe' : 'Algo salió mal'}</h1>
      <p>
        {notFound
          ? 'Revisa la dirección o vuelve al inicio.'
          : 'Recarga la página. Si vuelve a pasar, inténtalo más tarde.'}
      </p>
      <Link to="/">Ir al inicio</Link>
    </AppShell>
  );
}
