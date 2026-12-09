import { describe, expect, it } from 'vitest';
import { cursos, ejes, getCurso, getEje } from './content.ts';
import { cursoSchema, ejeSchema, temaSchema } from './schemas.ts';

describe('contenido base', () => {
  it('carga los 12 ejes temáticos', () => {
    expect(ejes).toHaveLength(12);
  });

  it('carga los 5 cursos en orden', () => {
    expect(cursos.map((c) => c.id)).toEqual(['9-egb', '10-egb', '1-bgu', '2-bgu', '3-bgu']);
  });

  it('busca ejes y cursos por id', () => {
    expect(getEje('GRA')?.nombre).toBe('Gramática y oraciones');
    expect(getCurso('9-egb')?.nombre).toBe('9.º EGB');
    expect(getCurso('3-bgu')).toBeDefined();
  });
});

describe('validación de esquemas', () => {
  it('rechaza un eje con id desconocido', () => {
    expect(() =>
      ejeSchema.parse({
        id: 'XXX',
        nombre: 'Inválido',
        descripcion: 'No debería pasar la validación.',
        colorToken: 'jade',
        orden: 1,
      }),
    ).toThrow();
  });

  it('rechaza un curso sin descripción válida', () => {
    expect(() =>
      cursoSchema.parse({ id: '9-egb', nombre: 'Noveno', orden: 1, descripcion: 'corto' }),
    ).toThrow();
  });

  it('acepta un tema bien formado y aplica valores por defecto', () => {
    const tema = temaSchema.parse({
      id: 'la-oracion-gramatical',
      curso: '9-egb',
      titulo: 'La oración gramatical',
      eje: 'GRA',
      objetivos: ['Reconocer el sujeto y el predicado.'],
      dificultad: 1,
      tiempoMin: 10,
    });
    expect(tema.publicado).toBe(false);
    expect(tema.estadoRevision).toBe('borrador');
    expect(tema.version).toBe(1);
  });

  it('rechaza un tema con id que no es slug', () => {
    expect(() =>
      temaSchema.parse({
        id: 'La Oración',
        curso: '9-egb',
        titulo: 'La oración gramatical',
        eje: 'GRA',
        objetivos: ['Reconocer el sujeto.'],
        dificultad: 1,
        tiempoMin: 10,
      }),
    ).toThrow();
  });
});
