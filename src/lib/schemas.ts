import { z } from 'zod';

/**
 * Esquemas de contenido de LetraLab.
 * El contenido son DATOS: se valida aquí y el build falla si algo no cumple.
 */

export const EJE_IDS = [
  'GRA', // Gramática y construcción de oraciones
  'ORT', // Ortografía y puntuación
  'LEX', // Léxico y semántica
  'LEC', // Comprensión lectora y lectura crítica
  'ESC', // Producción de textos (escritura)
  'TIP', // Tipos y géneros textuales
  'LIT', // Literatura y movimientos
  'ORA', // Oralidad, oratoria y debate
  'SOC', // Lengua y sociedad
  'DIG', // Cultura digital y alfabetización informacional
  'CIT', // Citas, fuentes y honestidad académica
  'TRA', // Educación transversal
] as const;

export const ejeIdSchema = z.enum(EJE_IDS);

export const ejeSchema = z.object({
  id: ejeIdSchema,
  nombre: z.string().min(3),
  descripcion: z.string().min(10),
  colorToken: z.string().min(3),
  orden: z.number().int().positive(),
});

export const CURSO_IDS = ['9-egb', '10-egb', '1-bgu', '2-bgu', '3-bgu'] as const;

export const cursoIdSchema = z.enum(CURSO_IDS);

export const cursoSchema = z.object({
  id: cursoIdSchema,
  nombre: z.string().min(3),
  orden: z.number().int().positive(),
  descripcion: z.string().min(10),
  activo: z.boolean().default(true),
});

export const dificultadSchema = z.union([z.literal(1), z.literal(2), z.literal(3)]);

/** Estado editorial del contenido generado o pendiente. */
export const estadoRevisionSchema = z.enum(['borrador', 'ia-pendiente', 'revisado-docente']);

export const TIPOS_ACTIVIDAD = [
  'opcion-multiple',
  'completar',
  'ordenar',
  'emparejar',
  'arrastrar-soltar',
  'clasificar',
  'corregir-errores',
  'dictado',
  'subrayado',
  'analisis-guiado',
  'redaccion',
  'verdadero-falso',
  'linea-tiempo',
  'organizador-grafico',
  'juego-roles',
  'practica-oral',
  'debate',
] as const;

export const tipoActividadSchema = z.enum(TIPOS_ACTIVIDAD);

export const actividadSchema = z.object({
  id: z.string().min(3),
  tipo: tipoActividadSchema,
  enunciado: z.string().min(3),
  opciones: z.array(z.string()).optional(),
  correcta: z.union([z.string(), z.array(z.string())]).optional(),
  retroalimentacion: z.string().min(3),
  dificultad: dificultadSchema,
  eje: ejeIdSchema,
  tiempoMin: z.number().int().positive().optional(),
  rubricaId: z.string().optional(),
  audioId: z.string().optional(),
});

export const bloqueTipoSchema = z.enum([
  'activacion',
  'explicacion',
  'ejemplos',
  'practica-guiada',
  'practica-autonoma',
  'lectura',
  'resumen',
  'autoevaluacion',
  'ampliacion',
]);

export const bloqueSchema = z.object({
  tipo: bloqueTipoSchema,
  orden: z.number().int().nonnegative(),
  mdx: z.string().optional(),
  actividades: z.array(actividadSchema).default([]),
});

export const temaSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/, 'El id debe ser un slug en minúsculas'),
  curso: cursoIdSchema,
  titulo: z.string().min(3),
  eje: ejeIdSchema,
  objetivos: z.array(z.string().min(3)).min(1),
  dificultad: dificultadSchema,
  tiempoMin: z.number().int().positive(),
  prerrequisitos: z.array(z.string()).default([]),
  // Metadatos internos de planificación: NO se muestran al estudiante.
  unidadInterna: z.string().optional(),
  trimestreInterno: z.string().optional(),
  publicado: z.boolean().default(false),
  estadoRevision: estadoRevisionSchema.default('borrador'),
  version: z.number().int().nonnegative().default(1),
  bloques: z.array(bloqueSchema).default([]),
  obrasVinculadas: z.array(z.string()).default([]),
  glosario: z.array(z.string()).default([]),
});

export const preguntaSchema = z.object({
  id: z.string().min(3),
  curso: cursoIdSchema,
  temaId: z.string().optional(),
  eje: ejeIdSchema,
  dificultad: dificultadSchema,
  destreza: z.string().optional(),
  tipo: tipoActividadSchema,
  enunciado: z.string().min(3),
  opciones: z.array(z.string()).optional(),
  correcta: z.union([z.string(), z.array(z.string())]),
  retroalimentacion: z.string().min(3),
  etiquetas: z.array(z.string()).default([]),
});

export const estadoDerechosSchema = z.enum(['publico', 'protegido']);

export const obreSchema = z.object({
  id: z.string().min(3),
  titulo: z.string().min(1),
  autor: z.string().min(1),
  epoca: z.string().optional(),
  genero: z.string().optional(),
  contexto: z.string().optional(),
  estadoDerechos: estadoDerechosSchema,
  licencia: z.string().optional(),
  fuenteUrl: z.url().optional(),
  guiaLectura: z.array(z.string()).default([]),
  glosario: z.array(z.string()).default([]),
});

export const rubricaCriterioSchema = z.object({
  nombre: z.string().min(3),
  niveles: z.array(z.object({ nivel: z.string().min(1), descriptor: z.string().min(3) })),
});

export const rubricaSchema = z.object({
  id: z.string().min(3),
  titulo: z.string().min(3),
  criterios: z.array(rubricaCriterioSchema).min(1),
});

export const glosarioSchema = z.object({
  id: z.string().min(3),
  termino: z.string().min(1),
  definicion: z.string().min(3),
  cursos: z.array(cursoIdSchema).default([]),
  ejes: z.array(ejeIdSchema).default([]),
  ejemplos: z.array(z.string()).default([]),
});

export const insigniaSchema = z.object({
  id: z.string().min(3),
  nombre: z.string().min(3),
  descripcion: z.string().min(3),
  criterio: z.string().min(3),
});

export const simulacroSchema = z.object({
  id: z.string().min(3),
  curso: cursoIdSchema,
  ejes: z.array(ejeIdSchema).min(1),
  nPreguntas: z.number().int().positive(),
  duracionMin: z.number().int().positive(),
});

export type Eje = z.infer<typeof ejeSchema>;
export type Curso = z.infer<typeof cursoSchema>;
export type Tema = z.infer<typeof temaSchema>;
export type Actividad = z.infer<typeof actividadSchema>;
export type Pregunta = z.infer<typeof preguntaSchema>;
export type Obra = z.infer<typeof obreSchema>;
export type Rubrica = z.infer<typeof rubricaSchema>;
export type GlosarioItem = z.infer<typeof glosarioSchema>;
export type Insignia = z.infer<typeof insigniaSchema>;
export type Simulacro = z.infer<typeof simulacroSchema>;
export type EjeId = z.infer<typeof ejeIdSchema>;
export type CursoId = z.infer<typeof cursoIdSchema>;
