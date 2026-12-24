import { HELP_MESSAGE, SHOP } from '@/lib/shop';
import { whatsappLink } from '@/lib/whatsapp';
import { PageHeader } from '@/ui/PageHeader';
import { SocialIcon } from '@/ui/SocialIcon';

// El número no se parte entre dos renglones.
const PHONE = SHOP.whatsapp.label.replaceAll(' ', '\u00a0');

const CHANNELS = [
  {
    icon: 'whatsapp',
    title: 'WhatsApp',
    text: `Pide tu modelo o resuelve tus dudas en el ${PHONE}.`,
    action: 'Escribir por WhatsApp',
    url: whatsappLink(SHOP.whatsapp.phone, HELP_MESSAGE),
    primary: true,
  },
  {
    icon: 'whatsapp',
    title: 'Grupo de WhatsApp',
    text: `Entérate primero: cada drop se avisa en «${SHOP.group.name}».`,
    action: 'Unirme al grupo',
    url: SHOP.group.url,
    primary: false,
  },
  {
    icon: 'instagram',
    title: 'Instagram',
    text: `Síguenos en ${SHOP.instagram.handle}.`,
    action: 'Abrir Instagram',
    url: SHOP.instagram.url,
    primary: false,
  },
  {
    icon: 'facebook',
    title: 'Facebook',
    text: `Búscanos como «${SHOP.facebook.name}».`,
    action: 'Abrir Facebook',
    url: SHOP.facebook.url,
    primary: false,
  },
] as const;

/** Por dónde escribirle a la tienda y dónde seguirla. */
export function ContactPage() {
  return (
    <>
      <PageHeader title="Contacto" description="Escríbenos o síguenos donde prefieras." />
      <ul className="o-panel-grid o-panel-grid--four">
        {CHANNELS.map((channel) => (
          <li key={channel.title} className="c-panel">
            <span className="c-panel__icon">
              <SocialIcon name={channel.icon} />
            </span>
            <h2>{channel.title}</h2>
            <p className="c-panel__text">{channel.text}</p>
            <div className="c-panel__action">
              <a
                className={`c-button c-button--${channel.primary ? 'primary' : 'secondary'}`}
                href={channel.url}
                target="_blank"
                rel="noreferrer"
              >
                {channel.action}
              </a>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
