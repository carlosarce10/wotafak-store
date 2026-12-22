import type { ReactNode } from 'react';

interface EmptyStateProps {
  /** `error` se anuncia en cuanto aparece; `empty`, no. */
  tone: 'empty' | 'error';
  title: string;
  description: string;
  /** Los botones, la principal primero. */
  actions?: ReactNode;
}

/** Un vacío o un error en su bloque (pages.md): icono, qué pasó, qué hacer y su acción. */
export function EmptyState({ tone, title, description, actions }: EmptyStateProps) {
  return (
    <section className="c-empty-state" role={tone === 'error' ? 'alert' : undefined}>
      <svg
        className="c-empty-state__icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {tone === 'error' ? (
          <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 7.5v5.5M12 16.5v.01" />
        ) : (
          <path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5v-9ZM3 7.5l9 4.5 9-4.5M12 12v9" />
        )}
      </svg>
      <h2>{title}</h2>
      <p className="c-empty-state__description">{description}</p>
      {actions !== undefined && <div className="c-empty-state__actions">{actions}</div>}
    </section>
  );
}
