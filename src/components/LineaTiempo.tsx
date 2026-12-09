import { useMemo, useState } from 'react';

export interface EventoTimeline {
  id: string;
  periodo: string;
  titulo: string;
  descripcion: string;
  ambito: string;
  ambitoNombre: string;
  autores: string[];
  nota?: string | undefined;
}

const COLORES: Record<string, string> = {
  universal: 'bg-coral-500',
  latinoamerica: 'bg-arena-500',
  ecuador: 'bg-jade-500',
  manabi: 'bg-jade-700',
};

export default function LineaTiempo({ eventos }: { eventos: EventoTimeline[] }) {
  const [ambito, setAmbito] = useState<'todos' | string>('todos');

  const ambitos = useMemo(() => {
    const mapa = new Map<string, string>();
    for (const e of eventos) mapa.set(e.ambito, e.ambitoNombre);
    return [...mapa.entries()];
  }, [eventos]);

  const filtrados = useMemo(
    () => eventos.filter((e) => ambito === 'todos' || e.ambito === ambito),
    [eventos, ambito],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por ámbito">
        <button
          type="button"
          onClick={() => setAmbito('todos')}
          aria-pressed={ambito === 'todos'}
          className={`rounded-full border px-3 py-1.5 text-sm ${
            ambito === 'todos'
              ? 'border-jade-600 bg-jade-600 text-white'
              : 'border-ink-200 bg-white dark:border-ink-700 dark:bg-ink-800'
          }`}
        >
          Todos
        </button>
        {ambitos.map(([id, nombre]) => (
          <button
            key={id}
            type="button"
            onClick={() => setAmbito(id)}
            aria-pressed={ambito === id}
            className={`rounded-full border px-3 py-1.5 text-sm ${
              ambito === id
                ? 'border-jade-600 bg-jade-600 text-white'
                : 'border-ink-200 bg-white dark:border-ink-700 dark:bg-ink-800'
            }`}
          >
            {nombre}
          </button>
        ))}
      </div>

      <ol className="relative mt-6 space-y-6 border-l-2 border-ink-100 pl-6 dark:border-ink-700">
        {filtrados.map((e) => (
          <li key={e.id} className="relative">
            <span
              className={`absolute top-1.5 -left-[31px] size-3.5 rounded-full ring-4 ring-arena-50 dark:ring-ink-900 ${COLORES[e.ambito] ?? 'bg-jade-500'}`}
            />
            <p className="text-xs font-semibold tracking-wide text-ink-500 uppercase dark:text-ink-300">
              {e.periodo} · {e.ambitoNombre}
            </p>
            <h3 className="mt-0.5 font-serif text-lg font-semibold text-jade-800 dark:text-jade-300">
              {e.titulo}
            </h3>
            <p className="mt-1 text-sm text-ink-600 dark:text-ink-300">{e.descripcion}</p>
            {e.autores.length > 0 ? (
              <p className="mt-2 flex flex-wrap gap-2">
                {e.autores.map((a) => (
                  <span
                    key={a}
                    className="rounded-full bg-arena-100 px-2 py-0.5 text-xs text-arena-900 dark:bg-ink-800 dark:text-arena-200"
                  >
                    {a}
                  </span>
                ))}
              </p>
            ) : null}
            {e.nota ? (
              <p className="mt-2 text-xs text-coral-700 italic dark:text-coral-300">⚠︎ {e.nota}</p>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
