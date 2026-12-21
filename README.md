# diegoonatev.github.io

Portafolio profesional de Diego Oñate, publicado en https://diegoonatev.github.io/

## Estructura

```
index.html                 Página única (estructura)
404.html                   Página de error para direcciones que no existen
assets/js/data.js          TODO el contenido (español / inglés) ← se edita aquí
assets/js/main.js          Lógica: idioma, combinación de color, filtros, buscador, visores
assets/js/motion.js        Animaciones (GSAP + ScrollTrigger + SplitText)
assets/vendor/gsap/        GSAP alojado en el sitio (licencia estándar gratuita de GSAP)
assets/css/styles.css      Diseño (colores, tipografías, animaciones)
assets/img/                Fotos (WebP), favicon e imagen de vista previa (og.png)
assets/certificados/       PDFs de certificados
assets/fonts/ + fonts.css  Fuentes alojadas en el sitio (licencia SIL Open Font License)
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

### Cambiar la combinación de color por defecto

El sitio tiene cuatro combinaciones: `grafito` (escala de grises, la que se ve por defecto), `esmeralda`, `aurora` y `ultravioleta`. Cada visitante puede
cambiarla con el botón de color de la barra superior, y su elección queda guardada.
Para cambiar la que se ve la primera vez, reemplaza `"grafito"` en estas dos partes de `index.html`
(y lo mismo en `404.html`):

- `<html ... data-mesh="grafito">`
- `... ? m : "grafito";` dentro del primer `<script>`

Los colores de cada combinación están en `assets/css/styles.css`, en los bloques `[data-mesh="..."]`.

### Agregar una experiencia

Agrega un bloque en `experience`. `type` puede ser `industria`, `docencia`, `liderazgo` o `formacion`.

### Otros

- Fecha de "Última actualización": `meta.updated`.
- Estado (buscando práctica, intercambio): `hero.status` y `hero.exchange`.
- Habilidades blandas: `softSkills` (nombre + experiencia que la respalda).
- CV: está en Google Docs. `meta.cvPdf` es el enlace de descarga (termina en `export?format=pdf`)
  y `meta.cvView` el de vista en línea (termina en `preview`). Si cambias de documento, actualiza ambos;
  el documento debe estar compartido como "Cualquier persona con el enlace".

## Estadísticas de visitas (GoatCounter)

El sitio cuenta visitas con GoatCounter: sin cookies y sin datos personales, por lo que no requiere aviso de cookies.
Además registra como eventos las descargas del CV (`cv-descarga-es`/`-en`) y las veces que se abre en el visor (`cv-ver-es`/`-en`).

Para activarlo, una sola vez:
1. Crea una cuenta gratuita en https://www.goatcounter.com/signup con el código **diegoonate**.
2. El panel queda en https://diegoonate.goatcounter.com.

Si usas otro código, cámbialo en la etiqueta `data-goatcounter` al final de `index.html` y de `404.html`.

### Después de cambiar CSS o JavaScript

Los archivos se cargan con un número de versión (`styles.css?v=20261221b`, `main.js?v=20261221b`…)
para que los navegadores no muestren una copia antigua guardada. Si modificas `styles.css`,
`main.js`, `motion.js` o `data.js`, cambia ese número en `index.html` (y el de `styles.css` en `404.html`),
por ejemplo por la fecha del día.

### Animaciones

Están en `assets/js/motion.js`: entrada del nombre letra a letra, foto que se destapa, tarjetas en cascada
al hacer scroll, títulos que suben palabra por palabra, línea de progreso en Experiencia, ilustraciones de
proyectos que flotan y botones magnéticos. Si el visitante tiene activado "reducir movimiento" en su
sistema, o GSAP no carga, el sitio usa apariciones simples y todo el contenido sigue visible.

