import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const schema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  category: z.enum(['agentes', 'modelos', 'cloud', 'dev', 'seguridad', 'explicado', 'opinion', 'camino']),
  tags: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
  // Imagen propia opcional (ruta en /public). Si no hay, se dibuja una portada automática.
  cover: z.string().optional(),
  // Enlace al reel / vídeo relacionado
  reel: z.string().url().optional(),
  // Portada (miniatura) del vídeo, ruta en /public
  reelCover: z.string().optional(),
  draft: z.boolean().default(false),
});

const articulos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articulos' }),
  schema,
});

// Artículos en inglés. `translationOf` es el nombre del archivo original en español, sin .md.
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: schema.extend({ translationOf: z.string() }),
});

export const collections = { articulos, articles };
