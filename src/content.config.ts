import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// NOTICIAS: un archivo .md por noticia en src/content/noticias/
const noticias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/noticias',
    generateId: ({ data }) => String(data.slug) }),
  schema: z.object({
    slug: z.string(),
    titulo: z.string(),
    fecha: z.coerce.date(),
    autor: z.string().default('Holystic ProÁfrica'),
    resumen: z.string().default(''),
    imagen: z.string().optional(),
    paises: z.array(z.string()).default([]),
    areas: z.array(z.string()).default([]),
    borrador: z.boolean().default(false),
  }),
});

// EQUIPO: un archivo .md por persona en src/content/equipo/
const equipo = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/equipo' }),
  schema: z.object({
    nombre: z.string(),
    cargo: z.string(),
    grupo: z.enum(['junta', 'colaborador']).default('junta'),
    orden: z.number().default(99),
    foto: z.string().optional(),
  }),
});

// PROYECTOS: un archivo .md por proyecto en src/content/proyectos/
const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: z.object({
    titulo: z.string(),
    pais: z.string(),
    lugar: z.string(),
    desde: z.string(),
    area: z.enum(['Salud', 'Formación', 'Deporte']),
    estado: z.enum(['Activo', 'En preparación', 'Pausado', 'Cerrado']).default('Activo'),
    resumen: z.string(),
    imagen: z.string(),
    orden: z.number().default(99),
  }),
});

// PÁGINAS DE TEXTO: aviso legal, privacidad, cookies…
const paginas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/paginas' }),
  schema: z.object({
    titulo: z.string(),
    actualizado: z.coerce.date(),
  }),
});

export const collections = { noticias, equipo, proyectos, paginas };
