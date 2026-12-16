// Acceso al gestor de contenidos (/admin) con GitHub. Paso 2: GitHub vuelve aquí con un código,
// lo cambiamos por un token y se lo pasamos a la ventana del gestor (protocolo de Decap/Sveltia).
// El token no se guarda ni se escribe en los registros.
export default async function handler(req, res) {
  res.setHeader('cache-control', 'no-store');
  res.setHeader('content-type', 'text/html; charset=utf-8');
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const origin = `https://${host}`;
  const cookie = /(?:^|;\s*)cms_state=([a-f0-9]+)/.exec(req.headers.cookie || '')?.[1];
  const { code, state } = req.query || {};
  let mensaje;
  if (!code || !state || state !== cookie) {
    mensaje = 'authorization:github:error:' + JSON.stringify({ message: 'Sesión caducada o no válida. Vuelve a intentarlo.' });
  } else {
    try {
      const r = await fetch('https://github.com/login/oauth/access_token', {
        method: 'POST',
        headers: { accept: 'application/json', 'content-type': 'application/json' },
        body: JSON.stringify({ client_id: process.env.GITHUB_CLIENT_ID, client_secret: process.env.GITHUB_CLIENT_SECRET, code, redirect_uri: `${origin}/api/callback` }),
      });
      const d = await r.json();
      mensaje = d.access_token
        ? 'authorization:github:success:' + JSON.stringify({ token: d.access_token, provider: 'github' })
        : 'authorization:github:error:' + JSON.stringify({ message: 'GitHub no ha autorizado el acceso.' });
    } catch {
      mensaje = 'authorization:github:error:' + JSON.stringify({ message: 'No se ha podido conectar con GitHub.' });
    }
  }
  res.setHeader('set-cookie', 'cms_state=; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=0');
  const m = JSON.stringify(mensaje).replace(/</g, '\\u003c');
  const o = JSON.stringify(origin);
  res.status(200).send(`<!doctype html><meta charset="utf-8"><title>Accediendo…</title><p>Accediendo al gestor…</p><script>
(function(){var o=${o},m=${m};if(!window.opener){document.body.textContent='Puedes cerrar esta ventana.';return;}
window.addEventListener('message',function(e){if(e.origin===o&&e.data==='authorizing:github'){window.opener.postMessage(m,o);setTimeout(function(){window.close();},300);}});
window.opener.postMessage('authorizing:github',o);})();
</script>`);
}
