import { useMemo, useState } from 'react';

export interface ItemTema {
  titulo: string;
  url: string;
  eje: string;
  ejeNombre: string;
  dificultad: number;
  tiempoMin: number;
}

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/** Coincidencia por subcadena o por subsecuencia de caracteres (tolera errores leves). */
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

export default function BuscadorTemas({ items }: { items: ItemTema[] }) {
  const [consulta, setConsulta] = useState('');

  const filtrados = useMemo(
    () =>
      items.filter((item) => coincide(item.titulo, consulta) || coincide(item.ejeNombre, consulta)),
    [items, consulta],
  );

  return (
    <div>
      <label className="sr-only" htmlFor="buscador">
        Buscar temas
      </label>
      <input
        id="buscador"
        type="search"
        value={consulta}
        onChange={(e) => setConsulta(e.target.value)}
        placeholder="Buscar tema…"
        className="w-full rounded-full border border-ink-200 bg-white px-4 py-3 shadow-sm dark:border-ink-700 dark:bg-ink-800"
      />

      <p className="mt-3 text-sm text-ink-500 dark:text-ink-300" aria-live="polite">
        {filtrados.length} {filtrados.length === 1 ? 'tema' : 'temas'}
      </p>

      <ul className="mt-3 grid gap-3">
        {filtrados.map((item) => (
          <li key={item.url}>
            <a
              href={item.url}
              className="flex items-center justify-between gap-4 rounded-xl border border-ink-100 bg-white p-4 transition hover:border-jade-300 hover:shadow-sm dark:border-ink-800 dark:bg-ink-800"
            >
              <span>
                <span className="block font-medium text-ink-800 dark:text-arena-100">
                  {item.titulo}
                </span>
                <span className="text-xs text-ink-500 dark:text-ink-300">
                  {item.ejeNombre} · {item.tiempoMin} min · dificultad {item.dificultad}/3
                </span>
              </span>
              <span aria-hidden="true" className="text-jade-600 dark:text-jade-300">
                →
              </span>
            </a>
          </li>
        ))}
      </ul>

      {filtrados.length === 0 ? (
        <p className="mt-3 text-sm text-ink-500 dark:text-ink-300">
          No encontramos temas con esa búsqueda.
        </p>
      ) : null}
    </div>
  );
}
