
  const translations = {
    'pt-BR': {
      wip: "Em desenvolvimento",
      ebDescription: "Plataforma da comunidade do EB do Alpha no Roblox. Reúne perfil militar, hierarquias, acompanhamento de CDP e ferramentas de promoção.",
      caseStudy: "Ver estudo de caso",
      studyStack: "Estudos e prática",
      about: "Sobre mim",
      aboutTitle: "Um pouco sobre mim",
      aboutBody: "Sou estudante de Técnico em Informática no IFMS, Campus Ponta Porã. Trabalho com sites institucionais, automações para Discord e painéis que ajudam equipes a acompanhar o trabalho do dia a dia.",
      focusTitle: "O que desenvolvo",
      webFocus: "Sites institucionais e páginas para clientes",
      botFocus: "Bots, tickets e verificação no Discord",
      dashFocus: "Painéis de atendimento e métricas",
      workIntro: "Sites publicados e ferramentas que desenvolvi para clientes, escolas e comunidades no Discord.",
      chatAction: "Falar pelo WhatsApp",
      roleLabel: "Minha contribuição",
      cgexRole: "Implementei a verificação de membros no Discord e reuni tickets, histórico e métricas semanais em um painel.",
      revalidaRole: "Estruturei a página da mentoria e configurei os metadados e os dados estruturados da marca para a busca.",
      cemaRole: "Organizei a apresentação da escola e das etapas de ensino. As chamadas de matrícula levam direto para o WhatsApp da escola.",
      title: 'Miguel — Portfólio', language: 'Idioma',
      projects: 'Projetos', skills: 'Tecnologias', contact: 'Contato',
      intro: 'Sou Miguel.', introLabel: 'Desenvolvedor web · Ponta Porã, MS',
      bio: 'Desenvolvo sites, bots para Discord e painéis web. Estudo Técnico em Informática no IFMS, Campus Ponta Porã.',
      seeProjects: 'Ver projetos', visit: 'Abrir projeto',
      sourceCode: 'Código-fonte', privateSource: 'Código privado',
      demoLabel: 'Demonstração · dados fictícios', demoWeeks: 'Semanas', demoMetrics: 'Atendimentos na semana', demoTickets: 'Tickets recentes', demoOne: '#102 · Verificação · Aberto', demoTwo: '#101 · Atendimento · Encerrado',
      client: 'Site para cliente', dashboard: 'Bot e painel web', school: 'Site escolar',
      contactTitle: 'Bora conversar?', contactCopy: 'Tem um projeto em mente? Me chama.'
    },
    en: {
      wip: "In development",
      ebDescription: "A web platform for the EB do Alpha community on Roblox, with member profiles, ranks, CDP progress tracking, and promotion tools.",
      caseStudy: "View case study",
      studyStack: "Coursework and practice",
      about: "About me",
      aboutTitle: "A little about me",
      aboutBody: "I study IT at IFMS, Ponta Porã Campus. I build institutional websites, Discord automations, and dashboards that help teams keep track of their day-to-day work.",
      focusTitle: "What I build",
      webFocus: "Institutional and client websites",
      botFocus: "Discord bots, tickets, and member verification",
      dashFocus: "Support and analytics dashboards",
      workIntro: "Live websites and tools I built for clients, schools, and Discord communities.",
      chatAction: "Message me on WhatsApp",
      roleLabel: "My contribution",
      cgexRole: "I implemented Discord member verification and brought tickets, support history, and weekly metrics into one dashboard.",
      revalidaRole: "I built the mentoring page and configured brand metadata and structured data for search.",
      cemaRole: "I organized the school and education program pages. Enrollment links open the school’s WhatsApp directly.",
      title: 'Miguel — Portfolio', language: 'Language',
      projects: 'Projects', skills: 'Technologies', contact: 'Contact',
      intro: 'I’m Miguel.', introLabel: 'Web developer · Ponta Porã, Brazil',
      bio: 'I build websites, Discord bots, and web dashboards. I’m pursuing a technical diploma in IT at IFMS, Ponta Porã Campus.',
      seeProjects: 'View projects', visit: 'Open project',
      sourceCode: 'Source code', privateSource: 'Private repository',
      demoLabel: 'Demo · sample data', demoWeeks: 'Weeks', demoMetrics: 'Weekly support activity', demoTickets: 'Recent tickets', demoOne: '#102 · Verification · Open', demoTwo: '#101 · Support · Closed',
      client: 'Client website', dashboard: 'Bot and web dashboard', school: 'School website',
      contactTitle: 'Let’s talk', contactCopy: 'Have a project in mind? Get in touch.'
    }
  };

  Object.assign(translations['pt-BR'], {"skills":"Estudos","studyTitle":"Estou me aprofundando em","aboutBody":"Sou o Miguel, estudante de Técnico em Informática no IFMS de Ponta Porã. Gosto da parte em que alguém usa o que fiz e me conta o que ficou estranho.","focusTitle":"Uma mudança que veio do uso","story":"No painel da CGEx, o gráfico ocupava tanto espaço que atrapalhava a consulta. Deixei as semanas numa lista lateral e fiz o gráfico mostrar só o período escolhido. Dá para testar essa mudança aqui no portfólio.","tryWeek":"Testar o painel","lab":"Projeto escolar interativo","appleTitle":"Oficina da maçã","cuts":"Divisões por lado","area":"Área exposta","pieces":"Pedaços","chemRole":"Neste trabalho de química em equipe, levamos a cinética para a tela. Experimente dividir uma maçã representada por um cubo de 2 cm de lado e acompanhe a área que fica em contato com o ar.","openLab":"Explorar a oficina"});
  Object.assign(translations.en, {"skills":"Studies","studyTitle":"I’m going deeper into","aboutBody":"I’m Miguel, an IT student at IFMS in Ponta Porã. My favorite part is watching someone use something I built and hearing what feels awkward.","focusTitle":"A change that came from use","story":"On the CGEx dashboard, the chart took up so much space that looking up a week was awkward. I moved the weeks into a sidebar and made the chart show the selected period. You can try that change here.","tryWeek":"Try the dashboard","lab":"Interactive school project","appleTitle":"Apple workshop","cuts":"Divisions per side","area":"Exposed area","pieces":"Pieces","chemRole":"For our group chemistry project, we brought kinetics to the screen. Divide an apple modeled as a cube with 2 cm sides and see how much surface touches the air.","openLab":"Explore the workshop"});

  const slider = document.getElementById('apple-cuts');
  function drawApple() {
    const n = Number(slider.value);
    const step = 75 / n;
    const edge = step * (n === 1 ? 1 : .82);
    const project = (x, y, z) => [115 + x - y, 125 + (x + y) * .32 - z].join(',');
    const faces = [];
    function face(points, fill) {
      faces.push('<polygon points="' + points.join(' ') + '" fill="' + fill + '" stroke="#486444" stroke-width=".7" stroke-linejoin="round"/>');
    }
    for (let k = 0; k < n; k++) {
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          const x = i * step, y = j * step, z = k * step;
          const point = (a,b,c) => project(x+a*edge,y+b*edge,z+c*edge);
          face([point(0,1,0),point(1,1,0),point(1,1,1),point(0,1,1)], j === n-1 ? '#82a663' : '#dcdba3');
          face([point(1,0,0),point(1,1,0),point(1,1,1),point(1,0,1)], i === n-1 ? '#557b47' : '#bbb982');
          face([point(0,0,1),point(1,0,1),point(1,1,1),point(0,1,1)], k === n-1 ? '#adc58a' : '#eee5b5');
        }
      }
    }
    document.getElementById('apple-model').innerHTML = faces.join('');
    document.getElementById('cut-count').value = n;
    document.getElementById('pieces').textContent = n ** 3;
    document.getElementById('surface').textContent = 24 * n + ' cm²';
  }
  slider.addEventListener('input', drawApple);
  drawApple();
  Object.assign(translations['pt-BR'], {"intro":"miguel.","bio":"Crio sites, painéis e bots para comunidades.","seeProjects":"Explorar projetos","editEmbed":"Testar editor de embeds","embedTitle":"Título da mensagem","embedColor":"Cor lateral","sampleTitle":"Inscrições abertas","sampleBody":"Confira os detalhes no canal de anúncios.","hire":"Quero um site assim"});
  Object.assign(translations.en, {"intro":"miguel.","bio":"I build websites, dashboards and bots for communities.","seeProjects":"Explore projects","editEmbed":"Try the embed editor","embedTitle":"Message title","embedColor":"Accent color","sampleTitle":"Registration is open","sampleBody":"See the announcement channel for details.","hire":"I want a site like this"});
  const embedTitle = document.getElementById('embed-title');
  const embedResult = document.getElementById('embed-result');
  function updateEmbed() {
    embedResult.textContent = embedTitle.value.trim() || embedTitle.placeholder;
  }
  embedTitle.addEventListener('input', updateEmbed);
  document.getElementById('embed-color').addEventListener('input', event => {
    embedResult.parentElement.style.borderColor = event.target.value;
  });
  const languageButtons = document.querySelectorAll('[data-language]');
  const translatedElements = document.querySelectorAll('[data-text]');
  const languageGroup = document.querySelector('.languages');
  const preferenceKey = 'portfolio-miguel-language';

  function storagePreference(language) {
    try {
      if (language) localStorage.setItem(preferenceKey, language);
      else return localStorage.getItem(preferenceKey);
    } catch {
      return null;
    }
  }

  function setLanguage(language) {
    const copy = translations[language];
    document.documentElement.lang = language;
    const dock = document.querySelector('.whatsapp-dock');
    dock.href = 'https://wa.me/5567992465983?text=' + encodeURIComponent(language === 'en' ? "Hi Miguel! I saw your portfolio and would like to discuss a project." : "Oi, Miguel! Vi seu portfólio e queria conversar sobre um projeto.");
    dock.setAttribute('aria-label', language === 'en' ? 'Message Miguel on WhatsApp' : 'Falar com Miguel pelo WhatsApp');
    document.getElementById('contact-whatsapp').href = dock.href;
    document.title = copy.title;
    embedTitle.placeholder = copy.sampleTitle;
    updateEmbed();
    const inquiry = language === 'en' ? 'Hi Miguel! I saw Estação Revalida in your portfolio and would like to discuss a website.' : "Oi, Miguel! Vi o projeto Estação Revalida no seu portfólio e queria conversar sobre um site.";
    document.getElementById('hire-revalida').href = 'https://wa.me/5567992465983?text=' + encodeURIComponent(inquiry);
    languageGroup.setAttribute('aria-label', copy.language);
    for (const element of translatedElements) element.textContent = copy[element.dataset.text];
    for (const button of languageButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
    }
  }

  setLanguage(storagePreference() === 'en' ? 'en' : 'pt-BR');
  for (const button of languageButtons) {
    button.addEventListener('click', () => {
      setLanguage(button.dataset.language);
      storagePreference(button.dataset.language);
    });
  }
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('reveal');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });

    for (const element of document.querySelectorAll('.project, .tech-map, .contact')) {
      observer.observe(element);
    }
  }
  const demoWeeks = [
    [3, 4, 6, 5, 7, 6, 4],
    [2, 5, 4, 3, 6, 3, 2],
    [1, 3, 5, 4, 3, 5, 2]
  ];
  const weekButtons = document.querySelectorAll('[data-week]');
  const demoBars = document.querySelectorAll('.demo-bars i');
  const demoTotal = document.querySelector('.demo-total');

  function showWeek(index) {
    const counts = demoWeeks[index];
    demoTotal.textContent = counts.reduce((total, count) => total + count, 0);
    demoBars.forEach((bar, day) => bar.style.setProperty('--height', (counts[day] / 8 * 100) + '%'));
    weekButtons.forEach((button, week) => button.setAttribute('aria-pressed', String(week === index)));
  }

  weekButtons.forEach(button => button.addEventListener('click', () => showWeek(Number(button.dataset.week))));
  showWeek(0);

  // Match each embedded viewport to its frame, including after a phone rotation.
  const previewObserver = 'ResizeObserver' in window ? new ResizeObserver(entries => {
    for (const entry of entries) {
      const frame = entry.target;
      const viewport = frame.querySelector('iframe');
      frame.style.setProperty('--preview-scale', entry.contentRect.width / viewport.offsetWidth);
    }
  }) : null;
  for (const frame of document.querySelectorAll('.preview')) {
    if (frame.querySelector('iframe')) previewObserver?.observe(frame);
  }

  const sectionLinks = document.querySelectorAll('header nav a');
  const sections = Array.from(sectionLinks, link => document.getElementById(link.hash.slice(1)));

  const cover = document.querySelector('.hero');
  const lightMotion = matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)');
  cover.addEventListener('pointermove', event => {
    if (!lightMotion.matches) return;
    const rect = cover.getBoundingClientRect();
    cover.style.setProperty('--light-x', (event.clientX - rect.left) + 'px');
    cover.style.setProperty('--light-y', (event.clientY - rect.top) + 'px');
  });
  cover.addEventListener('pointerleave', () => {
    cover.style.removeProperty('--light-x');
    cover.style.removeProperty('--light-y');
  });
  const track = document.querySelector('.reading-track');
  function updateActiveSection() {
    const travel = document.documentElement.scrollHeight - innerHeight;
    track.style.setProperty('--read', travel > 0 ? Math.min(1, Math.max(0, scrollY / travel)) : 1);
    const headerBottom = document.querySelector('header').getBoundingClientRect().bottom;
    const readingLine = headerBottom + (window.innerHeight - headerBottom) * 0.22;
    const currentSection = sections.slice().reverse().find(section => section && section.getBoundingClientRect().top <= readingLine);
    for (const link of sectionLinks) {
      if (link.hash === '#' + currentSection?.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  window.addEventListener('scroll', updateActiveSection, { passive: true });
  window.addEventListener('resize', updateActiveSection);
  updateActiveSection();

  // Expand live previews without navigating away.
  if (typeof HTMLDialogElement !== 'undefined' && HTMLDialogElement.prototype.showModal) {
    const dialog = document.createElement('dialog');
    dialog.className = 'preview-dialog';
    dialog.setAttribute('aria-labelledby','preview-dialog-title');
    dialog.innerHTML = '<div class="preview-dialog-head"><strong id="preview-dialog-title"></strong><button type="button" aria-label="Fechar">×</button></div><iframe title="Preview" sandbox="allow-scripts allow-same-origin" referrerpolicy="strict-origin-when-cross-origin"></iframe><div class="preview-dialog-foot"><a target="_blank" rel="noopener"></a></div>';
    document.body.append(dialog);
    const frame = dialog.querySelector('iframe');
    const close = dialog.querySelector('button');
    close.addEventListener('click',()=>dialog.close());
    dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
    dialog.addEventListener('close',()=>{frame.removeAttribute('src')});
    const buttons=[];
    for(const card of document.querySelectorAll('.project')) {
      const original=card.querySelector('iframe');
      const actions=card.querySelector('.project-actions');
      if(!original||!actions)continue;
      const btn=document.createElement('button');
      btn.type='button';btn.className='expand-preview';buttons.push(btn);
      btn.addEventListener('click',()=>{
        const en=document.documentElement.lang==='en';
        const title=card.querySelector('h3').textContent;
        dialog.querySelector('strong').textContent=title;
        close.setAttribute('aria-label',en?'Close preview':'Fechar prévia');
        frame.title=title;frame.src=original.src;
        const link=dialog.querySelector('a');link.href=original.src;link.textContent=en?'Open original website':'Abrir site original';
        dialog.showModal();
      });
      actions.append(btn);
    }
    const sync=()=>buttons.forEach(b=>b.textContent=document.documentElement.lang==='en'?'Expand preview ↗':'Ampliar prévia ↗');
    sync();new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  }
