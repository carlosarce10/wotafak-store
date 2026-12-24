import { useId, type ReactNode } from 'react';
import { useCatalogIndex, useCatalogWeek, type CatalogIndexWeek } from '@/api/catalog';
import { formatCount } from '@/lib/numbers';
import { orderMessage, SHOP } from '@/lib/shop';
import { whatsappLink } from '@/lib/whatsapp';
import { ProductCard } from '@/ui/ProductCard';
import { ProductGridSkeleton } from '@/ui/ProductGridSkeleton';
import { useSkeleton } from '@/ui/useSkeleton';
import { hasFailed } from './hasFailed';
import { LoadError } from './LoadError';

// Las primeras filas se ven sin desplazarse: sus fotos se piden de inmediato.
const EAGER_PHOTOS = 6;

interface DropModelsProps {
  /** Cuál de las semanas del índice; `undefined` si no está. */
  findWeek: (weeks: readonly CatalogIndexWeek[]) => CatalogIndexWeek | undefined;
  /** El título de la sección, con la semana ya cargada. */
  formatTitle: (week: { week: number; from: string; to: string }) => string;
  /** Lo que se ve si la semana no está o viene sin modelos. */
  empty: ReactNode;
  /** Lo que sigue después de los modelos. */
  children?: ReactNode;
}

/** Los modelos de un drop, cada uno con su enlace de WhatsApp, y sus estados de carga, vacío y error. */
export function DropModels({ findWeek, formatTitle, empty, children }: DropModelsProps) {
  const index = useCatalogIndex();
  const selected = index.data && findWeek(index.data.weeks);
  const week = useCatalogWeek(selected?.id);
  const headingId = useId();

  const failed = [index, week].find(hasFailed);
  // Sin semana, su consulta no corre y se quedaría pendiente.
  const pending =
    failed === undefined && (index.isPending || (selected !== undefined && week.isPending));
  const skeleton = useSkeleton(pending);

  if (skeleton) return <ProductGridSkeleton label="Cargando los modelos del drop" />;

  // Con datos, se quedan aunque falle una actualización detrás (states.md).
  if (selected !== undefined && week.data && week.data.models.length > 0) {
    const { models } = week.data;
    return (
      <section className="o-stack" aria-labelledby={headingId}>
        <header className="c-heading">
          <h2 id={headingId}>{formatTitle(week.data)}</h2>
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
        {children}
      </section>
    );
  }

  if (failed) {
    return (
      <LoadError
        title="No pudimos cargar los modelos"
        description="Vuelve a intentarlo en un momento, o pide el tuyo por WhatsApp."
        query={failed}
      />
    );
  }

  return pending ? null : empty;
}
