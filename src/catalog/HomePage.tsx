import { formatDayRange } from '@/lib/dates';
import { HELP_MESSAGE, SHOP } from '@/lib/shop';
import { whatsappLink } from '@/lib/whatsapp';
import { EmptyState } from '@/ui/EmptyState';
import { PageHeader } from '@/ui/PageHeader';
import { DropModels } from './DropModels';

/** El inicio: la semana más reciente del catálogo, lo más nuevo primero. */
export function HomePage() {
  return (
    <>
      <PageHeader
        title="Nuevo drop"
        description="Lo último que llegó a la tienda. Pide el tuyo por WhatsApp con su REF."
      />
      <DropModels
        // La semana más nueva es la primera del índice, no la del reloj: el drop
        // de la semana pasada sigue siendo el nuevo hasta que llega otro (D-7).
        findWeek={(weeks) => weeks[0]}
        formatTitle={({ week, from, to }) => `Semana ${week} · ${formatDayRange(from, to)}`}
        empty={
          <EmptyState
            tone="empty"
            title="Aún no hay modelos en la tienda"
            description="Cada semana llegan modelos nuevos. Mientras, escríbenos y te ayudamos a encontrar el tuyo."
            actions={
              <a
                className="c-button c-button--primary"
                href={whatsappLink(SHOP.whatsapp.phone, HELP_MESSAGE)}
                target="_blank"
                rel="noreferrer"
              >
                Escribir por WhatsApp
              </a>
            }
          />
        }
      />
    </>
  );
}
