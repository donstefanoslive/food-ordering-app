import type { Config } from 'tailwindcss';
const config: Config = {content:['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}','./lib/**/*.{ts,tsx}'],theme:{extend:{fontFamily:{sans:['Inter','sans-serif']},colors:{background:'#FFFFFF',secondary:'#F8FAFC',border:'#E2E8F0',primary:'#0F172A',muted:'#64748B',emerald:{DEFAULT:'#059669',hover:'#047857',dark:'#065F46',soft:'#D1FAE5',pale:'#ECFDF5'},warning:'#F59E0B',danger:'#DC2626',success:'#16A34A'},boxShadow:{soft:'0 8px 24px rgba(15,23,42,.06)'}}},plugins:[]};
export default config;
