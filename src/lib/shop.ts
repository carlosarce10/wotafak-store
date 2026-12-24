// Los datos de la tienda. El dueño es `tienda` en config/social.json de
// wotafak-social: aquí se copian para que el WhatsApp funcione aunque el
// catálogo no cargue, y si cambian, cambian en los dos (DECISIONS → D-6).
export const SHOP = {
  whatsapp: { label: '+52 55 4078 8512', phone: '525540788512' },
  group: {
    name: 'Wotafak Boutique 23',
    url: 'https://chat.whatsapp.com/Hs8jfFBtxyCJQngfhdA77N',
  },
  instagram: { handle: '@wotafak23', url: 'https://www.instagram.com/wotafak23/' },
  facebook: {
    name: 'Wotafak',
    url: 'https://www.facebook.com/profile.php?id=100065211352363',
  },
  depositPesos: 300,
  payment: 'transferencia o efectivo',
  // Lo más que se puede tardar en liquidar un apartado (D-10).
  payoffWeeks: 4,
  delivery: 'pide antes del viernes y llega el fin de semana',
} as const;

/** El mensaje cuando no hay una REF que pedir: la tienda vacía o sin cargar. */
export const HELP_MESSAGE = 'Hola, vengo de la tienda. ¿Me ayudas a encontrar un modelo?';

/** El mensaje con el que se pide un modelo: la REF y lo que hay que confirmar. */
export function orderMessage(ref: string): string {
  return `Hola, me interesa la REF ${ref}. ¿Me confirmas talla y disponibilidad?`;
}

/** Lo que se pregunta por WhatsApp después de pedir, con su mensaje ya escrito. */
export const SUPPORT_TOPICS = [
  { label: 'Estado de mi apartado', message: 'Hola, quiero saber cómo va mi apartado.' },
  { label: 'Entregas', message: 'Hola, tengo una duda sobre la entrega.' },
  {
    label: 'Cambios y devoluciones',
    message: 'Hola, tengo una duda sobre cambios y devoluciones.',
  },
] as const;
