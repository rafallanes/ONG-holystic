// Alta en la newsletter: recibe el correo del formulario del pie y lo reenvía al buzón que gestiona
// la lista (como hacía el formulario de la web anterior). No guarda nada ni lo escribe en registros.
// Variables en Vercel:
//   NEWSLETTER_DESTINO                         → buzón que recibe las altas (p. ej. info@…)  [obligatoria]
//   NEWSLETTER_SMTP_HOST/PORT/USER/PASS        → cuenta que envía (si no se ponen, usa SMTP_* )
import nodemailer from 'nodemailer';

export function validar(c) {
  if (!c || typeof c !== 'object') return { error: 'Petición no válida.' };
  if (c.web) return { spam: true };
  const email = String(c.email ?? '').trim().toLowerCase().slice(0, 200);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { error: 'Escribe un correo electrónico válido.' };
  if (!c.privacidad) return { error: 'Falta aceptar el aviso legal y la política de privacidad.' };
  return { email };
}

export default async function handler(req, res) {
  res.setHeader('cache-control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido.' });
  const e = process.env;
  const host = e.NEWSLETTER_SMTP_HOST || e.SMTP_HOST;
  if (!e.NEWSLETTER_DESTINO || !host) return res.status(503).json({ error: 'no-configurado' });
  let c = req.body;
  if (typeof c === 'string') { try { c = JSON.parse(c); } catch { c = null; } }
  const v = validar(c);
  if (v.spam) return res.status(200).json({ ok: true });
  if (v.error) return res.status(400).json({ error: v.error });
  const port = Number(e.NEWSLETTER_SMTP_PORT || e.SMTP_PORT || 465);
  try {
    const t = nodemailer.createTransport({ host, port, secure: port === 465,
      auth: { user: e.NEWSLETTER_SMTP_USER || e.SMTP_USER, pass: e.NEWSLETTER_SMTP_PASS || e.SMTP_PASS } });
    await t.sendMail({
      from: e.NEWSLETTER_SMTP_USER || e.SMTP_USER, to: e.NEWSLETTER_DESTINO, replyTo: v.email,
      subject: '[Web] Nueva suscripción a la newsletter',
      text: `Alta en la newsletter desde la web.\n\nCorreo: ${v.email}\nFecha: ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC\nHa aceptado el aviso legal y la política de privacidad.\n\nAñádelo a la lista del boletín «Juntos Somos +».`,
    });
  } catch {
    return res.status(502).json({ error: 'No se ha podido enviar ahora mismo.' });
  }
  return res.status(200).json({ ok: true });
}
