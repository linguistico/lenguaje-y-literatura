# ADR 0001 — Framework: Astro con islas de React

- **Fecha:** 2026-12-08
- **Estado:** Aceptado

## Contexto

LetraLab es una experiencia educativa **content-first**: cientos de temas con mucho texto, audio y
actividades interactivas puntuales. Debe ser **solo frontend** (estático), rápida en móviles
modestos, con Core Web Vitals en verde y desplegable en Vercel sin backend.

## Decisión

Usar **Astro** con salida estática y **islas de React** (`@astrojs/react`) para los componentes
interactivos, junto con **Tailwind CSS** y **TypeScript estricto**.

## Alternativas consideradas

- **Next.js (App Router, export estático):** válido, pero envía más JavaScript por defecto para
  páginas mayormente estáticas.
- **Sitio puramente HTML/CSS:** insuficiente para la cantidad de componentes interactivos.

## Consecuencias

- **A favor:** poco JavaScript enviado, ideal para Lighthouse; buena integración con MDX y búsqueda
  estática; React disponible solo donde hace falta.
- **En contra:** dos modelos mentales (`.astro` y `.tsx`); trabajo de hidratación explícito en cada
  isla.

## Notas

- El contenido se mantiene como datos (JSON/MDX) validados con Zod, no dentro de componentes.
- La persistencia del estudiante es local (localStorage), sin backend.
