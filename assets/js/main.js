/* Portafolio — lógica de interfaz. El contenido vive en data.js */
(function () {
  "use strict";
  const D = window.PORTFOLIO;
  const root = document.documentElement;
  root.classList.add("js");

  let lang = root.lang === "en" ? "en" : "es";
  let expFilter = "all";
  let certFilter = "all";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const t = (v) => (v == null ? "" : typeof v === "string" ? v : (v[lang] ?? v.es));
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), D);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  const MONTHS = {
    es: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"],
    en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
  };
  const fmtDate = (iso) => {
    const [y, m, d] = iso.split("-").map(Number);
    const mo = MONTHS[lang][m - 1];
    return d ? `${String(d).padStart(2, "0")} ${mo} ${y}` : `${mo} ${y}`;
  };

  const ICON_PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  const ICON_ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7m0 0H8m9 0v9"/></svg>';

  const ART = {
    firstsignal: `<svg viewBox="0 0 220 160" aria-hidden="true">
        <circle class="art-ring" cx="110" cy="80" r="70"/><circle class="art-ring" cx="110" cy="80" r="46"/>
        <circle class="art-ring art-pulse" cx="110" cy="80" r="30" style="stroke:var(--accent);opacity:1"/>
        <circle class="art-ring art-pulse" cx="110" cy="80" r="30" style="stroke:var(--accent);opacity:1"/>
        <path class="art-line art-dash" d="M0 92h48l10-14 10 30 14-62 14 76 12-40 8 10h104"/>
        <circle class="art-acc" cx="110" cy="80" r="7"/></svg>`,
    kimun: `<svg viewBox="0 0 220 160" aria-hidden="true">
        <path class="art-ring" d="M150 70a40 40 0 0 1 0 50M162 58a58 58 0 0 1 0 74"/>
        <path class="art-ring art-pulse" d="M140 80a24 24 0 0 1 0 30" style="stroke:var(--accent);opacity:1"/>
        <path class="art-ring art-pulse" d="M140 80a24 24 0 0 1 0 30" style="stroke:var(--accent);opacity:1"/>
        <rect class="art-line" x="88" y="40" width="44" height="80" rx="8"/><path class="art-line" d="M104 50h12"/>
        <circle class="art-acc" cx="110" cy="84" r="9"/><circle cx="110" cy="84" r="3.5" fill="var(--paper-2)"/>
        <path class="art-line art-dash" d="M0 140h52l10-12h96l10 12h52"/></svg>`,
    safeperimeter: `<svg viewBox="0 0 220 160" aria-hidden="true">
        <path class="art-ring" d="M150 128a74 74 0 0 0-74-74M150 128a50 50 0 0 0-50-50"/>
        <path class="art-ring art-pulse" d="M150 128a30 30 0 0 0-30-30" style="stroke:var(--accent);opacity:1"/>
        <path class="art-ring art-pulse" d="M150 128a30 30 0 0 0-30-30" style="stroke:var(--accent);opacity:1"/>
        <path class="art-acc" d="M150 40l22 84h-44z"/><rect x="134" y="70" width="32" height="8" fill="var(--paper-2)"/><rect x="128" y="94" width="44" height="8" fill="var(--paper-2)"/>
        <path class="art-line" d="M116 132h68"/><path class="art-line art-dash" d="M0 140h40m14 0h40m14 0h40m14 0h40"/></svg>`
  };

  /* ------------------------------ Render ------------------------------ */
  function renderStatic() {
    $$("[data-t]").forEach((el) => (el.textContent = t(get(el.dataset.t))));
    $$("[data-t-html]").forEach((el) => (el.innerHTML = t(get(el.dataset.tHtml))));
    $$("[data-nav]").forEach((el) => (el.textContent = D.ui.nav[lang][+el.dataset.nav]));
    $("#cvTop").textContent = t(D.ui.cv);
    $("#certSearch").placeholder = t(D.ui.search);
    $$(".modal__close").forEach((b) => b.setAttribute("aria-label", t(D.ui.close)));
    $("#pdfOpen").textContent = t(D.ui.openNew) + " ↗";
    document.title = lang === "es" ? "Diego Oñate — Ingeniería Civil Industrial" : "Diego Oñate — Industrial Engineering";
    if (typeof labelMesh === "function") labelMesh();

    const m = D.meta;
    [["#liHero", m.linkedin], ["#liFoot", m.linkedin]].forEach(([s, h]) => ($(s).href = h));
    $$("[data-cv]").forEach((a) => (a.href = m.cvPdf));
    $$("[data-cv-view]").forEach((a) => (a.href = m.cvView));
    const mail = $("#mailLink");
    mail.href = "mailto:" + m.email;
    mail.textContent = m.email;
  }

  function renderAreas() {
    $("#areas").innerHTML = D.ui.areas[lang].map((w, i) => `<li class="reveal" style="--d:${i * 0.06}s">${esc(w)}</li>`).join("");
  }

  function renderStats() {
    $("#stats").innerHTML = D.stats.map((s, i) => {
      let v = s.value === "auto:certs" ? String(D.certifications.length) : s.value === "auto:projects" ? String(D.projects.length) : (lang === "en" && s.valueEn) || s.value;
      const sup = v === "3°" ? "" : s.value === "auto:certs" ? "<sup>+</sup>" : "";
      return `<li class="reveal" style="--d:${i * 0.08}s"><span class="stat__value" data-count="${/^\d+$/.test(v) ? v : ""}">${esc(v)}${sup}</span><span class="stat__label">${esc(t(s.label))}</span></li>`;
    }).join("");
  }

  function renderExpFilters() {
    const f = D.ui.filters;
    const counts = D.experience.reduce((a, e) => ((a[e.type] = (a[e.type] || 0) + 1), a), {});
    $("#expFilters").innerHTML = Object.keys(f).map((k) =>
      `<button type="button" class="chip" data-f="${k}" aria-pressed="${k === expFilter}">${esc(t(f[k]))}<small>${k === "all" ? D.experience.length : counts[k] || 0}</small></button>`
    ).join("");
  }

  function renderTimeline() {
    $("#timeline").innerHTML = D.experience.map((e, i) => {
      const pts = (e.points[lang] || []).map((p) => `<li>${esc(p)}</li>`).join("");
      const tags = (e.tags || []).map((g) => `<span class="tag">${esc(t(g))}</span>`).join("");
      return `<li class="tl reveal" style="--d:${(i % 4) * 0.05}s" data-type="${e.type}" ${expFilter !== "all" && expFilter !== e.type ? "hidden" : ""}>
        <div class="tl__date mono">${esc(t(e.date))}<span class="tl__type">${esc(t(D.ui.filters[e.type]))}</span></div>
        <div>
          <h3 class="tl__role">${esc(t(e.role))}</h3>
          <p class="tl__org">${esc(e.org)}</p>
          <div class="tl__body" id="tl-${i}"><div>
            ${e.context ? `<p class="tl__context mono">${esc(t(e.context))}</p>` : ""}
            <ul class="tl__points">${pts}</ul>
            ${tags ? `<div class="tl__tags">${tags}</div>` : ""}
          </div></div>
        </div>
        <button class="tl__toggle" type="button" aria-expanded="false" aria-controls="tl-${i}" aria-label="${esc(t(e.role))}">${ICON_PLUS}</button>
      </li>`;
    }).join("");
  }

  function renderProjects() {
    $("#projects").innerHTML = D.projects.map((p, i) => `
      <button type="button" class="proj reveal" style="--d:${i * 0.1}s" data-proj="${p.id}">
        <span class="proj__num"><span>${String(i + 1).padStart(2, "0")} / ${String(D.projects.length).padStart(2, "0")}</span><span class="proj__badge">${esc(t(p.badge))}</span></span>
        <span class="proj__art">${ART[p.id] || ""}</span>
        <span class="proj__title">${esc(p.title)}</span>
        <span class="proj__sub">${esc(t(p.subtitle))}</span>
        <span class="proj__foot">
          <span class="proj__tags">${p.tags.map((g) => `<span class="tag">${esc(t(g))}</span>`).join("")}</span>
          <span class="proj__cta">${esc(t(D.ui.caseCta))} ${ICON_ARROW}</span>
        </span>
      </button>`).join("");

    $("#awards").innerHTML = D.awards.map((a) => `<li><strong>${esc(t(a.place))}</strong><span>${esc(t(a.event))}${a.url ? ` <a class="awards__link mono" href="${esc(a.url)}" target="_blank" rel="noopener">${esc(t(D.ui.watch))} ↗</a>` : ""}</span></li>`).join("");
  }

  function renderTools() {
    $("#tools").innerHTML = D.tools.map((g, i) => `
      <div class="tool-group reveal" style="--d:${i * 0.08}s">
        <h3 class="mono">${esc(t(g.group))}</h3>
        <ul>${g.items.map((it) => `
          <li class="tool">
            <span class="tool__name">${esc(it.name)}</span>
            <i class="ctx ctx--${it.context}" title="${esc(t(it.context === "pro" ? D.ui.ctxPro : D.ui.ctxAcad))}"></i>
            ${it.note ? `<span class="tool__note">${esc(t(it.note))}</span>` : ""}
          </li>`).join("")}
        </ul>
      </div>`).join("");
  }

  function renderSoft() {
    $("#soft").innerHTML = D.softSkills.map((k, i) => `
      <li class="soft__item reveal" style="--d:${(i % 3) * 0.08}s">
        <span class="soft__n mono">${String(i + 1).padStart(2, "0")}</span>
        <strong>${esc(t(k.name))}</strong>
        <p>${esc(t(k.proof))}</p>
      </li>`).join("");
  }

  const sortedCerts = () => D.certifications.slice().sort((a, b) => (a.date < b.date ? 1 : -1));

  function renderCertFilters() {
    const cats = D.certCategories;
    const counts = D.certifications.reduce((a, c) => ((a[c.cat] = (a[c.cat] || 0) + 1), a), {});
    const all = { all: D.ui.filters.all, ...cats };
    $("#certFilters").innerHTML = Object.keys(all).map((k) =>
      `<button type="button" class="chip" data-c="${k}" aria-pressed="${k === certFilter}">${esc(t(all[k]))}<small>${k === "all" ? D.certifications.length : counts[k] || 0}</small></button>`
    ).join("");
  }

  function renderCerts() {
    const list = sortedCerts();
    $("#certs").innerHTML = list.map((c, i) => `
      <li class="cert" data-cat="${c.cat}" data-q="${esc(norm(c.title.es + " " + c.title.en + " " + c.issuer))}">
        <button type="button" class="cert__btn" ${c.pdf ? `data-pdf="${esc(c.pdf)}" data-title="${esc(t(c.title))}"` : "disabled"}>
          <span class="cert__n mono">${String(list.length - i).padStart(2, "0")}</span>
          <span class="cert__title">${esc(t(c.title))}<small>${esc(t(D.certCategories[c.cat]))}</small></span>
          <span class="cert__meta">${esc(c.issuer)}${c.hours ? ` · ${esc(c.hours)}` : ""}</span>
          <span class="cert__meta cert__date mono">${fmtDate(c.date)}</span>
          <span class="cert__go ${c.pdf ? "" : "is-muted"}">${c.pdf ? `<span class="cert__go-txt">${esc(t(D.ui.view))}</span> ↗` : `<span class="cert__go-txt">${esc(t(D.ui.onRequest))}</span>`}</span>
        </button>
      </li>`).join("") + `<li class="cert-empty" hidden>${esc(t(D.ui.noResults))}</li>`;
    applyCertFilter();
  }

  function applyCertFilter() {
    const q = norm($("#certSearch").value.trim());
    let n = 0;
    $$("#certs .cert").forEach((li) => {
      const ok = (certFilter === "all" || li.dataset.cat === certFilter) && (!q || li.dataset.q.includes(q));
      li.hidden = !ok;
      if (ok) n++;
    });
    $("#certs .cert-empty").hidden = n > 0;
    $("#certCount").textContent = `${String(n).padStart(2, "0")} / ${String(D.certifications.length).padStart(2, "0")} ${t(D.ui.results)}`;
  }

  function renderAll() {
    root.lang = lang;
    renderStatic();
    renderAreas();
    renderStats();
    renderExpFilters();
    renderTimeline();
    renderProjects();
    renderTools();
    renderSoft();
    renderCertFilters();
    renderCerts();
    observeReveals();
    document.dispatchEvent(new Event("portfolio:render")); // motion.js reanima lo nuevo
  }

  /* ------------------------------ Modales ------------------------------ */
  function openModal(dlg) {
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    document.body.style.overflow = "hidden";
  }
  function closeModal(dlg) {
    if (typeof dlg.close === "function") dlg.close(); else dlg.removeAttribute("open");
  }
  $$("dialog").forEach((dlg) => {
    dlg.addEventListener("close", () => {
      document.body.style.overflow = "";
      if (dlg.id === "pdfModal") $("#pdfFrame").src = "about:blank";
    });
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg || e.target.closest("[data-close]")) closeModal(dlg);
    });
  });

  function openCase(id) {
    const p = D.projects.find((x) => x.id === id);
    if (!p) return;
    const row = (label, txt) => `<div class="case__row"><h3 class="mono">${esc(t(label))}</h3><p>${esc(t(txt))}</p></div>`;
    $("#caseBody").innerHTML = `
      <p class="mono case__badge">${esc(t(p.badge))}</p>
      <h2 class="case__title" id="caseTitle">${esc(p.title)}</h2>
      <p class="case__sub">${esc(t(p.subtitle))}</p>
      <div class="case__grid">${row(D.ui.problem, p.problem)}${row(D.ui.solution, p.solution)}${row(D.ui.edge, p.edge)}${p.result ? row(D.ui.result, p.result) : ""}</div>
      ${p.links ? `<div class="case__links">${p.links.map((l) => `<a class="btn btn--line btn--sm" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(t(l.label))} ↗</a>`).join("")}</div>` : ""}
      <div class="case__skills"><h3 class="mono">${esc(t(D.ui.skillsApplied))}</h3><div>${p.skills[lang].map((s) => `<span class="tag">${esc(s)}</span>`).join("")}</div></div>`;
    openModal($("#caseModal"));
  }

  /* Evento en GoatCounter (si el script cargó; un bloqueador lo impide sin romper nada) */
  function track(path, title) {
    if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path, title, event: true });
  }

  function openPdf(src, title) {
    // En móviles los PDF embebidos suelen fallar: se abren en pestaña nueva
    if (matchMedia("(max-width: 800px)").matches) { window.open(src, "_blank", "noopener"); return; }
    $("#pdfTitle").textContent = title;
    $("#pdfOpen").href = src;
    $("#pdfFrame").src = /\.pdf$/i.test(src) ? src + "#view=FitH" : src;
    openModal($("#pdfModal"));
  }

  /* ------------------------------ Eventos ------------------------------ */
  document.addEventListener("click", (e) => {
    const chip = e.target.closest("#expFilters .chip");
    if (chip) {
      expFilter = chip.dataset.f;
      $$("#expFilters .chip").forEach((c) => c.setAttribute("aria-pressed", c === chip));
      $$("#timeline .tl").forEach((li) => (li.hidden = expFilter !== "all" && li.dataset.type !== expFilter));
      return;
    }
    const tl = e.target.closest(".tl");
    if (tl && !e.target.closest("a")) {
      const open = tl.classList.toggle("is-open");
      $(".tl__toggle", tl).setAttribute("aria-expanded", open);
      return;
    }
    const cchip = e.target.closest("#certFilters .chip");
    if (cchip) {
      certFilter = cchip.dataset.c;
      $$("#certFilters .chip").forEach((c) => c.setAttribute("aria-pressed", c === cchip));
      applyCertFilter();
      return;
    }
    const cvView = e.target.closest("[data-cv-view]");
    if (cvView) {
      e.preventDefault();
      track("cv-ver-" + lang, "Ver CV (" + lang + ")");
      return openPdf(cvView.getAttribute("href"), t(D.ui.cvTitle));
    }
    if (e.target.closest("[data-cv]")) track("cv-descarga-" + lang, "Descarga CV (" + lang + ")");
    const cert = e.target.closest(".cert__btn[data-pdf]");
    if (cert) return openPdf(cert.dataset.pdf, cert.dataset.title);
    const proj = e.target.closest(".proj");
    if (proj) return openCase(proj.dataset.proj);
  });

  $("#certSearch").addEventListener("input", applyCertFilter);

  $("#langBtn").addEventListener("click", () => {
    lang = lang === "es" ? "en" : "es";
    localStorage.setItem("lang", lang);
    renderAll();
  });

  /* Color de la barra del navegador en móviles = color base de la malla */
  function syncThemeColor() {
    $('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue("--bg").trim() || "#E7E7E5";
  }

  /* Combinaciones de color de la malla */
  const MESHES = ["grafito", "esmeralda", "aurora", "ultravioleta"];
  function labelMesh() {
    const b = $("#meshBtn"), name = t(D.ui.meshNames[root.dataset.mesh]);
    b.setAttribute("aria-label", `${t(D.ui.meshLabel)} · ${name}`);
    b.title = name;
  }
  $("#meshBtn").addEventListener("click", () => {
    const next = MESHES[(MESHES.indexOf(root.dataset.mesh) + 1) % MESHES.length];
    root.dataset.mesh = next;
    localStorage.setItem("mesh", next);
    labelMesh();
    syncThemeColor();
  });

  const menuBtn = $("#menuBtn"), nav = $(".topnav");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) { nav.classList.remove("is-open"); menuBtn.setAttribute("aria-expanded", "false"); }
  });

  $("#copyBtn").addEventListener("click", async () => {
    const label = $("#copyBtn span");
    try { await navigator.clipboard.writeText(D.meta.email); } catch (_) { return; }
    label.textContent = t(D.ui.copied);
    setTimeout(() => (label.textContent = t(D.ui.copy)), 1800);
  });

  /* ------------------------- Header al hacer scroll ------------------------- */
  const bar = $("#topbar");
  const navLinks = $$(".topnav a");
  const progress = $("#progress");
  let lastY = 0, ticking = false, max = 1;
  // La altura total se mide solo al cambiar el tamaño o el contenido, no en cada cuadro del scroll
  const measure = () => { max = Math.max(1, document.documentElement.scrollHeight - innerHeight); };
  addEventListener("resize", measure, { passive: true });
  if ("ResizeObserver" in window) new ResizeObserver(measure).observe(document.body);
  measure();
  function onScroll() {
    ticking = false;
    const y = scrollY;
    progress.style.transform = `scaleX(${Math.min(1, y / max)})`;
    bar.classList.toggle("is-scrolled", y > 20);
    bar.classList.toggle("is-hidden", y > 500 && y > lastY && !nav.classList.contains("is-open"));
    lastY = y;
    if (y < 200) navLinks.forEach((l) => l.classList.remove("is-active"));
  }
  addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });

  /* Luz que sigue al cursor sobre cualquier tarjeta de vidrio (solo con mouse) */
  const GLASS = ".card, .proj, .stats > li, .tool-group, .soft__item";
  if (matchMedia("(hover: hover)").matches) {
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest && e.target.closest(GLASS);
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    }, { passive: true });
  }

  /* Sección activa en el menú */
  const secObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["perfil", "trayectoria", "proyectos", "herramientas", "certificaciones", "contacto"].forEach((id) => secObs.observe(document.getElementById(id)));

  /* ------------------------- Aparición al hacer scroll ------------------------- */
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revObs = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-in");
      revObs.unobserve(en.target);
      const num = en.target.querySelector("[data-count]");
      if (num && num.dataset.count && !reduce) countUp(num);
    });
  }, { threshold: 0, rootMargin: "0px 0px -8% 0px" }) : null;

  let firstRender = true;
  function observeReveals() {
    $$(".reveal:not(.is-in), .mask:not(.is-in)").forEach((el) => {
      // Al cambiar de idioma no se repiten las animaciones: el contenido aparece de inmediato
      if (!revObs || (!firstRender && !el.closest(".hero"))) {
        const r = el.getBoundingClientRect();
        if (!revObs || r.top < innerHeight) return el.classList.add("is-in");
      }
      revObs.observe(el);
    });
    firstRender = false;
  }

  function countUp(el) {
    const end = +el.dataset.count, sup = el.querySelector("sup");
    const supHtml = sup ? sup.outerHTML : "";
    const t0 = performance.now(), dur = 1300;
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
      el.innerHTML = v + supHtml;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ------------------------------ Inicio ------------------------------ */
  $("#year").textContent = new Date().getFullYear();
  $("#yearCap").textContent = new Date().getFullYear();
  renderAll();
  labelMesh();
  syncThemeColor();
  requestAnimationFrame(() => $$(".hero .reveal, .hero .mask").forEach((el) => el.classList.add("is-in")));
  root.classList.add("ready");
})();
