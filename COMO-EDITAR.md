# Cómo editar la web

## 0. Lo fácil: el gestor de contenidos

Entra en **https://ong-holystic.vercel.app/admin/** y pulsa **Iniciar sesión con GitHub** (la primera vez, GitHub pide autorizar «Holystic CMS»).

- **Noticias → Nueva noticia.** Rellena el formulario y sube la foto desde el propio campo. Las noticias nuevas nacen como **borrador**: no se ven en la web hasta que desmarcas la casilla y guardas.
- **Proyectos, Equipo y Páginas legales**: abre la ficha, cambia lo que necesites y guarda.
- Cada **Guardar** publica: la web se actualiza sola en uno o dos minutos.
- Los datos de transparencia (`sitio.json`, `lealtad.json`) no se tocan desde aquí: los cambia Rafa.

Las reglas de abajo (slug, países, fotos de menores) son las mismas en el gestor. Lo que sigue explica cómo hacerlo directamente en github.com, por si el gestor falla.


Todo se edita desde **github.com** en el navegador. Cuando guardas un cambio (botón **Commit changes**), la web se actualiza sola en uno o dos minutos.

> Flujo actual: Juan publica noticias y textos desde el gestor (/admin) con su cuenta de GitHub. Los cambios de estructura y de Transparencia los hace Rafa.

## 1. Publicar una noticia

1. Entra en `src/content/noticias/` y pulsa **Add file → Create new file**.
2. Nombre del archivo: `AAAA-MM-DD-titulo-corto.md` (ej.: `2027-01-15-nueva-cancha-saint-joseph.md`). Sin tildes, ñ ni espacios.
3. Copia esta plantilla y rellénala:

```markdown
---
slug: "nueva-cancha-saint-joseph"
titulo: "Arranca la construcción de la quinta cancha en Uganda"
fecha: "2027-01-15"
resumen: "Una o dos frases que aparecen en la tarjeta y en Google."
imagen: "/img/noticias/nueva-cancha-saint-joseph.jpg"
paises: ["Uganda"]
areas: ["Deporte"]
---

Aquí va el texto. Un párrafo por bloque, separados por una línea en blanco.

## Un subtítulo

- Una lista
- con viñetas

**Negrita**, *cursiva* y [un enlace](https://ejemplo.org).
```

4. **Commit changes**.

**Reglas:**
- `slug` es la dirección de la noticia: `holysticproafrica.org/noticias/<slug>/`. Solo minúsculas, números y guiones. No lo cambies una vez publicada.
- `paises` admite: `"Etiopía"`, `"Uganda"`, `"Camerún"`, `"España"`. Sirven para el filtro de noticias y para enlazarlas desde cada proyecto.
- `areas`: `"Salud"`, `"Formación"`, `"Deporte"`, `"Eventos"`.
- Para dejarla escrita sin publicar, añade `borrador: true` en la cabecera.

## 2. Subir una imagen

1. Entra en `public/img/noticias/` → **Add file → Upload files**.
2. Formato **JPG**, máximo **1.600 px** de ancho y **menos de 400 KB** (puedes reducirla en squoosh.app).
3. Nombre sin tildes ni espacios, igual que el slug de la noticia.
4. En la noticia, la ruta es `/img/noticias/nombre.jpg` (sin `public`).
5. Imagen dentro del texto: `![Descripción de la foto](/img/noticias/nombre.jpg)`.

**Fotos de menores:** solo con consentimiento de la familia o tutor, y sin imágenes que les resten dignidad.

## 3. Cambiar el equipo

Cada persona es un archivo en `src/content/equipo/`. Para quitar a alguien, abre su archivo → icono de papelera → **Commit changes**. Para añadir, copia uno existente y cambia los datos. `orden` decide la posición; `grupo` es `"junta"` o `"colaborador"`.

## 4. Editar un proyecto

Cada proyecto es un archivo en `src/content/proyectos/`. El campo `estado` admite `"Activo"`, `"En preparación"` o `"Pausado"`.

## 5. Cambiar datos generales

`src/data/sitio.json`: teléfono, correo, IBAN, cuota de amigo, redes y **`ultimaActualizacion`** (la fecha que se ve en Transparencia: cámbiala cada vez que actualices esa página).

### Activar Stripe

Cuando tengáis el enlace de pago de Stripe (*Payment Link*), en `sitio.json`:

```json
"stripe": { "activo": true, "enlace": "https://donate.stripe.com/..." }
```

El botón «Donar con tarjeta» se activará solo.

## 6. Subir un PDF a Transparencia

Sube el PDF a `public/docs/` con un nombre como `memoria-2025.pdf` o `cuentas-2025.pdf`. Para que aparezca en la lista de memorias, añade el año en `src/pages/transparencia.astro` (línea `const memorias = [...]`). Para otros documentos (estatutos, cuentas), pídeselo a quien mantenga el diseño o sigue el mismo patrón.

## 7. Si algo se rompe

Cada cambio queda guardado en el historial (**History** en GitHub). Si una publicación falla, Vercel/Netlify mantiene la versión anterior en línea y avisa del error. Lo más habitual: una comilla sin cerrar o un `---` borrado en la cabecera.

## Noticias: bloques del editor (desde el 22/12/2026)

- **Autor y fecha**: campos de la ficha. Cada autor tiene su página en `/noticias/autor/<nombre>/`.
- **Foto con pie**: inserta una imagen y escribe el pie en el campo «Título».
- **Insertar › Dos fotos en fila**: dos fotos lado a lado con un pie común.
- **Insertar › Galería (carrusel de fotos)**: varias fotos, cada una con su pie. Se ve como carrusel con flechas.
- **Insertar › Instagram, X o YouTube**: pega el enlace. En la web aparece una tarjeta y el contenido de la red solo se carga si el lector pulsa «Ver aquí» (así la web sigue sin cookies de terceros).
- **Duplicar una noticia**: abre la noticia y usa «Duplicar» en el menú. Cambia título, dirección (slug) y fotos; la copia empieza como borrador.
- Últimas noticias (lateral), relacionadas (por país o tema), anterior/siguiente y temas se generan solos.

## Textos de la web

En «Textos de la web» se editan: titular, entradilla y botón de portada, los tres pilares con su foto, los vídeos de portada, los textos de Voluntariado (incluido el aviso de plazas), la caja de newsletter y la descripción oficial del pie. Transparencia y documentos de Lealtad no se editan desde el gestor.
