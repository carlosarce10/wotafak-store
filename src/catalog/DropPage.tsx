import { Link, useParams } from 'react-router';
import { formatDayRange } from '@/lib/dates';
import { EmptyState } from '@/ui/EmptyState';
import { PageHeader } from '@/ui/PageHeader';
import { DropModels } from './DropModels';

/** Un drop por su semana (`/drops/2026-W50`), con todos sus modelos (D-9). */
export function DropPage() {
  const { weekId = '' } = useParams();
  // El número sale de la dirección para que el título no espere a los datos.
  const number = /^\d{4}-W(\d{2})$/.exec(weekId)?.[1];

  return (
    <>
      <PageHeader
        title={number === undefined ? 'Drop' : `Semana ${Number(number)}`}
        description="Lo que llegó esa semana. Pide el tuyo por WhatsApp con su REF."
      />
      <DropModels
        // Con otra semana se empieza de cero: la consulta conserva los modelos
        // de la anterior, y saldrían bajo el título de ésta.
        key={weekId}
        findWeek={(weeks) => weeks.find((week) => week.id === weekId)}
        formatTitle={({ from, to }) => formatDayRange(from, to)}
        empty={
          <EmptyState
            tone="empty"
            title="No encontramos este drop"
            description="Puede que la dirección esté mal o que ya no esté publicado."
            actions={
              <Link className="c-button c-button--primary" to="/drops">
                Ver drops anteriores
              </Link>
            }
          />
        }
      >
        <div>
          <Link className="c-button c-button--secondary" to="/drops">
            Ver drops anteriores
          </Link>
        </div>
      </DropModels>
    </>
  );
}
