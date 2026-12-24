// Dos filas de nueve, las del ancho máximo: llenan también la vista del teléfono.
const TILES = Array.from({ length: 18 }, (_, n) => `tile-${n}`);

interface ProductGridSkeletonProps {
  /** Lo que se anuncia una sola vez al lector de pantalla: «Cargando los modelos». */
  label: string;
}

/** El esqueleto de una sección de modelos: su título, su línea y la rejilla con la forma de la tarjeta. */
export function ProductGridSkeleton({ label }: ProductGridSkeletonProps) {
  return (
    <div className="o-stack">
      <p className="u-sr-only" role="status">
        {label}
      </p>
      <div className="c-heading" aria-hidden="true">
        <span className="c-skeleton c-skeleton--title" />
        <p className="c-heading__description">
          <span className="c-skeleton c-skeleton--text" />
        </p>
      </div>
      <ul className="o-photo-grid" aria-hidden="true">
        {TILES.map((tile) => (
          <li key={tile} className="c-product-card">
            <span className="c-skeleton c-skeleton--photo" />
            <span className="c-product-card__ref">
              <span className="c-skeleton c-skeleton--text" />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
