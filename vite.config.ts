import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const appMode = process.env.VITE_APP_MODE ?? 'public';
const enableSuperadmin = process.env.VITE_ENABLE_SUPERADMIN === 'true';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@superadmin-auth-page':
        appMode === 'admin' || enableSuperadmin
          ? '/components/pages/SuperadminLoginPage.tsx'
          : '/components/pages/SuperadminDisabledPage.tsx',
      '@superadmin-page':
        appMode === 'admin' || enableSuperadmin
          ? '/components/pages/SuperadminPage.tsx'
          : '/components/pages/SuperadminDisabledPage.tsx'
    }
  }
});
