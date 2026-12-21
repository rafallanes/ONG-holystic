// Canal de denuncias: recibe el formulario y lo reenvía por correo SOLO al destinatario elegido.
// No guarda nada ni escribe el contenido en los registros (sin console.log de datos).
// Variables de entorno en Vercel (Settings › Environment Variables):
//   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS  → cuenta que envía (p. ej. Google Workspace con contraseña de aplicación)
//   CANAL_REMITENTE                              → dirección «De», cuenta Gmail dedicada (holystic.canal.web@…), con contraseña de aplicación
//   CANAL_INTERNO                                → correo de la Responsable del Sistema
//   CANAL_EXTERNO                                → correo del gestor externo
import nodemailer from 'nodemailer';
import { randomBytes } from 'node:crypto';

const LIMITES = { tipo: 120, descripcion: 8000, cuando: 300, pruebas: 500, nombre: 120, contacto: 200 };
const limpiar = (v, max) => String(v ?? '').replace(/\r/g, '').trim().slice(0, max);

export function construirMensaje(d, referencia) {
  const destino = d.destino === 'externo' ? 'externo' : 'interno';
  const anonima = !d.nombre && !d.contacto;
  const lineas = [
    `Referencia: ${referencia}`,
    `Recibida: ${new Date().toISOString().replace('T', ' ').slice(0, 16)} UTC`,
    `Dirigida a: ${destino === 'externo' ? 'gestor externo' : 'Responsable del Sistema'}`,
    `Tipo: ${d.tipo || '—'}`,
    '',
    'QUÉ HA PASADO',
    d.descripcion,
    '',
    `Cuándo y dónde: ${d.cuando || '—'}`,
    `Pruebas: ${d.pruebas || '—'}`,
    '',
    anonima ? 'COMUNICACIÓN ANÓNIMA, sin datos de contacto: no es posible enviar acuse ni respuesta.'
            : `Nombre: ${d.nombre || '—'}\nContacto: ${d.contacto || '—'}\nSolicita reunión presencial: ${d.reunion ? 'SÍ (plazo máximo 7 días)' : 'no'}`,
    '',
    'Recuerda: acuse de recibo en 7 días (si hay contacto) y respuesta en un máximo de 3 meses. Registra la comunicación en el libro-registro del canal.',
  ];
  return { destino, asunto: `[Canal de denuncias] ${referencia}${anonima ? ' · anónima' : ''}`, texto: lineas.join('\n') };
}

export function validar(cuerpo) {
  if (!cuerpo || typeof cuerpo !== 'object') return { error: 'Petición no válida.' };
  if (cuerpo.web) return { spam: true }; // campo trampa
  const d = { destino: cuerpo.destino, reunion: !!cuerpo.reunion };
  for (const [k, max] of Object.entries(LIMITES)) d[k] = limpiar(cuerpo[k], max);
  if (d.descripcion.length < 20) return { error: 'Cuéntanos qué ha pasado (al menos unas líneas).' };
  if (!cuerpo.privacidad) return { error: 'Falta aceptar la información sobre protección de datos.' };
  return { d };
}

export default async function handler(req, res) {
  res.setHeader('cache-control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido.' });
  const e = process.env;
  if (!e.SMTP_HOST || !e.CANAL_INTERNO || !e.CANAL_EXTERNO) return res.status(503).json({ error: 'El canal aún no está operativo.' });

  let cuerpo = req.body;
  if (typeof cuerpo === 'string') { try { cuerpo = JSON.parse(cuerpo); } catch { cuerpo = null; } }
  const v = validar(cuerpo);
  const referencia = 'HPA-' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + '-' + randomBytes(3).toString('hex').toUpperCase();
  if (v.spam) return res.status(200).json({ ok: true, referencia });
  if (v.error) return res.status(400).json({ error: v.error });

  const m = construirMensaje(v.d, referencia);
  try {
    const t = nodemailer.createTransport({ host: e.SMTP_HOST, port: Number(e.SMTP_PORT || 465), secure: Number(e.SMTP_PORT || 465) === 465, auth: { user: e.SMTP_USER, pass: e.SMTP_PASS } });
    await t.sendMail({ from: e.CANAL_REMITENTE || e.SMTP_USER, to: m.destino === 'externo' ? e.CANAL_EXTERNO : e.CANAL_INTERNO, subject: m.asunto, text: m.texto });
  } catch {
    return res.status(502).json({ error: 'No se ha podido enviar ahora mismo.' });
  }
  return res.status(200).json({ ok: true, referencia });
}
