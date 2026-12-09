import { z } from 'zod';
import { cursoIdSchema } from './schemas.ts';

/**
 * Capa de persistencia LOCAL del estudiante.
 * Todo vive en el dispositivo (localStorage). Nunca se envía a un servidor.
 */

export const CLAVE_PROGRESO = 'letralab:progreso:v1';

export const estadoProgresoSchema = z.enum([
  'no-iniciado',
  'en-progreso',
  'completado',
  'dominado',
]);

export const progresoTemaSchema = z.object({
  temaId: z.string().min(1),
  estado: estadoProgresoSchema,
  bloquesCompletados: z.array(z.string()).default([]),
  porcentaje: z.number().min(0).max(100).default(0),
  ultimaVisita: z.string(),
});

export const errorRegistroSchema = z.object({
  actividadId: z.string().min(1),
  temaId: z.string().min(1),
  eje: z.string().min(1),
  vecesFallado: z.number().int().nonnegative(),
  ultimaVez: z.string(),
  proximaRevision: z.string(),
});

export const preferenciasSchema = z.object({
  tema: z.enum(['claro', 'oscuro']).catch('claro'),
  tamanoLectura: z.number().int().min(1).max(3).catch(2),
  dislexia: z.boolean().catch(false),
});

export const paqueteProgresoSchema = z.object({
  versionEsquema: z.literal(1),
  exportadoEn: z.string(),
  cursoActivo: cursoIdSchema.nullish(),
  ultimoTemaId: z.string().nullish(),
  progresos: z.record(z.string(), progresoTemaSchema),
  errores: z.record(z.string(), errorRegistroSchema),
  preferencias: preferenciasSchema,
});

export type EstadoProgreso = z.infer<typeof estadoProgresoSchema>;
export type ProgresoTema = z.infer<typeof progresoTemaSchema>;
export type RegistroError = z.infer<typeof errorRegistroSchema>;
export type Preferencias = z.infer<typeof preferenciasSchema>;
export type PaqueteProgreso = z.infer<typeof paqueteProgresoSchema>;

/** Intervalos de repaso espaciado (en días) según las veces falladas. */
const INTERVALOS_DIAS = [1, 3, 7, 16, 35] as const;

/** Abstracción mínima de almacenamiento (permite probar sin navegador). */
export interface Almacen {
  getItem(clave: string): string | null;
  setItem(clave: string, valor: string): void;
  removeItem(clave: string): void;
}

/** Devuelve localStorage si está disponible; en SSR/pruebas, `null`. */
export function almacenPorDefecto(): Almacen | null {
  try {
    if (typeof localStorage !== 'undefined') return localStorage;
  } catch {
    /* almacenamiento bloqueado */
  }
  return null;
}

export function nuevoProgreso(ahora = new Date()): PaqueteProgreso {
  return {
    versionEsquema: 1,
    exportadoEn: ahora.toISOString(),
    cursoActivo: null,
    ultimoTemaId: null,
    progresos: {},
    errores: {},
    preferencias: { tema: 'claro', tamanoLectura: 2, dislexia: false },
  };
}

export function cargarProgreso(almacen: Almacen | null = almacenPorDefecto()): PaqueteProgreso {
  if (!almacen) return nuevoProgreso();
  const crudo = almacen.getItem(CLAVE_PROGRESO);
  if (!crudo) return nuevoProgreso();
  try {
    return paqueteProgresoSchema.parse(JSON.parse(crudo));
  } catch {
    // Datos corruptos o de una versión incompatible: se reinicia sin romper la app.
    return nuevoProgreso();
  }
}

export function guardarProgreso(
  paquete: PaqueteProgreso,
  almacen: Almacen | null = almacenPorDefecto(),
): void {
  if (!almacen) return;
  almacen.setItem(CLAVE_PROGRESO, JSON.stringify(paquete));
}

export function borrarProgreso(almacen: Almacen | null = almacenPorDefecto()): void {
  almacen?.removeItem(CLAVE_PROGRESO);
}

/** Serializa el progreso para que el estudiante lo guarde o cambie de dispositivo. */
export function exportarProgreso(paquete: PaqueteProgreso): string {
  return JSON.stringify({ ...paquete, exportadoEn: new Date().toISOString() }, null, 2);
}

/** Valida y devuelve un paquete importado. Lanza si el archivo no es válido. */
export function importarProgreso(json: string): PaqueteProgreso {
  return paqueteProgresoSchema.parse(JSON.parse(json));
}

/** Calcula la próxima fecha de repaso espaciado según los fallos acumulados. */
export function proximaRevision(vecesFallado: number, desde = new Date()): string {
  const indice = Math.min(Math.max(vecesFallado - 1, 0), INTERVALOS_DIAS.length - 1);
  const dias = INTERVALOS_DIAS[indice] ?? 1;
  const fecha = new Date(desde);
  fecha.setDate(fecha.getDate() + dias);
  return fecha.toISOString();
}

/** Registra o actualiza el progreso de un tema. Devuelve el paquete actualizado. */
export function actualizarProgresoTema(
  paquete: PaqueteProgreso,
  temaId: string,
  cambios: Partial<Omit<ProgresoTema, 'temaId'>>,
  ahora = new Date(),
): PaqueteProgreso {
  const anterior = paquete.progresos[temaId];
  const progreso: ProgresoTema = {
    temaId,
    estado: cambios.estado ?? anterior?.estado ?? 'en-progreso',
    bloquesCompletados: cambios.bloquesCompletados ?? anterior?.bloquesCompletados ?? [],
    porcentaje: cambios.porcentaje ?? anterior?.porcentaje ?? 0,
    ultimaVisita: ahora.toISOString(),
  };
  return {
    ...paquete,
    ultimoTemaId: temaId,
    progresos: { ...paquete.progresos, [temaId]: progreso },
  };
}

/** Registra un fallo en una actividad y programa su repaso. Devuelve el paquete. */
export function registrarFallo(
  paquete: PaqueteProgreso,
  datos: { actividadId: string; temaId: string; eje: string },
  ahora = new Date(),
): PaqueteProgreso {
  const anterior = paquete.errores[datos.actividadId];
  const vecesFallado = (anterior?.vecesFallado ?? 0) + 1;
  const registro: RegistroError = {
    ...datos,
    vecesFallado,
    ultimaVez: ahora.toISOString(),
    proximaRevision: proximaRevision(vecesFallado, ahora),
  };
  return { ...paquete, errores: { ...paquete.errores, [datos.actividadId]: registro } };
}
