---
title: Golf AI Coach
description: Aplicación web para analizar el swing de golf con visión artificial en el propio móvil, con métricas que indican cómo se calculan y con qué confianza.
status: en-desarrollo
year: 2026
period: 2026 – actualidad
featured: true
tags: [React, TypeScript, Vite, MediaPipe, IndexedDB, PWA, Docker, Nginx, Arduino]
categories: [Visión artificial, Aplicación web, Hardware]
goal: Disponer de un entrenador de golf personal que convierta vídeos del swing en datos objetivos, sin suscripciones ni dispositivos cerrados.
problem: Las apps de análisis de swing suelen dar cifras sin explicar de dónde salen o exigen hardware de pago. Aquí cada métrica dice si es una medición, una estimación 2D o una aproximación, y el vídeo nunca sale del dispositivo.
features:
  - Análisis del swing en el navegador con MediaPipe Pose (33 puntos), sin subir el vídeo a ningún servidor.
  - Detección automática de las 8 fases del swing, corregible fotograma a fotograma.
  - 20 métricas técnicas, cada una con su fórmula, su fuente de datos y un nivel de confianza.
  - Lectura de los FPS reales de captura del archivo para medir bien los vídeos a cámara lenta.
  - Historial de sesiones, estadísticas por palo y comparación entre swings.
  - Aplicación instalable (PWA) que funciona sin conexión.
source: plongueira/golf
cover: ../../assets/projects/golf-ai-coach/cover.webp
coverAlt: Fotograma de un swing en un campo de prácticas con el esqueleto detectado por la aplicación superpuesto sobre el golfista y la etiqueta «Impacto».
coverCaption: Fase de impacto detectada por la aplicación. Fotograma del vídeo de prueba «Golf swing practice - Kanagawa - slow motion» de Nesnad (Wikimedia Commons, CC BY 4.0), con el análisis superpuesto; no es una grabación propia.
screenshots:
  - src: ../../assets/projects/golf-ai-coach/analisis-escritorio.webp
    alt: Pantalla de análisis en escritorio con el vídeo, el esqueleto, la línea de tiempo con las fases marcadas y los avisos de calidad del vídeo.
    caption: Pantalla de análisis con las fases marcadas sobre la línea de tiempo. La aplicación avisa de que el golfista ocupa poco encuadre y de que el vídeo empieza después del address.
  - src: ../../assets/projects/golf-ai-coach/fases-movil.webp
    alt: Panel de fases del swing en el móvil, con la confianza de cada fase y las fases que no se han podido marcar.
    caption: Fases detectadas con su confianza. Las que no se pueden detectar quedan sin marcar en lugar de inventarse.
  - src: ../../assets/projects/golf-ai-coach/metrica-movil.webp
    alt: Detalle de una métrica en el móvil con su tipo, confianza, cálculo, fórmula, fuente de datos y limitaciones.
    caption: Cada métrica explica su cálculo, su fuente y sus limitaciones. Los valores de estas capturas no son representativos (vídeo de prueba a cámara lenta).
  - src: ../../assets/projects/golf-ai-coach/carcasa-render.webp
    alt: Render 3D de la carcasa de la pulsera, abierta, con su tapa y las trabillas para la correa.
    caption: Render del diseño paramétrico de la carcasa de la pulsera (OpenSCAD). Aún no está fabricada.
updated: 2026-12-01
---

Golf AI Coach es un proyecto personal para entrenar el swing con datos. El móvil graba el golpe y la
aplicación, que se ejecuta en el propio navegador, detecta el cuerpo, identifica las fases del movimiento
y calcula métricas técnicas que se guardan en un historial de entrenamientos.

Es una **primera versión funcional**: el recorrido completo funciona en el navegador de escritorio, pero
aún falta validarla en el móvil y calibrar la precisión con swings propios. Todavía no está publicada.

## Cómo funciona

1. Se importa un vídeo y la aplicación lee sus metadatos (contenedor, códec y FPS reales de captura).
   Así distingue un vídeo a cámara lenta de uno normal y mide los tiempos en tiempo real.
2. MediaPipe Pose Landmarker recorre el vídeo a la frecuencia elegida (hasta 240 FPS) y obtiene 33 puntos
   del cuerpo por fotograma, en el dispositivo y con aceleración por GPU cuando está disponible.
3. Un motor en TypeScript puro detecta las ocho fases (address, takeaway, backswing, top, downswing,
   impacto, follow-through y finish) a partir de la altura y la velocidad de las manos.
4. Con las fases se calculan 20 métricas: tiempos y tempo, ángulos e inclinaciones, desplazamientos de
   cabeza y cadera. Las distancias se expresan en proporción al torso para no depender de la cámara.
5. El usuario puede corregir cualquier fase y las métricas se recalculan al momento.

## Medir con honestidad

La aplicación no muestra velocidad del palo, de la bola, spin ni distancias, porque una cámara no puede
medirlos de forma fiable. Cada métrica indica su tipo, su fórmula y su confianza, que depende de la
calidad de la detección y de las fases usadas. Si el vídeo empieza tarde o el golfista sale pequeño, la
aplicación lo avisa en lugar de inventar valores.

## Arquitectura

- **Núcleo puro** (`core`): pose, fases, métricas, metadatos de vídeo y sensores, sin dependencias del
  navegador. Está cubierto por 77 tests automáticos.
- **Servicios**: MediaPipe, IndexedDB, copias de seguridad en JSON y avisos de riesgo de pérdida de datos.
- **Interfaz**: React y TypeScript estricto, *mobile-first*.
- **Privacidad**: sin cuentas ni servidores de datos; los vídeos y entrenamientos viven solo en el
  dispositivo. La telemetría de terceros de MediaPipe se bloquea con una política CSP.
- **Infraestructura preparada**: imagen Docker en dos etapas que no se construye si fallan los tests, Nginx
  sin privilegios con cabeceras de seguridad y Caddy para HTTPS. Aún no está desplegada.

## Hardware en diseño

La siguiente etapa es una pulsera propia con un sensor de movimiento (IMU) en la mano, conectada por
Bluetooth LE, para sincronizar sus datos con el vídeo. Ya existen el protocolo de comunicación (probado
con un transporte simulado), el firmware para Arduino y una carcasa paramétrica diseñada en OpenSCAD.
La pulsera **no está construida** y el firmware no se ha probado en una placa real.

## Próximos pasos

- Validar la aplicación en el móvil y calibrar las fases con swings reales.
- Desplegarla en un servidor propio con HTTPS.
- Construir la pulsera y conectarla mediante una app nativa.
- Fusionar los datos del vídeo y del sensor.

## Sobre las capturas

Las capturas son de la aplicación real, ejecutada en local. Como material de demostración se ha usado el
vídeo de prueba [«Golf swing practice - Kanagawa - slow motion - 2023 June 13»](https://commons.wikimedia.org/wiki/File:Golf_swing_practice_-_Kanagawa_-_slow_motion_-_2023_June_13.webm),
de **Nesnad**, publicado en Wikimedia Commons con licencia
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Las imágenes muestran fotogramas de ese vídeo
con el análisis de la aplicación superpuesto. No es una grabación propia y, al ser un vídeo a cámara lenta
con el golfista lejos de la cámara, los valores que aparecen no son representativos.
