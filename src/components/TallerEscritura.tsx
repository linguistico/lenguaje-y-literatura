import { useEffect, useState } from 'react';

export interface Plantilla {
  id: string;
  nombre: string;
  descripcion: string;
  pasos: string[];
  preguntas: string[];
}

export interface Rubrica {
  id: string;
  titulo: string;
  criterios: { nombre: string; descriptores: string[] }[];
}

interface Props {
  plantillas: Plantilla[];
  rubricas: Rubrica[];
}

export default function TallerEscritura({ plantillas, rubricas }: Props) {
  const [plantillaId, setPlantillaId] = useState(plantillas[0]?.id ?? '');
  const [rubricaId, setRubricaId] = useState(rubricas[0]?.id ?? '');
  const [borrador, setBorrador] = useState('');
  const [guardado, setGuardado] = useState(false);
  const [puntajes, setPuntajes] = useState<Record<string, number>>({});

  const plantilla = plantillas.find((p) => p.id === plantillaId);
  const rubrica = rubricas.find((r) => r.id === rubricaId);

  useEffect(() => {
    try {
      setBorrador(localStorage.getItem(`letralab:borrador:taller:${plantillaId}`) ?? '');
    } catch {
      /* sin almacenamiento */
    }
  }, [plantillaId]);

  function guardar() {
    try {
      localStorage.setItem(`letralab:borrador:taller:${plantillaId}`, borrador);
      setGuardado(true);
      setTimeout(() => setGuardado(false), 1500);
    } catch {
      /* sin almacenamiento */
    }
  }

  const total = rubrica ? rubrica.criterios.reduce((s, c) => s + (puntajes[c.nombre] ?? 0), 0) : 0;
  const maximo = rubrica ? rubrica.criterios.length * 4 : 0;

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm">
          <span className="block font-medium">Tipo de texto</span>
          <select
            value={plantillaId}
            onChange={(e) => setPlantillaId(e.target.value)}
            className="mt-1 w-full rounded-lg border border-ink-200 bg-white px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
          >
            {plantillas.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nombre}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          <span className="block font-medium">Rúbrica de autoevaluación</span>
          <select
            value={rubricaId}
            onChange={(e) => setRubricaId(e.target.value)}
            className="mt-1 w-full rounded-lg border border-ink-200 bg-white px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
          >
            {rubricas.map((r) => (
              <option key={r.id} value={r.id}>
                {r.titulo}
              </option>
            ))}
          </select>
        </label>
      </div>

      {plantilla ? (
        <section className="rounded-2xl bg-arena-100 p-4 dark:bg-ink-800">
          <h3 className="font-serif font-semibold text-jade-800 dark:text-jade-300">
            {plantilla.nombre}
          </h3>
          <p className="mt-1 text-sm text-ink-600 dark:text-ink-300">{plantilla.descripcion}</p>
          <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-ink-700 dark:text-ink-200">
            {plantilla.pasos.map((paso) => (
              <li key={paso}>{paso}</li>
            ))}
          </ol>
        </section>
      ) : null}

      <section>
        <label className="text-sm font-medium" htmlFor="borrador">
          Tu texto (se guarda en este dispositivo)
        </label>
        <textarea
          id="borrador"
          value={borrador}
          onChange={(e) => setBorrador(e.target.value)}
          rows={10}
          className="mt-1 w-full rounded-xl border border-ink-200 bg-white px-4 py-3 leading-relaxed dark:border-ink-700 dark:bg-ink-900"
          placeholder="Empieza a escribir aquí…"
        />
        <div className="mt-2 flex flex-wrap gap-3 print:hidden">
          <button
            type="button"
            onClick={guardar}
            className="rounded-full bg-jade-600 px-4 py-2 text-sm font-semibold text-white hover:bg-jade-700"
          >
            {guardado ? '✓ Guardado' : 'Guardar borrador'}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-full border border-ink-200 px-4 py-2 text-sm font-semibold dark:border-ink-600"
          >
            🖨 Imprimir / Guardar PDF
          </button>
        </div>
      </section>

      {rubrica ? (
        <section className="rounded-2xl border border-ink-100 bg-white p-4 dark:border-ink-800 dark:bg-ink-800">
          <h3 className="font-serif font-semibold text-jade-800 dark:text-jade-300">
            Autoevaluación: {rubrica.titulo}
          </h3>
          <div className="mt-3 grid gap-4">
            {rubrica.criterios.map((c) => (
              <div key={c.nombre}>
                <p className="text-sm font-medium text-ink-800 dark:text-arena-100">{c.nombre}</p>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {c.descriptores.map((desc, i) => {
                    const nivel = i + 1;
                    const activo = puntajes[c.nombre] === nivel;
                    return (
                      <button
                        key={desc}
                        type="button"
                        onClick={() => setPuntajes((prev) => ({ ...prev, [c.nombre]: nivel }))}
                        aria-pressed={activo}
                        className={`rounded-xl border p-3 text-left text-xs transition ${
                          activo
                            ? 'border-jade-500 bg-jade-50 dark:bg-jade-900/40'
                            : 'border-ink-100 hover:border-jade-300 dark:border-ink-700'
                        }`}
                      >
                        <span className="font-semibold">Nivel {nivel}. </span>
                        {desc}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-right font-serif text-lg font-bold text-jade-800 dark:text-jade-300">
            {total} / {maximo}
          </p>
        </section>
      ) : null}
    </div>
  );
}
