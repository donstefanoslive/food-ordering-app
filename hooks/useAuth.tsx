import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { User } from '../types';

type AuthContextValue = {
  user: User | null;
  isAuthenticated: boolean;
  loginAsDemo: () => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const DEMO_USER: User = {
  id: 'demo-user',
  email: 'artist@example.com',
  name: 'Demo Artist',
  role: 'user',
  tier: 'standard',
  favoriteIds: [],
  emailVerified: true,
  phoneVerified: false,
  freePromotionsUsed: 0,
  freePromotionsTotal: 1,
  listingsLimitUsed: 0,
  listingsLimitTotal: 5
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      loginAsDemo: () => {
        localStorage.setItem('ibands_token', 'demo-token');
        setUser(DEMO_USER);
      },
      logout: () => {
        localStorage.removeItem('ibands_token');
        setUser(null);
      }
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
