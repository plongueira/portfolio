import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Artículos: un archivo .md por artículo en src/content/blog/
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
  }),
});

// Estado de un proyecto. Es obligatorio para no presentar un prototipo como
// producto terminado. Las etiquetas visibles están en src/lib/content.ts.
export const projectStatuses = [
  'terminado',
  'en-desarrollo',
  'prototipo',
  'experimento',
  'archivado',
] as const;

// Proyectos: un archivo .md por proyecto en src/content/projects/.
// El nombre del archivo es el slug y la URL de la ficha (/proyectos/<slug>/).
// El cuerpo Markdown es la descripción completa de la ficha.
// Las imágenes viven en src/assets/projects/<slug>/ y Astro las optimiza al compilar.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        // Descripción breve: tarjetas, buscadores y entradilla de la ficha.
        description: z.string(),
        status: z.enum(projectStatuses),
        year: z.number(),
        // Texto libre del período, por ejemplo "2025 – actualidad".
        period: z.string().optional(),
        featured: z.boolean().default(false),
        // Tecnologías utilizadas.
        tags: z.array(z.string()).default([]),
        categories: z.array(z.string()).default([]),
        goal: z.string().optional(),
        problem: z.string().optional(),
        features: z.array(z.string()).default([]),
        // Demo pública.
        url: z.url().optional(),
        // Solo repositorios públicos: un enlace privado da 404 a los visitantes.
        repo: z.url().optional(),
        // Origen del proyecto (owner/repo). No se muestra; identifica el
        // proyecto al actualizarlo y evita duplicados, aunque sea privado.
        source: z.string().optional(),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        // Pie de la portada en la ficha (créditos o atribución de licencia).
        coverCaption: z.string().optional(),
        screenshots: z
          .array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() }))
          .default([]),
        // Fecha de la última revisión de la ficha.
        updated: z.coerce.date().optional(),
      })
      .refine((p) => !p.cover || p.coverAlt, {
        message: 'Si hay "cover", hace falta "coverAlt" (texto alternativo).',
        path: ['coverAlt'],
      }),
});

export const collections = { blog, projects };
