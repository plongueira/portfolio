# Portfolio

Web personal de **Pablo Longueira Failde** (Software Engineer), hecha con [Astro](https://astro.build),
CSS nativo y Markdown. Se publica en GitHub Pages bajo la ruta `/portfolio/`.

## Estado actual

| Sección | Contenido |
|---|---|
| Inicio | Nombre, titular «Software Engineer», texto secundario y los tres primeros proyectos. |
| Sobre mí | Biografía, áreas de interés (etiquetas) y ubicación (📍 Galicia, España). |
| Proyectos | Listado con estado y una ficha por proyecto en `/proyectos/<slug>/`. |
| Blog | Preparado, todavía sin artículos. |
| Contacto | «¿Hablamos?»: email destacado, LinkedIn, GitHub y ubicación. |

Proyectos publicados:

| Proyecto | Estado | Notas |
|---|---|---|
| [Golf AI Coach](src/content/projects/golf-ai-coach.md) | En desarrollo · destacado | Repositorio privado: la ficha no enlaza al código ni a una demo. Las capturas son de la app real con un vídeo de prueba de Wikimedia Commons (Nesnad, CC BY 4.0), acreditado en la ficha. |

Pendiente: CV en PDF (campo `cv` de `site.ts`, sin botón mientras esté vacío) e imagen para compartir en
redes (`og:image`).

## Ejecutar en local (Docker)

Solo necesitas Docker Desktop; no hace falta instalar Node.js.

```sh
docker compose up        # instala dependencias y arranca en http://localhost:4321
docker compose down      # para el contenedor
```

Los cambios en los archivos se ven al momento en el navegador.

En Docker, el servidor arranca con `--ignore-lock`. Astro suele guardar un bloqueo en `.astro/dev.json` para no lanzar dos servidores a la vez. Ese archivo queda en tu carpeta, sobrevive a los reinicios del contenedor y provocaba el error `Another astro dev server is already running`. En el contenedor solo hay un servidor, así que el bloqueo no hace falta. Si ves ese error tras actualizar desde una versión anterior, puedes borrar `.astro/dev.json` sin problema.

Compilar la web estática (se genera en `dist/`):

```sh
docker compose run --rm web sh -c "npm ci && npm run build"
```

Las dependencias viven en un volumen de Docker (`node_modules`), no en tu carpeta. Si alguna vez quieres reinstalarlas desde cero: `docker compose down -v`.

Local, CI y publicación usan la misma imagen (`node:26-bookworm-slim`) y el mismo `package-lock.json` con `npm ci`.

### Añadir o actualizar una dependencia

El lockfile se genera siempre dentro del contenedor:

```sh
docker compose run --rm web npm install <paquete>
```

## CI y publicación

- **CI** (`.github/workflows/ci.yml`): en cada push y Pull Request a `main` compila la web. No publica nada.
- **Publicación** (`.github/workflows/release.yml`): al publicar una Release en GitHub, compila el código de su tag y lo despliega en GitHub Pages. Las Releases marcadas como *pre-release* se ignoran.

### Configuración de GitHub (una sola vez)

1. **Settings → Pages → Build and deployment → Source:** elige **GitHub Actions**. Si se queda en *Deploy from a branch*, GitHub ejecuta en cada push su propio workflow `pages build and deployment` con Jekyll. Ese workflow no está en el repositorio y falla al intentar procesar los archivos de Astro.
2. **Settings → Environments → github-pages → Deployment branches and tags:** añade una regla de tag (por ejemplo `v*`). Por defecto este entorno solo permite desplegar desde `main`, y las Releases se ejecutan desde un tag.

La URL pública y la ruta base (por ejemplo `/portfolio`) no están escritas en el código. El workflow las lee de la configuración de Pages durante la publicación. Si más adelante añades un dominio propio en Settings → Pages, se ajustan solas.

### Publicar una versión

1. Comprueba que la CI de `main` está en verde.
2. En GitHub: **Releases → Draft a new release**, crea un tag nuevo (por ejemplo `v1.0.0`) sobre `main` y pulsa **Publish release**.
3. Sigue el progreso en la pestaña **Actions**. Al terminar, la URL aparece en el entorno `github-pages`.

## Dónde está cada cosa

```
compose.yaml           ← entorno de desarrollo con Docker
.github/workflows/     ← CI (ci.yml) y publicación (release.yml)
src/
  data/site.ts         ← tus datos personales (nombre, bio, intereses, email, enlaces, CV)
  content/blog/        ← artículos (.md)
  content/projects/    ← proyectos (.md), uno por ficha
  assets/projects/     ← imágenes de cada proyecto (<slug>/)
  components/          ← listado de proyectos, etiquetas de estado, ubicación…
  content.config.ts    ← campos de artículos y proyectos
  pages/               ← una página por archivo (la ruta sale del nombre)
  pages/proyectos/[slug].astro ← plantilla de las fichas de proyecto
.claude/skills/add-project-to-portfolio/ ← Skill para añadir o actualizar proyectos
  layouts/Base.astro   ← cabecera, navegación y pie
  styles/global.css    ← todos los estilos (colores y fuentes arriba del todo)
  lib/url.ts           ← url('/ruta/'): úsalo en los enlaces internos para que funcionen en GitHub Pages
```

## Datos personales

Edita `src/data/site.ts`. Es la única fuente de los datos personales: nombre, profesión, titular y texto
de portada (también descripción SEO), ubicación, email, biografía (`about`, admite `<strong>`), áreas de
interés (`interests`), CV (`cv`) y perfiles (`links`). La cabecera, el pie, Sobre mí, Contacto y los
metadatos (título, descripción, Open Graph) se generan a partir de ellos.

Para publicar el CV: copia el PDF en `public/` y pon su ruta en `cv` (por ejemplo `'/cv.pdf'`). Con el
campo vacío no aparece ningún botón.

Los enlaces externos de Contacto y del pie se abren en una pestaña nueva con `rel="me noopener noreferrer"`
y un aviso para lectores de pantalla.

## Añadir un artículo

Crea `src/content/blog/mi-articulo.md`. El nombre del archivo es la URL (`/blog/mi-articulo/`).

```md
---
title: Título del artículo
description: Resumen de una frase.
date: 2026-11-10
---

Texto en Markdown.
```

## Añadir un proyecto

La forma recomendada es la Skill de Claude Code: `/add-project-to-portfolio <url-de-github | ruta-local>`
(ver `.claude/skills/add-project-to-portfolio/`). Analiza el repositorio, te presenta una propuesta y solo
modifica la web cuando la apruebas. Sirve también para actualizar un proyecto que ya existe.

A mano: crea `src/content/projects/mi-proyecto.md`. El nombre del archivo es la URL de la ficha
(`/proyectos/mi-proyecto/`) y el texto Markdown es la descripción completa. Los campos están definidos (y
se validan al compilar) en `src/content.config.ts`. Solo `title`, `description`, `status` y `year` son
obligatorios.

```md
---
title: Nombre del proyecto
description: Qué es y qué problema resuelve, en una o dos frases.
status: en-desarrollo   # terminado · en-desarrollo · prototipo · experimento · archivado
year: 2026
period: 2026 – actualidad
featured: true          # aparece primero y en la portada
tags: [Astro, TypeScript]          # tecnologías
categories: [Web]
goal: Para qué existe el proyecto.
problem: Qué problema resuelve.
features:
  - Funcionalidad verificada 1
  - Funcionalidad verificada 2
url: https://ejemplo.com                     # demo pública
repo: https://github.com/usuario/proyecto    # solo si el repositorio es público
source: usuario/proyecto                     # identificador de origen (no se muestra)
cover: ../../assets/projects/mi-proyecto/cover.png
coverAlt: Pantalla principal de la aplicación
coverCaption: Pie de la portada (créditos, licencias)
screenshots:
  - src: ../../assets/projects/mi-proyecto/detalle.png
    alt: Descripción de la captura
    caption: Pie de foto opcional
updated: 2026-12-01
---

Descripción completa, detalles técnicos e información adicional.
```

Las imágenes van en `src/assets/projects/<slug>/` (PNG, JPG o WebP). Astro genera al compilar versiones
WebP redimensionadas; no hace falta optimizarlas a mano.

Los proyectos destacados aparecen primero; después, del más reciente al más antiguo. Los tres primeros salen
también en la portada.
