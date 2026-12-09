import { describe, expect, it } from 'vitest';
import { fichas, fichasDeCurso } from './fichas.ts';

describe('fichas de los cursos', () => {
  it('carga el número correcto de temas por curso', () => {
    expect(fichasDeCurso('9-egb')).toHaveLength(68);
    expect(fichasDeCurso('10-egb')).toHaveLength(67);
    expect(fichasDeCurso('1-bgu')).toHaveLength(47);
    expect(fichasDeCurso('2-bgu')).toHaveLength(57);
    expect(fichasDeCurso('3-bgu')).toHaveLength(47);
  });

  it('no repite identificadores de tema', () => {
    const ids = fichas.map((f) => f.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('cada ficha tiene título y eje válidos', () => {
    for (const ficha of fichas) {
      expect(ficha.titulo.length).toBeGreaterThan(2);
      expect(ficha.eje).toMatch(/^[A-Z]{3}$/);
    }
  });
});
