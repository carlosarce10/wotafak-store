import { useEffect, useEffectEvent, useId, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router';

const LINKS = [
  { to: '/', label: 'Nuevo drop' },
  { to: '/drops', label: 'Drops' },
  { to: '/como-pedir', label: 'Cómo apartar' },
  { to: '/contacto', label: 'Contacto' },
] as const;

/** La navegación del sitio: en el teléfono, un menú; desde `lg`, una fila (_nav.scss). */
export function SiteNav() {
  const { key } = useLocation();
  // Abierto sólo en la visita donde se abrió: navegar, también con Atrás, lo
  // cierra. Se olvida al salir, o volver a esa visita lo abriría de nuevo.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  if (openedAt !== null && openedAt !== key) setOpenedAt(null);
  const open = openedAt === key;
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  const closeFromOutside = useEffectEvent((event: Event) => {
    const inside = event.target instanceof Node && navRef.current?.contains(event.target);
    if (!inside) setOpenedAt(null);
  });
  const closeWithEscape = useEffectEvent((event: KeyboardEvent) => {
    if (event.key !== 'Escape') return;
    setOpenedAt(null);
    toggleRef.current?.focus();
  });

  // En el documento: tocar fuera o salir con Tab no pasa por la navegación, y
  // en Safari el botón pulsado no recibe el foco, así que Esc tampoco.
  useEffect(() => {
    if (!open) return;
    const listeners = new AbortController();
    const { signal } = listeners;
    document.addEventListener('pointerdown', closeFromOutside, { signal });
    document.addEventListener('focusin', closeFromOutside, { signal });
    document.addEventListener('keydown', closeWithEscape, { signal });
    return () => listeners.abort();
  }, [open]);

  return (
    <nav ref={navRef} className="c-nav" aria-label="Principal">
      <button
        ref={toggleRef}
        className="c-nav__toggle"
        type="button"
        aria-label="Menú"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpenedAt(open ? null : key)}
      >
        <svg className="c-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d={open ? 'M5 5l14 14M19 5 5 19' : 'M3 6h18M3 12h18M3 18h18'}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      </button>
      <ul id={listId} className="c-nav__list">
        {LINKS.map((link) => (
          <li key={link.to}>
            <NavLink
              className="c-nav__link"
              to={link.to}
              // Al cerrarse, la lista se lleva el foco: vuelve al botón. En la
              // fila el botón no se ve, y el foco se queda en el enlace.
              onClick={() => toggleRef.current?.focus()}
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
