import { useDocumentTitle } from './useDocumentTitle';

interface PageHeaderProps {
  title: string;
  /** Para qué sirve la pantalla, en una línea. */
  description: string;
}

/** El encabezado de una pantalla (pages.md): el único h1, su línea de contexto y el título de la pestaña. */
export function PageHeader({ title, description }: PageHeaderProps) {
  useDocumentTitle(title);

  return (
    <header className="c-heading">
      <h1>{title}</h1>
      <p className="c-heading__description">{description}</p>
    </header>
  );
}
