import { useId, type ReactNode } from 'react';
import { useCatalogIndex, useCatalogWeek } from '@/api/catalog';
import { formatDayRange } from '@/lib/dates';
import { formatCount } from '@/lib/numbers';
import { HELP_MESSAGE, orderMessage, SHOP } from '@/lib/shop';
import { whatsappLink } from '@/lib/whatsapp';
import { EmptyState } from '@/ui/EmptyState';
import { PageHeader } from '@/ui/PageHeader';
import { ProductCard } from '@/ui/ProductCard';
import { ProductGridSkeleton } from '@/ui/ProductGridSkeleton';
import { useSkeleton } from '@/ui/useSkeleton';

// Las primeras filas se ven sin desplazarse: sus fotos se piden de inmediato.
const EAGER_PHOTOS = 6;

const helpLink = whatsappLink(SHOP.whatsapp.phone, HELP_MESSAGE);

/** El inicio: la semana más reciente del catálogo, lo más nuevo primero. */
export function HomePage() {
  const index = useCatalogIndex();
  // La semana más nueva es la primera del índice, no la del reloj: el drop de
  // la semana pasada sigue siendo el nuevo hasta que llega otro.
  const latest = index.data?.weeks[0];
  const week = useCatalogWeek(latest?.id);
  const headingId = useId();

  const failed = [index, week].find((query) => query.isError || isRetrying(query));
  // Sin semanas, la consulta de la semana no corre y se quedaría pendiente.
  const pending =
    failed === undefined && (index.isPending || (latest !== undefined && week.isPending));
  const skeleton = useSkeleton(pending);

  let body: ReactNode = null;
  if (skeleton) {
    body = <ProductGridSkeleton label="Cargando los modelos del drop" />;
  } else if (latest !== undefined && week.data && week.data.models.length > 0) {
    // Con datos, se quedan aunque falle una actualización detrás (states.md).
    const { models } = week.data;
    body = (
      <section className="o-stack" aria-labelledby={headingId}>
        <header className="c-heading">
          <h2 id={headingId}>
            Semana {week.data.week} · {formatDayRange(week.data.from, week.data.to)}
          </h2>
          <p className="c-heading__description">
            {formatCount(models.length, 'modelo', 'modelos')}, lo último primero
          </p>
        </header>
        <ul className="o-photo-grid">
          {models.map((model, position) => (
            <li key={model.ref}>
              <ProductCard
                href={whatsappLink(SHOP.whatsapp.phone, orderMessage(model.ref))}
                target="_blank"
                rel="noreferrer"
                aria-label={`Pedir ${model.ref} por WhatsApp`}
                code={model.ref}
                image={model.image}
                thumb={model.thumb}
                fit={model.mode}
                edges={model.edges}
                loading={position < EAGER_PHOTOS ? 'eager' : 'lazy'}
              />
            </li>
          ))}
        </ul>
      </section>
    );
  } else if (failed) {
    body = (
      <EmptyState
        tone="error"
        title="No pudimos cargar los modelos"
        description="Vuelve a intentarlo en un momento, o pide el tuyo por WhatsApp."
        actions={
          <>
            <a
              className="c-button c-button--primary"
              href={helpLink}
              target="_blank"
              rel="noreferrer"
            >
              Pedir por WhatsApp
            </a>
            <button
              className="c-button c-button--support"
              type="button"
              aria-disabled={failed.isFetching}
              aria-busy={failed.isFetching}
              onClick={() => {
                if (!failed.isFetching) void failed.refetch();
              }}
            >
              Volver a cargar
            </button>
          </>
        }
      />
    );
  } else if (!pending) {
    body = (
      <EmptyState
        tone="empty"
        title="Aún no hay modelos en la tienda"
        description="Cada semana llegan modelos nuevos. Mientras, escríbenos y te ayudamos a encontrar el tuyo."
        actions={
          <a
            className="c-button c-button--primary"
            href={helpLink}
            target="_blank"
            rel="noreferrer"
          >
            Escribir por WhatsApp
          </a>
        }
      />
    );
  }

  return (
    <>
      <PageHeader
        title="Nuevo drop"
        description="Lo último que llegó a la tienda. Pide el tuyo por WhatsApp con su REF."
      />
      {body}
    </>
  );
}

// Sin datos, volver a pedir regresa la consulta a «pendiente». Si antes falló,
// es el reintento: el aviso se queda con el botón ocupado, en vez del
// esqueleto, para que el foco no se pierda.
function isRetrying(query: { isPending: boolean; isFetching: boolean; errorUpdateCount: number }) {
  return query.isPending && query.isFetching && query.errorUpdateCount > 0;
}
