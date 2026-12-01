import { getCollection } from 'astro:content';

export async function getPosts() {
  const posts = await getCollection('blog');
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

// Destacados primero; después, del más reciente al más antiguo.
export async function getProjects() {
  const projects = await getCollection('projects');
  return projects.sort(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) ||
      b.data.year - a.data.year ||
      a.data.title.localeCompare(b.data.title),
  );
}

export const statusLabels = {
  terminado: 'Terminado',
  'en-desarrollo': 'En desarrollo',
  prototipo: 'Prototipo',
  experimento: 'Experimento',
  archivado: 'Archivado',
} as const;

export function formatDate(date: Date) {
  return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
}
