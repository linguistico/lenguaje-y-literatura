import { z } from 'zod';
import { CURSO_IDS, EJE_IDS, type CursoId, type EjeId } from './taxonomy.ts';
import fichas1bgu from '../content/fichas/1-bgu.json';
import fichas2bgu from '../content/fichas/2-bgu.json';
import fichas3bgu from '../content/fichas/3-bgu.json';
import fichas9egb from '../content/fichas/9-egb.json';
import fichas10egb from '../content/fichas/10-egb.json';

/**
 * Fichas base del mapa de temas (una por tema de la planificación).
 * Son metadatos: título y eje. Se validan con Zod en el build.
 */
const fichaSchema = z.object({
  titulo: z.string().min(3),
  eje: z.enum(EJE_IDS),
  dificultad: z.union([z.literal(1), z.literal(2), z.literal(3)]).default(2),
  tiempoMin: z.number().int().positive().default(15),
});

const porCurso: Record<string, unknown> = {
  '9-egb': fichas9egb,
  '10-egb': fichas10egb,
  '1-bgu': fichas1bgu,
  '2-bgu': fichas2bgu,
  '3-bgu': fichas3bgu,
};

export interface Ficha {
  id: string;
  curso: CursoId;
  titulo: string;
  eje: EjeId;
  dificultad: number;
  tiempoMin: number;
}

export const fichas: Ficha[] = [];
for (const curso of CURSO_IDS) {
  const datos = z.record(z.string(), fichaSchema).parse(porCurso[curso]);
  for (const [slug, ficha] of Object.entries(datos)) {
    fichas.push({
      id: `${curso}/${slug}`,
      curso,
      titulo: ficha.titulo,
      eje: ficha.eje,
      dificultad: ficha.dificultad,
      tiempoMin: ficha.tiempoMin,
    });
  }
}

export function fichasDeCurso(curso: CursoId): Ficha[] {
  return fichas.filter((ficha) => ficha.curso === curso);
}
