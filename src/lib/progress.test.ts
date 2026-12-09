import { beforeEach, describe, expect, it } from 'vitest';
import {
  actualizarProgresoTema,
  borrarProgreso,
  cargarProgreso,
  exportarProgreso,
  guardarProgreso,
  importarProgreso,
  nuevoProgreso,
  proximaRevision,
  registrarFallo,
  type Almacen,
  type PaqueteProgreso,
} from './progress.ts';

class AlmacenFalso implements Almacen {
  private datos = new Map<string, string>();
  getItem(clave: string): string | null {
    return this.datos.get(clave) ?? null;
  }
  setItem(clave: string, valor: string): void {
    this.datos.set(clave, valor);
  }
  removeItem(clave: string): void {
    this.datos.delete(clave);
  }
}

let almacen: AlmacenFalso;

beforeEach(() => {
  almacen = new AlmacenFalso();
});

describe('persistencia local', () => {
  it('empieza con un progreso vacío', () => {
    const p = cargarProgreso(almacen);
    expect(p.progresos).toEqual({});
    expect(p.cursoActivo).toBeNull();
  });

  it('guarda y recupera el progreso', () => {
    const p = actualizarProgresoTema(nuevoProgreso(), 'la-oracion', {
      estado: 'completado',
      porcentaje: 100,
    });
    guardarProgreso(p, almacen);
    const recuperado = cargarProgreso(almacen);
    expect(recuperado.progresos['la-oracion']?.estado).toBe('completado');
    expect(recuperado.ultimoTemaId).toBe('la-oracion');
  });

  it('borra el progreso', () => {
    guardarProgreso(actualizarProgresoTema(nuevoProgreso(), 'x', {}), almacen);
    borrarProgreso(almacen);
    expect(cargarProgreso(almacen).progresos).toEqual({});
  });

  it('se recupera de datos corruptos', () => {
    almacen.setItem('letralab:progreso:v1', '{no es json');
    const p = cargarProgreso(almacen);
    expect(p.versionEsquema).toBe(1);
    expect(p.progresos).toEqual({});
  });
});

describe('exportar e importar', () => {
  it('exporta e importa un paquete válido', () => {
    const original: PaqueteProgreso = actualizarProgresoTema(nuevoProgreso(), 't', {
      estado: 'dominado',
      porcentaje: 100,
    });
    const json = exportarProgreso(original);
    const importado = importarProgreso(json);
    expect(importado.progresos['t']?.estado).toBe('dominado');
  });

  it('rechaza un archivo inválido', () => {
    expect(() => importarProgreso('{"versionEsquema": 2}')).toThrow();
  });
});

describe('repaso espaciado', () => {
  it('incrementa los días según los fallos', () => {
    const desde = new Date('2026-01-01T00:00:00.000Z');
    const d1 = new Date(proximaRevision(1, desde));
    const d3 = new Date(proximaRevision(3, desde));
    expect(d1.getUTCDate()).toBe(2);
    expect(d3.getTime()).toBeGreaterThan(d1.getTime());
  });

  it('acumula fallos de la misma actividad', () => {
    let p = registrarFallo(nuevoProgreso(), { actividadId: 'a1', temaId: 't', eje: 'GRA' });
    p = registrarFallo(p, { actividadId: 'a1', temaId: 't', eje: 'GRA' });
    expect(p.errores['a1']?.vecesFallado).toBe(2);
  });
});
