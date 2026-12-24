import type { ComponentProps } from 'react';

export interface PhotoFit {
  /** `hand`: la mano sale por `edges`; `cutout`: el tenis suelto; `full`: la foto entera. */
  fit: 'hand' | 'cutout' | 'full';
  edges: readonly ('bottom' | 'left' | 'right')[];
}

interface CatalogPhotoProps extends PhotoFit, Omit<ComponentProps<'img'>, 'alt' | 'className'> {}

/** Una foto del catálogo en su cuadro, acomodada según su modo. Decorativa: el nombre va en su tarjeta. */
export function CatalogPhoto({ fit, edges, ...props }: CatalogPhotoProps) {
  // Con brazo a los dos lados, ninguno manda: se queda centrada a lo ancho.
  const bothSides = edges.includes('left') && edges.includes('right');
  const sides = bothSides ? edges.filter((edge) => edge === 'bottom') : edges;
  const modifiers = fit === 'hand' ? sides : [fit];
  const className = ['c-photo', ...modifiers.map((m) => `c-photo--${m}`)].join(' ');

  return <img className={className} alt="" decoding="async" {...props} />;
}
