import { useEffect, useState } from 'react';

interface Logro {
  id: string;
  nombre: string;
  descripcion: string;
  icono: string;
}

const LOGROS: (Logro & { condicion: (d: Datos) => boolean })[] = [
  {
    id: 'primer-paso',
    nombre: 'Primer paso',
    descripcion: 'Trabajaste tu primer tema.',
    icono: '🌱',
    condicion: (d) => d.temas >= 1,
  },
  {
    id: 'explorador',
    nombre: 'Explorador',
    descripcion: 'Trabajaste 5 temas distintos.',
    icono: '🧭',
    condicion: (d) => d.temas >= 5,
  },
  {
    id: 'conquistador',
    nombre: 'Conquistador',
    descripcion: 'Trabajaste 10 temas distintos.',
    icono: '🏔️',
    condicion: (d) => d.temas >= 10,
  },
  {
    id: 'maestro',
    nombre: 'Maestro',
    descripcion: 'Trabajaste 25 temas distintos.',
    icono: '🏆',
    condicion: (d) => d.temas >= 25,
  },
  {
    id: 'ortografo',
    nombre: 'Ortografía en forma',
    descripcion: 'Practicaste dictado y no tienes errores pendientes.',
    icono: '✍️',
    condicion: (d) => d.temas >= 1 && d.erroresDictado === 0,
  },
  {
    id: 'escritor',
    nombre: 'Escritor',
    descripcion: 'Guardaste un borrador en el taller.',
    icono: '📝',
    condicion: (d) => d.hayBorrador,
  },
];

interface Datos {
  temas: number;
  erroresDictado: number;
  hayBorrador: boolean;
}

export default function Logros() {
  const [datos, setDatos] = useState<Datos | null>(null);

  useEffect(() => {
    void import('@/lib/progress')
      .then(({ cargarProgreso }) => {
        const p = cargarProgreso();
        let hayBorrador = false;
        try {
          for (let i = 0; i < localStorage.length; i++) {
            const clave = localStorage.key(i);
            if (clave && clave.startsWith('letralab:borrador:')) {
              hayBorrador = true;
              break;
            }
          }
        } catch {
          /* sin almacenamiento */
        }
        setDatos({
          temas: Object.keys(p.progresos).length,
          erroresDictado: Object.values(p.errores).filter((e) =>
            e.actividadId.startsWith('dictado:'),
          ).length,
          hayBorrador,
        });
      })
      .catch(() => setDatos({ temas: 0, erroresDictado: 0, hayBorrador: false }));
  }, []);

  if (!datos) return null;

  const desbloqueados = LOGROS.filter((l) => l.condicion(datos)).length;

  return (
    <section className="rounded-2xl border border-ink-100 bg-white p-5 dark:border-ink-800 dark:bg-ink-800">
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-lg font-semibold text-jade-800 dark:text-jade-300">
          Tus logros
        </h2>
        <span className="text-sm text-ink-500 dark:text-ink-300">
          {desbloqueados}/{LOGROS.length}
        </span>
      </div>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {LOGROS.map((l) => {
          const ok = l.condicion(datos);
          return (
            <li
              key={l.id}
              className={`flex items-start gap-3 rounded-xl border p-4 ${
                ok
                  ? 'border-jade-300 bg-jade-50 dark:border-jade-700 dark:bg-jade-900/30'
                  : 'border-ink-100 opacity-60 dark:border-ink-700'
              }`}
            >
              <span aria-hidden="true" className="text-2xl">
                {ok ? l.icono : '🔒'}
              </span>
              <span>
                <span className="block font-semibold text-ink-800 dark:text-arena-100">
                  {l.nombre}
                </span>
                <span className="mt-0.5 block text-xs text-ink-500 dark:text-ink-300">
                  {l.descripcion}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-xs text-ink-500 dark:text-ink-300">
        Sin rankings ni presión: los logros son solo para celebrar tu propio avance.
      </p>
    </section>
  );
}
