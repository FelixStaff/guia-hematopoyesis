# Guía interactiva: Médula ósea y hematopoyesis

**👉 Ver la guía: https://felixstaff.github.io/guia-hematopoyesis/**

Guía de estudio interactiva basada en el **Capítulo 9, «Médula ósea y hematopoyesis»** (Vanesa E. Ucedo y Sergio R. Herrera Sampóns), de
*Introducción a la histología veterinaria*, C. G. Barbeito y M. E. Diessler (coords.), Facultad de Ciencias Veterinarias, Universidad Nacional de La Plata.
El libro está disponible en acceso abierto en la [editorial de la UNLP](https://libros.unlp.edu.ar/index.php/unlp/catalog/book/2165), bajo licencia CC BY-NC-SA 4.0.

## Qué contiene

- 12 módulos en orden de aprendizaje: un módulo 0 con los conocimientos previos, los módulos 1–10 con todo el capítulo y un módulo 11 de síntesis.
- Más de 50 diagramas y simuladores interactivos propios (árbol de linajes, exploradores de estadios a escala, lazo de la EPO, reservas de granulocitos, selección tímica, endomitosis…).
- Las 13 figuras del capítulo con anotaciones interactivas.
- Glosario de unos 200 términos con definiciones emergentes, búsqueda con Ctrl+K, cuestionarios por módulo, examen de práctica y tarjetas de repaso.
- Ampliaciones y datos verificados con más de 160 fuentes externas citadas (patología clínica veterinaria, NCBI, MSD Veterinary Manual, revisiones científicas). Ver la página «Fuentes» de la guía.

El progreso y las puntuaciones se guardan solo en el `localStorage` de cada navegador.

## Ejecutar en local

```bash
cd app
npm install
npm run dev      # http://localhost:5173
```

En Windows también puedes hacer doble clic en `Iniciar-guia.bat`.

## Publicación

Cada `push` a `main` compila la app (`app/`) y la publica en GitHub Pages mediante `.github/workflows/deploy.yml`.

## Licencia y atribución

- Las figuras y los fragmentos citados pertenecen a sus autores (Ucedo, Herrera Sampóns; Cátedra de Histología y Embriología, FCV-UNLP) y se reproducen con atribución.
- Este trabajo derivado se distribuye bajo la misma licencia que la obra original, **[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)** (atribución, sin fines comerciales, compartir igual). Ver `LICENSE`.
- Es material de estudio sin fines comerciales; no sustituye a la obra original ni a la bibliografía de la cátedra.
