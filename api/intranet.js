// Intranet de la Junta: devuelve los enlaces internos solo a quien ha iniciado sesión.
// Variables de entorno en Vercel (nunca en el repositorio):
//   CLERK_SECRET_KEY  clave secreta de Clerk (la pega IT en Vercel)
//   INTRANET_JSON     secciones y enlaces de la intranet (JSON; ver INTRANET.md)
//   INTRANET_EMAILS   opcional: lista de correos autorizados, separados por comas
// Si falta la clave, la intranet queda cerrada (503). Sin sesión válida: 401.
import { verifyToken, createClerkClient } from '@clerk/backend';

export const lista = (texto) =>
  (texto || '').split(/[\s,;]+/).map((e) => e.trim().toLowerCase()).filter(Boolean);

export function leerDatos(texto) {
  try {
    const d = JSON.parse(texto || '');
    return Array.isArray(d.secciones) ? d : { secciones: [] };
  } catch {
    return { secciones: [] };
  }
}

export default async function handler(req, res) {
  res.setHeader('cache-control', 'no-store');
  res.setHeader('x-robots-tag', 'noindex, nofollow');
  const secretKey = process.env.CLERK_SECRET_KEY;
  if (!secretKey) return res.status(503).json({ error: 'La intranet aún no está configurada.' });

  const cabecera = req.headers.authorization || '';
  const token = cabecera.startsWith('Bearer ') ? cabecera.slice(7) : '';
  if (!token) return res.status(401).json({ error: 'Inicia sesión para entrar.' });

  const host = req.headers['x-forwarded-host'] || req.headers.host;
  let sesion;
  try {
    sesion = await verifyToken(token, { secretKey, authorizedParties: [`https://${host}`] });
  } catch {
    return res.status(401).json({ error: 'La sesión no es válida o ha caducado.' });
  }

  const autorizados = lista(process.env.INTRANET_EMAILS);
  if (autorizados.length) {
    try {
      const usuario = await createClerkClient({ secretKey }).users.getUser(sesion.sub);
      const correos = usuario.emailAddresses
        .filter((e) => e.verification?.status === 'verified')
        .map((e) => e.emailAddress.toLowerCase());
      if (!correos.some((c) => autorizados.includes(c))) {
        return res.status(403).json({ error: 'Tu cuenta no tiene acceso a la intranet.' });
      }
    } catch {
      return res.status(403).json({ error: 'No hemos podido comprobar tu acceso.' });
    }
  }

  return res.status(200).json(leerDatos(process.env.INTRANET_JSON));
}
