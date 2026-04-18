import { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import PageShell from '../ui/PageShell';
import { REVERSE_SLUGS } from '../../utils/routing';

export default function SearchResultsPage() {
  const location = useLocation();

  const preselectedCategory = useMemo(() => {
    const slug = location.pathname.replace('/', '');
    return REVERSE_SLUGS[slug]?.category;
  }, [location.pathname]);

  return (
    <PageShell title="Rezultate căutare">
      <p>Filtre avansate + listă rezultate (placeholder MVP).</p>
      {preselectedCategory && <p>Categorie preselectată din slug: {preselectedCategory}</p>}
    </PageShell>
  );
}
