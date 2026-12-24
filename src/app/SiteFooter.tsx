import { Link } from 'react-router';
import { HELP_MESSAGE, SHOP, SUPPORT_TOPICS } from '@/lib/shop';
import { whatsappLink } from '@/lib/whatsapp';
import { SocialIcon } from '@/ui/SocialIcon';
import { ThemeSwitch } from '@/ui/ThemeSwitch';
import { Brand } from './Brand';

const YEAR = new Date().getFullYear();

/** El pie del sitio: ayuda, drops anteriores, redes, el grupo de WhatsApp y el tema. */
export function SiteFooter() {
  return (
    <footer className="l-footer">
      <nav className="l-footer__columns" aria-label="Pie de página">
        <div className="c-link-group">
          <h2 className="c-link-group__title">Soporte</h2>
          <ul className="c-link-group__list">
            <li>
              <Link className="c-link-group__link" to="/como-pedir">
                Cómo apartar
              </Link>
            </li>
            {SUPPORT_TOPICS.map((topic) => (
              <li key={topic.label}>
                <a
                  className="c-link-group__link"
                  href={whatsappLink(SHOP.whatsapp.phone, topic.message)}
                  target="_blank"
                  rel="noreferrer"
                >
                  {topic.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="c-link-group">
          <h2 className="c-link-group__title">Más información</h2>
          <ul className="c-link-group__list">
            <li>
              <Link className="c-link-group__link" to="/drops">
                Drops anteriores
              </Link>
            </li>
            <li>
              <Link className="c-link-group__link" to="/contacto">
                Contacto
              </Link>
            </li>
          </ul>
        </div>
        <div className="c-link-group">
          <h2 className="c-link-group__title">Comunidad</h2>
          <ul className="c-link-group__list">
            <li>
              <a
                className="c-link-group__link"
                href={SHOP.instagram.url}
                target="_blank"
                rel="noreferrer"
              >
                <SocialIcon name="instagram" />
                Instagram
              </a>
            </li>
            <li>
              <a
                className="c-link-group__link"
                href={SHOP.facebook.url}
                target="_blank"
                rel="noreferrer"
              >
                <SocialIcon name="facebook" />
                Facebook
              </a>
            </li>
            <li>
              <a
                className="c-link-group__link"
                href={whatsappLink(SHOP.whatsapp.phone, HELP_MESSAGE)}
                target="_blank"
                rel="noreferrer"
              >
                <SocialIcon name="whatsapp" />
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
        <div className="c-link-group">
          <h2 className="c-link-group__title">Entérate primero</h2>
          <p className="c-link-group__text">
            Cada drop se avisa en nuestro grupo de WhatsApp, «{SHOP.group.name}».
          </p>
          <a
            className="c-button c-button--secondary"
            href={SHOP.group.url}
            target="_blank"
            rel="noreferrer"
          >
            Unirme al grupo
          </a>
        </div>
      </nav>
      <div className="l-footer__end">
        <Brand />
        <p className="l-footer__legal">
          © {YEAR} Wotafak23 Boutique · Apartados con anticipo · Pagado = entregado
        </p>
        <ThemeSwitch />
      </div>
    </footer>
  );
}
