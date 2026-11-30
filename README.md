# Guía interactiva: Médula ósea y hematopoyesis

**👉 Ver la guía: https://felixstaff.github.io/guia-hematopoyesis/**

Guía de estudio interactiva basada en el **Capítulo 9, «Médula ósea y hematopoyesis»** (Vanesa E. Ucedo y Sergio R. Herrera Sampóns), de
*Introducción a la histología veterinaria*, C. G. Barbeito y M. E. Diessler (coords.), Facultad de Ciencias Veterinarias, Universidad Nacional de La Plata.
El libro está disponible en acceso abierto en la [editorial de la UNLP](https://libros.unlp.edu.ar/index.php/unlp/catalog/book/2165), bajo licencia CC BY-NC-SA 4.0.

## Qué contiene

Orientada a un curso de **hematopoyesis de Medicina humana**, con el contenido veterinario original conservado en recuadros «En veterinaria».

- **20 módulos** en orden de aprendizaje:
  - fundamentos;
  - la médula ósea;
  - desarrollo y regulación, incluida la regulación genética;
  - el eritrocito: eritropoyesis, hemoglobina, hierro/B12/folato y fisiología del eritrocito;
  - leucocitos, sistema inmunitario y plaquetas;
  - hemostasia y coagulación, y grupos sanguíneos y transfusión;
  - biometría hemática y síntesis.
- **Más de 150 diagramas y simuladores interactivos propios**, entre ellos:
  - árbol de linajes;
  - interruptor PU.1–GATA1 con ecuaciones diferenciales;
  - lazo de la EPO;
  - curva de disociación del O₂;
  - metabolismo del hierro;
  - cascada de coagulación interactiva;
  - simulador de tipificación ABO/Rh;
  - selección clonal;
  - calculadoras de índices de la biometría hemática.
- Las 13 figuras del capítulo original con anotaciones interactivas.
- **Glosario** de más de 400 términos con definiciones emergentes.
- **Búsqueda** con Ctrl+K.
- **264 preguntas** de cuestionario (con opciones barajadas), examen de práctica y **328 tarjetas** de repaso.
- Contenido verificado y ampliado con **más de 360 fuentes externas citadas** (NCBI Bookshelf/StatPearls, PubMed Central, OpenStax, MSD Manual, ISBT, patología clínica veterinaria…). Ver la página «Fuentes» de la guía.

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
