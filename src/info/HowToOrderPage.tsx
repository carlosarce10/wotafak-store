import { Link } from 'react-router';
import { formatPesos } from '@/lib/numbers';
import { SHOP } from '@/lib/shop';
import { PageHeader } from '@/ui/PageHeader';

const STEPS = [
  {
    title: 'Escríbenos',
    text: 'Elige tu modelo y mándanos su REF por WhatsApp. Te confirmamos talla, precio y disponibilidad.',
  },
  {
    title: 'Deja tu anticipo',
    text: `Ya confirmado, apártalo con ${formatPesos(SHOP.depositPesos)} como mínimo, por ${SHOP.payment}.`,
  },
  {
    title: 'Liquida y estrena',
    text: `Abona a tu ritmo, en máximo ${SHOP.payoffWeeks} semanas. En cuanto liquidas, te lo entregamos: pagado = entregado.`,
  },
] as const;

/** Cómo se pide y se aparta un modelo, en tres pasos (D-10). */
export function HowToOrderPage() {
  return (
    <>
      <PageHeader title="Cómo apartar" description="Aparta tu modelo en tres pasos." />
      <ol className="c-steps">
        {STEPS.map((step, position) => (
          <li key={step.title} className="c-steps__item">
            <h2>
              {/* El lector ya dice el número de la lista. */}
              <span className="c-steps__number" aria-hidden="true">
                {position + 1}
              </span>
              {step.title}
            </h2>
            <p className="c-steps__text">{step.text}</p>
          </li>
        ))}
      </ol>
      <p>¿Lo quieres ya? Liquídalo de una vez: {SHOP.delivery}.</p>
      <div>
        <Link className="c-button c-button--primary" to="/">
          Ver el nuevo drop
        </Link>
      </div>
    </>
  );
}
