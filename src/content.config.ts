import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'zod';
import { actividadSchema } from './lib/schemas.ts';
import { CURSO_IDS, EJE_IDS } from './lib/taxonomy.ts';

/**
 * Colección de temas. Cada tema es un archivo MDX en `src/content/temas/`.
 * El frontmatter se valida con Zod: si algo falta o está mal, el build falla.
 */
const temas = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/temas' }),
  schema: z.object({
    titulo: z.string().min(3),
    curso: z.enum(CURSO_IDS),
    eje: z.enum(EJE_IDS),
    objetivos: z.array(z.string().min(3)).min(1),
    dificultad: z.union([z.literal(1), z.literal(2), z.literal(3)]),
    tiempoMin: z.number().int().positive(),
    prerrequisitos: z.array(z.string()).default([]),
    // Metadatos internos de planificación: NO se muestran al estudiante.
    unidadInterna: z.string().optional(),
    trimestreInterno: z.string().optional(),
    publicado: z.boolean().default(false),
    estadoRevision: z.enum(['borrador', 'ia-pendiente', 'revisado-docente']).default('borrador'),
    version: z.number().int().nonnegative().default(1),
    activacion: z.string().min(3).optional(),
    resumen: z.string().min(3).optional(),
    ampliacion: z
      .array(
        z.object({
          titulo: z.string().min(3),
          descripcion: z.string().min(3),
          url: z.url().optional(),
        }),
      )
      .default([]),
    actividades: z.array(actividadSchema).default([]),
    obrasVinculadas: z.array(z.string()).default([]),
    glosario: z.array(z.string()).default([]),
  }),
});

export const collections = { temas };
