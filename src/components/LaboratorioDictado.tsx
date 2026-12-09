import { useEffect, useMemo, useState } from 'react';

export interface Dictado {
  id: string;
  texto: string;
  nivel: number;
}

interface ErrorBanco {
  actividadId: string;
  vecesFallado: number;
  proximaRevision: string;
}

function normalizarDictado(texto: string): string {
  return texto.trim().replace(/\s+/g, ' ').toLowerCase();
}

export default function LaboratorioDictado({ dictados }: { dictados: Dictado[] }) {
  const [nivel, setNivel] = useState<number | 'todos'>('todos');
  const [velocidad, setVelocidad] = useState(0.9);
  const [respuestas, setRespuestas] = useState<Record<string, string>>({});
  const [resultados, setResultados] = useState<Record<string, boolean>>({});
  const [errores, setErrores] = useState<ErrorBanco[]>([]);
  const [soportado, setSoportado] = useState(true);

  useEffect(() => {
    setSoportado(typeof window !== 'undefined' && 'speechSynthesis' in window);
    cargarErrores();
  }, []);

  function cargarErrores() {
    void import('@/lib/progress')
      .then(({ cargarProgreso }) => {
        const p = cargarProgreso();
        const lista = Object.values(p.errores)
          .filter((e) => e.actividadId.startsWith('dictado:'))
          .map((e) => ({
            actividadId: e.actividadId,
            vecesFallado: e.vecesFallado,
            proximaRevision: e.proximaRevision,
          }));
        setErrores(lista);
      })
      .catch(() => {});
  }

  function escuchar(texto: string) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texto);
    u.lang = 'es-EC';
    u.rate = velocidad;
    window.speechSynthesis.speak(u);
  }

  function comprobar(dictado: Dictado) {
    const ok = normalizarDictado(respuestas[dictado.id] ?? '') === normalizarDictado(dictado.texto);
    setResultados((prev) => ({ ...prev, [dictado.id]: ok }));
    void import('@/lib/progress')
      .then(({ cargarProgreso, guardarProgreso, registrarFallo }) => {
        let p = cargarProgreso();
        if (!ok)
          p = registrarFallo(p, {
            actividadId: `dictado:${dictado.id}`,
            temaId: 'dictado',
            eje: 'ORT',
          });
        guardarProgreso(p);
        cargarErrores();
      })
      .catch(() => {});
  }

  const visibles = useMemo(
    () => dictados.filter((d) => nivel === 'todos' || d.nivel === nivel),
    [dictados, nivel],
  );

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm font-medium">Nivel:</span>
        {(['todos', 1, 2, 3] as const).map((n) => (
          <button
            key={String(n)}
            type="button"
            onClick={() => setNivel(n)}
            aria-pressed={nivel === n}
            className={`rounded-full border px-3 py-1 text-sm ${
              nivel === n
                ? 'border-jade-600 bg-jade-600 text-white'
                : 'border-ink-200 bg-white dark:border-ink-700 dark:bg-ink-800'
            }`}
          >
            {n === 'todos' ? 'Todos' : `Nivel ${n}`}
          </button>
        ))}
        <label className="ml-auto flex items-center gap-2 text-sm">
          Velocidad
          <input
            type="range"
            min={0.6}
            max={1.3}
            step={0.1}
            value={velocidad}
            onChange={(e) => setVelocidad(Number(e.target.value))}
            className="accent-jade-600"
          />
        </label>
      </div>

      {!soportado ? (
        <p className="rounded-xl bg-arena-100 p-3 text-sm dark:bg-ink-800">
          Tu navegador no permite la lectura en voz alta. Puedes pedirle a alguien que te dicte el
          texto.
        </p>
      ) : null}

      <ul className="grid gap-4">
        {visibles.map((d) => {
          const resultado = resultados[d.id];
          return (
            <li
              key={d.id}
              className="rounded-2xl border border-ink-100 bg-white p-4 dark:border-ink-800 dark:bg-ink-800"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs text-ink-500 dark:text-ink-300">Nivel {d.nivel}</span>
                <button
                  type="button"
                  onClick={() => escuchar(d.texto)}
                  className="rounded-full border border-jade-300 px-3 py-1.5 text-sm font-semibold text-jade-800 hover:bg-jade-50 dark:border-jade-700 dark:text-jade-200"
                >
                  🔊 Escuchar
                </button>
              </div>
              <label className="sr-only" htmlFor={`d-${d.id}`}>
                Escribe lo que escuchas
              </label>
              <input
                id={`d-${d.id}`}
                type="text"
                value={respuestas[d.id] ?? ''}
                onChange={(e) => setRespuestas((prev) => ({ ...prev, [d.id]: e.target.value }))}
                placeholder="Escribe lo que escuchas…"
                className="mt-3 w-full rounded-lg border border-ink-200 bg-white px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
              />
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => comprobar(d)}
                  className="rounded-full bg-jade-600 px-4 py-2 text-sm font-semibold text-white hover:bg-jade-700"
                >
                  Comprobar
                </button>
              </div>
              {resultado !== undefined ? (
                <p
                  role="status"
                  aria-live="polite"
                  className={`mt-3 rounded-lg p-3 text-sm ${
                    resultado
                      ? 'bg-jade-50 text-jade-900 dark:bg-jade-900/40 dark:text-jade-100'
                      : 'bg-coral-50 text-coral-900 dark:bg-coral-900/40 dark:text-coral-100'
                  }`}
                >
                  {resultado ? (
                    '✓ ¡Perfecto!'
                  ) : (
                    <>
                      ✗ Revisa. El texto correcto es: <strong>«{d.texto}»</strong>
                    </>
                  )}
                </p>
              ) : null}
            </li>
          );
        })}
      </ul>

      <section className="rounded-2xl bg-arena-100 p-4 dark:bg-ink-800">
        <h3 className="font-serif font-semibold text-jade-800 dark:text-jade-300">
          Mi banco de errores ({errores.length})
        </h3>
        {errores.length === 0 ? (
          <p className="mt-2 text-sm text-ink-600 dark:text-ink-300">
            Aún no tienes errores registrados. ¡Sigue practicando!
          </p>
        ) : (
          <ul className="mt-2 space-y-1 text-sm text-ink-700 dark:text-ink-200">
            {errores.map((e) => (
              <li key={e.actividadId}>
                {e.actividadId.replace('dictado:', '')} · fallado {e.vecesFallado}{' '}
                {e.vecesFallado === 1 ? 'vez' : 'veces'} · repaso:{' '}
                {new Date(e.proximaRevision).toLocaleDateString('es-EC')}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
