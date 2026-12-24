const TILES = Array.from({ length: 9 }, (_, n) => `tile-${n}`);

interface DropGridSkeletonProps {
  /** Lo que se anuncia una sola vez al lector de pantalla: «Cargando los drops». */
  label: string;
}

/** El esqueleto de la lista de drops: la rejilla con la forma de su tarjeta. */
export function DropGridSkeleton({ label }: DropGridSkeletonProps) {
  return (
    <div>
      <p className="u-sr-only" role="status">
        {label}
      </p>
      <ul className="o-photo-grid" aria-hidden="true">
        {TILES.map((tile) => (
          <li key={tile} className="c-drop-card">
            <span className="c-skeleton c-skeleton--photo" />
            <div className="c-drop-card__body">
              <p className="c-drop-card__title">
                <span className="c-skeleton c-skeleton--text" />
              </p>
              <p>
                <span className="c-skeleton c-skeleton--text" />
              </p>
              <p className="c-drop-card__count">
                <span className="c-skeleton c-skeleton--text" />
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
