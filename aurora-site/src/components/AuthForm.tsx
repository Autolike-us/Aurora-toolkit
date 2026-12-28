'use client';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import { api, setToken } from '@/lib/client';
import { errorEs } from '@/lib/errors.es';
import { useLang } from '@/lib/useLang';
import { track } from '@/lib/track';

const PREVIEW = process.env.NEXT_PUBLIC_PREVIEW === '1';

function Form({ mode }: { mode: 'login' | 'signup' }) {
  const router = useRouter(), params = useSearchParams();
  const { t, href, lang } = useLang(), fault = (m: string | undefined, en: string) => (lang === 'es' ? errorEs(m) : m || en);
  const [email, setEmail] = useState(''), [password, setPassword] = useState('');
  const [msg, setMsg] = useState<{ kind: 'err' | 'ok'; text: string } | null>(null), [busy, setBusy] = useState(false);
  const plan = params.get('plan');

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMsg(null);
    if (PREVIEW) { router.push('/account/'); return; }
    if (password.length < 8) { setMsg({ kind: 'err', text: t('Use a password of at least 8 characters.', 'Usa una contraseña de al menos 8 caracteres.') }); return; }
    setBusy(true);
    const res = await api<{ token?: string; message?: string }>(mode === 'signup' ? '/auth/signup' : '/auth/login', { email, password });
    setBusy(false);
    if (!res.ok) { setMsg({ kind: 'err', text: fault(res.error, 'Something went wrong.') }); return; }
    if (mode === 'signup') { track('sign_up', { method: 'email', source: params.get('next') || (plan ? 'plan' : 'direct') }); setMsg({ kind: 'ok', text: t(res.message || 'Check your email to confirm your address.', 'Revisa tu correo y presiona el enlace de confirmación (el mensaje llega en inglés). Tu prueba de 3 días empieza en cuanto entras.') }); return; }
    setToken(res.token || null);
    router.push(params.get('next') === 'admin' ? '/admin/' : params.get('next') === 'audit-ai' ? '/audit-ai/' : params.get('next') === 'reply' ? '/account/#reply' : plan ? href(`/pricing/?plan=${plan}`) : '/account/');
  }

  async function reset() {
    if (!email) { setMsg({ kind: 'err', text: t('Type your email first.', 'Primero escribe tu correo.') }); return; }
    if (PREVIEW) { setMsg({ kind: 'ok', text: 'Preview mode: no email is sent.' }); return; }
    const res = await api<{ message?: string }>('/auth/forgot', { email });
    setMsg({ kind: res.ok ? 'ok' : 'err', text: res.ok ? t(res.message || 'Check your email.', 'Si ese correo tiene una cuenta, el enlace para cambiar la contraseña va en camino (en inglés).') : fault(res.error, 'Could not send the email.') });
  }

  return (
    <div className="auth"><div className="card">
      <h1 style={{ fontSize: 30 }}>{mode === 'signup' ? t('Start your free trial', 'Empieza tu prueba gratis') : t('Welcome back', 'Hola de nuevo')}</h1>
      <p className="muted" style={{ marginTop: 6 }}>{mode === 'signup' ? t('3 days of all three extensions. No card needed.', '3 días con las tres extensiones. Sin tarjeta.') : t('Log in to see your license and downloads.', 'Entra para ver tu licencia y tus descargas.')}</p>
      <form onSubmit={submit}>
        <label htmlFor="email">{t('Email', 'Correo')}</label>
        <input id="email" type="email" required autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} />
        <label htmlFor="password">{t('Password', 'Contraseña')}</label>
        <input id="password" type="password" required minLength={8} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} value={password} onChange={e => setPassword(e.target.value)} />
        <button className="btn primary block lg" style={{ marginTop: 22 }} disabled={busy}>{busy ? t('One moment…', 'Un momento…') : mode === 'signup' ? t('Create account & start trial', 'Crear cuenta y empezar') : t('Log in', 'Entrar')}</button>
      </form>
      {PREVIEW && <p className="msg" style={{ marginTop: 14 }}>Preview mode: nothing is saved. Press the button to see a demo account.</p>}
      {msg && <p className={'msg ' + msg.kind} role="status">{msg.text}</p>}
      <p className="note" style={{ marginTop: 16 }}>
        {mode === 'signup' ? <>{t('Already have an account?', '¿Ya tienes cuenta?')} <Link href={href('/login/')} style={{ textDecoration: 'underline' }}>{t('Log in', 'Entra')}</Link>.</> : <>{t('New here?', '¿Eres nuevo?')} <Link href={href('/signup/')} style={{ textDecoration: 'underline' }}>{t('Start your free trial', 'Empieza tu prueba gratis')}</Link>. · <button type="button" onClick={reset} style={{ all: 'unset', cursor: 'pointer', textDecoration: 'underline' }}>{t('Forgot password?', '¿Olvidaste tu contraseña?')}</button></>}
      </p>
      {mode === 'signup' && <p className="note" style={{ marginTop: 10 }}>{t('By continuing you agree to the', 'Al continuar aceptas los')} <Link href="/legal/terms/" style={{ textDecoration: 'underline' }}>{t('Terms', 'Términos')}</Link> {t('and', 'y la')} <Link href="/legal/privacy/" style={{ textDecoration: 'underline' }}>{t('Privacy Policy', 'Política de privacidad')}</Link>{t('.', ' (en inglés).')}</p>}
      {lang === 'es' && <p className="note" style={{ marginTop: 10 }}>Por ahora, los correos y la página de tu cuenta están en inglés.</p>}
    </div></div>
  );
}

export function AuthForm({ mode }: { mode: 'login' | 'signup' }) {
  return <Suspense fallback={null}><Form mode={mode} /></Suspense>;
}
