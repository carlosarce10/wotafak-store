const INTEGER = new Intl.NumberFormat('es-MX', { maximumFractionDigits: 0 });

/** Una cantidad con su sustantivo: «1 modelo», «141 modelos», «1,204 modelos». */
export function formatCount(count: number, one: string, other: string): string {
  return `${INTEGER.format(count)} ${count === 1 ? one : other}`;
}

const PESOS = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  maximumFractionDigits: 0,
});

/** Un monto en pesos, sin centavos: «$300». */
export function formatPesos(pesos: number): string {
  return PESOS.format(pesos);
}
