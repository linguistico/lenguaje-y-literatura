# Cómo agregar o editar un tema

El contenido de LetraLab son **datos**, no código. Se edita en el repositorio y el sitio se
reconstruye solo. Nunca hay que tocar componentes para cambiar un texto.

> Estado: los temas ya se cargan desde `src/content/temas/` (archivos **MDX**) y se validan con Zod
> en `src/content.config.ts`. Un tema solo se muestra con `publicado: true`.
>
> Ejemplo completo: `src/content/temas/9-egb/la-oracion-gramatical.mdx`.

## Reglas de oro

1. **No inventar** autores, fechas, citas ni referencias. Si hay duda, se marca y se pregunta.
2. **Derechos:** usar dominio público o fragmentos breves con enlace legítimo; nunca obras completas
   protegidas.
3. Todo texto generado con IA se marca `estadoRevision: "ia-pendiente"` y **no se publica** hasta
   que el docente lo revise (`revisado-docente`).
4. Un tema solo se muestra al estudiante cuando tiene `publicado: true`.

## Campos de un tema

| Campo              | Obligatorio | Descripción                                                                                             |
| ------------------ | ----------- | ------------------------------------------------------------------------------------------------------- |
| `id`               | Sí          | Slug único (minúsculas, guiones): `la-oracion-gramatical`                                               |
| `curso`            | Sí          | `9-egb`, `10-egb`, `1-bgu`, `2-bgu`, `3-bgu`                                                            |
| `titulo`           | Sí          | Título visible                                                                                          |
| `eje`              | Sí          | Uno de los 12 ejes (`GRA`, `ORT`, `LEX`, `LEC`, `ESC`, `TIP`, `LIT`, `ORA`, `SOC`, `DIG`, `CIT`, `TRA`) |
| `objetivos`        | Sí          | Lista de objetivos ("Al terminar sabrás…")                                                              |
| `dificultad`       | Sí          | `1`, `2` o `3`                                                                                          |
| `tiempoMin`        | Sí          | Tiempo estimado en minutos                                                                              |
| `prerrequisitos`   | No          | Ids de temas previos                                                                                    |
| `unidadInterna`    | No          | Unidad de la planificación (interno, no se muestra)                                                     |
| `trimestreInterno` | No          | Trimestre de la planificación (interno)                                                                 |
| `publicado`        | No          | `false` por defecto (oculto)                                                                            |
| `estadoRevision`   | No          | `borrador` · `ia-pendiente` · `revisado-docente`                                                        |
| `version`          | No          | Número de versión del tema                                                                              |
| `bloques`          | No          | Bloques del tema (activación, explicación, práctica…)                                                   |
| `obrasVinculadas`  | No          | Ids de obras de la biblioteca                                                                           |
| `glosario`         | No          | Ids de términos del glosario                                                                            |

Los **bloques** siguen la plantilla estándar: `activacion`, `explicacion`, `ejemplos`,
`practica-guiada`, `practica-autonoma`, `lectura`, `resumen`, `autoevaluacion`, `ampliacion`.

## Flujo editorial (Git)

1. Crear una rama: `contenido/nombre-del-tema`.
2. Editar o crear el archivo del tema (JSON/MDX) en `src/content/`.
3. Ejecutar `npm run build` en local; si el esquema no valida, el build falla y dice qué campo.
4. Abrir un _Pull Request_; Vercel genera una **preview** para revisar en el navegador.
5. Al aprobar el docente y pasar la CI, se fusiona a `main` y Vercel publica.

## Ocultar un tema

Poner `publicado: false`. El tema deja de aparecer, sin borrar el archivo ni perder el historial.
