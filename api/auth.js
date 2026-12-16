// Acceso al gestor de contenidos (/admin) con GitHub. Paso 1: redirige a GitHub para iniciar sesión.
// Variables de entorno en Vercel: GITHUB_CLIENT_ID y GITHUB_CLIENT_SECRET (OAuth App de GitHub).
import { randomBytes } from 'node:crypto';

export default function handler(req, res) {
  res.setHeader('cache-control', 'no-store');
  const id = process.env.GITHUB_CLIENT_ID;
  if (!id) return res.status(503).send('El gestor de contenidos aún no está configurado.');
  const state = randomBytes(16).toString('hex');
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const url = new URL('https://github.com/login/oauth/authorize');
  url.searchParams.set('client_id', id);
  url.searchParams.set('redirect_uri', `https://${host}/api/callback`);
  url.searchParams.set('scope', 'public_repo');
  url.searchParams.set('state', state);
  res.setHeader('set-cookie', `cms_state=${state}; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=600`);
  res.writeHead(302, { location: url.toString() });
  res.end();
}
