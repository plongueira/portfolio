---
name: add-project-to-portfolio
description: Analiza un repositorio (URL de GitHub o ruta local) y prepara su ficha para el portfolio Astro de este repositorio; tras la aprobación explícita del usuario, la añade o actualiza. Úsala cuando el usuario quiera añadir, incorporar, publicar o actualizar un proyecto en el portfolio.
argument-hint: <url-de-github | ruta-local>
---

# Añadir o actualizar un proyecto en el portfolio

Entrada: `$ARGUMENTS` (una URL de GitHub o una ruta local). Si falta, pídela y detente.

Proyectos que ya existen en el portfolio (slug · campo):

!`grep -H -E '^(title|status|source|repo):' src/content/projects/*.md 2>/dev/null || echo "(todavía no hay proyectos)"`

## Reglas que no se rompen nunca

1. **Dos etapas.** La etapa A no modifica ningún archivo del portfolio. La etapa B solo empieza cuando
   el usuario aprueba la propuesta de forma explícita en su mensaje ("adelante", "aprobado", "sí, añádelo").
   Un silencio, una pregunta o una aprobación parcial no son una aprobación. Si pide cambios, rehaz la
   propuesta y vuelve a esperar.
2. **Nada de git ni despliegues.** No hagas `git add`, commit, push, tags ni Releases (las Releases publican
   la web). No toques el repositorio analizado: ni archivos, ni ramas, ni su visibilidad.
3. **No inventes nada.** Cada afirmación de la ficha (funcionalidad, tecnología, estado, cifra) tiene que
   salir de un archivo del repositorio o de algo que haya dicho el usuario. Sin usuarios, resultados,
   métricas ni logros supuestos. Si dudas, déjalo fuera o pregunta.
4. **Estado honesto.** Un prototipo o una primera versión no se presentan como producto terminado. Lo
   planificado no aparece como hecho.
5. **Privacidad.** Usa solo accesos ya autorizados (git y credenciales existentes). Si el repositorio es
   privado, no enlaces el código y no publiques datos internos: rutas locales, IPs, correos, dominios no
   públicos, secretos, nombres de terceros, datos personales o detalles que el README marque como privados.
6. **Imágenes auténticas.** Solo capturas, diagramas o renders que existan de verdad, descritos como lo que
   son. Nunca mockups, imágenes genéricas o ilustraciones que sugieran funciones que no existen.
7. **Un proyecto, una ficha.** Si ya existe, propón actualizarlo; nunca crees un duplicado.

## Cómo está construido el portfolio (compruébalo, puede haber cambiado)

- **Astro** con content collections. Web estática publicada en GitHub Pages bajo una ruta base
  (`/portfolio`), sin backend. No añadas dependencias, servicios ni otro sistema de datos.
- **Un proyecto = un archivo** `src/content/projects/<slug>.md`. El nombre del archivo es el slug y la URL
  de la ficha (`/proyectos/<slug>/`). El frontmatter son los datos; el cuerpo Markdown, la descripción
  completa de la ficha.
- **El esquema es la fuente de verdad**: lee `src/content.config.ts` antes de redactar. Si un campo de
  esta guía ya no existe o hay campos nuevos, manda el esquema. El estado es obligatorio
  (`terminado · en-desarrollo · prototipo · experimento · archivado`).
- **Imágenes** en `src/assets/projects/<slug>/`, referenciadas desde el `.md` con rutas relativas
  (`../../assets/projects/<slug>/cover.png`). Astro las convierte a WebP con varios tamaños al compilar.
- Componentes que pintan los datos: `src/components/ProjectList.astro` (tarjetas),
  `src/components/ProjectStatus.astro` (estado y destacado) y `src/pages/proyectos/[slug].astro` (ficha).
  No los dupliques; si hace falta un campo nuevo, propónlo en la etapa A como cambio aparte.
- **Sin Node en el equipo**: todo se ejecuta con Docker (ver `README.md` y `compose.yaml`).
- **No hay tests** en el portfolio: el build valida el esquema, las imágenes y las rutas.

## Etapa A — Preparación (solo lectura)

### A1. Localizar el repositorio

- **Ruta local**: úsala directamente. Lee `git -C <ruta> remote get-url origin` para conocer `owner/repo`.
- **URL de GitHub** (`https://github.com/<owner>/<repo>`): busca primero un clon local en
  `C:/Users/PabloLongueiraFailde/projects/<repo>` cuyo `origin` coincida. Si no lo hay, clona en el
  directorio scratchpad de la sesión con `git clone --depth 1 <url>`, usando las credenciales que ya
  existan. Si falla, explica por qué y detente; no pidas tokens ni cambies permisos.
- `gh` no está instalado. Para saber si el repositorio es público, sin credenciales:
  `curl -s -o /dev/null -w "%{http_code}" https://api.github.com/repos/<owner>/<repo>`
  → `200` público; `404` privado o inexistente (trátalo como privado).
- Anota si el clon local tiene cambios sin commit o commits sin subir (`git status -sb`): la ficha debe
  describir lo que está en el repositorio, y conviene avisar si hay diferencias.

### A2. Detectar si ya existe

Compara con los proyectos listados arriba, por este orden: `source` (`owner/repo`), `repo` (URL),
slug y título. Si coincide, estás en **modo actualización**: lee la ficha actual y prepara un diff de
campos (qué cambia y por qué), conservando el slug y lo que el usuario haya escrito a mano y siga siendo
cierto.

### A3. Analizar el proyecto

Lee, en este orden y sin quedarte en el README:

1. README y documentación (`docs/`, `ROADMAP`, `ARCHITECTURE`, `CHANGELOG`, specs).
2. Manifiestos y configuración: `package.json`, `pyproject.toml`, `requirements*.txt`, `Cargo.toml`,
   `go.mod`, `pom.xml`, `Dockerfile`, `compose*.yaml`, configuración del framework, workflows de CI.
3. Estructura de carpetas y código fuente principal: confirma en el código las funcionalidades que
   cuenta la documentación.
4. Tests: qué cubren. Si se pueden ejecutar sin tocar el repositorio, hazlo en un contenedor desechable
   sobre una copia (monta el repositorio en solo lectura y copia dentro del contenedor). Si no, di que no
   los has ejecutado.
5. Demo pública: `homepage` del repo, enlaces del README, GitHub Pages. Comprueba que responde
   (`curl -sI`). Una URL que no responde no se publica.
6. Historial: primer y último commit (`git log --reverse --format=%ad | head -1`, `git log -1`) para el
   período.

Clasifica cada funcionalidad con su evidencia (archivo o comando):
- **Verificada**: implementada y probada (tests que pasan, validación documentada con fecha).
- **Implementada sin validar**: el código existe pero no hay prueba real.
- **Planificada**: solo en roadmap o documentación. Nunca va en `features`; si aporta contexto, va en el
  cuerpo bajo "Próximos pasos", dicho como plan.

Elige el estado:
- `terminado`: cumple su objetivo y está en uso o publicado, sin trabajo esencial pendiente.
- `en-desarrollo`: hay una versión funcional y trabajo activo pendiente.
- `prototipo`: demuestra la idea pero no está pensado para usarse tal cual.
- `experimento`: prueba técnica o de aprendizaje.
- `archivado`: sin mantenimiento.
- `featured: true` solo si el usuario lo pide o lo aprueba en la propuesta.

### A4. Imágenes

Busca imágenes reales (excluye `node_modules`, `dist`, `build`, `.git`, `vendor`):
`find <repo> -type f \( -iname '*.png' -o -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.webp' -o -iname '*.gif' -o -iname '*.svg' \) -not -path '*/node_modules/*' -not -path '*/.git/*' -not -path '*/dist/*'`
y las imágenes enlazadas en el README. Ábrelas para ver qué muestran y clasifícalas: captura de la
aplicación, diagrama, render de diseño, foto de hardware, icono o logo, recurso de la app.

- **Portada**: solo una captura real de la aplicación o una imagen que represente el proyecto con
  honestidad. Los iconos no sirven de portada. Formato horizontal; la tarjeta la recorta a 16:9.
- **Capturas**: cada una con `alt` descriptivo y un pie que diga qué es ("Render del diseño de la
  carcasa en OpenSCAD; aún no fabricada").
- Requisitos: PNG, JPG o WebP; idealmente 1200–2400 px de ancho; menos de 2 MB por archivo. Si una
  imagen es más grande, redúcela en la etapa B dentro del contenedor del portfolio (sharp ya está
  instalado). No amplíes imágenes pequeñas. Recorta datos privados visibles (barras del navegador con
  URLs internas, nombres, correos).
- **Si no hay capturas**: dilo claramente y propón cómo conseguirlas: arrancar la app en local y
  capturarla con el navegador (si hay herramienta de navegador disponible, ofrécete a hacerlo en la etapa
  B, con datos de ejemplo y sin datos personales), capturas que aporte el usuario o la demo pública. La
  ficha funciona sin portada mientras tanto.

### A5. Redactar la propuesta

Sigue [proposal-template.md](proposal-template.md). Estilo:

- Español, profesional, natural y directo. Frases cortas. Sin superlativos ("revolucionario",
  "potente", "de última generación"), sin emojis.
- Redacción propia: explica qué es, para qué sirve y cómo está hecho. No copies párrafos del README.
- Las cifras solo si son verificables y aportan (número de tests que has visto pasar, frecuencias o
  tamaños que fija el código). Indica que es una primera versión cuando lo sea.
- `description`: 1–2 frases, ≤ 200 caracteres. `features`: 4–7 puntos, solo verificados o implementados
  (marca en la propuesta cuáles no se han validado). `tags`: tecnologías que aparecen en manifiestos o
  código, nombre oficial, 4–8. `categories`: 1–3, reutilizando las que ya usen otros proyectos.
- Cuerpo Markdown: secciones `##` breves, por ejemplo "Cómo funciona", "Arquitectura", "Decisiones
  técnicas", "Estado actual y limitaciones", "Próximos pasos".

Guarda la propuesta completa (con el `.md` exacto que escribirías) en el directorio scratchpad, da su
ruta absoluta, resume en el chat lo esencial y termina con preguntas concretas para lo que solo el
usuario puede decidir (destacado, enlaces, imágenes, datos privados dudosos) y la petición de aprobación.
**Detente aquí.**

## Etapa B — Implementación (solo tras la aprobación)

1. Vuelve a leer `src/content.config.ts` y la ficha existente si es una actualización.
2. Escribe `src/content/projects/<slug>.md` (slug en minúsculas, con guiones, estable: no lo cambies al
   actualizar, porque rompe la URL). Pon `source: <owner>/<repo>` y `updated: <fecha de hoy>`.
3. Copia las imágenes aprobadas a `src/assets/projects/<slug>/` con nombres claros (`cover.png`,
   `analisis.png`…), reduciéndolas si hace falta. No copies nada que no se haya aprobado.
4. Build con la ruta base de producción, en un contenedor (desde la raíz del portfolio):
   `docker compose run --rm -e PAGES_BASE_PATH=/portfolio web sh -c "npm ci && npm run build"`
   Corrige cualquier error de esquema o de imagen. Avisos previos que no tengan que ver con el cambio
   (por ejemplo, el blog vacío) no son errores.
5. Comprueba en `dist/`: existe `dist/proyectos/<slug>/index.html`, la tarjeta aparece en
   `dist/proyectos/index.html` (y en la portada si toca), los enlaces internos llevan `/portfolio/` y
   las imágenes salen como WebP con `srcset`.
6. Enlaces externos: `curl -sI -L` a demo y repositorio; deben responder 200 sin credenciales.
7. Diseño responsive: si hay herramienta de navegador, arranca `docker compose up -d`, revisa la ficha y
   la lista a ~375 px y ~1280 px de ancho, en tema claro y oscuro, y luego `docker compose down`. Si no
   la hay, dilo y pide al usuario que lo revise en http://localhost:4321/proyectos/<slug>/.
8. Resumen final: archivos creados o modificados (`git status --short`), qué se verificó y qué no,
   imágenes pendientes y el siguiente paso para publicar (commit y Release, **que hace el usuario o se
   hace solo si lo autoriza**).
