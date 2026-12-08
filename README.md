# Web de Holystic ProÁfrica

Web nueva de holysticproafrica.org, hecha desde cero con [Astro](https://astro.build): estática, rápida, sin WordPress, sin cookies y sin mantenimiento de plugins.

- **Para editar textos, noticias, equipo o proyectos:** lee [COMO-EDITAR.md](COMO-EDITAR.md). No hace falta saber programar.
- **Contenido pendiente antes de publicar:** [PENDIENTES.md](PENDIENTES.md).

## Estructura

| Carpeta / archivo | Qué contiene |
|---|---|
| `src/content/noticias/` | Una noticia por archivo `.md` (97 migradas de la web anterior) |
| `src/content/proyectos/` | Una ficha por proyecto |
| `src/content/equipo/` | Una persona por archivo (Junta y colaboradores) |
| `src/content/paginas/` | Aviso legal, privacidad y cookies |
| `src/data/sitio.json` | Datos generales: contacto, NIF, IBAN, redes, Stripe, fecha de actualización |
| `src/pages/` | Plantillas de cada página (inicio, colabora, transparencia…) |
| `public/img/` | Imágenes (marca y noticias) |
| `public/docs/` | PDF públicos (memorias anuales) |

## Trabajar en local (solo para cambios de diseño)

Requiere Node 22 o superior.

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

## Publicación

Conectar el repositorio a **Vercel** o **Netlify** (plan gratuito, funciona con repositorios privados). Ajustes: comando `npm run build`, carpeta de salida `dist`. Cada cambio guardado en la rama `main` se publica solo en 1–2 minutos.

Las URL antiguas de WordPress (`/nosotros/`, `/proyectos/`, `/<noticia>/`…) redirigen automáticamente a las nuevas: ver `astro.config.mjs`.

## Marca

Colores, tipografías (Bodoni Moda y Nunito Sans, alojadas en la propia web) y estilos en `src/styles/global.css`. Fondo blanco, arena como acento, rojo para llamadas a la acción.
