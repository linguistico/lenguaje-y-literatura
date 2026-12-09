/**
 * Taxonomía compartida (sin dependencias) usada por los esquemas Zod
 * y por la configuración de colecciones de contenido.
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

export const CURSO_IDS = ['9-egb', '10-egb', '1-bgu', '2-bgu', '3-bgu'] as const;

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

export type EjeId = (typeof EJE_IDS)[number];
export type CursoId = (typeof CURSO_IDS)[number];
export type TipoActividad = (typeof TIPOS_ACTIVIDAD)[number];
