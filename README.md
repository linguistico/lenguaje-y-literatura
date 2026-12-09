# LetraLab

Experiencia educativa web de **Lengua y Literatura** para estudiantes de **9.º y 10.º EGB** y
**1.º, 2.º y 3.º BGU**. Proyecto independiente: sin nombre, escudo ni referencia institucional.

- **Solo frontend.** Sin backend, base de datos, cuentas ni inicio de sesión.
- El estudiante **abre el enlace y aprende**; no se registra.
- El progreso vive **solo en el dispositivo** (localStorage), con exportación opcional.
- Navegación **por cursos y temas completos**.

## Stack

- [Astro](https://astro.build) (salida estática) + islas de React
- **TypeScript estricto**
- [Tailwind CSS](https://tailwindcss.com) con _design tokens_ de la identidad "Río & Selva"
- Validación de contenido con [Zod](https://zod.dev)
- Pruebas con Vitest · CI con GitHub Actions · Despliegue en Vercel

## Requisitos

- Node.js 22+ (ver `.nvmrc`)
- npm

## Puesta en marcha

```bash
npm install
npm run dev      # servidor de desarrollo
```

## Scripts

| Script            | Qué hace                       |
| ----------------- | ------------------------------ |
| `npm run dev`     | Servidor de desarrollo         |
| `npm run build`   | Build de producción (estático) |
| `npm run preview` | Sirve el build localmente      |
| `npm run check`   | Tipos (TypeScript + Astro)     |
| `npm run lint`    | ESLint                         |
| `npm run test`    | Pruebas unitarias (Vitest)     |
| `npm run format`  | Formatea con Prettier          |

## Estructura

```
src/
  components/     Componentes (islas de React)
  content/        CONTENIDO como datos (JSON/MDX) — no en componentes
  layouts/        Plantillas de página
  lib/            Esquemas (Zod), carga de contenido y progreso local
  pages/          Rutas del sitio
  styles/         Estilos globales y tokens
docs/             Documentación (fase 0, ADR, guías)
```

## Contenido como datos

El contenido pedagógico **nunca** se escribe dentro de componentes. Vive en `src/content/` y se
valida con Zod; si un dato no cumple el esquema, **el build falla**. Ver
[`docs/como-agregar-un-tema.md`](docs/como-agregar-un-tema.md).

## Privacidad

No se recolectan datos personales: sin cuentas, sin rastreo, sin publicidad. Todo el progreso queda
en el dispositivo. Ver la página `/privacidad`.

## Fases

El proyecto se construye por fases. El estado y las decisiones están en `docs/fase-0/`.
