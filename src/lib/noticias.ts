import { getCollection } from 'astro:content';

export const slugAutor = (nombre: string) =>
  nombre.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export async function noticiasPublicadas() {
  return (await getCollection('noticias', ({ data }) => !data.borrador))
    .sort((a, b) => b.data.fecha.valueOf() - a.data.fecha.valueOf());
}

export const fechaLarga = (d: Date) => d.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
