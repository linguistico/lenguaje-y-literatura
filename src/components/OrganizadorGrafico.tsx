import { useEffect, useState } from 'react';

type Tipo = 'esquema' | 'mapa' | 'cuadro' | 'resumen';

const TIPOS: { id: Tipo; nombre: string }[] = [
  { id: 'esquema', nombre: 'Esquema' },
  { id: 'mapa', nombre: 'Mapa conceptual' },
  { id: 'cuadro', nombre: 'Cuadro comparativo' },
  { id: 'resumen', nombre: 'Resumen' },
];

const CLAVE = 'letralab:organizador:v1';

interface Estado {
  tipo: Tipo;
  central: string;
  ramas: string[];
  tituloA: string;
  tituloB: string;
  filas: { a: string; b: string }[];
  texto: string;
}

const INICIAL: Estado = {
  tipo: 'esquema',
  central: '',
  ramas: ['', '', ''],
  tituloA: 'Opción A',
  tituloB: 'Opción B',
  filas: [
    { a: '', b: '' },
    { a: '', b: '' },
  ],
  texto: '',
};

export default function OrganizadorGrafico() {
  const [estado, setEstado] = useState<Estado>(INICIAL);

  useEffect(() => {
    try {
      const crudo = localStorage.getItem(CLAVE);
      if (crudo) setEstado({ ...INICIAL, ...JSON.parse(crudo) });
    } catch {
      /* sin almacenamiento */
    }
  }, []);

  function actualizar(cambios: Partial<Estado>) {
    setEstado((prev) => {
      const nuevo = { ...prev, ...cambios };
      try {
        localStorage.setItem(CLAVE, JSON.stringify(nuevo));
      } catch {
        /* sin almacenamiento */
      }
      return nuevo;
    });
  }

  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap gap-2 print:hidden">
        {TIPOS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => actualizar({ tipo: t.id })}
            aria-pressed={estado.tipo === t.id}
            className={`rounded-full border px-4 py-2 text-sm ${
              estado.tipo === t.id
                ? 'border-jade-600 bg-jade-600 text-white'
                : 'border-ink-200 bg-white dark:border-ink-700 dark:bg-ink-800'
            }`}
          >
            {t.nombre}
          </button>
        ))}
        <button
          type="button"
          onClick={() => window.print()}
          className="ml-auto rounded-full border border-ink-200 px-4 py-2 text-sm font-semibold dark:border-ink-600"
        >
          🖨 Imprimir / Guardar PDF
        </button>
      </div>

      {(estado.tipo === 'esquema' || estado.tipo === 'mapa') && (
        <div className="grid gap-4">
          <label className="text-sm">
            <span className="block font-medium">Idea central</span>
            <input
              type="text"
              value={estado.central}
              onChange={(e) => actualizar({ central: e.target.value })}
              placeholder="El mito"
              className="mt-1 w-full rounded-lg border border-ink-200 bg-white px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
            />
          </label>
          {estado.ramas.map((rama, i) => (
            <label key={i} className="text-sm">
              <span className="block font-medium">Rama {i + 1}</span>
              <input
                type="text"
                value={rama}
                onChange={(e) =>
                  actualizar({ ramas: estado.ramas.map((r, j) => (j === i ? e.target.value : r)) })
                }
                placeholder="Característica, ejemplo o subtema"
                className="mt-1 w-full rounded-lg border border-ink-200 bg-white px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
              />
            </label>
          ))}
          <button
            type="button"
            onClick={() => actualizar({ ramas: [...estado.ramas, ''] })}
            className="w-fit rounded-full border border-jade-300 px-4 py-2 text-sm font-semibold text-jade-800 dark:border-jade-700 dark:text-jade-200 print:hidden"
          >
            + Añadir rama
          </button>
        </div>
      )}

      {estado.tipo === 'cuadro' && (
        <div className="grid gap-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              value={estado.tituloA}
              onChange={(e) => actualizar({ tituloA: e.target.value })}
              className="rounded-lg border border-ink-200 bg-white px-3 py-2 font-semibold dark:border-ink-700 dark:bg-ink-900"
            />
            <input
              type="text"
              value={estado.tituloB}
              onChange={(e) => actualizar({ tituloB: e.target.value })}
              className="rounded-lg border border-ink-200 bg-white px-3 py-2 font-semibold dark:border-ink-700 dark:bg-ink-900"
            />
          </div>
          {estado.filas.map((fila, i) => (
            <div key={i} className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={fila.a}
                onChange={(e) =>
                  actualizar({
                    filas: estado.filas.map((f, j) => (j === i ? { ...f, a: e.target.value } : f)),
                  })
                }
                placeholder="Aspecto A"
                className="rounded-lg border border-ink-200 bg-white px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
              />
              <input
                type="text"
                value={fila.b}
                onChange={(e) =>
                  actualizar({
                    filas: estado.filas.map((f, j) => (j === i ? { ...f, b: e.target.value } : f)),
                  })
                }
                placeholder="Aspecto B"
                className="rounded-lg border border-ink-200 bg-white px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
              />
            </div>
          ))}
          <button
            type="button"
            onClick={() => actualizar({ filas: [...estado.filas, { a: '', b: '' }] })}
            className="w-fit rounded-full border border-jade-300 px-4 py-2 text-sm font-semibold text-jade-800 dark:border-jade-700 dark:text-jade-200 print:hidden"
          >
            + Añadir fila
          </button>
        </div>
      )}

      {estado.tipo === 'resumen' && (
        <label className="text-sm">
          <span className="block font-medium">Tu resumen</span>
          <textarea
            value={estado.texto}
            onChange={(e) => actualizar({ texto: e.target.value })}
            rows={8}
            placeholder="Escribe el resumen con tus propias palabras…"
            className="mt-1 w-full rounded-lg border border-ink-200 bg-white px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
          />
        </label>
      )}

      <section className="rounded-2xl border border-ink-100 bg-white p-6 dark:border-ink-800 dark:bg-ink-800">
        <p className="text-sm font-semibold tracking-wide text-coral-600 uppercase dark:text-coral-400">
          Vista previa
        </p>

        {(estado.tipo === 'esquema' || estado.tipo === 'mapa') && (
          <div className="mt-4 text-center">
            <div className="inline-block rounded-xl bg-jade-600 px-5 py-3 font-serif font-semibold text-white">
              {estado.central || 'Idea central'}
            </div>
            <ul
              className={`mx-auto mt-4 grid max-w-2xl gap-3 ${estado.tipo === 'mapa' ? 'sm:grid-cols-2' : ''}`}
            >
              {estado.ramas
                .filter((r) => r.trim())
                .map((r, i) => (
                  <li
                    key={i}
                    className="rounded-xl border border-jade-200 bg-jade-50 px-4 py-2 text-sm dark:border-jade-800 dark:bg-jade-900/30"
                  >
                    {r}
                  </li>
                ))}
            </ul>
          </div>
        )}

        {estado.tipo === 'cuadro' && (
          <table className="mt-4 w-full text-left text-sm">
            <thead>
              <tr>
                <th className="border-b border-ink-200 p-2 dark:border-ink-700">
                  {estado.tituloA}
                </th>
                <th className="border-b border-ink-200 p-2 dark:border-ink-700">
                  {estado.tituloB}
                </th>
              </tr>
            </thead>
            <tbody>
              {estado.filas.map((f, i) => (
                <tr key={i}>
                  <td className="border-b border-ink-100 p-2 align-top dark:border-ink-800">
                    {f.a}
                  </td>
                  <td className="border-b border-ink-100 p-2 align-top dark:border-ink-800">
                    {f.b}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {estado.tipo === 'resumen' && (
          <p className="mt-4 whitespace-pre-wrap text-ink-700 dark:text-ink-200">
            {estado.texto || 'Escribe tu resumen para verlo aquí.'}
          </p>
        )}
      </section>
    </div>
  );
}
