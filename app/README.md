# Guía interactiva: Médula ósea y hematopoyesis

Aplicación web local (Vite + React + TypeScript) construida a partir del Capítulo 9 de
*Introducción a la histología veterinaria* (UNLP), el `Documento_completo.pdf` de la carpeta superior.

## Ejecutar

- **Doble clic** en `Iniciar-guia.bat` (carpeta superior), o bien:
- `npm install` (solo la primera vez) y luego `npm run dev`; abre http://localhost:5173

## Versión estática (sin servidor de desarrollo)

`npm run build` genera `dist/`. Se sirve con `npm run preview`.

## Estructura

- `src/content/`: contenido como datos (módulos, glosario, células, estadios, cuestionarios y tarjetas por módulo en `modules/mXX.ts`)
- `src/pages/lessons/MXX.tsx`: una lección por módulo
- `src/components/diagrams/`: diagramas y simuladores SVG interactivos
- `public/figuras/`: figuras originales extraídas del PDF

El progreso, las puntuaciones y las cajas de las tarjetas se guardan en el `localStorage` del navegador.
