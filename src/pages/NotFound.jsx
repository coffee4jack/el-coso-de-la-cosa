import { Link } from 'react-router-dom';
import { PageHead, Btn } from '../components/ui';

export default function NotFound() {
  return (
    <div>
      <PageHead title="Página no encontrada" subtitle="La pantalla que buscas no existe o fue movida." />
      <Link to="/resumen"><Btn icon="home">Ir al resumen ejecutivo</Btn></Link>
    </div>
  );
}
