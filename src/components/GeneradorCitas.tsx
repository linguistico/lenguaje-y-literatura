import { useMemo, useState } from 'react';

type Tipo = 'libro' | 'revista' | 'periodico' | 'web' | 'blog' | 'pelicula';

const TIPOS: { id: Tipo; nombre: string }[] = [
  { id: 'libro', nombre: 'Libro' },
  { id: 'revista', nombre: 'Artículo de revista' },
  { id: 'periodico', nombre: 'Periódico' },
  { id: 'web', nombre: 'Página web' },
  { id: 'blog', nombre: 'Entrada de blog' },
  { id: 'pelicula', nombre: 'Película' },
];

interface Campos {
  autor: string;
  anio: string;
  titulo: string;
  contenedor: string;
  volumen: string;
  numero: string;
  paginas: string;
  url: string;
  fecha: string;
  productora: string;
}

const VACIO: Campos = {
  autor: '',
  anio: '',
  titulo: '',
  contenedor: '',
  volumen: '',
  numero: '',
  paginas: '',
  url: '',
  fecha: '',
  productora: '',
};

function conPunto(texto: string): string {
  const t = texto.trim();
  if (!t) return '';
  return /[.!?]$/.test(t) ? t : `${t}.`;
}

export default function GeneradorCitas() {
  const [tipo, setTipo] = useState<Tipo>('libro');
  const [campos, setCampos] = useState<Campos>(VACIO);
  const [copiado, setCopiado] = useState(false);

  function set(k: keyof Campos, v: string) {
    setCampos((prev) => ({ ...prev, [k]: v }));
  }

  const referencia = useMemo(() => {
    const a = campos.autor.trim();
    const anio = campos.anio.trim();
    const titulo = campos.titulo.trim();
    const c = campos.contenedor.trim();
    switch (tipo) {
      case 'libro':
        return `${conPunto(a)} (${anio}). ${titulo}. ${conPunto(c)}`;
      case 'revista':
        return `${conPunto(a)} (${anio}). ${conPunto(titulo)} ${c}, ${campos.volumen}(${campos.numero}), ${campos.paginas}. ${campos.url}`;
      case 'periodico':
        return `${conPunto(a)} (${anio}, ${campos.fecha}). ${conPunto(titulo)} ${c}. ${campos.url}`;
      case 'web':
        return `${conPunto(a)} (${anio}, ${campos.fecha}). ${titulo}. ${c}. ${campos.url}`;
      case 'blog':
        return `${conPunto(a)} (${anio}, ${campos.fecha}). ${conPunto(titulo)} ${c}. ${campos.url}`;
      case 'pelicula':
        return `${a} (Director). (${anio}). ${titulo} [Película]. ${conPunto(campos.productora)}`;
    }
  }, [tipo, campos]);

  const apellido = campos.autor.trim().split(/[ ,]/)[0] ?? '';
  const enTexto =
    tipo === 'pelicula'
      ? `(${apellido || 'Autor'}, ${campos.anio || 'año'})`
      : `(${apellido || 'Autor'}, ${campos.anio || 'año'}${tipo === 'libro' ? ', p. X' : ''})`;

  function copiar(texto: string) {
    void navigator.clipboard.writeText(texto).then(() => {
      setCopiado(true);
      setTimeout(() => setCopiado(false), 1500);
    });
  }

  const campo = (k: keyof Campos, etiqueta: string, placeholder = '') => (
    <label className="text-sm">
      <span className="block font-medium">{etiqueta}</span>
      <input
        type="text"
        value={campos[k]}
        onChange={(e) => set(k, e.target.value)}
        placeholder={placeholder}
        className="mt-1 w-full rounded-lg border border-ink-200 bg-white px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
      />
    </label>
  );

  return (
    <div className="grid gap-6">
      <label className="text-sm">
        <span className="block font-medium">Tipo de fuente</span>
        <select
          value={tipo}
          onChange={(e) => setTipo(e.target.value as Tipo)}
          className="mt-1 w-full rounded-lg border border-ink-200 bg-white px-3 py-2 sm:max-w-xs dark:border-ink-700 dark:bg-ink-900"
        >
          {TIPOS.map((t) => (
            <option key={t.id} value={t.id}>
              {t.nombre}
            </option>
          ))}
        </select>
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        {tipo === 'pelicula'
          ? campo('autor', 'Director (Apellido, Nombre)', 'García, Ana')
          : campo('autor', 'Autor (Apellido, Inicial)', 'Mera, J. L.')}
        {campo('anio', 'Año', '2020')}
        {tipo === 'pelicula'
          ? campo('titulo', 'Título (sin cursiva aquí)', 'El faro')
          : campo('titulo', 'Título', 'Cumandá')}
        {tipo === 'libro' || tipo === 'pelicula' ? null : (
          <>
            {campo('contenedor', 'Revista / periódico / sitio / blog', 'El Comercio')}
            {tipo !== 'web' && tipo !== 'blog' && tipo !== 'periodico'
              ? campo('volumen', 'Volumen', '12')
              : null}
            {tipo === 'revista' ? campo('numero', 'Número', '3') : null}
            {tipo === 'revista' ? campo('paginas', 'Páginas', '45-60') : null}
          </>
        )}
        {tipo === 'libro' ? campo('contenedor', 'Editorial', 'Editorial Ecuador') : null}
        {tipo === 'pelicula' ? campo('productora', 'Productora', 'Pixar') : null}
        {tipo === 'periodico' || tipo === 'web' || tipo === 'blog'
          ? campo('fecha', 'Fecha (día de mes)', '12 de mayo')
          : null}
        {tipo !== 'libro' && tipo !== 'pelicula' ? campo('url', 'URL', 'https://…') : null}
      </div>

      <div className="rounded-2xl border border-ink-100 bg-white p-5 dark:border-ink-800 dark:bg-ink-800">
        <p className="text-sm font-semibold tracking-wide text-coral-600 uppercase dark:text-coral-400">
          Referencia (APA 7.ª)
        </p>
        <p className="mt-2 rounded-lg bg-arena-50 p-3 font-serif text-ink-800 dark:bg-ink-900 dark:text-arena-100">
          {referencia || 'Completa los campos para ver la referencia.'}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => copiar(referencia)}
            className="rounded-full bg-jade-600 px-4 py-2 text-sm font-semibold text-white hover:bg-jade-700"
          >
            {copiado ? '✓ Copiado' : 'Copiar referencia'}
          </button>
          <span className="text-sm text-ink-500 dark:text-ink-300">
            Cita en el texto: <strong>{enTexto}</strong>
          </span>
        </div>
      </div>
    </div>
  );
}
