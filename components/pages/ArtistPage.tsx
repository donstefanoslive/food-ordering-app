import { useParams } from 'react-router-dom';
import PageShell from '../ui/PageShell';

export default function ArtistPage() {
  const { id } = useParams();
  return (
    <PageShell title="Detalii anunț artist">
      <p>ID anunț: {id}</p>
      <p>Aici intră galerie media, contacte, genuri și servicii extra.</p>
    </PageShell>
  );
}
