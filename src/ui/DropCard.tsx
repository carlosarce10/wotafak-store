import { Link } from 'react-router';
import { CatalogPhoto, type PhotoFit } from './CatalogPhoto';

interface DropCardProps extends PhotoFit {
  to: string;
  /** «Semana 50» (N1). */
  title: string;
  /** Sus días: «7–13 de dic» (N2). */
  dates: string;
  /** Cuántos modelos trae, con su sustantivo (N3). */
  count: string;
  cover: { url: string; width: number; height: number };
  loading?: 'eager' | 'lazy';
}

/** La tarjeta de un drop, entera un enlace a sus modelos (DESIGN.md → Tarjeta de drop). */
export function DropCard({
  to,
  title,
  dates,
  count,
  cover,
  fit,
  edges,
  loading = 'lazy',
}: DropCardProps) {
  return (
    <Link className="c-drop-card" to={to}>
      <CatalogPhoto
        src={cover.url}
        width={cover.width}
        height={cover.height}
        fit={fit}
        edges={edges}
        loading={loading}
      />
      <div className="c-drop-card__body">
        <h2 className="c-drop-card__title">{title}</h2>
        <p>{dates}</p>
        <p className="c-drop-card__count">{count}</p>
      </div>
    </Link>
  );
}
