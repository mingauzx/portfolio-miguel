"use strict";
const translations = {
  "pt-BR": {
    wip: "Em desenvolvimento",
    ebDescription:
      "Plataforma da comunidade do EB do Alpha no Roblox. Reúne perfil militar, hierarquias, acompanhamento de CDP e ferramentas de promoção.",
    caseStudy: "Ver estudo de caso",
    about: "Sobre mim",
    aboutTitle: "Um pouco sobre mim",
    aboutBody:
      "Sou o Miguel, estudante de Técnico em Informática no IFMS de Ponta Porã. Gosto da parte em que alguém usa o que fiz e me conta o que ficou estranho.",
    focusTitle: "Uma mudança que veio do uso",
    workIntro:
      "Sites publicados e ferramentas que desenvolvi para clientes, escolas e comunidades no Discord.",
    chatAction: "Falar pelo WhatsApp",
    roleLabel: "Minha contribuição",
    cgexRole:
      "Implementei a verificação de membros no Discord e reuni tickets, histórico e métricas semanais em um painel.",
    revalidaRole:
      "Estruturei a página da mentoria e configurei os metadados e os dados estruturados da marca para a busca.",
    cemaRole:
      "Organizei a apresentação da escola e das etapas de ensino. As chamadas de matrícula levam direto para o WhatsApp da escola.",
    title: "Miguel — Portfólio",
    language: "Idioma",
    projects: "Projetos",
    skills: "Estudos",
    contact: "Contato",
    intro: "miguel.",
    introLabel: "Desenvolvedor web · Ponta Porã, MS",
    bio: "Crio sites, painéis e bots para comunidades.",
    seeProjects: "Explorar projetos",
    visit: "Abrir projeto",
    sourceCode: "Código-fonte",
    privateSource: "Código privado",
    demoLabel: "Demonstração · dados fictícios",
    demoWeeks: "Semanas",
    demoMetrics: "Atendimentos na semana",
    demoTickets: "Tickets recentes",
    demoOne: "#102 · Verificação · Aberto",
    demoTwo: "#101 · Atendimento · Encerrado",
    client: "Site para cliente",
    dashboard: "Bot e painel web",
    school: "Site escolar",
    contactTitle: "Bora conversar?",
    contactCopy: "Tem um projeto em mente? Me chama.",
    studyTitle: "Estou me aprofundando em",
    story:
      "No painel da CGEx, o gráfico ocupava tanto espaço que atrapalhava a consulta. Deixei as semanas numa lista lateral e fiz o gráfico mostrar só o período escolhido. Dá para testar essa mudança aqui no portfólio.",
    tryWeek: "Testar o painel",
    lab: "Projeto escolar interativo",
    appleTitle: "Oficina da maçã",
    cuts: "Divisões por lado",
    area: "Área exposta",
    pieces: "Pedaços",
    chemRole:
      "Neste trabalho de química em equipe, levamos a cinética para a tela. Experimente dividir uma maçã representada por um cubo de 2 cm de lado e acompanhe a área que fica em contato com o ar.",
    openLab: "Explorar a oficina",
    editEmbed: "Testar editor de embeds",
    embedTitle: "Título da mensagem",
    embedColor: "Cor lateral",
    sampleTitle: "Inscrições abertas",
    sampleBody: "Confira os detalhes no canal de anúncios.",
    hire: "Quero um site assim",
    filterAll: "Todos",
    filterWeb: "Sites",
    filterTools: "Ferramentas",
    aboutKicker: "01 / Quem está por trás",
    practiceKicker: "02 / Na prática",
    studyKicker: "03 / Formação",
    studyDetail: "Técnico em Informática · Campus Ponta Porã",
    stackKicker: "04 / Minha caixa de ferramentas",
    moreStudies: "Ver estudos",
    githubTitle: "Do meu GitHub",
    githubIntro: "Projetos públicos atualizados recentemente, direto do GitHub.",
    githubLoading: "Carregando projetos públicos…",
    githubProfile: "Ver perfil completo",
    caseDetails: "Bastidores do projeto",
    challenge: "Objetivo",
    solution: "Solução",
    quimicaGoal: "Transformar um conceito abstrato em uma experiência prática.",
    quimicaSolution: "Modelo interativo de superfície de contato e exercícios de química.",
    revalidaGoal: "Apresentar uma mentoria de forma clara e profissional.",
    revalidaSolution: "Página institucional com conteúdo organizado, SEO e contato direto.",
    cemaGoal: "Facilitar o acesso às informações escolares.",
    cemaSolution: "Organização das etapas de ensino e atalhos para matrícula.",
    ebGoal: "Centralizar ferramentas de uma comunidade Roblox.",
    ebSolution:
      "Perfis, hierarquia e acompanhamento de progressão em uma plataforma em desenvolvimento.",
  },
  es: {
    wip: "En desarrollo",
    ebDescription: "Plataforma para la comunidad de EB do Alpha en Roblox. Reúne perfiles militares, jerarquías, seguimiento del CDP y herramientas de ascenso.",
    caseStudy: "Ver caso de estudio",
    about: "Sobre mí",
    aboutTitle: "Un poco sobre mí",
    aboutBody: "Soy Miguel, estudiante del curso técnico de Informática en el IFMS de Ponta Porã. Me gusta ver cómo usan lo que creé y escuchar qué les resultó confuso.",
    focusTitle: "Un cambio a partir de la experiencia de uso",
    workIntro: "Sitios publicados y herramientas que desarrollé para clientes, escuelas y comunidades de Discord.",
    chatAction: "Escribime por WhatsApp",
    roleLabel: "Mi aporte",
    cgexRole: "Implementé la verificación de miembros en Discord y reuní los tickets, el historial y las métricas semanales en un panel.",
    revalidaRole: "Diseñé la página de la mentoría y configuré los metadatos y los datos estructurados de la marca para los buscadores.",
    cemaRole: "Organicé la presentación de la escuela y sus niveles educativos. Los enlaces de inscripción llevan directamente al WhatsApp de la escuela.",
    title: "Miguel — Portafolio",
    language: "Idioma",
    projects: "Proyectos",
    skills: "Estudios",
    contact: "Contacto",
    intro: "miguel.",
    introLabel: "Desarrollador web · Ponta Porã, Brasil",
    bio: "Creo sitios web, paneles y bots para comunidades.",
    seeProjects: "Explorar proyectos",
    visit: "Abrir proyecto",
    sourceCode: "Código fuente",
    privateSource: "Código privado",
    demoLabel: "Demostración · datos ficticios",
    demoWeeks: "Semanas",
    demoMetrics: "Atenciones de la semana",
    demoTickets: "Tickets recientes",
    demoOne: "#102 · Verificación · Abierto",
    demoTwo: "#101 · Atención · Cerrado",
    client: "Sitio para un cliente",
    dashboard: "Bot y panel web",
    school: "Sitio escolar",
    contactTitle: "¿Hablamos?",
    contactCopy: "¿Tenés un proyecto en mente? Escribime.",
    studyTitle: "Estoy profundizando en",
    story: "En el panel de la CGEx, el gráfico ocupaba tanto espacio que dificultaba la consulta. Pasé las semanas a una lista lateral y configuré el gráfico para mostrar solo el período elegido. Podés probar el cambio acá mismo.",
    tryWeek: "Probar el panel",
    lab: "Proyecto escolar interactivo",
    appleTitle: "Taller de la manzana",
    cuts: "Divisiones por lado",
    area: "Área expuesta",
    pieces: "Trozos",
    chemRole: "En este trabajo de química en equipo llevamos la cinética a la pantalla. Dividí una manzana representada por un cubo de 2 cm de lado y observá cómo cambia el área en contacto con el aire.",
    openLab: "Explorar el taller",
    editEmbed: "Probar el editor de embeds",
    embedTitle: "Título del mensaje",
    embedColor: "Color lateral",
    sampleTitle: "Inscripciones abiertas",
    sampleBody: "Consultá los detalles en el canal de anuncios.",
    hire: "Quiero un sitio así",
    filterAll: "Todos",
    filterWeb: "Sitios web",
    filterTools: "Herramientas",
    aboutKicker: "01 / Quién está detrás",
    practiceKicker: "02 / En la práctica",
    studyKicker: "03 / Formación",
    studyDetail: "Técnico en Informática · Campus Ponta Porã",
    stackKicker: "04 / Mis herramientas",
    moreStudies: "Ver estudios",
    githubTitle: "En mi GitHub",
    githubIntro: "Proyectos públicos actualizados recientemente en GitHub.",
    githubLoading: "Cargando proyectos públicos…",
    githubProfile: "Ver perfil completo",
    caseDetails: "Detrás del proyecto",
    challenge: "Objetivo",
    solution: "Solución",
    quimicaGoal: "Convertir un concepto abstracto en una experiencia práctica.",
    quimicaSolution: "Modelo interactivo de superficie de contacto y ejercicios de química.",
    revalidaGoal: "Presentar una mentoría de manera clara y profesional.",
    revalidaSolution: "Sitio institucional con contenido organizado, SEO y contacto directo.",
    cemaGoal: "Facilitar el acceso a la información escolar.",
    cemaSolution: "Niveles educativos organizados y accesos directos a la inscripción.",
    ebGoal: "Centralizar las herramientas de una comunidad de Roblox.",
    ebSolution: "Perfiles, jerarquías y seguimiento del progreso en una plataforma en desarrollo.",
  },
  en: {
    wip: "In development",
    ebDescription:
      "A web platform for the EB do Alpha community on Roblox, with member profiles, ranks, CDP progress tracking, and promotion tools.",
    caseStudy: "View case study",
    about: "About me",
    aboutTitle: "A little about me",
    aboutBody:
      "I’m Miguel, an IT student at IFMS in Ponta Porã. My favorite part is watching someone use something I built and hearing what feels awkward.",
    focusTitle: "A change that came from use",
    workIntro: "Live websites and tools I built for clients, schools, and Discord communities.",
    chatAction: "Message me on WhatsApp",
    roleLabel: "My contribution",
    cgexRole:
      "I implemented Discord member verification and brought tickets, support history, and weekly metrics into one dashboard.",
    revalidaRole:
      "I built the mentoring page and configured brand metadata and structured data for search.",
    cemaRole:
      "I organized the school and education program pages. Enrollment links open the school’s WhatsApp directly.",
    title: "Miguel — Portfolio",
    language: "Language",
    projects: "Projects",
    skills: "Studies",
    contact: "Contact",
    intro: "miguel.",
    introLabel: "Web developer · Ponta Porã, Brazil",
    bio: "I build websites, dashboards and bots for communities.",
    seeProjects: "Explore projects",
    visit: "Open project",
    sourceCode: "Source code",
    privateSource: "Private repository",
    demoLabel: "Demo · sample data",
    demoWeeks: "Weeks",
    demoMetrics: "Weekly support activity",
    demoTickets: "Recent tickets",
    demoOne: "#102 · Verification · Open",
    demoTwo: "#101 · Support · Closed",
    client: "Client website",
    dashboard: "Bot and web dashboard",
    school: "School website",
    contactTitle: "Let’s talk",
    contactCopy: "Have a project in mind? Get in touch.",
    studyTitle: "I’m going deeper into",
    story:
      "On the CGEx dashboard, the chart took up so much space that looking up a week was awkward. I moved the weeks into a sidebar and made the chart show the selected period. You can try that change here.",
    tryWeek: "Try the dashboard",
    lab: "Interactive school project",
    appleTitle: "Apple workshop",
    cuts: "Divisions per side",
    area: "Exposed area",
    pieces: "Pieces",
    chemRole:
      "For our group chemistry project, we brought kinetics to the screen. Divide an apple modeled as a cube with 2 cm sides and see how much surface touches the air.",
    openLab: "Explore the workshop",
    editEmbed: "Try the embed editor",
    embedTitle: "Message title",
    embedColor: "Accent color",
    sampleTitle: "Registration is open",
    sampleBody: "See the announcement channel for details.",
    hire: "I want a site like this",
    filterAll: "All",
    filterWeb: "Websites",
    filterTools: "Tools",
    aboutKicker: "01 / Behind the screen",
    practiceKicker: "02 / In practice",
    studyKicker: "03 / Education",
    studyDetail: "Technical IT program · Ponta Porã Campus",
    stackKicker: "04 / My toolbox",
    moreStudies: "Explore studies",
    githubTitle: "From my GitHub",
    githubIntro: "Recently updated public projects, straight from GitHub.",
    githubLoading: "Loading public projects…",
    githubProfile: "View full profile",
    caseDetails: "Behind the project",
    challenge: "Goal",
    solution: "Solution",
    quimicaGoal: "Turn an abstract concept into a practical experience.",
    quimicaSolution: "Interactive surface-area model and chemistry exercises.",
    revalidaGoal: "Present a mentoring service clearly and professionally.",
    revalidaSolution: "Organized institutional page, search metadata and direct contact.",
    cemaGoal: "Make school information easier to find.",
    cemaSolution: "Education program pages and enrollment shortcuts.",
    ebGoal: "Centralize tools for a Roblox community.",
    ebSolution: "Profiles, ranks and progression tracking in a platform under development.",
  },
};
function localize(pt, en, es) {
  const lang = document.documentElement.lang;
  return lang === "es" ? es : lang === "en" ? en : pt;
}
const themeToggle = document.getElementById("theme-toggle");
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(theme === "light"));
  themeToggle.firstElementChild.textContent = theme === "light" ? "☾" : "☼";
  document.querySelector('meta[name="theme-color"]').content = theme === "light" ? "#f5f2eb" : "#101010";
  syncThemeLabel();
}
function syncThemeLabel() {
  const light = document.documentElement.dataset.theme === "light";
  themeToggle.setAttribute(
    "aria-label",
    light
      ? localize("Ativar tema escuro", "Switch to dark theme", "Activar tema oscuro")
      : localize("Ativar tema claro", "Switch to light theme", "Activar tema claro"),
  );
}
let savedTheme;
try {
  savedTheme = localStorage.getItem("portfolio-theme");
} catch {}
applyTheme(savedTheme === "light" ? "light" : "dark");
themeToggle.addEventListener("click", () => {
  const t = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  applyTheme(t);
  try {
    localStorage.setItem("portfolio-theme", t);
  } catch {}
});

function setupHome() {
  const slider = document.getElementById("apple-cuts");
  function drawApple(event) {
    const n = Number(slider.value);
    const step = 75 / n;
    const edge = step * (n === 1 ? 1 : 0.82);
    const project = (x, y, z) => [115 + x - y, 125 + (x + y) * 0.32 - z].join(",");
    const faces = [];
    function face(points, fill) {
      faces.push(
        '<polygon points="' +
          points.join(" ") +
          '" fill="' +
          fill +
          '" stroke="#486444" stroke-width=".7" stroke-linejoin="round"/>',
      );
    }
    for (let k = 0; k < n; k++) {
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          const x = i * step,
            y = j * step,
            z = k * step;
          faces.push('<g data-layer="' + (i + j + k) + '">');
          const point = (a, b, c) => project(x + a * edge, y + b * edge, z + c * edge);
          face(
            [point(0, 1, 0), point(1, 1, 0), point(1, 1, 1), point(0, 1, 1)],
            j === n - 1 ? "#82a663" : "#dcdba3",
          );
          face(
            [point(1, 0, 0), point(1, 1, 0), point(1, 1, 1), point(1, 0, 1)],
            i === n - 1 ? "#557b47" : "#bbb982",
          );
          face(
            [point(0, 0, 1), point(1, 0, 1), point(1, 1, 1), point(0, 1, 1)],
            k === n - 1 ? "#adc58a" : "#eee5b5",
          );
          faces.push("</g>");
        }
      }
    }
    document.getElementById("apple-model").innerHTML = faces.join("");
    document.getElementById("cut-count").value = n;
    document.getElementById("pieces").textContent = n ** 3;
    document.getElementById("surface").textContent = 24 * n + " cm²";
    if (event) {
      document.querySelectorAll("#apple-model g").forEach((cube) => {
        play(
          cube,
          [
            { transform: "translateY(-10px) scale(.75)", opacity: 0.45 },
            { transform: "none", opacity: 1 },
          ],
          effects.response,
          Number(cube.dataset.layer) * 18,
        );
      });
      document.querySelectorAll("#pieces,#surface,#cut-count").forEach(pop);
    }
  }
  slider.addEventListener("input", drawApple);
  drawApple();

  const embedTitle = document.getElementById("embed-title");
  const embedResult = document.getElementById("embed-result");
  function updateEmbed() {
    embedResult.textContent = embedTitle.value.trim() || embedTitle.placeholder;
  }
  embedTitle.addEventListener("input", () => {
    updateEmbed();
    play(
      embedResult,
      [
        { transform: "translateX(-5px)", opacity: 0.72 },
        { transform: "none", opacity: 1 },
      ],
      170,
    );
  });
  document.getElementById("embed-color").addEventListener("input", (event) => {
    embedResult.parentElement.style.borderColor = event.target.value;
    pop(embedResult.parentElement);
  });
  const demoWeeks = [
    [3, 4, 6, 5, 7, 6, 4],
    [2, 5, 4, 3, 6, 3, 2],
    [1, 3, 5, 4, 3, 5, 2],
  ];
  const weekButtons = document.querySelectorAll("[data-week]");
  const demoBars = document.querySelectorAll(".demo-bars i");
  const demoTotal = document.querySelector(".demo-total");

  function showWeek(index) {
    const counts = demoWeeks[index];
    demoTotal.textContent = counts.reduce((total, count) => total + count, 0);
    demoBars.forEach((bar, day) => {
      const from = bar.style.transform;
      const to = "scaleY(" + counts[day] / 8 + ")";
      bar.style.transform = to;
      if (from)
        play(bar, [{ transform: from }, { transform: to }], effects.response, day * effects.barDelay);
    });
    if (demoTotal.dataset.ready) pop(demoTotal);
    demoTotal.dataset.ready = "true";
    weekButtons.forEach((button, week) => button.setAttribute("aria-pressed", String(week === index)));
  }

  weekButtons.forEach((button) =>
    button.addEventListener("click", () => showWeek(Number(button.dataset.week))),
  );
  showWeek(0);

  // Match each embedded viewport to its frame, including after a phone rotation.
  const previewObserver =
    "ResizeObserver" in window
      ? new ResizeObserver((entries) => {
          for (const entry of entries) {
            const frame = entry.target;
            const viewport = frame.querySelector("iframe");
            frame.style.setProperty(
              "--preview-scale",
              entry.contentRect.width / (viewport.offsetWidth || 1),
            );
          }
        })
      : null;
  for (const frame of document.querySelectorAll(".preview")) {
    if (frame.querySelector("iframe") && frame.clientWidth) previewObserver?.observe(frame);
  }

  const sectionLinks = document.querySelectorAll("header nav a");
  const sections = Array.from(sectionLinks, (link) => document.getElementById(link.hash.slice(1)));

  const track = document.querySelector(".reading-track");
  function updateActiveSection() {
    const travel = document.documentElement.scrollHeight - innerHeight;
    track.style.setProperty("--read", travel > 0 ? Math.min(1, Math.max(0, scrollY / travel)) : 1);
    const headerBottom = document.querySelector("header").getBoundingClientRect().bottom;
    const readingLine = headerBottom + (window.innerHeight - headerBottom) * 0.22;
    const currentSection = sections
      .slice()
      .reverse()
      .find(
        (section) =>
          section &&
          section.getBoundingClientRect().top <= readingLine &&
          section.getBoundingClientRect().bottom > readingLine,
      );
    for (const link of sectionLinks) {
      if (link.hash === "#" + currentSection?.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }

  window.addEventListener("scroll", updateActiveSection, { passive: true });
  window.addEventListener("resize", updateActiveSection);
  updateActiveSection();

  // Expand live previews without navigating away.
  if (typeof HTMLDialogElement !== "undefined" && HTMLDialogElement.prototype.showModal) {
    const dialog = document.createElement("dialog");
    dialog.className = "preview-dialog";
    dialog.setAttribute("aria-labelledby", "preview-dialog-title");
    dialog.innerHTML =
      '<div class="preview-dialog-head"><strong id="preview-dialog-title"></strong><button type="button" aria-label="Fechar">×</button></div><iframe title="Preview" sandbox="allow-scripts allow-same-origin" referrerpolicy="strict-origin-when-cross-origin"></iframe><div class="preview-dialog-foot"><a target="_blank" rel="noopener"></a></div>';
    document.body.append(dialog);
    const frame = dialog.querySelector("iframe");
    const close = dialog.querySelector("button");
    close.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      frame.removeAttribute("src");
    });
    const deviceBar = document.createElement("div");
    deviceBar.className = "preview-devices";
    const deviceButtons = ["desktop", "phone"].map((device) => {
      const b = document.createElement("button");
      b.type = "button";
      b.dataset.device = device;
      b.addEventListener("click", () => {
        dialog.dataset.device = device;
        pop(frame);
        syncDevice();
      });
      deviceBar.append(b);
      return b;
    });
    frame.before(deviceBar);
    function syncDevice() {
      deviceButtons.forEach((b) => {
        b.textContent =
          b.dataset.device === "desktop" ? (localize("Computador", "Desktop", "Computadora")) : localize("Celular", "Mobile", "Celular");
        b.setAttribute("aria-pressed", String(b.dataset.device === dialog.dataset.device));
      });
    }
    const buttons = [];
    for (const card of document.querySelectorAll(".project")) {
      const original = card.querySelector("iframe");
      const live = original?.src || card.querySelector(".project-actions a")?.href;
      const actions = card.querySelector(".project-actions");
      if (!live || !actions || card.id === "projeto-cgex") continue;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "expand-preview";
      buttons.push(btn);
      btn.addEventListener("click", () => {
        const title = card.querySelector("h3").textContent;
        dialog.querySelector("strong").textContent = title;
        close.setAttribute("aria-label", localize("Fechar prévia", "Close preview", "Cerrar vista previa"));
        frame.title = title;
        frame.src = live;
        dialog.dataset.device = "desktop";
        syncDevice();
        const link = dialog.querySelector("a");
        link.href = live;
        link.textContent = localize("Abrir site original", "Open original website", "Abrir sitio original");
        dialog.showModal();
        enter(dialog);
      });
      actions.append(btn);
    }
    const sync = () =>
      buttons.forEach(
        (b) =>
          (b.textContent = localize("Ampliar prévia", "Expand preview", "Ampliar vista previa")),
      );
    sync();
    new MutationObserver(sync).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });
  }

  const filters = document.querySelectorAll("[data-filter]");
  const published = document.querySelectorAll(".projects > .project");
  function filterProjects(filter) {
    filters.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === filter)));
    published.forEach((card) => {
      const type = card.id === "projeto-cgex" || card.id === "projeto-quimica" ? "tools" : "web";
      const wasHidden = card.hidden;
      card.hidden = filter !== "all" && type !== filter;
      if (wasHidden && !card.hidden) enter(card);
    });
  }
  filters.forEach((b) => b.addEventListener("click", () => filterProjects(b.dataset.filter)));
  document
    .querySelectorAll('a[href="#projeto-cgex"]')
    .forEach((a) => a.addEventListener("click", () => filterProjects("all")));
  const feed = document.getElementById("github-feed");
  let publicRepos = null,
    feedFailed = false;
  function renderFeed() {
    if (!publicRepos) {
      feed.textContent = feedFailed
        ? localize("Dados ao vivo indisponíveis. Acesse meu perfil no GitHub.", "Live data unavailable. Visit my GitHub profile.", "Datos no disponibles. Visitá mi perfil de GitHub.")
        : translations[document.documentElement.lang].githubLoading;
      return;
    }
    feed.replaceChildren();
    if (!publicRepos.length) {
      feed.textContent = localize("Nenhum projeto público encontrado.", "No public projects found.", "No se encontraron proyectos públicos.");
      return;
    }
    publicRepos.forEach((repo) => {
      const a = document.createElement("a");
      a.className = "github-repo";
      a.href = "https://github.com/mingauzx/" + encodeURIComponent(repo.name);
      a.target = "_blank";
      a.rel = "noopener";
      const title = document.createElement("strong");
      title.textContent = repo.name + "";
      const desc = document.createElement("span");
      desc.textContent = repo.description || (localize("Repositório público", "Public repository", "Repositorio público"));
      const meta = document.createElement("small");
      meta.textContent = [
        repo.language,
        new Intl.DateTimeFormat(localize("pt-BR", "en-US", "es-PY"), { dateStyle: "medium" }).format(
          new Date(repo.pushed_at),
        ),
      ]
        .filter(Boolean)
        .join(" · ");
      a.append(title, desc, meta);
      feed.append(a);
    });
  }
  fetch("https://api.github.com/users/mingauzx/repos?sort=pushed&direction=desc&per_page=12", {
    headers: { Accept: "application/vnd.github+json" },
  })
    .then((r) => {
      if (!r.ok) throw Error("GitHub unavailable");
      return r.json();
    })
    .then((data) => {
      publicRepos = data.filter((r) => !r.fork && r.pushed_at).slice(0, 4);
      renderFeed();
    })
    .catch(() => {
      feedFailed = true;
      renderFeed();
    });
  new MutationObserver(() => {
    syncThemeLabel();
    renderFeed();
    document
      .querySelector(".gallery-filter")
      .setAttribute(
        "aria-label",
        localize("Filtrar projetos", "Filter projects", "Filtrar proyectos"),
      );
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  return function translateHome(copy) {
    embedTitle.placeholder = copy.sampleTitle;
    updateEmbed();
    const inquiry = localize(
      "Oi, Miguel! Vi o projeto Estação Revalida no seu portfólio e queria conversar sobre um site.",
      "Hi Miguel! I saw Estação Revalida in your portfolio and would like to discuss a website.",
      "¡Hola, Miguel! Vi el proyecto Estação Revalida en tu portafolio y me gustaría hablar sobre un sitio web.",
    );
    document.getElementById("hire-revalida").href =
      "https://wa.me/5567992465983?text=" + encodeURIComponent(inquiry);
  };
}

const root = document.documentElement;
const isCase = document.body.classList.contains("case");


const labels = Array.from(document.querySelectorAll("[data-en]"), (el) => [el, el.textContent]);
const dock = document.querySelector(".whatsapp-dock");
const contact = new URL(dock.href);
const originalMessage = contact.searchParams.get("text");
const languageButtons = document.querySelectorAll("[data-language]");
const feedback = document.querySelector("#feedback");
const menu = document.querySelector("#menu");
const motion = document.querySelector("#motion");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const steps = [...document.querySelectorAll(".flow li")];
let stage = 0;
let paused = reduced.matches || readPref("portfolio-pause") === "yes";

function readPref(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function remember(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* Private browsing */
  }
}
function setLanguage(language) {
  root.lang = language;
  menu.setAttribute("aria-label", localize("Menu", "Menu", "Menú"));
  const copy = translations[language];
  document.title = isCase
    ? localize("CGEx — Portfólio de Miguel", "CGEx — Miguel’s Portfolio", "CGEx — Portafolio de Miguel")
    : copy.title;
  document.querySelector(".languages").setAttribute("aria-label", copy.language);
  for (const el of document.querySelectorAll("[data-text]")) {
    if (el.dataset.text !== "githubLoading") el.textContent = copy[el.dataset.text];
  }
  for (const [el, pt] of labels) el.textContent = localize(pt, el.dataset.en, el.dataset.es);
  for (const btn of languageButtons) btn.setAttribute("aria-pressed", btn.dataset.language === language);
  for (const link of document.querySelectorAll('a[href^="./"], a[data-page-link]')) {
    if (!link.dataset.pageLink) link.dataset.pageLink = link.getAttribute("href");
    const url = new URL(link.dataset.pageLink, location.href);
    url.searchParams.set("lang", language);
    link.href = url.href;
  }
  contact.searchParams.set(
    "text",
    localize(
      originalMessage,
      isCase
        ? "Hi Miguel! I saw the CGEx case study and would like to discuss a bot or dashboard."
        : "Hi Miguel! I saw your portfolio and would like to discuss a project.",
      isCase
        ? "¡Hola, Miguel! Vi el caso de la CGEx y me gustaría hablar sobre un bot o un panel."
        : "¡Hola, Miguel! Vi tu portafolio y me gustaría hablar sobre un proyecto.",
    ),
  );
  dock.href = contact.href;
  dock.setAttribute(
    "aria-label",
    localize("Falar com Miguel pelo WhatsApp", "Message Miguel on WhatsApp", "Escribile a Miguel por WhatsApp"),
  );
  if (!isCase) {
    document.querySelector("#contact-whatsapp").href = dock.href;
    feedback.textContent = "";
    translateHome(copy);
    const cema = document.querySelector('#projeto-cema iframe');
    if (cema) cema.title = localize("CEMA no celular", "CEMA on mobile", "CEMA en el celular");
  } else showStep();
  syncThemeLabel();
  motionLabel();
}
function showStep() {
  document.querySelector(".progress i").style.transform = "scaleX(" + (stage + 1) / steps.length + ")";
  steps.forEach((item, i) => {
    if (stage === i) item.setAttribute("aria-current", "step");
    else item.removeAttribute("aria-current");
  });
  document.querySelector("#step").textContent =
    stage + 1 + " / " + steps.length + " · " + steps[stage].querySelector(".status").textContent;
  document.querySelector("#advance").textContent =
    stage === steps.length - 1
      ? localize("Reiniciar", "Restart", "Reiniciar")
      : localize("Avançar etapa →", "Next step →", "Siguiente paso →");
}
document.querySelector("#advance")?.addEventListener("click", () => {
  stage = (stage + 1) % steps.length;
  showStep();
  pop(document.querySelector("#step"));
  pop(steps[stage].querySelector(".sample"));
});
languageButtons.forEach((btn) =>
  btn.addEventListener("click", () => {
    setLanguage(btn.dataset.language);
    remember("portfolio-miguel-language", root.lang);
    const url = new URL(location.href);
    url.searchParams.set("lang", root.lang);
    history.replaceState(history.state, "", url);
  }),
);

function toggleMenu(open) {
  menu.setAttribute("aria-expanded", open);
  document.querySelector("nav").classList.toggle("open", open);
  if (open) {
    enter(document.querySelector("nav"));
    document.querySelector("nav a").focus();
  }
  menu.textContent = open ? "×" : "☰";
}
menu.onclick = () => toggleMenu(menu.getAttribute("aria-expanded") !== "true");
document.addEventListener("click", (e) => {
  if (menu.getAttribute("aria-expanded") === "true" && !menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    toggleMenu(false);
    menu.focus();
  }
});

const notices = new WeakMap();
async function copyContact(value, feedback = document.querySelector("#feedback")) {
  clearTimeout(notices.get(feedback));
  try {
    await navigator.clipboard.writeText(value);
    feedback.textContent = localize("Copiado!", "Copied!", "¡Copiado!");
    pop(feedback);
    notices.set(
      feedback,
      setTimeout(() => (feedback.textContent = ""), 2500),
    );
  } catch {
    const field = document.createElement("input");
    field.readOnly = true;
    field.value = value;
    field.setAttribute("aria-label", localize("Copie manualmente", "Copy manually", "Copiá manualmente"));
    feedback.replaceChildren(localize("Copie manualmente ", "Copy manually ", "Copiá manualmente "), field);
    field.select();
  }
}
document
  .querySelector("#number")
  ?.addEventListener("click", () => copyContact("+" + contact.pathname.slice(1)));
document
  .querySelector("#message")
  ?.addEventListener("click", () => copyContact(contact.searchParams.get("text")));

// Ajustes em px, graus e milissegundos. Velocidade das estrelas em px/s.
const effects = {
  fps: 30,
  drift: 6,
  twinkle: 1.55,
  parallax: 17,
  scroll: 0.055,
  tilt: 3.5,
  reveal: 760,
  stagger: 85,
  response: 380,
  barDelay: 36,
};
const quick = document.querySelector("#quick-motion");
const running = new Map();
const sky = document.querySelector("#sky");
const ctx = sky.getContext("2d");
const space = document.querySelector(".space");
const pointer = { x: 0, y: 0 };
let stars,
  frame,
  last = 0,
  time = 0,
  x = 0,
  y = 0,
  offset = scrollY;
let tilted = null;
const ease = "cubic-bezier(.18,.82,.25,1)";

// Os valores finais já estão no DOM. Interromper um efeito nunca perde o resultado.
function play(el, frames, duration = effects.response, delay = 0) {
  if (!el || paused || !el.animate) return;
  running.get(el)?.cancel();
  const animation = el.animate(frames, { duration, delay, easing: ease, fill: "backwards" });
  running.set(el, animation);
  animation.onfinish = animation.oncancel = () => {
    if (running.get(el) === animation) running.delete(el);
  };
}
function pop(el) {
  play(el, [
    { transform: "translateY(7px) scale(.92)", opacity: 0.45 },
    { transform: "translateY(-2px) scale(1.04)", opacity: 1 },
    { transform: "none", opacity: 1 },
  ]);
}
function enter(el, index = 0) {
  const heading = el.matches("h1,h2,h3,.handle");
  const start = { opacity: 0, transform: "translateY(30px) scale(.975)" };
  const end = { opacity: 1, transform: "none" };
  if (heading) {
    start.clipPath = "inset(0 0 94% 0)";
    end.clipPath = "inset(-20% -10%)";
  }
  play(el, [start, end], effects.reveal, index * effects.stagger);
}
function observeSections() {
  if (!window.IntersectionObserver) return;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const block = entry.target;
        observer.unobserve(block);
        if (
          block.matches(
            ".project-copy,.hero-copy,.intro,.section-heading,.contact,.bento-intro,.about-focus,.learning,.flow",
          )
        ) {
          [...block.children].forEach((el, i) => enter(el, Math.min(i, 4)));
        } else enter(block);
      }
    },
    { rootMargin: "0px 0px -4% 0px" },
  );
  document
    .querySelectorAll(
      ".hero-copy,.space,.section-heading,.gallery-filter,#ideia h2,.builder,.project-copy,.project-art,.apple-lab,#em-desenvolvimento>h2,.bento-intro,.about-focus,.bento-school,.bento-stack,#tecnologias>h2,.learning,.github-feed,.contact,.intro,#flow-title,.steps,.flow,footer",
    )
    .forEach((el) => observer.observe(el));
}
function motionLabel() {
  root.classList.toggle("paused", paused);
  const label = paused
    ? localize("Retomar animação", "Resume animation", "Reanudar animación")
    : localize("Pausar animação", "Pause animation", "Pausar animación");
  motion.textContent = label;
  quick.title = label;
  const gameMotion = document.querySelector("#game-motion");
  if (gameMotion) {
    gameMotion.textContent = paused ? localize("Retomar", "Resume", "Reanudar") : localize("Pausar", "Pause", "Pausar");
    gameMotion.setAttribute("aria-label", label);
    gameMotion.setAttribute("aria-pressed", paused);
    gameMotion.onclick = toggleMotion;
  }
  quick.setAttribute("aria-label", label);
  for (const b of [motion, quick]) b.setAttribute("aria-pressed", paused);
}
function resizeSky() {
  sky.width = innerWidth;
  sky.height = innerHeight;
  stars = Array.from({ length: Math.min(520, Math.ceil((innerWidth * innerHeight) / 2500)) }, () => ({
    x: Math.random() * sky.width,
    y: Math.random() * sky.height,
    depth: 0.35 + Math.random() ** 2 * 1.35,
    phase: Math.random() * Math.PI * 2,
  }));
  paint(0);
}
function paint(dt) {
  time += dt / 1000;
  const blend = 1 - Math.exp(-dt / 160);
  x += (pointer.x - x) * blend;
  y += (pointer.y - y) * blend;
  offset += (scrollY - offset) * blend;
  ctx.clearRect(0, 0, sky.width, sky.height);
  ctx.fillStyle = root.dataset.theme === "light" ? "#554f41" : "#fffaf0";
  for (const s of stars) {
    const d = s.depth;
    const sx = s.x + (x * effects.parallax + time * effects.drift * 0.32) * d;
    const sy = s.y + (y * effects.parallax + time * effects.drift - offset * effects.scroll) * d;
    ctx.globalAlpha = d * (0.35 + 0.2 * Math.sin(s.phase + time * effects.twinkle * d));
    ctx.fillRect(
      ((sx % sky.width) + sky.width) % sky.width,
      ((sy % sky.height) + sky.height) % sky.height,
      d,
      d,
    );
  }
  if (space && offset < innerHeight * 1.6) {
    space.style.translate = -x * 8 + "px " + (-y * 8 + offset * 0.042) + "px";
  }
}
function tick(now) {
  if (now - last >= 1000 / effects.fps - 1) {
    paint(Math.min(now - last, 80));
    last = now;
  }
  frame = requestAnimationFrame(tick);
}
function resetTilt() {
  if (tilted) tilted.style.removeProperty("transform");
  tilted = null;
}
function syncMotion() {
  cancelAnimationFrame(frame);
  motionLabel();
  if (paused) {
    running.forEach((a) => a.cancel());
    running.clear();
    resetTilt();
  } else if (!document.hidden) {
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }
}
function toggleMotion() {
  paused = !paused;
  remember("portfolio-pause", paused ? "yes" : "no");
  syncMotion();
}
quick.onclick = motion.onclick = toggleMotion;
reduced.addEventListener("change", () => {
  paused = reduced.matches || readPref("portfolio-pause") === "yes";
  syncMotion();
});
themeToggle.addEventListener("click", () => paint(0));
document.addEventListener("visibilitychange", syncMotion);
window.addEventListener("resize", resizeSky);
window.addEventListener(
  "pointermove",
  (e) => {
    if (paused || e.pointerType !== "mouse") return;
    pointer.x = (e.clientX / innerWidth) * 2 - 1;
    pointer.y = (e.clientY / innerHeight) * 2 - 1;
  },
  { passive: true },
);
document.documentElement.addEventListener("pointerleave", () => {
  pointer.x = pointer.y = 0;
  resetTilt();
});
document
  .querySelectorAll(".demo,.desktop-device,.phone,.eb-preview,.flow li,.learning article")
  .forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      if (paused || event.pointerType !== "mouse") return;
      if (tilted !== card) resetTilt();
      tilted = card;
      const box = card.getBoundingClientRect();
      const dx = ((event.clientX - box.left) / box.width - 0.5) * 2 * effects.tilt;
      const dy = ((event.clientY - box.top) / box.height - 0.5) * 2 * effects.tilt;
      card.style.transform = "perspective(950px) rotateX(" + -dy + "deg) rotateY(" + dx + "deg)";
    });
    card.addEventListener("pointerleave", resetTilt);
  });
document.querySelectorAll("details").forEach((item) =>
  item.addEventListener("toggle", () => {
    if (item.open) [...item.children].slice(1).forEach((el, i) => enter(el, i));
  }),
);
const translateHome = isCase ? null : setupHome();
const pageURL = new URL(location.href);
const requestedLanguage = pageURL.searchParams.get("lang");
const savedLanguage = readPref("portfolio-miguel-language");
const supported = (lang) => Object.hasOwn(translations, lang);
setLanguage(supported(requestedLanguage) ? requestedLanguage : supported(savedLanguage) ? savedLanguage : "pt-BR");
if (supported(requestedLanguage)) remember("portfolio-miguel-language", root.lang);
resizeSky();
syncMotion();
observeSections();

// A textura do planeta é desenhada uma vez. O CSS move o canvas.
function drawPlanet(canvas) {
  const g = canvas.getContext("2d");
  g.translate(600, 450);
  g.rotate(-0.38);
  const radius = 313;
  let seed = 42;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  function rings(start) {
    for (let i = 355; i < 598; i += 0.65) {
      const alpha = i < 393 ? 0.13 : i < 502 ? 0.66 : i < 518 ? 0.03 : i < 574 ? 0.41 : 0.06;
      g.strokeStyle = "rgba(236,230,210," + alpha * (0.25 + random()) + ")";
      g.beginPath();
      g.ellipse(0, 0, i, i * 0.225, 0, start, start + Math.PI);
      g.stroke();
    }
  }
  rings(Math.PI);
  const surface = document.createElement("canvas");
  surface.width = surface.height = radius * 2;
  const brush = surface.getContext("2d");
  const pixels = brush.createImageData(surface.width, surface.height);
  const streaks = Array.from({ length: 1800 }, () => random() - 0.5);
  for (let y = -radius; y < radius; y++) {
    for (let x = -radius; x < radius; x++) {
      const z = Math.sqrt(radius ** 2 - x * x - y * y);
      if (!z) continue;
      const lat = y - z * 0.225;
      const band =
        1 +
        0.065 * Math.sin(lat * 0.072) +
        0.04 * Math.sin(lat * 0.18) +
        0.06 * streaks[800 + Math.floor(lat * 0.55)] +
        0.075 * streaks[800 + Math.floor(lat * 2)];
      const light = Math.max(0, (-0.58 * x - 0.79 * y + 0.08 * z) / radius);
      const shadow = lat > 0 && lat < 27 ? 0.48 : 1;
      const tone =
        12 +
        shadow * 230 * band * Math.pow(light, 0.58) +
        (random() - 0.5) * (15 + light * 60) +
        83 * Math.pow(1 - z / radius, 6);
      const offset = ((y + radius) * surface.width + x + radius) * 4;
      pixels.data[offset] = tone * 1.03;
      pixels.data[offset + 1] = tone * 1.01;
      pixels.data[offset + 2] = tone * 0.94;
      pixels.data[offset + 3] = 255;
    }
  }
  brush.putImageData(pixels, 0, 0);
  g.drawImage(surface, -radius, -radius);
  rings(0);
}
if (!isCase) drawPlanet(document.querySelector("#planet"));

// Rota estelar: coordenadas no mesmo espaço do SVG, em unidades de jogo.
function setupMission() {
  const dialog = document.querySelector("#mission");
  const chart = dialog.querySelector("#chart");
  const line = chart.querySelector("polyline");
  const probe = chart.querySelector("#probe");
  const flight = dialog.querySelector("#flight");
  const discovery = dialog.querySelector("#discovery");
  const undo = dialog.querySelector("#undo");
  const restart = dialog.querySelector("#restart");
  const maps = [
    [
      [94, 65, "cgex"],
      [207, 39, "quimica"],
      [356, 97, "revalida"],
      [319, 243, "cema"],
      [145, 257, "eb"],
    ],
    [
      [350, 246, "quimica"],
      [125, 247, "revalida"],
      [200, 145, "cgex"],
      [299, 53, "eb"],
      [85, 47, "cema"],
    ],
    [
      [283, 163, "eb"],
      [135, 111, "cgex"],
      [342, 40, "cema"],
      [175, 245, "revalida"],
      [213, 48, "quimica"],
    ],
  ];
  const next = dialog.querySelector("#next-map");
  let level = 0;
  let targets = maps[level];
  const start = [43, 171];
  const path = [start];
  const distance = (a, b) => Math.round(Math.hypot(a[0] - b[0], a[1] - b[1]));
  function shortest(from, remaining) {
    if (!remaining.length) return 0;
    return Math.min(
      ...remaining.map(
        (p) =>
          distance(from, p) +
          shortest(
            p,
            remaining.filter((q) => q !== p),
          ),
      ),
    );
  }
  let goal = shortest(start, targets);
  let recordKey = "miguel-route-v1-0";
  let best = Number(readPref(recordKey)) || Infinity;
  const stars = targets.map((_, i) => {
    const star = document.createElement("button");
    star.className = "star";
    star.innerHTML = "<span>✦</span>";

    star.onclick = () => {
      const point = targets[i];
      if (path.includes(point)) return;
      path.push(point);
      update();
      pop(flight);
    };
    chart.append(star);
    return star;
  });
  function update() {
    const last = path[path.length - 1];
    const previous = path[path.length - 2] || last;
    const score = path.slice(1).reduce((sum, p, i) => sum + distance(path[i], p), 0);
    const complete = path.length === targets.length + 1;
    if (complete && score < best) {
      best = score;
      remember(recordKey, String(best));
    }
    next.hidden = !complete;
    next.textContent =
      level === maps.length - 1
        ? localize("Voltar ao mapa 1", "Back to map 1", "Volver al mapa 1")
        : localize("Próximo mapa →", "Next map →", "Siguiente mapa →");
    const count = path.length - 1;
    undo.disabled = !count;
    line.setAttribute("points", path.map(([x, y]) => x + "," + y).join(" "));
    probe.style.left = last[0] / 4 + "%";
    probe.style.top = last[1] / 3 + "%";
    probe.style.rotate = Math.atan2(last[1] - previous[1], last[0] - previous[0]) + Math.PI / 2 + "rad";
    stars.forEach((star, i) => {
      star.style.left = targets[i][0] / 4 + "%";
      star.style.top = targets[i][1] / 3 + "%";
      const visited = path.includes(targets[i]);
      star.setAttribute("aria-disabled", visited);
      star.setAttribute(
        "aria-label",
        localize("Estrela ", "Star ", "Estrella ") + (i + 1) + (visited ? localize(" visitada", " visited", " visitada") : ""),
      );
    });
    const label = complete
      ? score === goal
        ? localize("Rota perfeita!", "Perfect route!", "¡Ruta perfecta!")
        : localize("Missão concluída!", "Mission complete!", "¡Misión cumplida!")
      : count + " / 5 ✦";
    flight.textContent =
      localize("Mapa ", "Map ", "Mapa ") +
      (level + 1) +
      "/" +
      maps.length +
      " · " +
      label +
      " · " +
      score +
      localize(" pontos de distância", " distance points", " puntos de distancia") +
      " · " +
      localize("Meta ", "Goal ", "Meta ") +
      goal +
      (isFinite(best) ? " · " + localize("Recorde ", "Best ", "Récord ") + best : "");
    discovery.hidden = !count;
    if (count) {
      const target = document.getElementById("projeto-" + last[2]);
      discovery.href = "#" + target.id;
      discovery.textContent =
        localize("Explorar ", "Explore ", "Explorar ") + target.querySelector("h3").textContent + " →";
    }
  }
  discovery.onclick = () => {
    dialog.close();
    document.querySelector('[data-filter="all"]').click();
  };
  undo.onclick = () => {
    if (path.length > 1) path.pop();
    update();
  };
  next.onclick = () => {
    level = (level + 1) % maps.length;
    targets = maps[level];
    goal = shortest(start, targets);
    recordKey = "miguel-route-v1-" + level;
    best = Number(readPref(recordKey)) || Infinity;
    restart.click();
    enter(chart);
  };
  restart.onclick = () => {
    path.length = 1;
    update();
    stars[0].focus();
  };
  chart
    .querySelector("canvas")
    .getContext("2d")
    .drawImage(document.querySelector("#planet"), 0, 0, 600, 450);
  document.querySelector(".launch").onclick = () => {
    update();
    dialog.showModal();
    enter(dialog);
  };
  dialog.querySelector("#leave").onclick = () => dialog.close();
  update();
  return update;
}

// As opções são exemplos do trabalho apresentado no portfólio.
function setupBrief() {
  const plans = [
    {
      name: ["Site", "Website", "Sitio web"],
      intro: ["um site", "a website", "un sitio web"],
      example: "revalida",
      features: [
        ["Apresentação da marca", "Brand introduction", "Presentación de la marca"],
        ["Contato por WhatsApp", "WhatsApp contact", "Contacto por WhatsApp"],
        ["Otimização para buscas", "Search optimization", "Optimización para buscadores"],
      ],
    },
    {
      name: ["Bot para Discord", "Discord bot", "Bot de Discord"],
      intro: ["um bot para Discord", "a Discord bot", "un bot de Discord"],
      example: "cgex",
      features: [
        ["Verificação de membros", "Member verification", "Verificación de miembros"],
        ["Tickets de suporte", "Support tickets", "Tickets de soporte"],
        ["Mensagens com embeds", "Embed messages", "Mensajes con embeds"],
      ],
    },
    {
      name: ["Painel web", "Dashboard", "Panel web"],
      intro: ["um painel web", "a web dashboard", "un panel web"],
      example: "cgex",
      features: [
        ["Métricas semanais", "Weekly metrics", "Métricas semanales"],
        ["Histórico de atendimento", "Support history", "Historial de atención"],
        ["Lista de tickets", "Ticket list", "Lista de tickets"],
      ],
    },
    {
      name: ["Experiência interativa", "Interactive experience", "Experiencia interactiva"],
      intro: ["uma experiência interativa", "an interactive experience", "una experiencia interactiva"],
      example: "quimica",
      features: [
        ["Simulador", "Simulator", "Simulador"],
        ["Exercícios", "Exercises", "Ejercicios"],
        ["Visualização 3D", "3D visualization", "Visualización 3D"],
      ],
    },
  ];
  const kinds = document.querySelector("#kinds");
  const options = document.querySelector("#options");
  const note = document.querySelector("#note");
  const result = document.querySelector("#summary-text");
  const send = document.querySelector("#send-idea");
  const example = document.querySelector("#example");
  const status = document.querySelector("#idea-feedback");
  const chosen = plans.map(() => new Set());
  let index = 0;
  function refresh() {
    const plan = plans[index];
    const features = [...chosen[index]].map((i) => localize(...plan.features[i]));
    const msg =
      localize("Oi, Miguel! Queria conversar sobre ", "Hi Miguel! I'd like to discuss ", "¡Hola, Miguel! Me gustaría hablar sobre ") +
      localize(...plan.intro) +
      ".";
    result.textContent = [
      msg,
      features.length ? localize("Recursos: ", "Features: ", "Funciones: ") + features.join(", ") + "." : "",
      note.value.trim(),
    ]
      .filter(Boolean)
      .join("\n\n");
    status.textContent = "";
    const link = new URL(contact.href);
    link.searchParams.set("text", result.textContent);
    send.href = link.href;
    const project =
      plan.example === "revalida" && chosen[index].has(1) && !chosen[index].has(2)
        ? "cema"
        : plan.example;
    const target = document.querySelector("#projeto-" + project);
    example.href = "#" + target.id;
    example.textContent =
      localize("Ver exemplo: ", "View example: ", "Ver ejemplo: ") + target.querySelector("h3").textContent + " →";
  }
  const buttons = plans.map((plan, i) => {
    const b = document.createElement("button");
    b.onclick = () => {
      index = i;
      render();
      enter(options);
      pop(result);
    };
    kinds.append(b);
    return b;
  });
  function render() {
    buttons.forEach((b, i) => {
      b.textContent = localize(...plans[i].name);
      b.setAttribute("aria-pressed", index === i);
    });
    options.replaceChildren();
    plans[index].features.forEach((feature, i) => {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "checkbox";
      input.checked = chosen[index].has(i);
      input.onchange = () => {
        if (input.checked) chosen[index].add(i);
        else chosen[index].delete(i);
        refresh();
        pop(result);
      };
      label.append(input, localize(...feature));
      options.append(label);
    });
    note.placeholder = localize(
      "Para quem é o projeto? O que ele precisa resolver?",
      "Who is it for? What should it do?",
      "¿Para quién es el proyecto? ¿Qué problema debería resolver?",
    );
    refresh();
  }
  note.oninput = refresh;
  example.onclick = () => document.querySelector('[data-filter="all"]').click();
  document.querySelector("#copy-idea").onclick = () => copyContact(result.textContent, status);
  render();
  return render;
}
if (!isCase) {
  const mission = setupMission();
  const brief = setupBrief();
  new MutationObserver(() => {
    mission();
    brief();
  }).observe(root, { attributes: true, attributeFilter: ["lang"] });
}
