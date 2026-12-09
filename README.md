# diegoonatev.github.io

Portafolio profesional de Diego Oñate, publicado en https://diegoonatev.github.io/

## Estructura

```
index.html                 Página única (estructura)
assets/js/data.js          TODO el contenido (español / inglés) ← se edita aquí
assets/js/main.js          Lógica: idioma, tema, filtros, buscador, visores
assets/css/styles.css      Diseño (colores, tipografías, animaciones)
assets/img/                Fotos (WebP), favicon e imagen de vista previa (og.png)
assets/certificados/       PDFs de certificados
Certificaciones/index.html Redirección a la sección de certificaciones (links antiguos)
```

## Cómo actualizar

Todo se hace en `assets/js/data.js`. No hace falta tocar el HTML.

### Agregar una certificación

1. Copia el PDF a `assets/certificados/` con un nombre descriptivo, sin espacios ni correos
   (por ejemplo `coursera-power-bi.pdf`).
2. Agrega un bloque en la lista `certifications`:

```js
{ title: { es: "Nombre en español", en: "Name in English" },
  issuer: "Institución", date: "2026-11-30", hours: "10 h", cat: "datos",
  pdf: "assets/certificados/coursera-power-bi.pdf" },
```

- `cat`: `ia`, `datos` o `gestion` (las categorías están en `certCategories`).
- `date`: `AAAA-MM-DD` o `AAAA-MM`. La lista se ordena sola por fecha.
- `hours`: opcional.
- `pdf`: usa `null` si no tienes el archivo; aparecerá como "A solicitud".

El contador de certificaciones del inicio se actualiza solo.

### Agregar una experiencia

Agrega un bloque en `experience`. `type` puede ser `industria`, `docencia`, `liderazgo` o `formacion`.

### Otros

- Fecha de "Última actualización": `meta.updated`.
- Estado (buscando práctica, intercambio): `hero.status` y `hero.exchange`.
- Link del CV: `meta.cvPdf` y `meta.cvView`.
