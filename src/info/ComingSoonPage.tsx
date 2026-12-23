import { HELP_MESSAGE, SHOP } from '@/lib/shop';
import { whatsappLink } from '@/lib/whatsapp';
import { EmptyState } from '@/ui/EmptyState';
import { PageHeader } from '@/ui/PageHeader';

interface ComingSoonPageProps {
  title: string;
  description: string;
}

/** El lugar de una pantalla que aún no existe, para que su enlace no acabe en un 404. */
export function ComingSoonPage({ title, description }: ComingSoonPageProps) {
  return (
    <>
      <PageHeader title={title} description={description} />
      <EmptyState
        tone="empty"
        title="Estamos preparando esta página"
        description="Mientras queda lista, escríbenos y te respondemos por WhatsApp."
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
    </>
  );
}
