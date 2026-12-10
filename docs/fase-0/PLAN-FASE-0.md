# Fase 0 — Descubrimiento y arquitectura

Proyecto: experiencia educativa web de **Lengua y Literatura** (Ecuador), independiente,
**solo frontend**, sin ingreso ni backend. Materia prima de este documento: _Prompt maestro_
del docente.

Estado: **PENDIENTE DE APROBACIÓN DEL DOCENTE** antes de escribir código de producción.

---

## 1. Estado de la carpeta y del entorno

- `C:\Users\Usuario\Documents\LITERATURA MASTER` está **vacía** (0 archivos).
- **No es un repositorio Git** y **Git no está instalado**.
- **No hay Node.js, npm, npx, pnpm ni Vercel CLI** instalados.
- Nota: el prompt indica que "ya existen Git y Vercel". En esta máquina no se detectan.
  Hay que instalarlos o aclarar dónde está el repositorio/equipo de trabajo.

## 2. Resumen del entendimiento

1. Producto educativo estático de Lengua y Literatura para 9.º y 10.º EGB y 1.º, 2.º y 3.º BGU.
2. Proyecto **independiente**: sin nombre, escudo, color ni referencia de ninguna institución.
3. **Solo frontend**: sin backend, base de datos, autenticación, cuentas, roles ni rastreo.
4. El estudiante **no se registra ni inicia sesión**: abre el enlace y aprende.
5. Navegación **por cursos y temas completos**, no por unidades; unidades/trimestres son metadatos internos.
6. Cada tema sigue la **plantilla de 10 bloques** (objetivo, activación, explicación, práctica, autoevaluación…).
7. Contenido como **datos** (MDX/JSON/YAML) validados con esquema; nada pedagógico dentro de componentes.
8. Progreso, borradores y grabaciones **solo en el dispositivo** (localStorage/IndexedDB), exportables.
9. **Derechos de autor**: dominio público o fragmentos breves/resúmenes; nunca inventar autores ni datos.
10. Trabajo **por fases**, con resumen, archivos, pruebas y **aprobación** antes de continuar.

## 3. Benchmark (patrones a adoptar / evitar)

| Referente                          | Adoptar                                                        | Evitar                                  |
| ---------------------------------- | -------------------------------------------------------------- | --------------------------------------- |
| Khan Academy                       | Mapa de temas, progreso por dominio, jerarquía clara           | Densidad de "dashboard" escolar         |
| Duolingo / Brilliant               | Micro-práctica, feedback inmediato y explicativo, hábito suave | Rachas punitivas, presión, rankings     |
| Cervantes / Wikisource / Gutenberg | Lectura cómoda, fichas de obra, sources legítimas              | Reproducir obras protegidas             |
| RAE / Fundéu / DdE                 | Rigor normativo y ejemplos ecuatorianos                        | Pedantería, ejemplos ajenos a la región |
| Quizlet / Anki                     | Repaso espaciado, banco de errores                             | Mecánicas de pago/registro              |
| Genially / Canva                   | Recursos visuales, organizadores gráficos                      | Sobrecarga animada (motion)             |

## 4. Taxonomía de ejes temáticos (propuesta)

| Código | Eje                                                                          |
| ------ | ---------------------------------------------------------------------------- |
| `GRA`  | Gramática y construcción de oraciones                                        |
| `ORT`  | Ortografía y puntuación                                                      |
| `LEX`  | Léxico y semántica                                                           |
| `LEC`  | Comprensión lectora y lectura crítica                                        |
| `ESC`  | Producción de textos (escritura)                                             |
| `TIP`  | Tipos y géneros textuales                                                    |
| `LIT`  | Literatura y movimientos (universal, latinoamericana, ecuatoriana, manabita) |
| `ORA`  | Oralidad, oratoria y debate                                                  |
| `SOC`  | Lengua y sociedad (variación, diglosia, dialecto, sociolecto)                |
| `DIG`  | Cultura digital y alfabetización informacional                               |
| `CIT`  | Citas, fuentes y honestidad académica                                        |
| `TRA`  | Educación transversal (vial, financiera, socioemocional)                     |

## 5. Inventario de temas por curso

> Conteo de **ítems literales** del prompt maestro. Varios se repiten entre cursos y se
> estructuran como temas propios por curso (mismo contenido base, distinta profundidad).

| Curso     | Bloque base (4.0)                                           | Temas adicionales | Total literal |
| --------- | ----------------------------------------------------------- | ----------------- | ------------- |
| 9.º EGB   | 10                                                          | 58                | **68**        |
| 10.º EGB  | 10                                                          | 57                | **67**        |
| 1.º BGU   | 10                                                          | 37                | **47**        |
| 2.º BGU   | 10                                                          | 47                | **57**        |
| 3.º BGU   | 10 (incluye Literatura Universal, por decisión del docente) | 37                | **47**        |
| **Total** |                                                             |                   | **286**       |

### 5.1 Dudas de inventario (a resolver en Fase 0)

**Repeticiones entre cursos (¿se unifican o se mantienen por curso con distinta profundidad?)**

- "Base teórica de la oratoria" (9.º, 10.º, 1.º, 2.º) / "Bases conceptuales de la oratoria" (2.º) / "Bases teóricas de la oratoria" (3.º).
- "Seguridad vial" (9.º, 10.º, 1.º).
- "Inserción socioemocional" (9.º, 10.º, 1.º, 2.º, 3.º).
- "Educación financiera" (9.º, 10.º, 1.º, 2.º, 3.º).
- "Citas textuales" (9.º, 10.º).
- "La entrevista" (10.º repetida en la propia lista; también en 2.º).
- "El debate" (9.º; 2.º: "Debates" y "El debate"; 3.º) y "Debate Karl Popper" (2.º).
- "La cultura digital" (1.º, 2.º) y "Tendencias de la cultura digital" (2.º, 3.º).
- "Los organizadores gráficos" (2.º, 3.º).
- "Literatura ecuatoriana del siglo XIX" (1.º, 3.º).
- "El ensayo" / "El ensayo argumentativo" / "El texto argumentativo" / "Texto argumentativo".
- "Exposición oral" (10.º, 3.º).
- "Uso del punto y coma" (10.º) frente a "El punto y coma" (9.º) y al bloque base "Signos de puntuación".
- "Oración compuesta" (9.º y 10.º), "La oración simple" (10.º).

**Temas con nombre ambiguo (necesitan definición del docente)**

- 9.º: "Cantos tradicionales"; relación entre "El mito" y "El mito: contexto histórico".
- 10.º: "Palabras multiformes", "Bases teóricas del texto", "Los sentimientos", "El registro".
- 2.º BGU: "El internet" (muy amplio), "El texto web".
- 1.º/3.º: "Género épico/lírico", "Implicaciones socioculturales…".

**Obras nombradas (autor/edición/derechos — crítico)**

- 9.º: _El espejo de Matsuyama_, _Urashima, el pescador_, _El Club Limonada_, _El Hombre de Plata_, _El médico a palos_, _Date la buena vida_.
- 10.º: _Popol Vuh_, _La leyenda de Anachué_, _El guardián entre el centeno_ (Salinger, protegido).
- 3.º BGU: _Carta a García_ (Hubbard), «La Entundada» (leyenda de tradición oral ecuatoriana).
- 2.º BGU: _El realismo mágico de Gabriel García Márquez_ (protegido).

## 6. Stack y arquitectura propuesta (a confirmar)

- **Framework:** Astro + islas de React (alternativa: Next.js App Router con export estático).
  Justificación: proyecto **content-first** con mucho MDX, contenido estático, PWA y pocas
  partes interactivas → Astro rinde mejor, menos JS enviado, ideal para Lighthouse.
- **Lenguaje:** TypeScript estricto.
- **Estilos:** Tailwind CSS con _design tokens_ y componentes accesibles.
- **Contenido:** MDX + JSON/YAML con **esquema Zod** (Content Collections); el build falla si no valida.
- **Estado local:** localStorage/IndexedDB (progreso, errores, borradores, repaso espaciado), con export/import.
- **Audio:** TTS del navegador + audios pregrabados; grabación local (MediaRecorder), sin subida.
- **Búsqueda:** índice estático en cliente (p. ej. Pagefind) tolerante a errores.
- **PWA:** instalable y con caché offline.
- **Despliegue:** Vercel (previews por rama). **Sin secretos en el cliente.**
- **Calidad:** ESLint, Prettier, `tsc` estricto, Vitest (unit) + Playwright (E2E), CI en GitHub Actions.
- **Sin** backend, DB, IA, analítica de terceros ni rastreadores.
- **Escalabilidad futura:** capa de datos abstraída, ADR en el repo, módulos por dominio.

## 7. Identidad visual — 3 direcciones (elegir una)

1. **"Tinta & Papel"** — crema cálido, azul tinta profundo, terracota. Serif expresiva
   (Fraunces) + sans humanista (Inter). Tono literario, acogedor y serio.
2. **"Río & Selva"** — jade, arena, coral; guiños al Ecuador/Manabí sin clichés. Sans
   geométrica + serif suave. Tono fresco y local.
3. **"Faros Digitales"** — azul noche, cian, amarillo ácido; muy moderna. Ideal para BGU,
   con foco en cultura digital y análisis.

**Nombres candidatos:** Palabra Viva · El Taller de la Palabra · LetraLab · Tinta Nueva · Prosa & Verso.

## 8. Roadmap por fases (resumen)

| Fase | Foco                                                                                     |
| ---- | ---------------------------------------------------------------------------------------- |
| 0    | Descubrimiento, arquitectura, identidad, inventario (este documento)                     |
| 1    | Fundaciones: repo, CI/CD, sistema de diseño, esquema de contenido, persistencia          |
| 2    | Motor de contenido: plantilla de tema + actividades + audio + buscador (1 tema completo) |
| 3    | Selector de curso y mapa de temas + fichas base de todos los temas del curso piloto      |
| 4    | Contenido completo del curso piloto                                                      |
| 5    | Laboratorio ortografía/dictado + banco de preguntas + simulacros (export PDF)            |
| 6    | Taller de escritura + rúbricas + borradores + export/import progreso                     |
| 7    | Biblioteca de lecturas + línea del tiempo + mapa literario                               |
| 8    | Centro de oratoria y debate (grabación local + Karl Popper)                              |
| 9    | Citas/fuentes/honestidad + cultura digital + organizadores gráficos                      |
| 10   | Resto de cursos, uno por entrega                                                         |
| 11   | Gamificación opcional, PWA offline, pulido                                               |
| 12   | Optimización, accesibilidad, seguridad, lanzamiento                                      |

## 9. Backlog inicial (épicas)

- E1 Fundaciones y CI/CD · E2 Sistema de diseño y a11y · E3 Esquema de contenido y validación
- E4 Plantilla de tema · E5 Biblioteca de actividades · E6 Audio/dictado y TTS
- E7 Buscador · E8 Selector de curso y mapa · E9 Contenido por curso
- E10 Banco de preguntas y evaluaciones · E11 Taller de escritura · E12 Oratoria y debate
- E13 Biblioteca de lecturas y mapa literario · E14 Citas y honestidad · E15 Cultura digital
- E16 Organizadores gráficos · E17 Glosario personal · E18 Transversales
- E19 Progreso, repaso espaciado y export/import · E20 PWA y offline · E21 QA, a11y y rendimiento.

## 10. Decisiones aprobadas por el docente

| Decisión                     | Valor aprobado                                                                                            |
| ---------------------------- | --------------------------------------------------------------------------------------------------------- |
| Curso piloto                 | **9.º EGB**                                                                                               |
| Formato de citas             | **APA 7.ª**                                                                                               |
| Materiales y derechos        | **Dominio público + resúmenes/fragmentos breves**; obras protegidas solo con enlace legítimo y cita breve |
| Identidad visual             | **Dirección 2 — "Río & Selva"**                                                                           |
| Nombre del proyecto          | **LetraLab**                                                                                              |
| Privacidad                   | **Sin registros ni uso de datos de menores.** Todo el progreso permanece en el dispositivo                |
| Indexación                   | **Pendiente**; por defecto se implementa `noindex` hasta decidir                                          |
| Temas repetidos entre cursos | **Una página por curso**, con ejemplos y profundidad adaptados                                            |

## 11. Preguntas abiertas (ronda 2)

1. ¿"Literatura Universal" también en 3.º BGU (en la planificación no aparece)?
2. ¿Genero ya los artefactos completos de Fase 0 (wireframes, modelo de datos y mapeo de
   los 68 temas de 9.º a ejes) o pasamos directamente a la Fase 1?

Dudas posteriores: significado de temas ambiguos, cursos futuros (8.º EGB), infraestructura
Git/Vercel y entorno de desarrollo.
