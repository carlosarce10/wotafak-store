interface PageHeaderProps {
  title: string;
  /** Para qué sirve la pantalla, en una línea. */
  description: string;
}

/** El encabezado de una pantalla (pages.md): el único h1 y su línea de contexto. */
export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header className="c-heading">
      <h1>{title}</h1>
      <p className="c-heading__description">{description}</p>
    </header>
  );
}
