# Plan de rediseño — Portafolio Diego Oñate

> Objetivo: que el portafolio se vea hecho por un diseñador gráfico (identidad propia, tipografía cuidada, ritmo visual) sin perder lo funcional (rápido, fácil de mantener, fácil de leer para un reclutador en 30 segundos).

---

## 1. Diagnóstico del sitio actual

| Área | Situación actual | Problema |
|---|---|---|
| Estructura | Dos páginas (`index.html` y `Certificaciones/index.html`) que repiten perfil, stack y CV | Contenido duplicado y desincronizado: el perfil es distinto en cada una, y "Inducción en gestión de riesgos SQM" aparece como Ene 2023 en una y Ene 2024 en la otra |
| Certificaciones | El inicio muestra 5; la otra página muestra 13; hay PDFs (C1–C8) que no tienen ficha | No hay una sola lista confiable; faltan las certificaciones nuevas |
| Stack | Solo 6 herramientas (Python, SQL, CPLEX, Bizagi, PowerBI, Excel) | En la experiencia aparecen Aconex, Navisworks y SAP, pero no están en el stack; tampoco hay nivel de dominio ni categorías |
| Estética | Paleta azul/slate genérica tipo plantilla, tarjetas con glassmorphism, iconos Lucide | Se ve "template", no tiene identidad visual propia |
| Datos | "Última actualización: Agosto 2026", "Estudiante de último año" | Hoy es diciembre 2026: hay que actualizar el estado académico y las fechas |
| Mantenimiento | Todo el contenido está escrito a mano dentro de HTML de 66 KB | Cada actualización exige editar HTML; es fácil romper algo |
| Técnico | `lucide@latest` sin versión fija, sin meta description / Open Graph, imágenes pesadas (`hobby_team.jpg` 1,7 MB), imágenes `hobby_*` sin usar | Riesgo de que el sitio se rompa con una actualización de la librería; al compartir el link en LinkedIn/WhatsApp no aparece vista previa |
| Privacidad | Algunos PDFs se llaman con tu correo (`109_d.onate06@…pdf`, `Diego Alfonso _diegoonatev@…pdf`) | Tu correo queda expuesto en la URL pública; conviene renombrarlos |

---

## 2. Propuesta de dirección visual

Propongo **una sola dirección principal** y dos alternativas, para que elijas:

**A. Editorial técnico (recomendada)** — estilo revista/estudio de diseño suizo.
- Tipografía protagonista: titular grande en una serif de display (p. ej. *Fraunces* o *Instrument Serif*) combinada con una sans geométrica (*Inter Tight* / *Manrope*) y una mono para datos (*JetBrains Mono*).
- Grilla de 12 columnas visible en el ritmo, mucho espacio en blanco, numeración de secciones (01 — Perfil, 02 — Experiencia…).
- Paleta sobria: fondo hueso `#F4F1EA`, tinta `#141414`, un acento único (naranja seguridad `#FF5B1F`, guiño a minería/industria) + modo oscuro coherente.
- Microinteracciones discretas: aparición al hacer scroll, cursor/hover en tarjetas, contador de cifras.

**B. Industrial / blueprint** — fondo azul plano tipo plano técnico, líneas de cota, tipografía mono. Muy coherente con Ingeniería Industrial y minería, más arriesgado.

**C. Minimal oscuro tech** — fondo casi negro, degradados sutiles, estilo producto SaaS. Moderno pero más común.

---

## 3. Nueva arquitectura de información (una sola página + subpáginas de proyecto)

1. **Hero** — nombre, rol en una línea ("Ingeniero Civil Industrial · Operaciones, Control de Proyectos y Datos"), foto, CTA: *Descargar CV* / *Contactar* / *LinkedIn*. Badge de disponibilidad ("Disponible para práctica / trabajo desde …").
2. **Cifras clave** — fila de 3–4 métricas (p. ej. "1 año de rezago documental eliminado", "+X certificaciones", "2 premios de innovación", "X estudiantes tutorados").
3. **Sobre mí** — perfil corto + frase "Sinergia entre eficiencia de procesos y liderazgo humano".
4. **Experiencia** — línea de tiempo con filtros: *Industria* / *Docencia* / *Liderazgo estudiantil*. Cada ítem: logo, cargo, fechas, 2–3 logros con verbo + resultado, herramientas usadas como chips.
5. **Proyectos destacados** — tarjetas grandes tipo case study (SafePerimeter IoT, FirstSignal, + nuevos). Cada uno con página propia: problema → solución → mi rol → resultado → imágenes.
6. **Stack y software** — agrupado por categorías con nivel de dominio:
   - Datos y análisis: Python, SQL, Power BI, Excel avanzado…
   - Optimización y procesos: CPLEX, Bizagi…
   - Gestión de proyectos / construcción: SAP, Aconex, Navisworks, MS Project…
   - Diseño / prototipado / IA: (por definir)
7. **Certificaciones** — una sola lista completa, con buscador, filtros por categoría y por institución, orden por fecha, y botón para ver el PDF en un visor modal. Contador por categoría.
8. **Más allá del trabajo** — hobbies (ya tienes las fotos `hobby_*.jpg` en el repo, sin usar).
9. **Contacto** — correo, LinkedIn, ciudad, botón copiar correo; pie con fecha de última actualización.

---

## 4. Mejoras funcionales

- **Contenido separado del diseño**: toda la información (experiencia, proyectos, software, certificaciones) en un archivo `data/*.json`. Para agregar un curso nuevo solo se agrega un bloque al JSON; la página se genera sola.
- **Bilingüe ES / EN** con un toggle (muy valorado si postulas a mineras/multinacionales).
- **Modo claro/oscuro** respetando la preferencia del sistema.
- **SEO y vista previa al compartir**: `meta description`, Open Graph (imagen de portada al pegar el link en LinkedIn/WhatsApp), favicon propio.
- **Rendimiento**: imágenes en WebP comprimidas, fuentes auto-hospedadas, iconos con versión fija, sin dependencias innecesarias. Meta: Lighthouse ≥ 95.
- **Accesibilidad**: contraste AA, navegación por teclado, `prefers-reduced-motion`.
- **CV**: PDF renombrado (`Diego-Onate-CV.pdf`) + versión imprimible desde el sitio.
- **Orden de archivos**: `assets/img`, `assets/certificados` con nombres descriptivos (sin correos en los nombres).

---

## 5. Plan de trabajo por fases

| Fase | Entregable | Depende de |
|---|---|---|
| 0. Insumos | Tus respuestas a las preguntas + lista completa de cursos, software y actividades + PDFs nuevos | Tú |
| 1. Contenido | Archivo de datos ordenado y redacción de logros (verbo + acción + resultado) | Fase 0 |
| 2. Identidad visual | Paleta, tipografías, logotipo/monograma "DO", componentes base | Elección de dirección A/B/C |
| 3. Maqueta | Página única nueva con todas las secciones y contenido real | Fases 1–2 |
| 4. Funcionalidad | Filtros/buscador de certificaciones, visor de PDF, modo oscuro, idioma, case studies | Fase 3 |
| 5. Pulido y publicación | Optimización de imágenes, SEO/Open Graph, pruebas en móvil, revisión final contigo y publicación en GitHub Pages | Fase 4 |

La página `Certificaciones/` se mantendrá como redirección a la nueva sección para que los links antiguos no se rompan.

---

## 6. Estado (diciembre 2026)

**Hecho — versión 2.0**
- Dirección visual editorial con paleta blanco + grafito + verde esmeralda (antes violeta; Diego prefirió verde), foto a color, modo claro/oscuro y versión ES/EN.
- Terminología profesional estándar: Experiencia, Proyectos e innovación, Habilidades, Certificaciones, Contacto.
- Página única con 7 secciones; `Certificaciones/` redirige a la nueva sección.
- Contenido separado en `assets/js/data.js` (ver README para actualizar).
- 14 certificaciones unificadas, con buscador, filtros y visor de PDF; se sumó el curso de BIG school que no aparecía.
- Software actualizado (SAP S/4HANA, Aconex, Navisworks, MS Project, Figma, Canva, Copilot) marcando uso profesional o académico.
- Nuevos logros: 3° lugar nacional Rally Latinoamericano de Innovación, congreso CEGID, 2 periodos en el Centro de Estudiantes, intercambio en la Universidad de Jaén.
- PDFs renombrados (sin correos en la URL), imágenes en WebP (de 2,2 MB a 0,35 MB), vista previa para LinkedIn/WhatsApp, favicon, contraste AA.

**Hecho — versión 2.1**
- CV: se mantiene el de Google Docs (formato pensado para filtros de selección), con botones "Descargar CV" y "Ver CV online" (visor integrado).
- Habilidades blandas con la experiencia que respalda cada una.
- Estadísticas de visitas sin cookies (GoatCounter), con eventos de descarga del CV.
- Página 404 con el estilo del sitio, bilingüe.
- Fuentes alojadas en el propio sitio (sin Google Fonts).

**Pendiente — mejoras acordadas para más adelante**
- Imágenes reales de los proyectos (fotos de Kimun, prototipos, pantallas).
- Un proyecto de datos para mostrar (dashboard de Power BI o análisis en Python).
- Una o dos recomendaciones breves (profesor, jefe de práctica, Mustakis).

**Pendiente (depende de Diego)**
- Certificaciones nuevas: nombre, institución, fecha, horas y PDF.
- Confirmar datos marcados abajo.
- Fotos o material de SafePerimeter y FirstSignal para enriquecer los casos.

**Datos por confirmar**
- Kimun: revisar el texto del "Problema" (redactado como contexto, no viene de la noticia) y tu rol en el equipo.
- Centro de Estudiantes: años de cada periodo (Deportes y Bienestar) y si sigues en el cargo.
- Mes de término en Fundación Mustakis y como vicepresidente de UFROMAKERS (hoy dice "2026").
- Intercambio en Jaén: semestre y año.
- CEGID: fecha y tema de tu presentación.

**Hecho — versión 3.0 (bento + vidrio)**
- Rediseño en *bento grid*: todo el contenido vive en tarjetas de vidrio (glassmorphism) de distintos tamaños sobre un fondo de malla de degradados (*gradient mesh*).
- Solo modo claro (el modo oscuro se retiró porque la foto no se veía bien). Cuatro combinaciones de color, elegibles con el botón de color de la barra superior: **Grafito** (escala de grises, por defecto), **Esmeralda** (verdes y celeste), **Aurora** (verde + violeta) y **Ultravioleta** (violetas y rosa).
- El vidrio no usa desenfoque en tiempo real (`backdrop-filter`), para que la página no se ponga lenta; el efecto se logra con transparencia, bordes y brillos.
- Foto con fondo transparente para que combine con cualquier paleta.
- Contraste AA verificado en todas las combinaciones; página 404 y vista previa (og.png) con el nuevo estilo.

**Hecho — versión 3.1 (animaciones)**
- Animaciones con GSAP + ScrollTrigger + SplitText, alojados en el sitio: entrada del inicio, tarjetas en cascada, títulos palabra por palabra, línea de progreso en Experiencia, parallax del fondo y de las ilustraciones, botones magnéticos.
- Solo se anima transform/opacity/clip-path y sin scroll suavizado artificial, para que no se ponga lenta; respeta "reducir movimiento".
- Archivos con número de versión para evitar que el navegador mezcle versiones (causa de la página en blanco tras publicar la v3.0), y respaldo que muestra el contenido si un script falla.

**Hecho — versión 3.2 (fluidez)**
- Se quitó la animación del fondo de color, que recalculaba una capa de pantalla completa en cada cuadro del scroll; el fondo ahora es una capa fija que se dibuja una sola vez.
- La barra de progreso ya no mide la altura de la página en cada cuadro.
- Medido con CPU limitada a 1/4: en pantalla de 1920 px el scroll pasó de ~30 a ~55 cuadros por segundo; en 1440 px de ~43 a ~58.

