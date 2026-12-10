# Estado del proyecto LetraLab

> Actualizado al completar el contenido de los cinco cursos. Contenido de los temas: **pendiente de
> revisión del docente**.

## Resumen

Experiencia educativa web de Lengua y Literatura (9.º–10.º EGB y 1.º–3.º BGU), **solo frontend**,
sin registro, con el progreso guardado en el dispositivo. Proyecto independiente, sin identidad
institucional.

- **Stack:** Astro + islas de React, TypeScript estricto, Tailwind (tokens "Río & Selva"), Zod.
- **Despliegue:** Vercel. **Repositorio:** `linguistico/lenguaje-y-literatura`.
- **Privacidad:** sin cuentas, sin rastreo, `noindex`.

## Lo construido por fase

| Fase | Alcance                                                             | Estado                              |
| ---- | ------------------------------------------------------------------- | ----------------------------------- |
| 0    | Descubrimiento, arquitectura, inventario e identidad                | ✅                                  |
| 1    | Fundaciones: CI/CD, diseño, esquema de contenido, progreso local    | ✅                                  |
| 2    | Motor de contenido: plantilla de tema, actividades, audio, buscador | ✅                                  |
| 3    | Mapa de temas de 9.º con filtros y progreso                         | ✅                                  |
| 4    | Bloques visuales y 5 temas completos de 9.º                         | ✅ (parcial: faltan temas)          |
| 5    | Laboratorio de dictado, banco de preguntas y simulacros con PDF     | ✅                                  |
| 6    | Taller de escritura, rúbricas y panel de progreso                   | ✅                                  |
| 7    | Biblioteca de lecturas y línea del tiempo                           | ✅                                  |
| 8    | Centro de oratoria, grabación local y debate Karl Popper            | ✅                                  |
| 9    | Citas APA, cultura digital y organizadores gráficos                 | ✅                                  |
| 10   | Fichas de los cinco cursos                                          | ✅ (fichas; contenido por escribir) |
| 11   | PWA sin conexión y logros                                           | ✅                                  |
| 12   | Optimización, accesibilidad, seguridad y auditoría                  | ✅                                  |

## Rutas principales

- `/` selector de curso · `/curso/[curso]` mapa · `/curso/[curso]/[tema]` tema
- `/practica` simulacros · `/laboratorio` dictado · `/taller` escritura
- `/biblioteca` y `/biblioteca/[lectura]` · `/linea-de-tiempo`
- `/oratoria` · `/citas` · `/cultura-digital` · `/organizadores`
- `/progreso` · `/privacidad`

## Pendientes y deuda técnica

- **Contenido:** **9.º EGB (68/68)**, **10.º EGB (67/67)**, **1.º BGU (47/47)**, **2.º BGU
  (57/57)** y **3.º BGU (47/47)** completos. Todo contenido nuevo nace como `ia-pendiente` hasta la
  revisión del docente.
- **3.º BGU:** incluye el módulo **Práctica para el examen de ingreso a la universidad**
  (`/examen-universidad`), con 100 preguntas tipo examen complexivo.
- **Contenidos y lecturas del libro Santillana (9.º y 10.º):** «El espejo de Matsuyama», «El Club
  Limonada», «El Hombre de Plata», «Date la buena vida», «Cantos tradicionales», «La leyenda de
  Anachué» y «Palabras multiformes» forman parte del **plan de estudio del libro de texto**. Los
  temas trabajan esas lecturas y remiten a la edición del libro; no se reproducen textos completos
  por derechos de autor.
- **«La Entundada» (3.º BGU):** es una leyenda de tradición oral, sin autor único ni edición
  canónica. El tema analiza sus versiones y su función cultural; el docente puede fijar la versión de
  lectura.
- **Temas por aclarar:** ver `docs/fase-0/ARTEFACTOS-FASE-0.md` (sección de dudas).
- **Obras y derechos:** confirmar títulos y ediciones antes de publicar lecturas.
- **Literatura Universal en 3.º BGU:** incluida por decisión del docente (no está en el PCA).
- **Optimización futura:** cargar Zod en las islas solo cuando haga falta; self-hosting de fuentes.
- **GitHub:** si se requiere borrado garantizado de material antiguo del historial, contactar a Soporte.

## Cómo contribuir

Ver `README.md` y `docs/como-agregar-un-tema.md`.
