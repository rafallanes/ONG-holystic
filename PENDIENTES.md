# Pendiente antes de publicar

No se ha incluido en la web lo que hoy no existe o no está verificado. Cuando lo tengáis, se añade.

## Transparencia (Fundación Lealtad)
- [x] **Canal de denuncias** accesible (formulario propio) y su procedimiento en PDF.
- [x] **Estatutos** vigentes en PDF: /docs/estatutos.pdf (23/12/2026).
- [ ] **Cuentas anuales** 2025 y 2026 e informe de auditoría (cuando exista).
- [x] **Políticas y procedimientos** en PDF de marca: 15 en /docs/normas/ (23/12/2026). La de partes vinculadas queda como uso interno.
- [x] Declaración de que la Junta **no cobra** (art. 12 de los Estatutos), en Transparencia › Órgano de gobierno (23/12/2026). La Asamblea del 20/01/2027 lo ratifica.
- [ ] Desglose de **ingresos por origen y gastos por destino** del último ejercicio. No se publican las cifras de la memoria 2024 porque el escaneo no cuadra al céntimo (82.598,40 € frente a 82.622,48 €): revisar con el tesorero.
- [x] Memoria 2025 publicada (pendiente de confirmar con Pablo la cifra de niños atendidos en la clínica).
- [ ] Memoria 2026: tras el cierre del ejercicio.

## Equipo
- [x] Renuncias de Iñaki de Miguel y Laura Pagliarani (17/12/2026): fichas ya retiradas.
- [ ] Fotos de la Junta (opcional, `foto:` en cada archivo).

## Cifras de impacto
- [ ] La web antigua daba cifras sin fuente ni fecha (137 pacientes, 65 fisioterapeutas formados, 350 niños en deporte, 90 entrenadores, 36 árbitros, 120 niños en tenis). **No se han publicado.** Juan: si las confirmas con fuente y año, se añaden a Inicio y a cada proyecto.

## Donaciones
- [ ] Cuenta de **Stripe** y *Payment Links* (donativo puntual y cuota anual). Ver COMO-EDITAR.md §5.
- [ ] Confirmar que la campaña **aula de enfermería en Uganda (13.500 €)** sigue abierta.
- [ ] Modelo de **orden de domiciliación SEPA** para nuevos amigos.

## Textos a revisar por Juan
- [ ] Todos los textos de página están reescritos: revisar tono y datos.
- [ ] Proceso de voluntariado (entrevista, formación previa): confirmar que es así.
- [ ] Fecha de inicio de la formación de matronas (puesta 2018, por la primera noticia).

## Gestor de contenidos (Sveltia CMS en /admin)
1. GitHub › Settings › Developer settings › OAuth Apps › New OAuth App: nombre «Holystic CMS», Homepage `https://ong-holystic.vercel.app`, Callback `https://ong-holystic.vercel.app/api/callback`. Generar un *client secret*.
2. Vercel › ong-holystic › Settings › Environment Variables: `GITHUB_CLIENT_ID` y `GITHUB_CLIENT_SECRET`. Redesplegar.
3. Invitar a Juan como colaborador del repositorio (Settings › Collaborators › Write).
4. Al pasar al dominio definitivo: cambiar `base_url` y `site_url` en `public/admin/config.yml` y la Homepage/Callback de la OAuth App.

## Técnico
- [x] Dominio añadido en Vercel (21/12/2026): `holysticproafrica.org` principal y `www` con redirección 308.
- [ ] Jon cambia las DNS (sin tocar MX/SPF, el correo es de Google): `@` A → 216.198.79.1 · `www` CNAME → 49cfc7d3dbe98d9d.vercel-dns-017.com. Antes, copia completa del WordPress.
- [ ] Tras el cambio de DNS: `borrador: false` en `sitio.json` (quita la franja y permite indexar).
- [ ] Pasar el proyecto de Vercel de la cuenta personal (plan Hobby) a una cuenta de la asociación.
- [ ] Dos noticias antiguas enlazan a archivos de WordPress (un cartel y una entrada de cine): se romperán al apagar la web antigua.
- [x] Fotos interiores, galerías y publicaciones de redes recuperadas de WordPress en 44 noticias (22/12/2026). Se perdieron 6 fotos de una noticia de matronas de 2019 (el servidor antiguo ya no existe).

## Canal de denuncias ✅ activo desde el 21/12/2026
El formulario `/canal-de-denuncias/` envía cada comunicación solo al destinatario elegido (Yolanda o Juan Pablo Viniegra) desde la cuenta `holystic.canal.web@gmail.com`, con contraseña de aplicación guardada como *Secret* en Vercel. Pruebas enviadas a los dos destinos el 21/12/2026.
- [ ] Pasar la cuenta remitente a Yolanda (móvil de recuperación y contraseña): Gmail guarda copia de lo enviado.
- [ ] Ratificar en la próxima Junta el ajuste v2.1 del procedimiento (se suprimen los correos canal@ y canal-externo@, que no se crearon).

## Intranet de la Junta (/intranet/)
Ver `INTRANET.md`. Falta: crear la app en Clerk (IT), pegar `PUBLIC_CLERK_PUBLISHABLE_KEY`,
`CLERK_SECRET_KEY` e `INTRANET_JSON` en Vercel, redesplegar e invitar a la Junta.
Después, cerrar Drive: carpetas compartidas solo con los correos de la Junta.
