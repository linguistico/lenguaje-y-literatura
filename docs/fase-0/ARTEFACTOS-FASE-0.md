# Fase 0 — Artefactos: wireframes, modelo de datos y mapeo del curso piloto

Proyecto: **LetraLab** · Curso piloto: **9.º EGB** · Identidad: **Río & Selva**
Estado: **PENDIENTE DE APROBACIÓN** antes de escribir código de producción.

> Los "esquemas" de datos aquí son **diseño**, no código de producción. Se materializarán como
> Zod + TypeScript en la Fase 1.

---

## 1. Wireframes

### 1.1 Inicio / Selector de curso (primera visita)

```
┌───────────────────────────────┐        Móvil (mobile-first)
│  LetraLab              ☾ ☰    │  ← logo + tema claro/oscuro
├───────────────────────────────┤
│  Lengua y Literatura          │
│  Aprende a tu ritmo           │
│                               │
│  ¿En qué curso estás?         │
│ ┌───────────┐ ┌───────────┐   │
│ │  9.º EGB  │ │ 10.º EGB  │   │  ← botones grandes, uno por curso
│ └───────────┘ └───────────┘   │
│ ┌───────────┐ ┌───────────┐   │
│ │  1.º BGU  │ │  2.º BGU  │   │
│ └───────────┘ └───────────┘   │
│ ┌───────────┐                 │
│ │  3.º BGU  │                 │
│ └───────────┘                 │
│                               │
│  Tus datos quedan en este     │
│  dispositivo. No pedimos      │
│  registro ni datos personales.│
└───────────────────────────────┘
```

**Visita de retorno** (curso ya elegido): cabecera con "Continúa donde lo dejaste →" al
último tema, y enlace "Cambiar de curso".

### 1.2 Mapa de temas

```
┌───────────────────────────────┐
│ ← LetraLab   9.º EGB    🔍    │
├───────────────────────────────┤
│ [ Buscar tema…              ] │  ← búsqueda tolerante a errores
├───────────────────────────────┤
│ Filtros: (Gramática)(Ortografía)│  ← chips por eje (scroll horizontal)
│ (Léxico)(Lectura)(Escritura)…  │
├───────────────────────────────┤
│ Gramática y oraciones          │
│ ▓▓▓▓▓▓░░░░  4/10               │  ← barra de progreso por eje
│ ┌───────────────────────────┐ │
│ │ La oración gramatical  ✓  │ │  ← ficha: título, dificultad, tiempo
│ │ ●○○ 10 min                │ │
│ └───────────────────────────┘ │
│ ┌───────────────────────────┐ │
│ │ Las preposiciones      ▸  │ │
│ │ ●○○ 12 min   [pendiente]  │ │
│ └───────────────────────────┘ │
│ …                              │
└───────────────────────────────┘
```

- Cada ficha muestra: título, eje (color), dificultad, tiempo estimado y estado.
- El estudiante puede abrir **cualquier** tema libremente (la ruta sugerida es opcional).
- **No** se muestran unidades ni trimestres.

### 1.3 Página de tema (plantilla estándar)

```
┌───────────────────────────────┐
│ ← Mapa   La oración gramatical │
├───────────────────────────────┤
│ Objetivo: "Al terminar sabrás…"│
│ ─ Activación (pregunta)        │
│ ─ Explicación + esquemas       │
│ ─ Ejemplos y contraejemplos    │
│ ─ Práctica guiada  [feedback]  │
│ ─ Práctica autónoma + rúbrica  │
│ ─ Lectura / recurso aplicado   │
│ ─ Resumen descargable (PDF)    │
│ ─ Mini-autoevaluación          │
│ ─ Ampliación (opcional)        │
├───────────────────────────────┤
│ ▓▓▓▓▓▓▓░░░  Progreso del tema  │
│ [Ajustes de lectura: A A A ☑dislexia]│
└───────────────────────────────┘
```

**Escritorio:** columna de contenido central (máx. ~70 caracteres por línea) + índice lateral
fijo con los 10 bloques y el progreso. En móvil, el índice colapsa en un botón.

### 1.4 Componente de actividad (ejemplo: opción múltiple con feedback)

```
┌───────────────────────────────┐
│ Elige la opción correcta       │
│ "En la oración «El niño corre» │
│  el sujeto es…"                │
│  ○ niño                        │
│  ● El niño          ✓          │
│  ○ corre                       │
│                                │
│  ✓ Correcto. El sujeto es      │
│    «El niño»: indica quién     │
│    realiza la acción.          │  ← feedback explicativo, nunca solo ✓/✗
│                                │
│  [Comprobar]  [Siguiente →]    │
└───────────────────────────────┘
```

### 1.5 Panel personal (progreso, solo en el dispositivo)

```
┌───────────────────────────────┐
│ Tu progreso                    │
├───────────────────────────────┤
│ Gramática      ▓▓▓▓▓░░ 5/10    │
│ Ortografía     ▓▓▓░░░░ 3/8     │
│ …                              │
├───────────────────────────────┤
│ Errores frecuentes             │
│ · Acentuación diacrítica (×3)  │
│ Próximo repaso: hoy            │
├───────────────────────────────┤
│ [Exportar progreso] [Borrar]   │
└───────────────────────────────┘
```

---

## 2. Modelo de datos

### 2.1 Contenido (vive en el repositorio, estático y versionado)

| Entidad              | Campos principales                                                                                                                                                                                                                                                                                               |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **curso**            | `id` (9-egb…), `nombre`, `orden`, `descripcion`, `temas[]`                                                                                                                                                                                                                                                       |
| **eje**              | `id` (GRA…), `nombre`, `descripcion`, `colorToken`, `icono`, `orden`                                                                                                                                                                                                                                             |
| **tema**             | `id` (slug), `cursoId`, `titulo`, `ejeId`, `objetivos[]`, `dificultad` (1-3), `tiempoMin`, `prerrequisitos[]`, `unidadInterna`, `trimestreInterno`, `publicado` (bool), `estadoRevision` (`borrador`/`ia-pendiente`/`revisado-docente`), `version`, `bloques[]`, `obrasVinculadas[]`, `glosario[]`, `recursos[]` |
| **bloque**           | `tipo` (`activacion`/`explicacion`/`ejemplos`/`practicaGuiada`/`practicaAutonoma`/`lectura`/`resumen`/`autoevaluacion`/`ampliacion`), `orden`, `mdx`, `actividades[]`                                                                                                                                            |
| **actividad**        | `id`, `temaId`, `tipo` (enum de 18), `enunciado`, `opciones[]`, `correcta`, `retroalimentacion`, `dificultad`, `ejeId`, `tiempoMin`, `rubricaId?`, `audioId?`                                                                                                                                                    |
| **pregunta** (banco) | `id`, `cursoId`, `temaId?`, `ejeId`, `dificultad`, `destreza?`, `tipo`, `enunciado`, `opciones[]`, `correcta`, `retroalimentacion`, `etiquetas[]`                                                                                                                                                                |
| **lectura / obra**   | `id`, `titulo`, `autor`, `epoca`, `genero`, `contexto`, `estadoDerechos` (`publico`/`protegido`), `licencia`, `fuenteUrl`, `guiaLectura[]`, `glosario[]`, `preguntas[]` (literal/inferencial/crítico)                                                                                                            |
| **rubrica**          | `id`, `titulo`, `criterios[{ nombre, niveles[{ nivel, descriptor }] }]`                                                                                                                                                                                                                                          |
| **glosario**         | `id`, `termino`, `definicion`, `cursos[]`, `ejes[]`, `ejemplos[]`                                                                                                                                                                                                                                                |
| **insignia**         | `id`, `nombre`, `descripcion`, `criterio`                                                                                                                                                                                                                                                                        |
| **simulacro**        | `id`, `cursoId`, `ejes[]`, `nPreguntas`, `duracionMin` (preguntas aleatorias del banco)                                                                                                                                                                                                                          |

**Tipos de actividad (18):** opción múltiple, completar, ordenar, emparejar, arrastrar y soltar,
clasificar, corregir errores, dictado, subrayado/anotación, análisis guiado, redacción con rúbrica,
verdadero/falso con justificación, línea de tiempo, organizador gráfico interactivo, juego de roles,
práctica oral con grabación local, debate guiado.

### 2.2 Progreso (vive en el dispositivo; nunca sale de él)

| Entidad              | Campos principales                                                                                                                      |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| **perfilLocal**      | `cursoActivo`, `preferencias` (tema claro/oscuro, tamaño de lectura, dislexia, reducción de movimiento), `ultimaVisita`, `ultimoTemaId` |
| **progresoTema**     | `temaId`, `estado` (`no-iniciado`/`en-progreso`/`completado`/`dominado`), `bloquesCompletados[]`, `porcentaje`, `ultimaVisita`          |
| **intentoActividad** | `actividadId`, `temaId`, `fecha`, `respuesta`, `correcto`, `tiempoMs`                                                                   |
| **errorRegistro**    | `actividadId`, `temaId`, `ejeId`, `vecesFallado`, `ultimaVez`, `proximaRevision` (repaso espaciado)                                     |
| **borrador**         | `id`, `tipoTexto`, `temaId`, `contenido`, `actualizado`                                                                                 |
| **paqueteProgreso**  | `versionEsquema`, `exportadoEn`, todos los datos anteriores (para exportar/importar)                                                    |

**Privacidad:** no hay nombre, correo ni identificadores personales. La exportación es opcional y
manual; borrar los datos del navegador borra el progreso (se avisa en la interfaz y en la página
de Privacidad). Sin cuentas, sin rastreo, sin publicidad.

---

## 3. Mapeo de los 68 temas de 9.º EGB a ejes

> `GRA` Gramática · `ORT` Ortografía y puntuación · `LEX` Léxico y semántica · `LEC` Lectura crítica ·
> `ESC` Escritura · `TIP` Tipos textuales · `LIT` Literatura · `ORA` Oralidad/oratoria · `SOC` Lengua y
> sociedad · `DIG` Cultura digital · `CIT` Citas y honestidad · `TRA` Transversal.

### 3.1 Bloque base (10)

| #   | Tema                                                                                                                                   | Eje | Nota                                             |
| --- | -------------------------------------------------------------------------------------------------------------------------------------- | --- | ------------------------------------------------ |
| 1   | La construcción sustantiva                                                                                                             | GRA |                                                  |
| 2   | Ortografía                                                                                                                             | ORT |                                                  |
| 3   | Verbos regulares e irregulares (sujeto, predicado, artículo, preposición, conjunción, interjección)                                    | GRA | Bloque denso; valorar dividir en subtemas        |
| 4   | Signos de puntuación (punto, coma, dos puntos, punto y coma, comillas, apóstrofo, raya, exclamación, interrogación, paréntesis, guion) | ORT | Convive con "Los dos puntos" y "El punto y coma" |
| 5   | Abreviaturas de palabras                                                                                                               | ORT |                                                  |
| 6   | Sinónimos y antónimos                                                                                                                  | LEX |                                                  |
| 7   | Uso del diccionario                                                                                                                    | LEX |                                                  |
| 8   | Dictado                                                                                                                                | ORT | Enlaza con el Laboratorio de dictado (Fase 5)    |
| 9   | Lectura crítica                                                                                                                        | LEC |                                                  |
| 10  | Literatura Universal                                                                                                                   | LIT |                                                  |

### 3.2 Temas adicionales (58)

| #   | Tema                                                    | Eje | Nota                                                  |
| --- | ------------------------------------------------------- | --- | ----------------------------------------------------- |
| 11  | El espejo de Matsuyama                                  | LIT | Obra: verificar autor/edición/derechos                |
| 12  | Nacimiento de la escritura                              | SOC | Historia de la lengua                                 |
| 13  | La conversación                                         | ORA |                                                       |
| 14  | La oración gramatical                                   | GRA |                                                       |
| 15  | Signos para citar: comillas y raya                      | CIT | Se solapa con el bloque base de puntuación            |
| 16  | Campo léxico y semántico                                | LEX |                                                       |
| 17  | El párrafo explicativo                                  | ESC |                                                       |
| 18  | El plagio y la copia                                    | CIT |                                                       |
| 19  | El mito                                                 | LIT | Relación con "El mito: contexto histórico"            |
| 20  | Base teórica de la oratoria                             | ORA | Repetido en otros cursos                              |
| 21  | Seguridad vial                                          | TRA | Inserción transversal                                 |
| 22  | Urashima, el pescador                                   | LIT | Obra: verificar derechos                              |
| 23  | Las preposiciones                                       | GRA |                                                       |
| 24  | Influencia de la escritura                              | SOC |                                                       |
| 25  | Mesa redonda                                            | ORA |                                                       |
| 26  | Oraciones activas y pasivas                             | GRA |                                                       |
| 27  | Estilo directo e indirecto                              | GRA |                                                       |
| 28  | La coherencia y la cohesión                             | ESC | También lectura                                       |
| 29  | Citas textuales                                         | CIT | Repetido en 10.º                                      |
| 30  | La noticia                                              | TIP |                                                       |
| 31  | El mito: contexto histórico                             | LIT | ¿Subtema de "El mito"?                                |
| 32  | Inserción socioemocional                                | TRA | Transversal                                           |
| 33  | El Club Limonada                                        | LIT | Obra: verificar autor/edición/derechos                |
| 34  | Textos valiosos de la Antigüedad                        | LIT |                                                       |
| 35  | Argumentar una opinión                                  | ORA | También podría ser ESC                                |
| 36  | Las oraciones transitivas, intransitivas e impersonales | GRA |                                                       |
| 37  | Conectores: aditivos, disyuntivos y ejemplificadores    | GRA |                                                       |
| 38  | Uso de la grafía h                                      | ORT |                                                       |
| 39  | Cita de paráfrasis                                      | CIT |                                                       |
| 40  | El reportaje                                            | TIP |                                                       |
| 41  | La canción                                              | LIT |                                                       |
| 42  | Buenas prácticas en la oratoria                         | ORA |                                                       |
| 43  | El Hombre de Plata                                      | LIT | Obra: verificar autor/edición/derechos                |
| 44  | Variación lingüística                                   | SOC | Se solapa con "Variación geográfica" e "individuales" |
| 45  | Intencionalidad comunicativa                            | LEC |                                                       |
| 46  | Las oraciones reflexivas y recíprocas                   | GRA |                                                       |
| 47  | Acentuación diacrítica                                  | ORT |                                                       |
| 48  | Cita de periódicos impresos y en línea                  | CIT |                                                       |
| 49  | La reseña                                               | TIP |                                                       |
| 50  | Cantos tradicionales                                    | LIT | Nombre a definir con el docente                       |
| 51  | Educación financiera                                    | TRA | Transversal                                           |
| 52  | El médico a palos                                       | LIT | Obra (Molière, dominio público; verificar traducción) |
| 53  | Variación geográfica                                    | SOC | Se solapa con "Variación lingüística"                 |
| 54  | El debate                                               | ORA | Repetido en otros cursos                              |
| 55  | Los dos puntos                                          | ORT | Solapa con el bloque base                             |
| 56  | El propósito comunicativo de un texto                   | LEC |                                                       |
| 57  | Texto expositivo                                        | TIP |                                                       |
| 58  | Cita de un blog                                         | CIT |                                                       |
| 59  | El teatro y sus elementos                               | LIT |                                                       |
| 60  | La oratoria como medio de protesta                      | ORA |                                                       |
| 61  | Date la buena vida                                      | LIT | Obra: verificar autor/edición/derechos                |
| 62  | Las variaciones individuales de la lengua               | SOC | Se solapa con "Variación lingüística/geográfica"      |
| 63  | Género teatral: contexto histórico                      | LIT |                                                       |
| 64  | El conversatorio                                        | ORA |                                                       |
| 65  | El punto y coma                                         | ORT | Solapa con el bloque base                             |
| 66  | La oración compuesta                                    | GRA | Repetido en 10.º                                      |
| 67  | Cita de revistas impresas y en línea                    | CIT |                                                       |
| 68  | Ensayo literario                                        | TIP | Podría ubicarse en LIT                                |

### 3.3 Distribución por eje (9.º EGB)

| Eje       | Nº de temas |
| --------- | ----------- |
| GRA       | 10          |
| ORT       | 8           |
| LEX       | 3           |
| LEC       | 3           |
| ESC       | 2           |
| TIP       | 5           |
| LIT       | 14          |
| ORA       | 8           |
| SOC       | 5           |
| CIT       | 7           |
| TRA       | 3           |
| **Total** | **68**      |

### 3.4 Dudas del curso piloto (para el docente)

- **Solapamientos a resolver:** puntuación base vs. "Los dos puntos"/"El punto y coma";
  "El mito" vs. "El mito: contexto histórico"; "Variación lingüística" vs. "Variación geográfica"
  vs. "Variaciones individuales de la lengua".
- **Obras y derechos:** _El espejo de Matsuyama, Urashima el pescador, El Club Limonada,
  El Hombre de Plata, El médico a palos, Date la buena vida_. **Resuelto:** son lecturas del plan de
  estudio del libro Santillana; se trabaja con la edición del libro y no se reproducen textos
  completos.
- **"Cantos tradicionales":** definir alcance. **Resuelto:** aparece en el plan de estudio del libro
  Santillana; se trabaja como conjunto de composiciones de tradición oral.
- **"Argumentar una opinión":** confirmar si es oral (ORA) o escrita (ESC).

---

## 4. Siguiente paso tras la aprobación

Al aprobar este documento, la Fase 1 arranca con: instalación del entorno (Node + Git),
repositorio inicial, CI en GitHub Actions, despliegue en Vercel, sistema de diseño "Río & Selva",
esquema de contenido validado con Zod y capa de persistencia local.
