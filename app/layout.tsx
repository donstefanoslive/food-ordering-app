import './globals.css';
import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';
export const metadata: Metadata={title:'SC22 Command Center',description:'STEFANOS CARTEL Management System'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="ro"><body><Toaster position="top-right" toastOptions={{style:{border:'1px solid #E2E8F0',boxShadow:'0 8px 24px rgba(15,23,42,.06)'}}}/>{children}</body></html>}
