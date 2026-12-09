import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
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

const fichas = defineCollection({
  loader: file('src/content/fichas.json'),
  schema: z.object({
    titulo: z.string().min(3),
    eje: z.enum(EJE_IDS),
    dificultad: z.union([z.literal(1), z.literal(2), z.literal(3)]).default(2),
    tiempoMin: z.number().int().positive().default(15),
    prerrequisitos: z.array(z.string()).default([]),
    estadoRevision: z.enum(['borrador', 'ia-pendiente', 'revisado-docente']).default('borrador'),
  }),
});

const dictados = defineCollection({
  loader: file('src/content/dictados.json'),
  schema: z.object({
    texto: z.string().min(3),
    nivel: z.union([z.literal(1), z.literal(2), z.literal(3)]).default(1),
  }),
});

const preguntas = defineCollection({
  loader: file('src/content/preguntas.json'),
  schema: z.object({
    curso: z.enum(CURSO_IDS),
    temaId: z.string().optional(),
    eje: z.enum(EJE_IDS),
    dificultad: z.union([z.literal(1), z.literal(2), z.literal(3)]),
    destreza: z.string().optional(),
    tipo: z.enum(['opcion-multiple', 'verdadero-falso']),
    enunciado: z.string().min(3),
    opciones: z.array(z.string()).min(2),
    correcta: z.string(),
    retroalimentacion: z.string().min(3),
    etiquetas: z.array(z.string()).default([]),
  }),
});

const plantillas = defineCollection({
  loader: file('src/content/plantillas.json'),
  schema: z.object({
    nombre: z.string().min(3),
    descripcion: z.string().min(3),
    pasos: z.array(z.string().min(3)).min(1),
    preguntas: z.array(z.string().min(3)).default([]),
  }),
});

const rubricas = defineCollection({
  loader: file('src/content/rubricas.json'),
  schema: z.object({
    titulo: z.string().min(3),
    criterios: z
      .array(
        z.object({
          nombre: z.string().min(3),
          descriptores: z.array(z.string().min(3)).length(4),
        }),
      )
      .min(1),
  }),
});

const lecturas = defineCollection({
  loader: file('src/content/lecturas.json'),
  schema: z.object({
    titulo: z.string().min(1),
    autor: z.string().min(1),
    epoca: z.string().min(1),
    genero: z.string().min(1),
    contexto: z.string().min(3),
    estadoDerechos: z.enum(['publico', 'protegido']),
    licencia: z.string().optional(),
    fuenteUrl: z.url().optional(),
    guiaLectura: z.array(z.string()).default([]),
    glosario: z.array(z.string()).default([]),
    preguntas: z
      .array(
        z.object({ nivel: z.enum(['literal', 'inferencial', 'critico']), pregunta: z.string() }),
      )
      .default([]),
  }),
});

const timeline = defineCollection({
  loader: file('src/content/timeline.json'),
  schema: z.object({
    periodo: z.string().min(1),
    titulo: z.string().min(1),
    descripcion: z.string().min(3),
    ambito: z.enum(['universal', 'latinoamerica', 'ecuador', 'manabi']),
    autores: z.array(z.string()).default([]),
    nota: z.string().optional(),
  }),
});

export const collections = {
  temas,
  fichas,
  dictados,
  preguntas,
  plantillas,
  rubricas,
  lecturas,
  timeline,
};
