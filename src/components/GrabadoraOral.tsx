import { useEffect, useRef, useState } from 'react';

interface Grabacion {
  id: string;
  url: string;
  fecha: string;
  duracion: number;
}

/**
 * Grabación de voz local con la API del navegador.
 * El audio NUNCA se sube a ningún servidor: queda en la memoria del dispositivo.
 */
export default function GrabadoraOral() {
  const [soportado, setSoportado] = useState(true);
  const [grabando, setGrabando] = useState(false);
  const [grabaciones, setGrabaciones] = useState<Grabacion[]>([]);
  const [segundos, setSegundos] = useState(0);
  const [error, setError] = useState('');

  const mediaRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const ok =
      typeof navigator !== 'undefined' &&
      'mediaDevices' in navigator &&
      typeof MediaRecorder !== 'undefined';
    setSoportado(ok);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  async function empezar() {
    setError('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      chunksRef.current = [];
      rec.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      rec.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: rec.mimeType || 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setGrabaciones((prev) => [
          {
            id: crypto.randomUUID(),
            url,
            fecha: new Date().toLocaleString('es-EC'),
            duracion: segundos,
          },
          ...prev,
        ]);
        stream.getTracks().forEach((t) => t.stop());
      };
      rec.start();
      mediaRef.current = rec;
      setGrabando(true);
      setSegundos(0);
      timerRef.current = setInterval(() => setSegundos((s) => s + 1), 1000);
    } catch {
      setError('No pudimos acceder al micrófono. Revisa los permisos del navegador.');
    }
  }

  function detener() {
    mediaRef.current?.stop();
    setGrabando(false);
    if (timerRef.current) clearInterval(timerRef.current);
  }

  function borrarTodas() {
    grabaciones.forEach((g) => URL.revokeObjectURL(g.url));
    setGrabaciones([]);
  }

  if (!soportado) {
    return (
      <p className="rounded-xl bg-arena-100 p-3 text-sm dark:bg-ink-800">
        Tu navegador no permite grabar audio. Puedes practicar frente a un espejo o pedir a alguien
        que te escuche.
      </p>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-4">
        {grabando ? (
          <button
            type="button"
            onClick={detener}
            className="rounded-full bg-coral-600 px-5 py-2.5 font-semibold text-white hover:bg-coral-700"
          >
            ⏹ Detener ({segundos}s)
          </button>
        ) : (
          <button
            type="button"
            onClick={empezar}
            className="rounded-full bg-jade-600 px-5 py-2.5 font-semibold text-white hover:bg-jade-700"
          >
            🎙 Grabar mi exposición
          </button>
        )}
        {grabando ? (
          <span className="flex items-center gap-2 text-sm text-coral-700 dark:text-coral-300">
            <span className="size-2 animate-pulse rounded-full bg-coral-600" /> Grabando…
          </span>
        ) : null}
      </div>

      {error ? <p className="mt-3 text-sm text-coral-700 dark:text-coral-300">{error}</p> : null}

      <p className="mt-3 text-xs text-ink-500 dark:text-ink-300">
        🔒 Tu voz se queda en este dispositivo. No se sube a internet.
      </p>

      {grabaciones.length > 0 ? (
        <div className="mt-5">
          <div className="flex items-center justify-between">
            <h4 className="font-serif font-semibold text-jade-800 dark:text-jade-300">
              Tus grabaciones ({grabaciones.length})
            </h4>
            <button
              type="button"
              onClick={borrarTodas}
              className="text-sm text-coral-700 underline dark:text-coral-300"
            >
              Borrar todas
            </button>
          </div>
          <ul className="mt-3 grid gap-3">
            {grabaciones.map((g) => (
              <li
                key={g.id}
                className="flex flex-wrap items-center gap-3 rounded-xl border border-ink-100 bg-white p-3 dark:border-ink-800 dark:bg-ink-800"
              >
                <audio controls src={g.url} className="h-9 flex-1" />
                <span className="text-xs text-ink-500 dark:text-ink-300">{g.fecha}</span>
                <a href={g.url} download={`exposicion-${g.id}.webm`} className="text-sm underline">
                  Descargar
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
