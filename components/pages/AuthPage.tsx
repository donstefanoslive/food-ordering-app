import PageShell from '../ui/PageShell';
import { useAuth } from '../../hooks/useAuth';

export default function AuthPage() {
  const { isAuthenticated, loginAsDemo, logout } = useAuth();

  return (
    <PageShell title="Autentificare / Înregistrare">
      <p>Stare sesiune: {isAuthenticated ? 'Autentificat' : 'Neautentificat'}</p>
      <button onClick={isAuthenticated ? logout : loginAsDemo}>
        {isAuthenticated ? 'Logout' : 'Login demo'}
      </button>
    </PageShell>
  );
}
