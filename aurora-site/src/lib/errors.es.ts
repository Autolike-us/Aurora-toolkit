/** The server answers in English. These are its messages for signing up, signing in and paying, in Spanish. */
const ES: Record<string, string> = {
  'Enter a valid email address.': 'Escribe un correo válido.',
  'Use a password of at least 8 characters.': 'Usa una contraseña de al menos 8 caracteres.',
  'Email or password is not right.': 'El correo o la contraseña no es correcto.',
  'Please confirm your email first — check your inbox for the link.': 'Primero confirma tu correo: busca el enlace en tu bandeja de entrada.',
  'Too many attempts. Please wait a few minutes and try again.': 'Demasiados intentos. Espera unos minutos e inténtalo de nuevo.',
  'Could not reach Aurora. Check your connection and try again.': 'No se pudo conectar con Aurora. Revisa tu conexión e inténtalo de nuevo.',
  'Checkout is temporarily unavailable. Please try again in a moment.': 'El pago no está disponible en este momento. Inténtalo de nuevo en un momento.',
  'Reply packs are not on sale yet.': 'Los paquetes de respuestas aún no están a la venta.',
};
/** A message this list does not know is shown as the server wrote it: English is better than hiding the reason. */
export const errorEs = (m?: string) => (m && (ES[m] || m)) || 'Algo salió mal. Inténtalo de nuevo.';
export const payError = (m?: string) => (m ? errorEs(m) : 'No se pudo abrir el pago. Inténtalo de nuevo.');
