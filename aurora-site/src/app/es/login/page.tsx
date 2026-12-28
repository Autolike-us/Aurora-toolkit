import type { Metadata } from 'next';
import { AuthForm } from '@/components/AuthForm';
import { pageMeta } from '@/lib/seo';
export const metadata: Metadata = pageMeta({ title: 'Entrar', description: 'Entra en tu cuenta de Aurora para ver tu licencia y tus descargas.', path: '/es/login/' });
export default function Page() { return <main><AuthForm mode="login" /></main>; }
