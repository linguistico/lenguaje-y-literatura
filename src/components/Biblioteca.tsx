import { useMemo, useState } from 'react';

export interface LecturaVista {
  id: string;
  titulo: string;
  autor: string;
  epoca: string;
  genero: string;
  estadoDerechos: string;
  url: string;
}

function normalizar(t: string) {
  return t
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export default function Biblioteca({ lecturas }: { lecturas: LecturaVista[] }) {
  const [consulta, setConsulta] = useState('');
  const [genero, setGenero] = useState<'todos' | string>('todos');

  const generos = useMemo(() => [...new Set(lecturas.map((l) => l.genero))], [lecturas]);

  const filtradas = useMemo(
    () =>
      lecturas.filter((l) => {
        const porGenero = genero === 'todos' || l.genero === genero;
        const q = normalizar(consulta);
        const coincide =
          q.length === 0 || normalizar(l.titulo).includes(q) || normalizar(l.autor).includes(q);
        return porGenero && coincide;
      }),
    [lecturas, consulta, genero],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        <input
          type="search"
          value={consulta}
          onChange={(e) => setConsulta(e.target.value)}
          placeholder="Buscar por título o autor…"
          aria-label="Buscar lectura"
          className="w-full rounded-full border border-ink-200 bg-white px-5 py-3 shadow-sm sm:flex-1 dark:border-ink-700 dark:bg-ink-800"
        />
        <select
          value={genero}
          onChange={(e) => setGenero(e.target.value)}
          aria-label="Filtrar por género"
          className="rounded-full border border-ink-200 bg-white px-4 py-3 dark:border-ink-700 dark:bg-ink-800"
        >
          <option value="todos">Todos los géneros</option>
          {generos.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtradas.map((l) => (
          <li key={l.id}>
            <a
              href={l.url}
              className="flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-jade-300 hover:shadow-md dark:border-ink-800 dark:bg-ink-800"
            >
              <span className="font-serif text-lg leading-snug font-semibold text-ink-800 dark:text-arena-100">
                {l.titulo}
              </span>
              <span className="mt-1 text-sm text-ink-500 dark:text-ink-300">{l.autor}</span>
              <span className="mt-auto pt-4 text-xs text-ink-500 dark:text-ink-300">
                {l.genero} · {l.epoca}
              </span>
              <span
                className={`mt-2 w-fit rounded-full px-2 py-0.5 text-xs ${
                  l.estadoDerechos === 'publico'
                    ? 'bg-jade-100 text-jade-800 dark:bg-jade-900/40 dark:text-jade-200'
                    : 'bg-arena-200 text-arena-900 dark:bg-arena-900/40 dark:text-arena-200'
                }`}
              >
                {l.estadoDerechos === 'publico' ? 'Dominio público' : 'Con derechos'}
              </span>
            </a>
          </li>
        ))}
      </ul>

      {filtradas.length === 0 ? (
        <p className="mt-4 text-sm text-ink-500 dark:text-ink-300">
          No encontramos lecturas con esa búsqueda.
        </p>
      ) : null}
    </div>
  );
}
