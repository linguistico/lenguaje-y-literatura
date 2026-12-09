import { useMemo, useState } from 'react';

export interface PreguntaBanco {
  id: string;
  eje: string;
  dificultad: number;
  tipo: string;
  enunciado: string;
  opciones: string[];
  correcta: string;
  retroalimentacion: string;
}

interface Props {
  preguntas: PreguntaBanco[];
  ejes: Record<string, string>;
}

function mezclar<T>(lista: T[]): T[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j]!, copia[i]!];
  }
  return copia;
}

export default function Simulacro({ preguntas, ejes }: Props) {
  const [cantidad, setCantidad] = useState(5);
  const [eje, setEje] = useState<'todos' | string>('todos');
  const [fase, setFase] = useState<'config' | 'examen' | 'resultado'>('config');
  const [seleccion, setSeleccion] = useState<PreguntaBanco[]>([]);
  const [respuestas, setRespuestas] = useState<Record<string, string>>({});

  const ejesDisponibles = useMemo(() => [...new Set(preguntas.map((p) => p.eje))], [preguntas]);

  function empezar() {
    const filtradas = eje === 'todos' ? preguntas : preguntas.filter((p) => p.eje === eje);
    setSeleccion(mezclar(filtradas).slice(0, cantidad));
    setRespuestas({});
    setFase('examen');
  }

  const puntaje = useMemo(
    () => seleccion.filter((p) => respuestas[p.id] === p.correcta).length,
    [seleccion, respuestas],
  );

  function corregir() {
    setFase('resultado');
    void import('@/lib/progress')
      .then(({ cargarProgreso, guardarProgreso, registrarFallo }) => {
        let p = cargarProgreso();
        for (const q of seleccion) {
          if (respuestas[q.id] !== q.correcta) {
            p = registrarFallo(p, {
              actividadId: `simulacro:${q.id}`,
              temaId: 'simulacro',
              eje: q.eje,
            });
          }
        }
        guardarProgreso(p);
      })
      .catch(() => {});
  }

  if (fase === 'config') {
    return (
      <div className="rounded-2xl border border-ink-100 bg-white p-6 dark:border-ink-800 dark:bg-ink-800">
        <h2 className="font-serif text-xl font-semibold text-jade-800 dark:text-jade-300">
          Configura tu simulacro
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="text-sm">
            <span className="block font-medium">Número de preguntas</span>
            <select
              value={cantidad}
              onChange={(e) => setCantidad(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-ink-200 bg-white px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
            >
              {[5, 10, 20, 40, 100].map((n) => (
                <option key={n} value={n}>
                  {n} preguntas
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm">
            <span className="block font-medium">Eje temático</span>
            <select
              value={eje}
              onChange={(e) => setEje(e.target.value)}
              className="mt-1 w-full rounded-lg border border-ink-200 bg-white px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
            >
              <option value="todos">Todos los ejes</option>
              {ejesDisponibles.map((e) => (
                <option key={e} value={e}>
                  {ejes[e] ?? e}
                </option>
              ))}
            </select>
          </label>
        </div>
        <button
          type="button"
          onClick={empezar}
          className="mt-5 rounded-full bg-jade-600 px-5 py-2.5 font-semibold text-white hover:bg-jade-700"
        >
          Empezar simulacro
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="hidden print:mb-4 print:block">
        <h1 className="font-serif text-2xl font-bold">LetraLab · Hoja de práctica</h1>
        <p className="text-sm">Nombre: ______________________________ Fecha: ____________</p>
      </div>

      {fase === 'resultado' ? (
        <div className="mb-5 rounded-2xl bg-jade-50 p-5 text-center dark:bg-ink-800">
          <p className="text-sm text-ink-600 dark:text-ink-300">Resultado</p>
          <p className="font-serif text-4xl font-bold text-jade-800 dark:text-jade-300">
            {puntaje} / {seleccion.length}
          </p>
          <p className="mt-1 text-sm text-ink-600 dark:text-ink-300">
            {puntaje === seleccion.length
              ? '¡Excelente! Dominas estos temas.'
              : 'Revisa las explicaciones de abajo y vuelve a intentarlo.'}
          </p>
        </div>
      ) : null}

      <ol className="grid gap-4">
        {seleccion.map((p, i) => {
          const elegida = respuestas[p.id];
          const enResultado = fase === 'resultado';
          return (
            <li
              key={p.id}
              className="rounded-2xl border border-ink-100 bg-white p-5 break-inside-avoid dark:border-ink-800 dark:bg-ink-800"
            >
              <p className="font-medium text-ink-800 dark:text-arena-100">
                {i + 1}. {p.enunciado}
              </p>
              <fieldset className="mt-3 space-y-2">
                <legend className="sr-only">{p.enunciado}</legend>
                {p.opciones.map((op, idx) => {
                  const esCorrecta = op === p.correcta;
                  const marcada = elegida === op;
                  let clase = 'border-ink-100 dark:border-ink-700';
                  if (enResultado && esCorrecta)
                    clase = 'border-jade-500 bg-jade-50 dark:bg-jade-900/30';
                  else if (enResultado && marcada)
                    clase = 'border-coral-500 bg-coral-50 dark:bg-coral-900/30';
                  return (
                    <label
                      key={op}
                      className={`flex items-center gap-3 rounded-lg border px-3 py-2 ${clase}`}
                    >
                      <input
                        type="radio"
                        name={`s-${p.id}`}
                        value={op}
                        disabled={enResultado}
                        checked={marcada ?? false}
                        onChange={() => setRespuestas((prev) => ({ ...prev, [p.id]: op }))}
                        className="size-4 accent-jade-600"
                      />
                      <span>
                        {String.fromCharCode(97 + idx)}) {op}
                      </span>
                    </label>
                  );
                })}
              </fieldset>
              {enResultado ? (
                <p className="mt-3 rounded-lg bg-ink-50 p-3 text-sm text-ink-700 dark:bg-ink-900/40 dark:text-ink-200">
                  {elegida === p.correcta
                    ? '✓ Correcto. '
                    : `✗ Respuesta correcta: ${p.correcta}. `}
                  {p.retroalimentacion}
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>

      <div className="mt-6 flex flex-wrap gap-3 print:hidden">
        {fase === 'examen' ? (
          <button
            type="button"
            onClick={corregir}
            className="rounded-full bg-jade-600 px-5 py-2.5 font-semibold text-white hover:bg-jade-700"
          >
            Corregir
          </button>
        ) : null}
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-full border border-ink-200 px-5 py-2.5 font-semibold dark:border-ink-600"
        >
          🖨 Imprimir / Guardar PDF
        </button>
        <button
          type="button"
          onClick={() => setFase('config')}
          className="rounded-full border border-ink-200 px-5 py-2.5 font-semibold dark:border-ink-600"
        >
          Nuevo simulacro
        </button>
      </div>
    </div>
  );
}
