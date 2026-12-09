import { useEffect, useState } from 'react';

interface Props {
  texto: string;
  etiqueta?: string;
}

/**
 * Lector en voz alta con la voz del navegador (sin enviar audio a ningún servidor).
 * Se usa para dictados y para escuchar el resumen de un tema.
 */
export default function LectorVoz({ texto, etiqueta = 'Escuchar' }: Props) {
  const [soportado, setSoportado] = useState(true);
  const [hablando, setHablando] = useState(false);
  const [velocidad, setVelocidad] = useState(1);

  useEffect(() => {
    setSoportado(typeof window !== 'undefined' && 'speechSynthesis' in window);
  }, []);

  function alternar() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (hablando) {
      window.speechSynthesis.cancel();
      setHablando(false);
      return;
    }
    const u = new SpeechSynthesisUtterance(texto);
    u.lang = 'es-EC';
    u.rate = velocidad;
    u.onend = () => setHablando(false);
    window.speechSynthesis.speak(u);
    setHablando(true);
  }

  if (!soportado) {
    return (
      <p className="text-sm text-ink-500 dark:text-ink-300">
        Tu navegador no permite la lectura en voz alta.
      </p>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={alternar}
        className="rounded-full border border-jade-300 bg-white px-4 py-2 text-sm font-semibold text-jade-800 hover:bg-jade-50 dark:border-jade-700 dark:bg-ink-800 dark:text-jade-200"
      >
        <span aria-hidden="true">{hablando ? '⏹' : '🔊'}</span> {hablando ? 'Detener' : etiqueta}
      </button>
      <label className="flex items-center gap-2 text-sm text-ink-500 dark:text-ink-300">
        Velocidad
        <input
          type="range"
          min={0.6}
          max={1.4}
          step={0.1}
          value={velocidad}
          onChange={(e) => setVelocidad(Number(e.target.value))}
          className="accent-jade-600"
        />
      </label>
    </div>
  );
}
