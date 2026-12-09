import { useEffect, useMemo, useState } from 'react';

export interface FichaMapa {
  id: string;
  titulo: string;
  url: string;
  eje: string;
  ejeNombre: string;
  dificultad: number;
  tiempoMin: number;
  disponible: boolean;
}

interface Props {
  fichas: FichaMapa[];
}

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function coincide(texto: string, consulta: string): boolean {
  const t = normalizar(texto);
  const q = normalizar(consulta);
  if (q.length === 0) return true;
  if (t.includes(q)) return true;
  let i = 0;
  for (const letra of t) {
    if (letra === q[i]) i++;
    if (i === q.length) return true;
  }
  return false;
}

const COLORES: Record<string, string> = {
  jade: 'bg-jade-100 text-jade-800 dark:bg-jade-900/40 dark:text-jade-200',
  coral: 'bg-coral-100 text-coral-800 dark:bg-coral-900/40 dark:text-coral-200',
  arena: 'bg-arena-200 text-arena-900 dark:bg-arena-900/40 dark:text-arena-200',
};

const EJE_COLOR: Record<string, string> = {
  GRA: 'jade',
  ORT: 'coral',
  LEX: 'arena',
  LEC: 'jade',
  ESC: 'coral',
  TIP: 'arena',
  LIT: 'coral',
  ORA: 'jade',
  SOC: 'jade',
  DIG: 'coral',
  CIT: 'arena',
  TRA: 'jade',
};

function Puntitos({ nivel }: { nivel: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`Dificultad ${nivel} de 3`}>
      {[1, 2, 3].map((n) => (
        <span
          key={n}
          className={`size-1.5 rounded-full ${n <= nivel ? 'bg-coral-500' : 'bg-ink-200 dark:bg-ink-600'}`}
        />
      ))}
    </span>
  );
}

export default function MapaTemas({ fichas }: Props) {
  const [consulta, setConsulta] = useState('');
  const [ejesActivos, setEjesActivos] = useState<string[]>([]);
  const [completados, setCompletados] = useState<Record<string, string>>({});

  useEffect(() => {
    void import('@/lib/progress')
      .then(({ cargarProgreso }) => {
        const p = cargarProgreso();
        const mapa: Record<string, string> = {};
        for (const [id, prog] of Object.entries(p.progresos)) mapa[id] = prog.estado;
        setCompletados(mapa);
      })
      .catch(() => {});
  }, []);

  const ejes = useMemo(() => {
    const vistos = new Map<string, { nombre: string; total: number; hechos: number }>();
    for (const f of fichas) {
      const actual = vistos.get(f.eje) ?? { nombre: f.ejeNombre, total: 0, hechos: 0 };
      actual.total++;
      if (completados[f.id] === 'completado' || completados[f.id] === 'dominado') actual.hechos++;
      vistos.set(f.eje, actual);
    }
    return [...vistos.entries()];
  }, [fichas, completados]);

  const filtradas = useMemo(
    () =>
      fichas.filter((f) => {
        const porEje = ejesActivos.length === 0 || ejesActivos.includes(f.eje);
        return porEje && (coincide(f.titulo, consulta) || coincide(f.ejeNombre, consulta));
      }),
    [fichas, consulta, ejesActivos],
  );

  function alternarEje(eje: string) {
    setEjesActivos((prev) => (prev.includes(eje) ? prev.filter((e) => e !== eje) : [...prev, eje]));
  }

  return (
    <div>
      <label className="sr-only" htmlFor="buscador">
        Buscar tema
      </label>
      <input
        id="buscador"
        type="search"
        value={consulta}
        onChange={(e) => setConsulta(e.target.value)}
        placeholder="Buscar tema… (por título o eje)"
        className="w-full rounded-full border border-ink-200 bg-white px-5 py-3 shadow-sm dark:border-ink-700 dark:bg-ink-800"
      />

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filtrar por eje">
        {ejes.map(([eje, info]) => {
          const activo = ejesActivos.includes(eje);
          return (
            <button
              key={eje}
              type="button"
              onClick={() => alternarEje(eje)}
              aria-pressed={activo}
              className={`rounded-full border px-3 py-1.5 text-sm transition ${
                activo
                  ? 'border-jade-600 bg-jade-600 text-white'
                  : 'border-ink-200 bg-white hover:border-jade-300 dark:border-ink-700 dark:bg-ink-800'
              }`}
            >
              {info.nombre}
              <span className="ml-2 text-xs opacity-70">
                {info.hechos}/{info.total}
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-sm text-ink-500 dark:text-ink-300" aria-live="polite">
        {filtradas.length} {filtradas.length === 1 ? 'tema' : 'temas'}
      </p>

      <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtradas.map((f) => {
          const hecho = completados[f.id] === 'completado' || completados[f.id] === 'dominado';
          const color = COLORES[EJE_COLOR[f.eje] ?? 'jade'] ?? COLORES['jade'];
          const contenido = (
            <>
              <div className="flex items-start justify-between gap-2">
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${color}`}>
                  {f.ejeNombre}
                </span>
                {hecho ? (
                  <span className="text-jade-600 dark:text-jade-300" aria-label="Completado">
                    ✓
                  </span>
                ) : null}
              </div>
              <span className="mt-3 block font-serif text-lg leading-snug font-semibold text-ink-800 dark:text-arena-100">
                {f.titulo}
              </span>
              <div className="mt-3 flex items-center justify-between text-xs text-ink-500 dark:text-ink-300">
                <span className="flex items-center gap-2">
                  <Puntitos nivel={f.dificultad} /> {f.tiempoMin} min
                </span>
                <span
                  className={
                    f.disponible
                      ? 'font-semibold text-jade-700 dark:text-jade-300'
                      : 'text-ink-400 dark:text-ink-500'
                  }
                >
                  {f.disponible ? 'Abrir →' : 'En preparación'}
                </span>
              </div>
            </>
          );

          return (
            <li key={f.id}>
              {f.disponible ? (
                <a
                  href={f.url}
                  className="flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-jade-300 hover:shadow-md dark:border-ink-800 dark:bg-ink-800"
                >
                  {contenido}
                </a>
              ) : (
                <div className="flex h-full flex-col rounded-2xl border border-dashed border-ink-200 bg-arena-50/50 p-4 dark:border-ink-700 dark:bg-ink-800/40">
                  {contenido}
                </div>
              )}
            </li>
          );
        })}
      </ul>

      {filtradas.length === 0 ? (
        <p className="mt-4 text-sm text-ink-500 dark:text-ink-300">
          No encontramos temas con esa búsqueda.
        </p>
      ) : null}
    </div>
  );
}
