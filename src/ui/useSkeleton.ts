import { useEffect, useRef, useState } from 'react';

// states.md: el esqueleto sale sólo si la carga pasa de 200 ms y, si sale, se
// queda al menos 400 ms para no parpadear.
const DELAY = 200;
const MINIMUM = 400;

/**
 * Si toca mostrar el esqueleto de algo que carga. Puede seguir en `true` un
 * momento después de que `pending` vuelve a `false`: los datos esperan a que
 * se cumpla el mínimo.
 */
export function useSkeleton(pending: boolean): boolean {
  const [visible, setVisible] = useState(false);
  const shownAt = useRef<number | null>(null);

  useEffect(() => {
    if (pending) {
      if (shownAt.current !== null) return;
      const timer = setTimeout(() => {
        shownAt.current = performance.now();
        setVisible(true);
      }, DELAY);
      return () => clearTimeout(timer);
    }
    if (shownAt.current === null) return;
    const left = MINIMUM - (performance.now() - shownAt.current);
    const timer = setTimeout(
      () => {
        shownAt.current = null;
        setVisible(false);
      },
      Math.max(0, left),
    );
    return () => clearTimeout(timer);
  }, [pending]);

  return visible;
}
