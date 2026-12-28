import type { Metadata } from 'next';
import { AuthForm } from '@/components/AuthForm';
import { pageMeta } from '@/lib/seo';
export const metadata: Metadata = pageMeta({ title: 'Empieza tu prueba gratis', description: 'Crea tu cuenta de Aurora: 3 días gratis con los tres estudios, sin tarjeta.', path: '/es/signup/' });
export default function Page() { return <main><AuthForm mode="signup" /></main>; }
