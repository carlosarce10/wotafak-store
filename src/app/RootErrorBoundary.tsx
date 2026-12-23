import { isRouteErrorResponse, Link, useRouteError } from 'react-router';
import { PageHeader } from '@/ui/PageHeader';
import { AppShell } from './AppShell';

// Sin él, un error de render deja la página en blanco.
export function RootErrorBoundary() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <AppShell>
      {notFound ? (
        <PageHeader
          title="Esta página no existe"
          description="Revisa la dirección o vuelve al inicio."
        />
      ) : (
        <PageHeader
          title="Algo salió mal"
          description="Recarga la página. Si vuelve a pasar, inténtalo más tarde."
        />
      )}
      <div>
        <Link className="c-button c-button--support" to="/">
          Ir al inicio
        </Link>
      </div>
    </AppShell>
  );
}
