import { useEffect, useState } from 'react';

type Tema = 'claro' | 'oscuro';

/** Lee el tema inicial aplicado por el script del <head>. */
function temaActual(): Tema {
  if (typeof document === 'undefined') return 'claro';
  return document.documentElement.classList.contains('dark') ? 'oscuro' : 'claro';
}

/** Botón accesible para alternar entre modo claro y oscuro. */
export default function ThemeToggle() {
  const [tema, setTema] = useState<Tema>(temaActual);

  useEffect(() => {
    const raiz = document.documentElement;
    raiz.classList.toggle('dark', tema === 'oscuro');
    try {
      localStorage.setItem('letralab:tema', tema);
    } catch {
      /* almacenamiento no disponible: se ignora */
    }
  }, [tema]);

  const alternar = () => setTema((t) => (t === 'claro' ? 'oscuro' : 'claro'));

  return (
    <button
      type="button"
      onClick={alternar}
      aria-label={tema === 'oscuro' ? 'Activar modo claro' : 'Activar modo oscuro'}
      className="rounded-full border border-ink-200 bg-white/70 px-3 py-2 text-sm transition hover:bg-white dark:border-ink-700 dark:bg-ink-800/70 dark:hover:bg-ink-800"
    >
      <span aria-hidden="true">{tema === 'oscuro' ? '☀️' : '🌙'}</span>
    </button>
  );
}
