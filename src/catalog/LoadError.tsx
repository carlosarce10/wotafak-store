import { HELP_MESSAGE, SHOP } from '@/lib/shop';
import { whatsappLink } from '@/lib/whatsapp';
import { EmptyState } from '@/ui/EmptyState';

interface LoadErrorProps {
  title: string;
  description: string;
  /** La consulta que falló, para volver a pedirla. */
  query: { isFetching: boolean; refetch: () => Promise<unknown> };
}

/** El catálogo no cargó: pedir por WhatsApp o volver a intentarlo. */
export function LoadError({ title, description, query }: LoadErrorProps) {
  return (
    <EmptyState
      tone="error"
      title={title}
      description={description}
      actions={
        <>
          <a
            className="c-button c-button--primary"
            href={whatsappLink(SHOP.whatsapp.phone, HELP_MESSAGE)}
            target="_blank"
            rel="noreferrer"
          >
            Pedir por WhatsApp
          </a>
          <button
            className="c-button c-button--support"
            type="button"
            aria-disabled={query.isFetching}
            aria-busy={query.isFetching}
            onClick={() => {
              if (!query.isFetching) void query.refetch();
            }}
          >
            Volver a cargar
          </button>
        </>
      }
    />
  );
}
