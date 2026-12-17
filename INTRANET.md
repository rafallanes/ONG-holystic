# Intranet de la Junta (`/intranet/`)

Sección privada de la web con los enlaces a protocolos, expedientes y documentos internos.
Solo entra quien IT haya invitado. El acceso lo gestiona **Clerk** (correo + contraseña,
con «¿Has olvidado tu contraseña?» por correo). La administra IT de la ONG.

## Cómo funciona (en una línea)
La página `/intranet/` es pública pero vacía. Los enlaces solo los entrega la función
`api/intranet.js` a quien tenga una sesión válida de Clerk. **Los enlaces no están en el
repositorio**: viven en la variable de entorno `INTRANET_JSON` de Vercel.
Si falta la clave secreta, la intranet queda cerrada («en preparación»).

## Guía para IT (Jon) · 30 minutos, una sola vez

### 1. Crear la aplicación en Clerk
1. Entra en clerk.com con una cuenta de la asociación (no personal) y crea la aplicación
   «Holystic ProÁfrica · Intranet».
2. Métodos de acceso: **solo correo electrónico + contraseña**. Desactiva Google, teléfono y demás.
3. **Configure › Restrictions › Sign-up mode: Restricted** (solo por invitación). Nadie puede
   registrarse por su cuenta.
4. Recomendado: activa la verificación en dos pasos (MFA) como opcional.
5. Firma el acuerdo de tratamiento de datos (DPA) de Clerk: trata los correos de la Junta.

### 2. Pegar las claves en Vercel (nunca por correo ni chat)
Vercel › proyecto `ong-holystic` › Settings › Environment Variables (Production y Preview):

| Variable | Dónde está | ¿Secreta? |
|---|---|---|
| `PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk › API keys › Publishable key (`pk_…`) | No |
| `CLERK_SECRET_KEY` | Clerk › API keys › Secret key (`sk_…`) | **Sí** (márcala *Sensitive*) |
| `INTRANET_JSON` | el JSON de enlaces que te pasa Secretaría | Privada |
| `INTRANET_EMAILS` | opcional: correos autorizados separados por comas (doble candado) | Privada |

Después: Deployments › último › **Redeploy** (la clave pública se lee al compilar).

### 3. Invitar a la Junta
Clerk › Users › **Invite**: un correo por miembro de la Junta. Les llega un enlace para
crear su contraseña. Para dar de baja a alguien: Users › usuario › Delete (y quitarlo de
`INTRANET_EMAILS` si se usa).

### 4. Probar
1. Abre `/intranet/` en una ventana privada: debe pedir correo y contraseña.
2. Entra con una cuenta invitada: aparecen las tarjetas con enlaces.
3. Prueba «¿Has olvidado tu contraseña?»: debe llegar el código por correo.
4. Con una cuenta no invitada no se puede ni registrar.

### 5. Al pasar a producción (dominio definitivo)
En Clerk, cambia la instancia a **Production**, añade el dominio `holysticproafrica.org`
(Clerk pide unos registros DNS) y sustituye las dos claves en Vercel por las de producción.
Así los correos de Clerk salen con el dominio de la asociación.

## Cambiar los enlaces
Edita `INTRANET_JSON` en Vercel y redespliega. Formato:

```json
{
  "actualizado": "2026-12-17",
  "secciones": [
    {
      "titulo": "Canchas",
      "descripcion": "Registro, protocolo y expediente de cada cancha.",
      "enlaces": [
        { "tipo": "hoja", "titulo": "34 · Registro de canchas", "nota": "Estado y coste", "url": "https://docs.google.com/…" }
      ]
    }
  ]
}
```
`tipo`: `carpeta`, `doc`, `hoja`, `pdf` o `web`. Solo se muestran enlaces `https://`.

## Importante: la intranet no sustituye los permisos de Drive
La intranet ordena y explica los enlaces, pero quien abre un documento necesita permiso
en Google Drive. Las carpetas deben estar compartidas **solo con los correos de la Junta**
(nunca «cualquiera con el enlace»).
