import { useEffect, useRef, useState, type ChangeEvent } from 'react';

interface ProgresoVista {
  temaId: string;
  estado: string;
  porcentaje: number;
  ultimaVisita: string;
}

interface ErrorVista {
  actividadId: string;
  vecesFallado: number;
  proximaRevision: string;
}

export default function PanelProgreso() {
  const [progresos, setProgresos] = useState<ProgresoVista[]>([]);
  const [errores, setErrores] = useState<ErrorVista[]>([]);
  const [mensaje, setMensaje] = useState('');
  const archivoRef = useRef<HTMLInputElement>(null);

  function refrescar() {
    void import('@/lib/progress')
      .then(({ cargarProgreso }) => {
        const p = cargarProgreso();
        setProgresos(
          Object.values(p.progresos).map((x) => ({
            temaId: x.temaId,
            estado: x.estado,
            porcentaje: x.porcentaje,
            ultimaVisita: x.ultimaVisita,
          })),
        );
        setErrores(
          Object.values(p.errores).map((e) => ({
            actividadId: e.actividadId,
            vecesFallado: e.vecesFallado,
            proximaRevision: e.proximaRevision,
          })),
        );
      })
      .catch(() => {});
  }

  useEffect(() => {
    refrescar();
  }, []);

  function exportar() {
    void import('@/lib/progress').then(({ cargarProgreso, exportarProgreso }) => {
      const json = exportarProgreso(cargarProgreso());
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `letralab-progreso-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  function importar(e: ChangeEvent<HTMLInputElement>) {
    const archivo = e.target.files?.[0];
    if (!archivo) return;
    const lector = new FileReader();
    lector.onload = () => {
      void import('@/lib/progress')
        .then(({ importarProgreso, guardarProgreso }) => {
          const p = importarProgreso(String(lector.result));
          guardarProgreso(p);
          refrescar();
          setMensaje('✓ Progreso importado.');
        })
        .catch(() => setMensaje('✗ El archivo no es válido.'));
    };
    lector.readAsText(archivo);
  }

  function borrar() {
    if (
      !window.confirm(
        '¿Borrar todo tu progreso de este dispositivo? Esta acción no se puede deshacer.',
      )
    ) {
      return;
    }
    void import('@/lib/progress').then(({ borrarProgreso }) => {
      borrarProgreso();
      refrescar();
      setMensaje('Progreso borrado.');
    });
  }

  const completados = progresos.filter(
    (p) => p.estado === 'completado' || p.estado === 'dominado',
  ).length;

  return (
    <div className="grid gap-6">
      <dl className="grid grid-cols-3 gap-3 text-center">
        <div className="rounded-xl bg-jade-50 px-3 py-4 dark:bg-ink-800">
          <dt className="text-xs text-ink-500 dark:text-ink-300">Temas trabajados</dt>
          <dd className="font-serif text-2xl font-bold text-jade-800 dark:text-jade-300">
            {progresos.length}
          </dd>
        </div>
        <div className="rounded-xl bg-arena-100 px-3 py-4 dark:bg-ink-800">
          <dt className="text-xs text-ink-500 dark:text-ink-300">Completados</dt>
          <dd className="font-serif text-2xl font-bold text-arena-900 dark:text-arena-200">
            {completados}
          </dd>
        </div>
        <div className="rounded-xl bg-coral-50 px-3 py-4 dark:bg-ink-800">
          <dt className="text-xs text-ink-500 dark:text-ink-300">Errores por repasar</dt>
          <dd className="font-serif text-2xl font-bold text-coral-700 dark:text-coral-300">
            {errores.length}
          </dd>
        </div>
      </dl>

      <section>
        <h2 className="font-serif text-lg font-semibold text-jade-800 dark:text-jade-300">
          Tus temas
        </h2>
        {progresos.length === 0 ? (
          <p className="mt-2 text-sm text-ink-500 dark:text-ink-300">
            Aún no has trabajado ningún tema. ¡Empieza por tu curso!
          </p>
        ) : (
          <ul className="mt-3 grid gap-2">
            {progresos.map((p) => (
              <li
                key={p.temaId}
                className="flex items-center justify-between rounded-xl border border-ink-100 bg-white px-4 py-3 text-sm dark:border-ink-800 dark:bg-ink-800"
              >
                <span>{p.temaId}</span>
                <span className="text-ink-500 dark:text-ink-300">
                  {p.estado} · {p.porcentaje}%
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {errores.length > 0 ? (
        <section>
          <h2 className="font-serif text-lg font-semibold text-jade-800 dark:text-jade-300">
            Repaso espaciado
          </h2>
          <ul className="mt-3 grid gap-2 text-sm">
            {errores.map((e) => (
              <li
                key={e.actividadId}
                className="flex items-center justify-between rounded-xl border border-ink-100 bg-white px-4 py-3 dark:border-ink-800 dark:bg-ink-800"
              >
                <span>{e.actividadId}</span>
                <span className="text-ink-500 dark:text-ink-300">
                  {e.vecesFallado} {e.vecesFallado === 1 ? 'fallo' : 'fallos'} ·{' '}
                  {new Date(e.proximaRevision).toLocaleDateString('es-EC')}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="rounded-2xl border border-ink-100 bg-white p-4 dark:border-ink-800 dark:bg-ink-800">
        <h2 className="font-serif text-lg font-semibold text-jade-800 dark:text-jade-300">
          Tus datos
        </h2>
        <p className="mt-1 text-sm text-ink-600 dark:text-ink-300">
          Todo se guarda solo en este dispositivo. Puedes llevarlo a otro o borrarlo.
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={exportar}
            className="rounded-full bg-jade-600 px-4 py-2 text-sm font-semibold text-white hover:bg-jade-700"
          >
            Exportar progreso
          </button>
          <button
            type="button"
            onClick={() => archivoRef.current?.click()}
            className="rounded-full border border-ink-200 px-4 py-2 text-sm font-semibold dark:border-ink-600"
          >
            Importar progreso
          </button>
          <input
            ref={archivoRef}
            type="file"
            accept="application/json"
            onChange={importar}
            className="hidden"
          />
          <button
            type="button"
            onClick={borrar}
            className="rounded-full border border-coral-300 px-4 py-2 text-sm font-semibold text-coral-700 dark:border-coral-800 dark:text-coral-300"
          >
            Borrar todo
          </button>
        </div>
        {mensaje ? <p className="mt-3 text-sm text-ink-600 dark:text-ink-300">{mensaje}</p> : null}
      </section>
    </div>
  );
}
