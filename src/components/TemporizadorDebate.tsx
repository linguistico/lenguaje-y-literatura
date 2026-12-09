import { useEffect, useMemo, useRef, useState } from 'react';

interface Fase {
  nombre: string;
  minutos: number;
}

const FASES_INICIALES: Fase[] = [
  { nombre: 'A favor · apertura', minutos: 6 },
  { nombre: 'En contra · apertura', minutos: 6 },
  { nombre: 'A favor · refutación', minutos: 4 },
  { nombre: 'En contra · refutación', minutos: 4 },
  { nombre: 'A favor · conclusión', minutos: 3 },
  { nombre: 'En contra · conclusión', minutos: 3 },
];

/** Simulador de tiempos para un debate tipo Karl Popper. */
export default function TemporizadorDebate() {
  const [fases, setFases] = useState<Fase[]>(FASES_INICIALES);
  const [indice, setIndice] = useState(0);
  const [restante, setRestante] = useState(FASES_INICIALES[0]!.minutos * 60);
  const [corriendo, setCorriendo] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const fase = fases[indice]!;

  useEffect(() => {
    if (!corriendo) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(() => {
      setRestante((r) => {
        if (r <= 1) {
          setCorriendo(false);
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [corriendo]);

  function irA(i: number) {
    setIndice(i);
    setRestante(fases[i]!.minutos * 60);
    setCorriendo(false);
  }

  function actualizarMinutos(i: number, minutos: number) {
    setFases((prev) => prev.map((f, j) => (j === i ? { ...f, minutos } : f)));
    if (i === indice) setRestante(minutos * 60);
  }

  const formato = useMemo(() => {
    const m = Math.floor(restante / 60);
    const s = restante % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }, [restante]);

  const progreso = fase.minutos * 60 > 0 ? 1 - restante / (fase.minutos * 60) : 0;

  return (
    <div className="grid gap-5">
      <div className="rounded-2xl border border-ink-100 bg-white p-6 text-center dark:border-ink-800 dark:bg-ink-800">
        <p className="text-sm font-semibold tracking-wide text-coral-600 uppercase dark:text-coral-400">
          Turno actual
        </p>
        <p className="mt-1 font-serif text-lg font-semibold text-jade-800 dark:text-jade-300">
          {fase.nombre}
        </p>
        <p className="mt-2 font-mono text-5xl font-bold tabular-nums text-ink-800 dark:text-arena-100">
          {formato}
        </p>
        <div className="mx-auto mt-3 h-2 max-w-md overflow-hidden rounded-full bg-ink-100 dark:bg-ink-700">
          <div
            className={`h-full transition-[width] ${restante === 0 ? 'bg-coral-500' : 'bg-jade-500'}`}
            style={{ width: `${Math.round(progreso * 100)}%` }}
          />
        </div>
        {restante === 0 ? (
          <p className="mt-3 text-sm font-semibold text-coral-700 dark:text-coral-300">
            ⏰ ¡Tiempo agotado!
          </p>
        ) : null}
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setCorriendo((c) => !c)}
            className="rounded-full bg-jade-600 px-5 py-2.5 font-semibold text-white hover:bg-jade-700"
          >
            {corriendo ? '⏸ Pausar' : '▶ Iniciar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setCorriendo(false);
              setRestante(fase.minutos * 60);
            }}
            className="rounded-full border border-ink-200 px-5 py-2.5 font-semibold dark:border-ink-600"
          >
            Reiniciar turno
          </button>
          <button
            type="button"
            onClick={() => irA(Math.min(indice + 1, fases.length - 1))}
            disabled={indice === fases.length - 1}
            className="rounded-full border border-ink-200 px-5 py-2.5 font-semibold disabled:opacity-40 dark:border-ink-600"
          >
            Siguiente →
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-ink-100 bg-white p-4 dark:border-ink-800 dark:bg-ink-800">
        <p className="mb-2 text-sm font-medium">Orden del debate (tiempos orientativos)</p>
        <ol className="grid gap-2">
          {fases.map((f, i) => (
            <li
              key={f.nombre}
              className={`flex items-center gap-3 rounded-lg border px-3 py-2 text-sm ${
                i === indice
                  ? 'border-jade-400 bg-jade-50 dark:bg-jade-900/30'
                  : 'border-ink-100 dark:border-ink-700'
              }`}
            >
              <button type="button" onClick={() => irA(i)} className="flex-1 text-left font-medium">
                {i + 1}. {f.nombre}
              </button>
              <label className="flex items-center gap-1 text-xs text-ink-500 dark:text-ink-300">
                <input
                  type="number"
                  min={1}
                  max={15}
                  value={f.minutos}
                  onChange={(e) => actualizarMinutos(i, Math.max(1, Number(e.target.value)))}
                  className="w-14 rounded border border-ink-200 px-2 py-1 dark:border-ink-700 dark:bg-ink-900"
                />
                min
              </label>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-xs text-ink-500 dark:text-ink-300">
          Los tiempos son orientativos: ajústalos según las reglas de tu torneo o tu clase.
        </p>
      </div>
    </div>
  );
}
