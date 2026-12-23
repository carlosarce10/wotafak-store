import { Link } from 'react-router';
import logo from './logo.webp';

/** El logo y el nombre de la tienda: el enlace al inicio, en el encabezado y en el pie. */
export function Brand() {
  return (
    <Link className="c-brand" to="/">
      <img className="c-brand__logo" src={logo} width={144} height={144} alt="" />
      <b>Wotafak23</b>
    </Link>
  );
}
