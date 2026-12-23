import { formatPesos } from '@/lib/numbers';
import { HELP_MESSAGE, SHOP } from '@/lib/shop';
import { whatsappLink } from '@/lib/whatsapp';
import { SocialIcon } from '@/ui/SocialIcon';
import { Brand } from './Brand';
import { SiteNav } from './SiteNav';

/** El encabezado del sitio: el aviso del anticipo y, debajo, menú, logo y WhatsApp. */
export function SiteHeader() {
  return (
    <header>
      <p className="c-announcement">
        Aparta con {formatPesos(SHOP.depositPesos)} · {SHOP.delivery}
      </p>
      <div className="l-header">
        <div className="l-header__bar">
          <SiteNav />
          <Brand />
          <a
            className="c-button c-button--primary c-button--compact"
            href={whatsappLink(SHOP.whatsapp.phone, HELP_MESSAGE)}
            target="_blank"
            rel="noreferrer"
            aria-label="Pedir por WhatsApp"
          >
            <SocialIcon name="whatsapp" />
            <span className="c-button__label">Pedir por WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
