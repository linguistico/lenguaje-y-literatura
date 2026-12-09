import { z } from 'zod';
import {
  cursoSchema,
  ejeSchema,
  type Curso,
  type CursoId,
  type Eje,
  type EjeId,
} from './schemas.ts';
import cursosRaw from '../content/cursos.json';
import ejesRaw from '../content/ejes.json';

/**
 * Carga y VALIDA el contenido estático.
 * Si un dato no cumple el esquema, el build falla aquí (no se publica contenido inválido).
 */
const ejesValidados = z.array(ejeSchema).parse(ejesRaw);
const cursosValidados = z.array(cursoSchema).parse(cursosRaw);

export const ejes: Eje[] = [...ejesValidados].sort((a, b) => a.orden - b.orden);

export const cursos: Curso[] = [...cursosValidados]
  .filter((curso) => curso.activo)
  .sort((a, b) => a.orden - b.orden);

export function getEje(id: EjeId): Eje | undefined {
  return ejes.find((eje) => eje.id === id);
}

export function getCurso(id: CursoId): Curso | undefined {
  return cursos.find((curso) => curso.id === id);
}
