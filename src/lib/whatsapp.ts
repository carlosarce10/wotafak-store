/** Enlace de WhatsApp con el mensaje ya escrito. `phone`, con lada de país; se queda sólo con los dígitos. */
export function whatsappLink(phone: string, message: string): string {
  return `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
}
