/* =====================================================================
   CONTENIDO DEL PORTAFOLIO — edita SOLO este archivo para actualizar.
   Cada texto tiene versión { es: "...", en: "..." }.
   - Nueva certificación: agrega un bloque en `certifications`
     y deja el PDF en assets/certificados/.
   - Nueva experiencia: agrega un bloque en `experience`.
   ===================================================================== */

window.PORTFOLIO = {
  meta: {
    name: "Diego Oñate",
    fullName: "Diego Alfonso Oñate Vallejos",
    email: "d.onate06@ufromail.cl",
    linkedin: "https://www.linkedin.com/in/diego-o%C3%B1ate",
    site: "https://diegoonatev.github.io",
    /* CV en Google Docs: cvPdf descarga el PDF y cvView lo muestra en línea */
    cvPdf: "https://docs.google.com/document/d/12oMtW12oNcIXESputu2PM4OSS2scAG0S/export?format=pdf",
    cvView: "https://docs.google.com/document/d/12oMtW12oNcIXESputu2PM4OSS2scAG0S/preview",
    location: { es: "Temuco, Chile", en: "Temuco, Chile" },
    updated: { es: "Diciembre 2026", en: "December 2026" }
  },

  /* ------------------------------------------------------------------ */
  hero: {
    role: {
      es: "Estudiante de Ingeniería Civil Industrial · Operaciones, control de proyectos y análisis de datos",
      en: "Industrial Engineering student · Operations, project control & data analysis"
    },
    status: { es: "Disponible para práctica profesional", en: "Available for internship" },
    exchange: { es: "Intercambio académico próximo · Universidad de Jaén, España", en: "Upcoming academic exchange · University of Jaén, Spain" },
    quote: {
      es: "Sinergia entre eficiencia de procesos y liderazgo humano.",
      en: "Synergy between process efficiency and human leadership."
    }
  },

  about: {
    es: "Estudiante de último año de Ingeniería Civil Industrial en la Universidad de La Frontera. Tengo experiencia en terreno en oficina técnica y control documental para proyectos mineros y químicos, y combino análisis de datos (Python, SQL, Power BI) con liderazgo de equipos en organizaciones estudiantiles e industriales. Busco una práctica en operaciones, control de proyectos o gestión de procesos.",
    en: "Final-year Industrial Engineering student at Universidad de La Frontera. I have on-site experience in technical office and document control for mining and chemical projects, and I combine data analysis (Python, SQL, Power BI) with team leadership in student and industrial organizations. I am looking for an internship in operations, project control or process management."
  },

  stats: [
    { value: "3", label: { es: "Periodos en dirigencia estudiantil, cerca de estudiantes de 19 carreras: escucha, diplomacia y canalización de sus inquietudes", en: "Terms in student government, close to students from 19 degree programs: listening, diplomacy and channeling their concerns" } },
    { value: "+1 año", valueEn: "+1 year", label: { es: "De docencia y mediación (PAAU y Fundación Mustakis): comunicación, empatía y manejo de grupos", en: "Of teaching and facilitation (PAAU & Mustakis Foundation): communication, empathy and group management" } },
    { value: "auto:projects", label: { es: "Proyectos de innovación formulados y presentados en competencias", en: "Innovation projects designed and pitched in competitions" } },
    { value: "auto:certs", label: { es: "Certificaciones y cursos aprobados", en: "Certifications & courses completed" } }
  ],

  /* ------------------------------------------------------------------
     type: industria | docencia | liderazgo | formacion
     ------------------------------------------------------------------ */
  experience: [
    {
      type: "formacion",
      org: "Universidad de Jaén · España",
      role: { es: "Semestre de intercambio académico", en: "Academic exchange semester" },
      date: { es: "Próximamente", en: "Upcoming" },
      points: {
        es: ["Semestre de movilidad internacional como parte de mi último año de carrera."],
        en: ["International mobility semester as part of my final year."]
      },
      tags: []
    },
    {
      type: "industria",
      org: "Besalco Montajes S.A.",
      role: { es: "Asistente de Oficina Técnica · Práctica", en: "Technical Office Assistant · Internship" },
      date: { es: "Ene 2026 — Mar 2026", en: "Jan 2026 — Mar 2026" },
      context: { es: "Proyecto de Adaptación Operacional, Minera Los Pelambres", en: "Operational Adaptation Project, Los Pelambres mine" },
      points: {
        es: [
          "Apoyé la planificación y el control diario del avance de obra.",
          "Administré la documentación del proyecto en Aconex y segmenté modelos 3D en Navisworks.",
          "Registré reportes de prevención de riesgos en SAP S/4HANA y eliminé 1 año de rezago documental."
        ],
        en: [
          "Supported planning and daily progress control of construction works.",
          "Managed project documentation in Aconex and segmented 3D models in Navisworks.",
          "Logged risk-prevention reports in SAP S/4HANA, clearing a one-year document backlog."
        ]
      },
      tags: ["SAP S/4HANA", "Aconex", "Navisworks", "MS Project"]
    },
    {
      type: "docencia",
      org: "Universidad de La Frontera",
      role: { es: "Tutor Académico de Matemáticas (PAAU-PACE)", en: "Mathematics Tutor (PAAU-PACE)" },
      date: { es: "Abr 2025 — Ago 2026", en: "Apr 2025 — Aug 2026" },
      points: {
        es: [
          "Planifiqué y dicté cátedras y talleres de nivelación en Cálculo Diferencial, Precálculo e Introducción al Álgebra.",
          "Sesiones de hasta 90 estudiantes de la Facultad de Ingeniería y Ciencias."
        ],
        en: [
          "Planned and taught remedial lectures and workshops in Differential Calculus, Precalculus and Introductory Algebra.",
          "Sessions of up to 90 students from the Faculty of Engineering and Sciences."
        ]
      },
      tags: []
    },
    {
      type: "formacion",
      org: "Universidad de La Frontera",
      role: { es: "Minor en Análisis de Datos", en: "Minor in Data Analytics" },
      date: { es: "En curso", en: "In progress" },
      points: {
        es: ["Extracción, procesamiento y visualización de datos para la toma de decisiones."],
        en: ["Data extraction, processing and visualization for decision-making."]
      },
      tags: ["Python", "SQL", "Power BI"]
    },
    {
      type: "industria",
      org: "Vopexa Ltda. · Proyecto SQM",
      role: { es: "Secretario Técnico · Mecánica-Piping", en: "Technical Secretary · Mechanical-Piping" },
      date: { es: "Ene 2023 — Feb 2023", en: "Jan 2023 — Feb 2023" },
      context: { es: "Planta Química de Litio Carmen", en: "Carmen Lithium Chemical Plant" },
      points: {
        es: ["Modernicé el sistema de protocolización y control documental migrándolo a la nube, con trazabilidad en tiempo real."],
        en: ["Modernized the protocol and document-control system by moving it to the cloud, enabling real-time traceability."]
      },
      tags: ["Control documental", "Excel"]
    },
    {
      type: "liderazgo",
      org: "Capítulos Universitarios de Vinculación Industrial (CUVI)",
      role: { es: "Coordinador de Innovación y Tecnología", en: "Innovation & Technology Coordinator" },
      date: { es: "Mar 2025 — Actualidad", en: "Mar 2025 — Present" },
      points: {
        es: [
          "Dirijo las iniciativas tecnológicas y articulo alianzas entre la industria regional y los estudiantes de ingeniería.",
          "Organicé el congreso CEGID y participé como expositor."
        ],
        en: [
          "Lead technology initiatives and build partnerships between regional industry and engineering students.",
          "Organized the CEGID congress and took part as a speaker."
        ]
      },
      tags: []
    },
    {
      type: "liderazgo",
      org: "Centro de Estudiantes · Facultad de Ingeniería y Ciencias",
      role: { es: "Delegado de Deportes y Delegado de Bienestar · 2 periodos", en: "Sports Delegate and Student Welfare Delegate · 2 terms" },
      date: { es: "May 2025 — Actualidad", en: "May 2025 — Present" },
      points: {
        es: [
          "Representé a estudiantes de las 19 carreras de la Facultad de Ingeniería y Ciencias, con cercanía y escucha activa de sus problemas.",
          "Como Delegado de Bienestar, acompañé y orienté a compañeros en temas de bienestar estudiantil.",
          "Como Delegado de Deportes y Recreación, organicé actividades deportivas que fortalecieron la integración de la comunidad."
        ],
        en: [
          "Represented students from all 19 degree programs of the Faculty of Engineering and Sciences, staying close to them and actively listening to their concerns.",
          "As Student Welfare Delegate, supported and guided fellow students on well-being matters.",
          "As Sports & Recreation Delegate, organized sports activities that strengthened community integration."
        ]
      },
      tags: []
    },
    {
      type: "liderazgo",
      org: "UFROMAKERS",
      role: { es: "Vicepresidente", en: "Vice President" },
      date: { es: "Oct 2025 — 2026", en: "Oct 2025 — 2026" },
      points: {
        es: ["Co-lideré la agrupación y coordiné proyectos de cultura maker, innovación tecnológica y prototipado rápido."],
        en: ["Co-led the organization and coordinated maker-culture, tech innovation and rapid-prototyping projects."]
      },
      tags: []
    },
    {
      type: "docencia",
      org: "Fundación Mustakis",
      role: { es: "Mediador · Programa Ciencia y Tecnología", en: "Facilitator · Science & Technology Program" },
      date: { es: "Abr 2025 — 2026", en: "Apr 2025 — 2026" },
      points: {
        es: ["Diseñé y ejecuté experiencias de aprendizaje en robótica, ciencia y tecnología."],
        en: ["Design and delivery of hands-on learning experiences in robotics, science and technology."]
      },
      tags: []
    },
    {
      type: "liderazgo",
      org: "TRICEL · Ingeniería Civil Industrial",
      role: { es: "Secretario General del Tribunal Calificador Electoral", en: "Secretary General, Electoral Tribunal" },
      date: { es: "Sep 2025 — Oct 2025", en: "Sep 2025 — Oct 2025" },
      points: {
        es: ["Velé por la transparencia del proceso eleccionario: validación documental y redacción de actas oficiales."],
        en: ["Ensured a transparent election process: document validation and drafting of official minutes."]
      },
      tags: []
    }
  ],

  /* ------------------------------------------------------------------ */
  awards: [
    { place: { es: "3° lugar nacional · Impacto Social", en: "National 3rd place · Social Impact" }, event: { es: "Rally Latinoamericano de Innovación 2026 · Kimun (equipo Fiquitos)", en: "Latin American Innovation Rally 2026 · Kimun (team Fiquitos)" }, url: "https://youtu.be/ACX36uWRNjY" },
    { place: { es: "4° lugar · Finalista entre 8 equipos", en: "4th place · Finalist among 8 teams" }, event: { es: "Neurohack 2026 · Desafío Bluba", en: "Neurohack 2026 · Bluba challenge" } },
    { place: { es: "Semifinalista", en: "Semifinalist" }, event: { es: "INNSPIRA Araucanía", en: "INNSPIRA Araucanía" } },
    { place: { es: "3° lugar", en: "3rd place" }, event: { es: "Campeonato Intercarreras de Vóleibol Masculino 2026 · Indu Voley", en: "Inter-program Men's Volleyball Championship 2026 · Indu Voley" } }
  ],

  projects: [
    {
      id: "kimun",
      title: "Kimun",
      subtitle: { es: "Celulares en desuso convertidos en seguridad vehicular", en: "Old phones turned into vehicle security" },
      badge: { es: "3° lugar nacional · Rally 2026", en: "National 3rd place · Rally 2026" },
      tags: ["IoT", { es: "Impacto social", en: "Social impact" }, { es: "Economía circular", en: "Circular economy" }],
      problem: {
        es: "El robo de vehículos afecta a muchas familias y los sistemas de seguridad comerciales no siempre son accesibles. Al mismo tiempo, millones de celulares antiguos quedan guardados sin uso.",
        en: "Vehicle theft affects many families and commercial security systems are not always affordable. Meanwhile, millions of old phones sit unused."
      },
      solution: {
        es: "Reutilizar celulares antiguos y aprovechar los sensores de los dispositivos para crear un sistema de seguridad que ayude a prevenir el robo de vehículos.",
        en: "Reuse old phones and their built-in sensors to create a security system that helps prevent vehicle theft."
      },
      edge: {
        es: "Usa hardware que ya existe: baja el costo de la solución y da una segunda vida a dispositivos que de otro modo serían residuo electrónico.",
        en: "It relies on hardware that already exists: lower cost, and a second life for devices that would otherwise become e-waste."
      },
      result: {
        es: "1° lugar de la sede UFRO y 3° lugar nacional en la categoría Impacto Social, entre 129 equipos y 1.133 participantes de 16 universidades, tras 28 horas de competencia.",
        en: "1st place at the UFRO venue and national 3rd place in the Social Impact category, among 129 teams and 1,133 participants from 16 universities, after 28 hours of competition."
      },
      links: [
        { label: { es: "Ver video", en: "Watch video" }, url: "https://youtu.be/ACX36uWRNjY" },
        { label: { es: "Leer noticia", en: "Read news article" }, url: "https://www.eldiariodelaaraucania.cl/2026/10/23/ufro-tercer-lugar-rally-latinoamericano-innovacion-2026/" }
      ],
      skills: { es: ["Innovación con impacto social", "Prototipado", "Trabajo interdisciplinario", "Modelo de negocio"], en: ["Social-impact innovation", "Prototyping", "Interdisciplinary teamwork", "Business model"] }
    },
    {
      id: "firstsignal",
      title: "FirstSignal",
      subtitle: { es: "IA preventiva para crisis sensoriales en niños con TEA", en: "Preventive AI for sensory crises in autistic children" },
      badge: { es: "4° lugar · Neurohack 2026", en: "4th place · Neurohack 2026" },
      tags: ["Machine Learning", "XGBoost", { es: "Salud digital", en: "Digital health" }],
      problem: {
        es: "El seguimiento del neurodesarrollo en niños con TEA es pasivo (diario de síntomas). Las familias no saben qué factor de la rutina detonará una crisis sensorial y los terapeutas reciben la información cuando ya es tarde para prevenirla.",
        en: "Neurodevelopment tracking in autistic children is passive (symptom logs). Families don't know which routine factor will trigger a sensory crisis, and therapists get the information too late to prevent it."
      },
      solution: {
        es: "Un ecosistema clínico proactivo: con datos de rutina diaria (sueño, pantallas, interrupciones, estado gastrointestinal) capturados por wearables y cuidadores, el sistema calcula en tiempo real la probabilidad de desregulación y emite alertas tempranas.",
        en: "A proactive clinical ecosystem: using daily-routine data (sleep, screens, interruptions, gut state) from wearables and caregivers, the system estimates the real-time probability of dysregulation and sends early alerts."
      },
      edge: {
        es: "Personalización clínica: un motor predictivo de 4 modelos XGBoost independientes, uno por perfil sensorial (hiporreactivo, hipersensible, evitador, buscador), basado en el modelo de Dunn.",
        en: "Clinical personalization: a predictive engine of 4 independent XGBoost models, one per sensory profile (low registration, sensitive, avoider, seeker), based on Dunn's model."
      },
      skills: { es: ["Machine Learning", "Datos sintéticos", "Arquitectura de API", "Integración clínica"], en: ["Machine Learning", "Synthetic data", "API architecture", "Clinical integration"] }
    },
    {
      id: "safeperimeter",
      title: "SafePerimeter IoT",
      subtitle: { es: "Alerta temprana para cuadrillas que trabajan junto al tráfico", en: "Early warning for road crews working next to traffic" },
      badge: { es: "Semifinalista · INNSPIRA Araucanía", en: "Semifinalist · INNSPIRA Araucanía" },
      tags: [{ es: "Hardware IoT", en: "IoT hardware" }, { es: "Seguridad vial", en: "Road safety" }, "B2B"],
      problem: {
        es: "Más del 70% de las muertes laborales en Chile están vinculadas a siniestros viales. Las cuadrillas trabajan de espaldas al tráfico, ensordecidas por maquinaria, y dependen de conos que solo advierten cuando el impacto es inminente.",
        en: "Over 70% of occupational deaths in Chile are linked to road accidents. Crews work with their backs to traffic, deafened by machinery, relying on cones that only warn when impact is imminent."
      },
      solution: {
        es: "Una red de conos inteligentes con radar y acelerómetros: al detectar una invasión de berma a alta velocidad, envía una alerta háptica y sonora al wearable del operario en menos de 50 ms, dándole 3 a 5 segundos para reaccionar.",
        en: "A network of smart cones with radar and accelerometers: when a vehicle invades the shoulder at speed, it sends a haptic and audible alert to the worker's wearable in under 50 ms, giving 3–5 seconds to react."
      },
      edge: {
        es: "Funciona de forma autónoma y 100% fuera de línea por radiofrecuencia, sin depender de la red celular rural, y cuesta cerca de $1,2M CLP frente a los >$4,5M CLP de un camión atenuador.",
        en: "Runs autonomously and fully offline over radio frequency, with no reliance on rural cell coverage, and costs about CLP $1.2M versus >CLP $4.5M for a crash-cushion truck."
      },
      skills: { es: ["Ingeniería de seguridad", "Comunicaciones RF", "Modelo de negocio B2B", "Microcontroladores"], en: ["Safety engineering", "RF communications", "B2B business model", "Microcontrollers"] }
    }
  ],

  /* ------------------------------------------------------------------
     context: "pro" = usado en práctica/trabajo · "acad" = universidad
     ------------------------------------------------------------------ */
  tools: [
    {
      group: { es: "Datos y análisis", en: "Data & analytics" },
      items: [
        { name: "Python", note: { es: "pandas · NumPy · Matplotlib", en: "pandas · NumPy · Matplotlib" }, context: "acad" },
        { name: "SQL", context: "acad" },
        { name: "Power BI", note: { es: "Dashboards", en: "Dashboards" }, context: "acad" },
        { name: "Excel", note: { es: "Avanzado", en: "Advanced" }, context: "pro" }
      ]
    },
    {
      group: { es: "Gestión de proyectos y construcción", en: "Project & construction management" },
      items: [
        { name: "SAP S/4HANA", note: { es: "Reportes de prevención de riesgos", en: "Risk-prevention reporting" }, context: "pro" },
        { name: "Aconex", note: { es: "Control documental", en: "Document control" }, context: "pro" },
        { name: "Navisworks", note: { es: "Segmentación de modelos 3D", en: "3D model segmentation" }, context: "pro" },
        { name: "MS Project", note: { es: "Planificación", en: "Scheduling" }, context: "pro" }
      ]
    },
    {
      group: { es: "Optimización y procesos", en: "Optimization & processes" },
      items: [
        { name: "IBM CPLEX", note: { es: "Modelos de optimización", en: "Optimization models" }, context: "acad" },
        { name: "Bizagi", note: { es: "Modelado BPMN", en: "BPMN modeling" }, context: "acad" }
      ]
    },
    {
      group: { es: "Diseño y comunicación", en: "Design & communication" },
      items: [
        { name: "Figma", note: { es: "Identidad visual", en: "Visual identity" }, context: "acad" },
        { name: "Canva", note: { es: "Presentaciones", en: "Presentations" }, context: "acad" },
        { name: "Microsoft Copilot", note: { es: "IA aplicada a productividad", en: "AI for productivity" }, context: "acad" }
      ]
    }
  ],

  /* Habilidades blandas: cada una con la experiencia que la respalda */
  softSkills: [
    { name: { es: "Liderazgo y representación", en: "Leadership & representation" }, proof: { es: "3 periodos en dirigencia estudiantil, representando a estudiantes de 19 carreras.", en: "3 terms in student government, representing students from 19 degree programs." } },
    { name: { es: "Comunicación y oratoria", en: "Communication & public speaking" }, proof: { es: "Clases de nivelación para hasta 90 estudiantes y exposición en el congreso CEGID.", en: "Remedial classes for up to 90 students and a talk at the CEGID congress." } },
    { name: { es: "Mediación y empatía", en: "Facilitation & empathy" }, proof: { es: "Mediador en Fundación Mustakis y Delegado de Bienestar estudiantil.", en: "Facilitator at the Mustakis Foundation and Student Welfare Delegate." } },
    { name: { es: "Diplomacia y negociación", en: "Diplomacy & negotiation" }, proof: { es: "Canalización de inquietudes estudiantiles y alianzas entre industria y estudiantes (CUVI).", en: "Channeling student concerns and building industry–student partnerships (CUVI)." } },
    { name: { es: "Formulación de proyectos", en: "Project design" }, proof: { es: "3 proyectos de innovación formulados y presentados en competencias nacionales y regionales.", en: "3 innovation projects designed and pitched in national and regional competitions." } },
    { name: { es: "Trabajo en equipo interdisciplinario", en: "Interdisciplinary teamwork" }, proof: { es: "Trabajo en equipos multidisciplinarios en el Rally de Innovación, Neurohack e INNSPIRA.", en: "Multidisciplinary teamwork at the Innovation Rally, Neurohack and INNSPIRA." } }
  ],

  /* ------------------------------------------------------------------
     cat: ia | datos | gestion
     date: AAAA-MM-DD (o AAAA-MM) — se usa para ordenar
     pdf: ruta al archivo o null si no hay
     ------------------------------------------------------------------ */
  certifications: [
    { title: { es: "Curso de Iniciación al Desarrollo con IA", en: "Introduction to AI-Assisted Development" }, issuer: "BIG school", date: "2025-12-24", hours: "6 h", cat: "ia", pdf: "assets/certificados/bigschool-desarrollo-con-ia.pdf" },
    { title: { es: "Introducción a la Ciencia de Datos", en: "Introduction to Data Science" }, issuer: "Santander Open Academy", date: "2025-12-11", hours: "6 h", cat: "datos", pdf: "assets/certificados/santander-ciencia-de-datos.pdf" },
    { title: { es: "Gestión efectiva de proyectos y equipos", en: "Effective Project and Team Management" }, issuer: "Santander Open Academy", date: "2025-09-29", hours: "8 h", cat: "gestion", pdf: "assets/certificados/santander-gestion-proyectos-equipos.pdf" },
    { title: { es: "Google: Inteligencia Artificial y productividad", en: "Google: AI and Productivity" }, issuer: "Santander Open Academy", date: "2025-09-25", hours: "2 h", cat: "ia", pdf: "assets/certificados/santander-google-ia-productividad.pdf" },
    { title: { es: "Business Implications of AI: A Nano-course", en: "Business Implications of AI: A Nano-course" }, issuer: "Coursera · EIT Digital", date: "2025-09-21", cat: "ia", pdf: "assets/certificados/coursera-business-implications-ai.pdf" },
    { title: { es: "Introduction to Generative AI", en: "Introduction to Generative AI" }, issuer: "Coursera · Google Cloud", date: "2025-09-19", cat: "ia", pdf: "assets/certificados/coursera-intro-generative-ai.pdf" },
    { title: { es: "Desarrolla tus habilidades de productividad con IA generativa (Microsoft y LinkedIn)", en: "Build Your Generative AI Productivity Skills (Microsoft & LinkedIn)" }, issuer: "LinkedIn Learning", date: "2025-04-18", hours: "3 h 42 min", cat: "datos", pdf: "assets/certificados/linkedin-productividad-ia-generativa.pdf" },
    { title: { es: "Excel y Copilot: análisis de datos asistido por IA", en: "Excel and Copilot: AI-Assisted Data Analysis" }, issuer: "LinkedIn Learning", date: "2025-04-18", hours: "44 min", cat: "datos", pdf: "assets/certificados/linkedin-excel-copilot.pdf" },
    { title: { es: "Copilot en PowerPoint: crea presentaciones impactantes", en: "Copilot in PowerPoint: Create Impactful Presentations" }, issuer: "LinkedIn Learning", date: "2025-04-18", hours: "45 min", cat: "datos", pdf: "assets/certificados/linkedin-copilot-powerpoint.pdf" },
    { title: { es: "Prompt Engineering: aprende a hablar con una IA generativa", en: "Prompt Engineering: How to Talk to Generative AI" }, issuer: "LinkedIn Learning", date: "2025-03-22", hours: "54 min", cat: "ia", pdf: "assets/certificados/linkedin-prompt-engineering.pdf" },
    { title: { es: "IA generativa para profesionales creativos: oportunidades, retos y ética", en: "Generative AI for Creative Professionals: Opportunities, Challenges & Ethics" }, issuer: "LinkedIn Learning", date: "2025-03-22", hours: "49 min", cat: "ia", pdf: "assets/certificados/linkedin-ia-profesionales-creativos.pdf" },
    { title: { es: "Trucos de productividad con IA para reimaginar tu jornada", en: "AI Productivity Hacks to Reimagine Your Workday" }, issuer: "LinkedIn Learning", date: "2025-03-22", hours: "28 min", cat: "datos", pdf: "assets/certificados/linkedin-trucos-productividad-ia.pdf" },
    { title: { es: "Prepárate para tu futuro profesional", en: "Get Ready for Your Professional Future" }, issuer: "Universidad de La Frontera", date: "2024-12", cat: "gestion", pdf: null },
    { title: { es: "Inducción en gestión de riesgos 2023", en: "Risk Management Induction 2023" }, issuer: "SQM", date: "2023-01", cat: "gestion", pdf: null }
  ],

  certCategories: {
    ia: { es: "Inteligencia artificial", en: "Artificial intelligence" },
    datos: { es: "Datos y productividad", en: "Data & productivity" },
    gestion: { es: "Gestión y seguridad", en: "Management & safety" }
  },

  /* Textos fijos de la interfaz */
  ui: {
    nav: { es: ["Perfil", "Experiencia", "Proyectos", "Habilidades", "Certificaciones", "Contacto"], en: ["Profile", "Experience", "Projects", "Skills", "Certifications", "Contact"] },
    cv: { es: "CV", en: "CV" },
    downloadCv: { es: "Descargar CV", en: "Download CV" },
    viewCv: { es: "Ver CV online", en: "View CV online" },
    cvTitle: { es: "Currículum · Diego Oñate", en: "Résumé · Diego Oñate" },
    contact: { es: "Contacto", en: "Contact" },
    hello: { es: "Hola, soy", en: "Hi, I'm" },
    sec: {
      about: { es: "Perfil", en: "Profile" },
      exp: { es: "Trayectoria", en: "Journey" },
      projects: { es: "Proyectos y logros", en: "Projects & awards" },
      tools: { es: "Herramientas", en: "Toolkit" },
      certs: { es: "Certificaciones", en: "Certifications" },
      contact: { es: "Contacto", en: "Contact" }
    },
    expTitle: { es: "Experiencia", en: "Experience" },
    projTitle: { es: "Proyectos e innovación", en: "Projects & innovation" },
    toolsTitle: { es: "Habilidades", en: "Skills" },
    techTitle: { es: "Herramientas y software", en: "Tools & software" },
    softTitle: { es: "Habilidades blandas", en: "Soft skills" },
    certsTitle: { es: "Certificaciones", en: "Certifications" },
    contactTitle: { es: "Contacto", en: "Contact" },
    contactText: {
      es: "Disponible para práctica profesional en operaciones, control de proyectos o gestión de procesos.",
      en: "Available for a professional internship in operations, project control or process management."
    },
    filters: { all: { es: "Todas", en: "All" }, industria: { es: "Experiencia laboral", en: "Work experience" }, docencia: { es: "Docencia", en: "Teaching" }, liderazgo: { es: "Liderazgo estudiantil", en: "Student leadership" }, formacion: { es: "Formación académica", en: "Education" } },
    awardsTitle: { es: "Reconocimientos", en: "Recognition" },
    caseCta: { es: "Ver detalle", en: "View details" },
    watch: { es: "Ver video", en: "Watch video" },
    problem: { es: "Problema", en: "Problem" },
    solution: { es: "Solución", en: "Solution" },
    edge: { es: "Propuesta de valor", en: "Value proposition" },
    result: { es: "Resultado", en: "Result" },
    skillsApplied: { es: "Competencias aplicadas", en: "Applied skills" },
    ctxPro: { es: "Experiencia laboral", en: "Work experience" },
    ctxAcad: { es: "Formación académica", en: "Academic training" },
    search: { es: "Buscar curso o institución…", en: "Search course or issuer…" },
    view: { es: "Ver certificado", en: "View certificate" },
    onRequest: { es: "Disponible a solicitud", en: "Available on request" },
    noResults: { es: "Sin resultados para esa búsqueda.", en: "No results for that search." },
    results: { es: "resultados", en: "results" },
    copy: { es: "Copiar correo", en: "Copy email" },
    copied: { es: "Copiado ✓", en: "Copied ✓" },
    updated: { es: "Última actualización", en: "Last updated" },
    close: { es: "Cerrar", en: "Close" },
    openNew: { es: "Abrir en pestaña nueva", en: "Open in new tab" },
    areasTitle: { es: "Enfoque profesional", en: "Professional focus" },
    nextStop: { es: "Próximo destino", en: "Next stop" },
    exchangeUni: { es: "Universidad de Jaén", en: "University of Jaén" },
    exchangeNote: { es: "Semestre de intercambio · España", en: "Exchange semester · Spain" },
    meshLabel: { es: "Cambiar combinación de color", en: "Change colour combination" },
    meshNames: {
      grafito: { es: "Grafito", en: "Graphite" },
      esmeralda: { es: "Esmeralda", en: "Emerald" },
      aurora: { es: "Aurora", en: "Aurora" },
      ultravioleta: { es: "Ultravioleta", en: "Ultraviolet" }
    },
    contactSide: { es: "Enlaces", en: "Links" },
    areas: {
      es: ["Control de proyectos", "Análisis de datos", "Gestión de procesos", "Optimización", "Innovación", "Liderazgo"],
      en: ["Project control", "Data analysis", "Process management", "Optimization", "Innovation", "Leadership"]
    }
  }
};
