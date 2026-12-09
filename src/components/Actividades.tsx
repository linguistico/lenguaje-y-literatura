import { useEffect, useMemo, useState } from 'react';
import type { Actividad } from '@/lib/schemas';

interface Props {
  actividades: Actividad[];
  temaId: string;
}

type Resultado = 'pendiente' | 'correcto' | 'incorrecto';

function normalizar(texto: string): string {
  return texto
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');
}

function mezclar<T>(lista: T[]): T[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j]!, copia[i]!];
  }
  return copia;
}

/** Guarda en el dispositivo (sin enviar nada a ningún servidor). */
function guardarLocal(clave: string, valor: string) {
  try {
    localStorage.setItem(clave, valor);
  } catch {
    /* almacenamiento no disponible */
  }
}

function Comentario({ resultado, texto }: { resultado: Resultado; texto: string }) {
  if (resultado === 'pendiente') return null;
  const ok = resultado === 'correcto';
  return (
    <p
      role="status"
      aria-live="polite"
      className={`mt-3 rounded-lg p-3 text-sm ${
        ok
          ? 'bg-jade-50 text-jade-900 dark:bg-jade-900/40 dark:text-jade-100'
          : 'bg-coral-50 text-coral-900 dark:bg-coral-900/40 dark:text-coral-100'
      }`}
    >
      <strong>{ok ? '✓ Correcto. ' : '✗ Aún no. '}</strong>
      {texto}
    </p>
  );
}

function TarjetaActividad({
  actividad,
  temaId,
  onResuelta,
}: {
  actividad: Actividad;
  temaId: string;
  onResuelta: (id: string, correcto: boolean) => void;
}) {
  const [resultado, setResultado] = useState<Resultado>('pendiente');
  const [seleccion, setSeleccion] = useState<string>('');
  const [texto, setTexto] = useState<string>('');
  const [orden, setOrden] = useState<string[]>(actividad.opciones ?? []);
  const [borrador, setBorrador] = useState<string>('');

  const esOrden = actividad.tipo === 'ordenar';
  const esProduccion = actividad.tipo === 'redaccion' || actividad.tipo === 'practica-oral';
  useEffect(() => {
    if (esOrden && actividad.opciones) setOrden(mezclar(actividad.opciones));
  }, [esOrden, actividad.opciones]);

  useEffect(() => {
    if (esProduccion) {
      try {
        setBorrador(localStorage.getItem(`letralab:borrador:${temaId}:${actividad.id}`) ?? '');
      } catch {
        /* sin almacenamiento */
      }
    }
  }, [actividad.id, esProduccion, temaId]);

  const correcta = actividad.correcta;

  function comprobar() {
    const ok =
      actividad.tipo === 'completar'
        ? normalizar(texto) === normalizar(String(correcta ?? ''))
        : esOrden
          ? JSON.stringify(orden) === JSON.stringify(actividad.opciones ?? [])
          : seleccion === correcta;
    setResultado(ok ? 'correcto' : 'incorrecto');
    onResuelta(actividad.id, ok);
  }

  function mover(indice: number, direccion: -1 | 1) {
    const destino = indice + direccion;
    if (destino < 0 || destino >= orden.length) return;
    const copia = [...orden];
    [copia[indice], copia[destino]] = [copia[destino]!, copia[indice]!];
    setOrden(copia);
  }

  return (
    <article className="rounded-2xl border border-ink-100 bg-white p-5 shadow-sm dark:border-ink-800 dark:bg-ink-800">
      <p className="font-medium text-ink-800 dark:text-arena-100">{actividad.enunciado}</p>

      {actividad.tipo === 'opcion-multiple' || actividad.tipo === 'verdadero-falso' ? (
        <fieldset className="mt-3 space-y-2">
          <legend className="sr-only">{actividad.enunciado}</legend>
          {(actividad.opciones ?? []).map((opcion) => (
            <label
              key={opcion}
              className="flex cursor-pointer items-center gap-3 rounded-lg border border-ink-100 px-3 py-2 hover:bg-arena-50 dark:border-ink-700 dark:hover:bg-ink-700"
            >
              <input
                type="radio"
                name={`act-${actividad.id}`}
                value={opcion}
                checked={seleccion === opcion}
                onChange={() => setSeleccion(opcion)}
                className="size-4 accent-jade-600"
              />
              <span>{opcion}</span>
            </label>
          ))}
        </fieldset>
      ) : null}

      {actividad.tipo === 'completar' ? (
        <div className="mt-3">
          <label className="text-sm text-ink-500 dark:text-ink-300" htmlFor={`in-${actividad.id}`}>
            Tu respuesta
          </label>
          <input
            id={`in-${actividad.id}`}
            type="text"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            className="mt-1 w-full rounded-lg border border-ink-200 bg-white px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
          />
        </div>
      ) : null}

      {esOrden ? (
        <div className="mt-3">
          <ol className="space-y-2">
            {orden.map((palabra, i) => (
              <li
                key={`${palabra}-${i}`}
                className="flex items-center justify-between rounded-lg border border-ink-100 px-3 py-2 dark:border-ink-700"
              >
                <span>{palabra}</span>
                <span className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => mover(i, -1)}
                    aria-label={`Subir «${palabra}»`}
                    className="rounded border border-ink-200 px-2 py-1 text-sm dark:border-ink-600"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    onClick={() => mover(i, 1)}
                    aria-label={`Bajar «${palabra}»`}
                    className="rounded border border-ink-200 px-2 py-1 text-sm dark:border-ink-600"
                  >
                    ↓
                  </button>
                </span>
              </li>
            ))}
          </ol>
        </div>
      ) : null}

      {esProduccion ? (
        <div className="mt-3">
          <label className="text-sm text-ink-500 dark:text-ink-300" htmlFor={`ta-${actividad.id}`}>
            {actividad.tipo === 'practica-oral'
              ? 'Tu guion o ideas (queda en este dispositivo)'
              : 'Tu borrador (queda en este dispositivo)'}
          </label>
          <textarea
            id={`ta-${actividad.id}`}
            value={borrador}
            onChange={(e) => setBorrador(e.target.value)}
            rows={5}
            className="mt-1 w-full rounded-lg border border-ink-200 bg-white px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
          />
        </div>
      ) : null}

      <div className="mt-4 flex flex-wrap gap-3">
        {esProduccion ? (
          <>
            <button
              type="button"
              onClick={() => {
                guardarLocal(`letralab:borrador:${temaId}:${actividad.id}`, borrador);
                setResultado('correcto');
                onResuelta(actividad.id, true);
              }}
              className="rounded-full bg-jade-600 px-4 py-2 text-sm font-semibold text-white hover:bg-jade-700"
            >
              Guardar y marcar como hecho
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={comprobar}
            className="rounded-full bg-jade-600 px-4 py-2 text-sm font-semibold text-white hover:bg-jade-700"
          >
            Comprobar
          </button>
        )}
        {resultado !== 'pendiente' ? (
          <button
            type="button"
            onClick={() => setResultado('pendiente')}
            className="rounded-full border border-ink-200 px-4 py-2 text-sm dark:border-ink-600"
          >
            Intentar de nuevo
          </button>
        ) : null}
      </div>

      {resultado !== 'pendiente' ? (
        <Comentario resultado={resultado} texto={actividad.retroalimentacion} />
      ) : null}
    </article>
  );
}

/** Lista de actividades de un tema, con progreso guardado en el dispositivo. */
export default function Actividades({ actividades, temaId }: Props) {
  const [resueltas, setResueltas] = useState<Record<string, boolean>>({});
  const total = actividades.length;
  const contestadas = useMemo(() => Object.keys(resueltas).length, [resueltas]);
  const porcentaje = total === 0 ? 0 : Math.round((contestadas / total) * 100);

  function onResuelta(id: string, correcto: boolean) {
    setResueltas((prev) => ({ ...prev, [id]: correcto }));
    void import('@/lib/progress')
      .then(({ actualizarProgresoTema, cargarProgreso, guardarProgreso, registrarFallo }) => {
        let p = cargarProgreso();
        p = actualizarProgresoTema(p, temaId, { estado: 'en-progreso', porcentaje });
        if (!correcto) {
          const act = actividades.find((a) => a.id === id);
          if (act) p = registrarFallo(p, { actividadId: id, temaId, eje: act.eje });
        }
        guardarProgreso(p);
      })
      .catch(() => {
        /* sin almacenamiento disponible */
      });
  }

  if (total === 0) return null;

  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-ink-100 dark:bg-ink-700">
          <div
            className="h-full bg-jade-500 transition-[width]"
            style={{ width: `${porcentaje}%` }}
          />
        </div>
        <span className="text-sm text-ink-500 dark:text-ink-300">
          {contestadas}/{total}
        </span>
      </div>
      <div className="grid gap-4">
        {actividades.map((actividad) => (
          <TarjetaActividad
            key={actividad.id}
            actividad={actividad}
            temaId={temaId}
            onResuelta={onResuelta}
          />
        ))}
      </div>
    </div>
  );
}
