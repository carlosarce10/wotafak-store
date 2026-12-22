import type { ComponentProps } from 'react';

interface Picture {
  url: string;
  width: number;
  height: number;
}

interface ProductCardProps extends Omit<ComponentProps<'a'>, 'children' | 'className'> {
  /** Lo que dice el enlace en voz alta; incluye la REF: «Pedir P0040-02 por WhatsApp». */
  'aria-label': string;
  /** La REF del modelo, P0040-02 (N1). */
  code: string;
  image: Picture;
  thumb: Picture;
  /** `hand`: la mano sale por `edges`; `cutout`: el tenis suelto; `full`: la foto entera. */
  fit: 'hand' | 'cutout' | 'full';
  edges: readonly ('bottom' | 'left' | 'right')[];
  loading?: 'eager' | 'lazy';
}

// El ancho de una columna de o-photo-grid: el de la página (100vw menos 2rem
// de margen, hasta 72rem) entre 2, 3, 4 o 5 columnas, según el ancho.
const SIZES = [
  '(min-width: 74em) 14.3rem',
  '(min-width: 50em) calc((100vw - 2rem) / 5)',
  '(min-width: 40.375em) calc((100vw - 2rem) / 4)',
  '(min-width: 30.75em) calc((100vw - 2rem) / 3)',
  'calc(50vw - 1rem)',
].join(', ');

/** La tarjeta de un modelo, entera un enlace: la foto y la REF (DESIGN.md → Tarjeta de modelo). */
export function ProductCard({
  code,
  image,
  thumb,
  fit,
  edges,
  loading = 'lazy',
  ...props
}: ProductCardProps) {
  // Con brazo a los dos lados, ninguno manda: se queda centrada a lo ancho.
  const bothSides = edges.includes('left') && edges.includes('right');
  const sides = bothSides ? edges.filter((edge) => edge === 'bottom') : edges;
  const modifiers = fit === 'hand' ? sides : [fit];
  const photoClass = [
    'c-product-card__photo',
    ...modifiers.map((m) => `c-product-card__photo--${m}`),
  ];

  return (
    <a className="c-product-card" {...props}>
      <img
        className={photoClass.join(' ')}
        src={thumb.url}
        srcSet={`${thumb.url} ${descriptor(thumb, fit)}w, ${image.url} ${descriptor(image, fit)}w`}
        sizes={SIZES}
        width={thumb.width}
        height={thumb.height}
        alt=""
        loading={loading}
        decoding="async"
      />
      <data className="c-product-card__ref" value={code}>
        {code}
      </data>
    </a>
  );
}

// La foto va en un cuadro: contenida, la llena su lado largo; recortada
// (`full`), el corto. Ese lado es el que debe cubrir el ancho del cuadro.
function descriptor(picture: Picture, fit: ProductCardProps['fit']): number {
  return fit === 'full'
    ? Math.min(picture.width, picture.height)
    : Math.max(picture.width, picture.height);
}
