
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
  Object.assign(translations['pt-BR'],{"heroNote":"Feito de curiosidade, código e um pouco de café.","filterAll":"Todos","filterWeb":"Sites","filterTools":"Ferramentas","aboutKicker":"01 / Quem está por trás","practiceKicker":"02 / Na prática","studyKicker":"03 / Formação","studyDetail":"Técnico em Informática · Campus Ponta Porã","stackKicker":"04 / Minha caixa de ferramentas","moreStudies":"Ver estudos ↗","githubTitle":"Do meu GitHub","githubIntro":"Projetos públicos atualizados recentemente, direto do GitHub.","githubLoading":"Carregando projetos públicos…","githubProfile":"Ver perfil completo ↗","caseDetails":"Bastidores do projeto","challenge":"Objetivo","solution":"Solução","quimicaGoal":"Transformar um conceito abstrato em uma experiência prática.","quimicaSolution":"Modelo interativo de superfície de contato e exercícios de química.","revalidaGoal":"Apresentar uma mentoria de forma clara e profissional.","revalidaSolution":"Página institucional com conteúdo organizado, SEO e contato direto.","cemaGoal":"Facilitar o acesso às informações escolares.","cemaSolution":"Organização das etapas de ensino e atalhos para matrícula.","ebGoal":"Centralizar ferramentas de uma comunidade Roblox.","ebSolution":"Perfis, hierarquia e acompanhamento de progressão em uma plataforma em desenvolvimento."});
  Object.assign(translations.en,{"heroNote":"Made with curiosity, code and a little coffee.","filterAll":"All","filterWeb":"Websites","filterTools":"Tools","aboutKicker":"01 / Behind the screen","practiceKicker":"02 / In practice","studyKicker":"03 / Education","studyDetail":"Technical IT program · Ponta Porã Campus","stackKicker":"04 / My toolbox","moreStudies":"Explore studies ↗","githubTitle":"From my GitHub","githubIntro":"Recently updated public projects, straight from GitHub.","githubLoading":"Loading public projects…","githubProfile":"View full profile ↗","caseDetails":"Behind the project","challenge":"Goal","solution":"Solution","quimicaGoal":"Turn an abstract concept into a practical experience.","quimicaSolution":"Interactive surface-area model and chemistry exercises.","revalidaGoal":"Present a mentoring service clearly and professionally.","revalidaSolution":"Organized institutional page, search metadata and direct contact.","cemaGoal":"Make school information easier to find.","cemaSolution":"Education program pages and enrollment shortcuts.","ebGoal":"Centralize tools for a Roblox community.","ebSolution":"Profiles, ranks and progression tracking in a platform under development."});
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
    for (const element of translatedElements) if (copy[element.dataset.text] !== undefined) element.textContent = copy[element.dataset.text];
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
    const deviceBar=document.createElement('div'); deviceBar.className='preview-devices';
    const deviceButtons=['desktop','phone'].map(device=>{const b=document.createElement('button');b.type='button';b.dataset.device=device;b.addEventListener('click',()=>{dialog.dataset.device=device;syncDevice()});deviceBar.append(b);return b;});
    frame.before(deviceBar);
    function syncDevice(){const en=document.documentElement.lang==='en';deviceButtons.forEach(b=>{b.textContent=b.dataset.device==='desktop'?(en?'Desktop':'Computador'):(en?'Mobile':'Celular');b.setAttribute('aria-pressed',String(b.dataset.device===dialog.dataset.device));});}
    const buttons=[];
    for(const card of document.querySelectorAll('.project')) {
      const original=card.querySelector('iframe');
      const live=original?.src || card.querySelector('.project-actions a')?.href;
      const actions=card.querySelector('.project-actions');
      if(!live||!actions||card.id==='projeto-cgex')continue;
      const btn=document.createElement('button');
      btn.type='button';btn.className='expand-preview';buttons.push(btn);
      btn.addEventListener('click',()=>{
        const en=document.documentElement.lang==='en';
        const title=card.querySelector('h3').textContent;
        dialog.querySelector('strong').textContent=title;
        close.setAttribute('aria-label',en?'Close preview':'Fechar prévia');
        frame.title=title;frame.src=live; dialog.dataset.device='desktop'; syncDevice();
        const link=dialog.querySelector('a');link.href=live;link.textContent=en?'Open original website':'Abrir site original';
        dialog.showModal();
      });
      actions.append(btn);
    }
    const sync=()=>buttons.forEach(b=>b.textContent=document.documentElement.lang==='en'?'Expand preview ↗':'Ampliar prévia ↗');
    sync();new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  }

  // Editorial theme, project filters and live public GitHub data.
  const themeToggle=document.getElementById('theme-toggle');
  function applyTheme(theme){document.documentElement.dataset.theme=theme;themeToggle.setAttribute('aria-pressed',String(theme==='light'));themeToggle.firstElementChild.textContent=theme==='light'?'☾':'☼';document.querySelector('meta[name="theme-color"]').content=theme==='light'?'#f5f2eb':'#101010';syncThemeLabel();}
  function syncThemeLabel(){const en=document.documentElement.lang==='en';const light=document.documentElement.dataset.theme==='light';themeToggle.setAttribute('aria-label',en?(light?'Switch to dark theme':'Switch to light theme'):(light?'Ativar tema escuro':'Ativar tema claro'));}
  let savedTheme;try{savedTheme=localStorage.getItem('portfolio-theme')}catch{}
  applyTheme(savedTheme==='light'?'light':'dark');
  themeToggle.addEventListener('click',()=>{const t=document.documentElement.dataset.theme==='light'?'dark':'light';applyTheme(t);try{localStorage.setItem('portfolio-theme',t)}catch{}});
  const filters=document.querySelectorAll('[data-filter]');
  const published=document.querySelectorAll('.projects > .project');
  function filterProjects(filter){filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));published.forEach(card=>{const type=card.id==='projeto-cgex'||card.id==='projeto-quimica'?'tools':'web';card.hidden=filter!=='all'&&type!==filter;});}
  filters.forEach(b=>b.addEventListener('click',()=>filterProjects(b.dataset.filter)));
  document.querySelectorAll('a[href="#projeto-cgex"]').forEach(a=>a.addEventListener('click',()=>filterProjects('all')));
  const feed=document.getElementById('github-feed');
  let publicRepos=null,feedFailed=false;
  function renderFeed(){const en=document.documentElement.lang==='en';if(!publicRepos){feed.textContent=feedFailed?(en?'Live data unavailable. Visit my GitHub profile.':'Dados ao vivo indisponíveis. Acesse meu perfil no GitHub.'):(en?'Loading public projects…':'Carregando projetos públicos…');return;}
    feed.replaceChildren();if(!publicRepos.length){feed.textContent=en?'No public projects found.':'Nenhum projeto público encontrado.';return;}
    publicRepos.forEach(repo=>{const a=document.createElement('a');a.className='github-repo';a.href='https://github.com/mingauzx/'+encodeURIComponent(repo.name);a.target='_blank';a.rel='noopener';const title=document.createElement('strong');title.textContent=repo.name+' ↗';const desc=document.createElement('span');desc.textContent=repo.description||(en?'Public repository':'Repositório público');const meta=document.createElement('small');meta.textContent=[repo.language,new Intl.DateTimeFormat(en?'en-US':'pt-BR',{dateStyle:'medium'}).format(new Date(repo.pushed_at))].filter(Boolean).join(' · ');a.append(title,desc,meta);feed.append(a);});}
  fetch('https://api.github.com/users/mingauzx/repos?sort=pushed&direction=desc&per_page=12',{headers:{Accept:'application/vnd.github+json'}}).then(r=>{if(!r.ok)throw Error('GitHub unavailable');return r.json()}).then(data=>{publicRepos=data.filter(r=>!r.fork&&r.pushed_at).slice(0,4);renderFeed()}).catch(()=>{feedFailed=true;renderFeed()});
  new MutationObserver(()=>{syncThemeLabel();renderFeed();document.querySelector('.gallery-filter').setAttribute('aria-label',document.documentElement.lang==='en'?'Filter projects':'Filtrar projetos');}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
