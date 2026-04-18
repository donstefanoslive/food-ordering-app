import { Navigate, Route, Routes } from 'react-router-dom';
import HomePage from './components/pages/HomePage';
import SearchResultsPage from './components/pages/SearchResultsPage';
import ArtistPage from './components/pages/ArtistPage';
import PricingPage from './components/pages/PricingPage';
import DashboardPage from './components/pages/DashboardPage';
import AddListingPage from './components/pages/AddListingPage';
import AuthPage from './components/pages/AuthPage';
import StaticPage from './components/pages/StaticPage';
import SuperadminAuthPage from '@superadmin-auth-page';
import SuperadminPage from '@superadmin-page';
import { useAuth } from './hooks/useAuth';
import { REVERSE_SLUGS } from './utils/routing';

function ProtectedRoute({ children }: { children: JSX.Element }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const categorySlugRoutes = Object.keys(REVERSE_SLUGS).map((slug) => (
    <Route key={slug} path={`/${slug}`} element={<SearchResultsPage />} />
  ));

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/results" element={<SearchResultsPage />} />
      {categorySlugRoutes}
      <Route path="/artist/:id" element={<ArtistPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/help" element={<StaticPage title="Help Center" content="FAQ + support tickets" />} />
      <Route path="/terms" element={<StaticPage title="Termeni și condiții" content="Termeni legali marketplace" />} />
      <Route path="/privacy" element={<StaticPage title="Politica de confidențialitate" content="GDPR + date personale" />} />
      <Route path="/contact" element={<StaticPage title="Contact" content="Contact developer / support" />} />
      <Route path="/payment/success" element={<StaticPage title="Plată reușită" content="Promovare activată." />} />
      <Route path="/payment/cancel" element={<StaticPage title="Plată anulată" content="Poți relua checkout-ul." />} />
      <Route path="/reset-password" element={<StaticPage title="Resetare parolă" content="Flux reset password" />} />
      <Route path="/login" element={<AuthPage />} />
      <Route path="/signup" element={<AuthPage />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/add-listing"
        element={
          <ProtectedRoute>
            <AddListingPage />
          </ProtectedRoute>
        }
      />
      <Route path="/superadmin/login" element={<SuperadminAuthPage />} />
      <Route path="/superadmin" element={<SuperadminPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
