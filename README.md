# diegoonatev.github.io

Portafolio profesional de Diego Oñate, publicado en https://diegoonatev.github.io/

## Estructura

```
index.html                 Página única (estructura)
cv.html                    Plantilla del CV en PDF (usa los mismos datos)
404.html                   Página de error para direcciones que no existen
scripts/generar-cv.js      Genera los PDF del CV en español e inglés
assets/js/data.js          TODO el contenido (español / inglés) ← se edita aquí
assets/js/main.js          Lógica: idioma, tema, filtros, buscador, visores
assets/css/styles.css      Diseño (colores, tipografías, animaciones)
assets/img/                Fotos (WebP), favicon e imagen de vista previa (og.png)
assets/certificados/       PDFs de certificados
assets/cv/                 CV en PDF (ES y EN), generado con scripts/generar-cv.js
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

### Agregar una experiencia

Agrega un bloque en `experience`. `type` puede ser `industria`, `docencia`, `liderazgo` o `formacion`.

### Otros

- Fecha de "Última actualización": `meta.updated`.
- Estado (buscando práctica, intercambio): `hero.status` y `hero.exchange`.
- Habilidades blandas: `softSkills` (nombre + experiencia que la respalda).
- Formación que aparece en el CV: `education`.

### Actualizar el CV

El CV en PDF se arma con los datos de `data.js`. Después de cualquier cambio de contenido:

```bash
npm install playwright && npx playwright install chromium   # solo la primera vez
node scripts/generar-cv.js
```

Se reescriben `assets/cv/Diego-Onate-CV-ES.pdf` y `assets/cv/Diego-Onate-CV-EN.pdf`.
Para ver la plantilla en el navegador antes de generar: abre `cv.html?lang=es` o `cv.html?lang=en`.

## Estadísticas de visitas (GoatCounter)

El sitio cuenta visitas con GoatCounter: sin cookies y sin datos personales, por lo que no requiere aviso de cookies.
Además registra como eventos las descargas del CV (`cv-descarga-es`/`-en`) y las veces que se abre en el visor (`cv-ver-es`/`-en`).

Para activarlo, una sola vez:
1. Crea una cuenta gratuita en https://www.goatcounter.com/signup con el código **diegoonate**.
2. El panel queda en https://diegoonate.goatcounter.com.

Si usas otro código, cámbialo en la etiqueta `data-goatcounter` al final de `index.html` y de `404.html`.
