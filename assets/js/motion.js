/* Portafolio — animaciones con GSAP + ScrollTrigger + SplitText (alojados en assets/vendor/gsap).
   - Si GSAP no carga o la persona pide "reducir movimiento", el sitio usa las apariciones simples de styles.css.
   - Solo se animan transform, opacity y clip-path: no recalculan el diseño y el scroll queda fluido. */
(function () {
  "use strict";
  const root = document.documentElement;
  if (!window.gsap || !window.ScrollTrigger || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  gsap.registerPlugin(ScrollTrigger, window.SplitText || {});
  root.classList.add("motion");

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const EASE = "expo.out";
  const hover = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const desktop = matchMedia("(min-width: 1024px)");

  /* 1 · Entrada del inicio: nombre letra a letra, foto que se destapa y tarjetas en cascada */
  let first = true;
  const below = (el) => el.getBoundingClientRect().top > innerHeight; // al cambiar idioma solo se anima lo que aún no se ve
  const done = (els) => els.forEach((el) => el.classList.add("is-done"));
  const intro = gsap.timeline({ defaults: { ease: EASE }, onComplete: () => done($$(".hero .reveal")) });
  const nameLines = $$(".hero__line > span");
  if (window.SplitText) {
    nameLines.forEach((line) => {
      const st = new SplitText(line, { type: "chars", charsClass: "ch" });
      intro.from(st.chars, { yPercent: 115, rotate: 8, duration: 1.3, stagger: 0.035 }, 0.15);
    });
  } else {
    intro.from(nameLines, { yPercent: 110, duration: 1.2, stagger: 0.12 }, 0.15);
  }
  intro
    .from(".card--intro", { autoAlpha: 0, y: 40, duration: 1.1 }, 0)
    .from([".hero__hello", ".hero__meta"], { autoAlpha: 0, y: 14, duration: 0.9, stagger: 0.08 }, 0.25)
    .from(".hero__role", { autoAlpha: 0, y: 18, duration: 1 }, 0.6)
    .from(".hero__actions > *", { autoAlpha: 0, y: 22, duration: 0.9, stagger: 0.07 }, 0.7)
    .from(".hero__photo", { autoAlpha: 0, y: 50, duration: 1.2 }, 0.1)
    .fromTo(".hero__photo .frame", { clipPath: "inset(100% 0% 0% 0% round 16px)" }, { clipPath: "inset(0% 0% 0% 0% round 16px)", duration: 1.5, ease: "expo.inOut" }, 0.2)
    .from(".hero__photo img", { scale: 1.35, duration: 1.8, ease: "expo.out", clearProps: "transform" }, 0.35)
    .from([".card--exchange", ".card--areas"], { autoAlpha: 0, y: 40, duration: 1.1, stagger: 0.1 }, 0.55)
    .from(".areas li", { autoAlpha: 0, y: 12, scale: 0.9, duration: 0.7, stagger: 0.05 }, 0.85)
    .from(".topbar__inner", { autoAlpha: 0, y: -24, duration: 1, clearProps: "transform" }, 0.2);

  /* 2 · El fondo de color acompaña el scroll (la foto no se mueve, para no recortarla) */
  gsap.to(".mesh", {
    yPercent: -6, scale: 1.15, rotate: 0.001, ease: "none",
    scrollTrigger: { start: 0, end: "max", scrub: 1.2 }
  });

  /* 3 · Títulos de sección: las palabras suben desde una máscara */
  function splitTitles() {
    $$(".sec-title > span, .contact__title > span").forEach((el) => {
      if (el.dataset.split === el.innerHTML) return;
      // El texto cambió (otro idioma): se descarta la división anterior sin restaurarla
      if (el._tween) { el._tween.scrollTrigger && el._tween.scrollTrigger.kill(); el._tween.kill(); }
      el._split = el._tween = null;
      if (!window.SplitText || (!first && !below(el))) return;
      el._split = new SplitText(el, { type: "words", wordsClass: "w", mask: "words" });
      el.dataset.split = el.innerHTML;
      el._tween = gsap.from(el._split.words, {
        yPercent: 110, duration: 1.1, ease: EASE, stagger: 0.07,
        scrollTrigger: { trigger: el, start: "top 88%", once: true }
      });
    });
  }

  /* 4 · Tarjetas y listas: aparecen en cascada al entrar en pantalla (ScrollTrigger.batch) */
  const BATCH = ".bento:not(.hero) > .card, .bento > .stats > li, .awards > li, .proj, .tool-group, .soft__item, .certs > li, .sec-head";
  function batchIn() {
    const els = $$(BATCH).filter((el) => !el._in && (first || below(el)));
    if (!els.length) return;
    els.forEach((el) => (el._in = true));
    gsap.set(els, { autoAlpha: 0, y: 56, scale: 0.97 });
    ScrollTrigger.batch(els, {
      start: "top 95%", once: true,
      onEnter: (b) => {
        // Al saltar desde el menú entran muchas a la vez: lo que ya quedó arriba aparece de inmediato
        const past = b.filter((el) => el.getBoundingClientRect().bottom < 0);
        const show = b.filter((el) => !past.includes(el));
        gsap.set(past, { autoAlpha: 1, y: 0, scale: 1, clearProps: "transform" });
        done(past);
        gsap.to(show, {
          autoAlpha: 1, y: 0, scale: 1, duration: 1.1, ease: EASE, overwrite: true, clearProps: "transform",
          stagger: Math.min(0.09, 0.45 / Math.max(1, show.length)), onComplete: () => done(show)
        });
      }
    });
  }

  /* 5 · Experiencia: una línea de progreso que se llena mientras recorres la lista */
  function timelineProgress() {
    const card = $(".card--list");
    if (!card || card.querySelector(".tl-progress")) return;
    const bar = document.createElement("span");
    bar.className = "tl-progress";
    bar.setAttribute("aria-hidden", "true");
    card.appendChild(bar);
    gsap.fromTo(bar, { scaleY: 0 }, {
      scaleY: 1, ease: "none",
      scrollTrigger: { trigger: card, start: "top 70%", end: "bottom 60%", scrub: 0.5 }
    });
  }

  /* 6 · Proyectos: la ilustración de cada tarjeta flota con el scroll */
  function projectParallax() {
    $$(".proj__art svg").forEach((svg) => {
      if (svg._px) return;
      svg._px = gsap.fromTo(svg, { y: 30 }, {
        y: -30, ease: "none",
        scrollTrigger: { trigger: svg.closest(".proj"), start: "top bottom", end: "bottom top", scrub: 0.8 }
      });
    });
  }

  /* 7 · Botones magnéticos: se acercan un poco al cursor (solo con mouse) */
  if (hover) {
    $$(".btn, .ctrl--cv, .mark").forEach((el) => {
      const k = el.classList.contains("btn--icon") ? 0.4 : 0.25;
      const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
      const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * k);
        y((e.clientY - r.top - r.height / 2) * k);
      });
      el.addEventListener("pointerleave", () => { x(0); y(0); });
    });
  }

  function setup() {
    splitTitles();
    batchIn();
    timelineProgress();
    projectParallax();
    // Lo que no anima GSAP recupera sus transiciones de hover de inmediato
    done($$(".reveal:not(.is-done)").filter((el) => !el._in && !el.closest(".hero")));
    first = false;
    ScrollTrigger.refresh();
  }

  /* main.js vuelve a dibujar el contenido al cambiar idioma o filtros */
  document.addEventListener("portfolio:render", () => requestAnimationFrame(setup));
  desktop.addEventListener && desktop.addEventListener("change", () => ScrollTrigger.refresh());
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
  setup();
})();
