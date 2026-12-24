import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { useCatalogIndex } from '@/api/catalog';
import { formatDayRange } from '@/lib/dates';
import { formatCount } from '@/lib/numbers';
import { DropCard } from '@/ui/DropCard';
import { DropGridSkeleton } from '@/ui/DropGridSkeleton';
import { EmptyState } from '@/ui/EmptyState';
import { PageHeader } from '@/ui/PageHeader';
import { useSkeleton } from '@/ui/useSkeleton';
import { hasFailed } from './hasFailed';
import { LoadError } from './LoadError';

// Las primeras filas se ven sin desplazarse: sus portadas se piden de inmediato.
const EAGER_COVERS = 6;

/** Los drops que ya pasaron, del más nuevo al primero. */
export function DropsPage() {
  const index = useCatalogIndex();
  const failed = hasFailed(index);
  const skeleton = useSkeleton(index.isPending && !failed);
  // La primera es el nuevo drop, que ya está en el inicio (D-9).
  const drops = index.data?.weeks.slice(1);

  let body: ReactNode = null;
  if (skeleton) {
    body = <DropGridSkeleton label="Cargando los drops anteriores" />;
  } else if (drops !== undefined && drops.length > 0) {
    body = (
      <ul className="o-photo-grid">
        {drops.map((drop, position) => (
          <li key={drop.id}>
            <DropCard
              to={`/drops/${drop.id}`}
              title={`Semana ${drop.week}`}
              dates={formatDayRange(drop.from, drop.to)}
              count={formatCount(drop.count, 'modelo', 'modelos')}
              cover={drop.cover.thumb}
              fit={drop.cover.mode}
              edges={drop.cover.edges}
              loading={position < EAGER_COVERS ? 'eager' : 'lazy'}
            />
          </li>
        ))}
      </ul>
    );
  } else if (drops !== undefined) {
    body = (
      <EmptyState
        tone="empty"
        title="Aún no hay drops anteriores"
        description="Cuando llegue el siguiente, el de esta semana pasa aquí."
        actions={
          <Link className="c-button c-button--primary" to="/">
            Ver el nuevo drop
          </Link>
        }
      />
    );
  } else if (failed) {
    body = (
      <LoadError
        title="No pudimos cargar los drops"
        description="Vuelve a intentarlo en un momento, o pide el tuyo por WhatsApp."
        query={index}
      />
    );
  }

  return (
    <>
      <PageHeader
        title="Drops anteriores"
        description="Lo que llegó antes del nuevo drop, semana por semana."
      />
      {body}
    </>
  );
}
