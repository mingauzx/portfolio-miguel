// Miguel — camada de apresentação. Preserva tema, idiomas, Rota Estelar e integrações.
'use strict';
(() => {
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
root.classList.add('pf-redesign');
if (!reduced.matches) root.classList.add('pf-motion');

// Spotlight que acompanha o cursor, sem substituir o cursor nativo.
const spotlight = document.createElement('div');
spotlight.className = 'pf-spotlight';
spotlight.setAttribute('aria-hidden', 'true');
document.body.append(spotlight);

// Entrada tipográfica do nome, mantendo o texto acessível como um todo.
const heroTitle = document.querySelector('.hero h1');
if (heroTitle && !reduced.matches && heroTitle.textContent.trim().length <= 24) {
  const label = heroTitle.textContent.trim();
  heroTitle.setAttribute('aria-label', label);
  heroTitle.textContent = '';
  [...label].forEach((letter, index) => {
    const span = document.createElement('span');
    span.className = 'pf-letter';
    span.setAttribute('aria-hidden', 'true');
    span.style.setProperty('--i', index);
    span.textContent = letter === ' ' ? ' ' : letter;
    heroTitle.append(span);
  });
}

// Reveal escalonado; o IntersectionObserver suspende o trabalho fora da tela.
const revealItems = [...document.querySelectorAll('.section-heading, .project, .bento article, .learning article, .github-repo, .builder > *, .contact, .flow li, .case .intro')].filter((el) => el.getBoundingClientRect().top > innerHeight * .92);
revealItems.forEach((el, index) => {
  el.classList.add('pf-reveal');
  el.style.setProperty('--pf-delay', (index % 5) * 70 + 'ms');
});
if (reduced.matches || !('IntersectionObserver' in window)) {
  revealItems.forEach((el) => el.classList.add('pf-revealed'));
} else {
  const revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('pf-revealed');
    revealObserver.unobserve(entry.target);
    setTimeout(() => entry.target.classList.remove('pf-reveal', 'pf-revealed'), 1150);
  }), { rootMargin: '0px 0px 12% 0px', threshold: 0 });
  revealItems.forEach((el) => revealObserver.observe(el));
  setTimeout(() => revealItems.forEach((el) => el.classList.add('pf-revealed')), 1600);
}

// Pausa as animações orbitais quando o hero sai da tela.
const orbit = document.querySelector('.orbit');
if (orbit && 'IntersectionObserver' in window) {
  new IntersectionObserver((entries) => entries.forEach((entry) => {
    orbit.classList.toggle('pf-in-view', entry.isIntersecting);
  }), { threshold: .05 }).observe(orbit);
} else if (orbit) orbit.classList.add('pf-in-view');

// Botões magnéticos, spotlight dos projetos e tilt discreto — só com mouse preciso.
if (!reduced.matches && finePointer.matches) {
  let frame = 0;
  let lastEvent = null;
  document.addEventListener('pointermove', (event) => {
    lastEvent = event;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const e = lastEvent;
      if (!e || root.classList.contains('paused')) return;
      spotlight.style.transform = 'translate(' + (e.clientX - 280) + 'px,' + (e.clientY - 280) + 'px)';
      spotlight.style.opacity = '1';
      const project = e.target.closest('.project');
      if (project) {
        const box = project.getBoundingClientRect();
        project.style.setProperty('--mx', ((e.clientX - box.left) / box.width * 100) + '%');
        project.style.setProperty('--my', ((e.clientY - box.top) / box.height * 100) + '%');
      }
      const tilt = e.target.closest('.project-art, .bento article, .github-repo');
      if (tilt) {
        const box = tilt.getBoundingClientRect();
        const x = (e.clientX - box.left) / box.width;
        const y = (e.clientY - box.top) / box.height;
        tilt.style.transform = 'perspective(1000px) rotateX(' + ((.5 - y) * 4).toFixed(2) + 'deg) rotateY(' + ((x - .5) * 4).toFixed(2) + 'deg) translateY(-2px)';
      }
      const magnetic = e.target.closest('.button, .launch');
      if (magnetic && !magnetic.disabled) {
        const box = magnetic.getBoundingClientRect();
        const dx = (e.clientX - box.left - box.width / 2) * .07;
        const dy = (e.clientY - box.top - box.height / 2) * .14;
        magnetic.style.transform = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px)';
      }
    });
  }, { passive: true });
  document.addEventListener('pointerout', (event) => {
    const el = event.target.closest?.('.project-art, .bento article, .github-repo, .button, .launch');
    if (el && !el.contains(event.relatedTarget)) el.style.removeProperty('transform');
  }, { passive: true });
}

// Easter egg espacial: clique duplo na marca dispara uma pequena constelação.
const brand = document.querySelector('.brand');
if (brand && !reduced.matches) brand.addEventListener('dblclick', (event) => {
  if (root.classList.contains('paused')) return;
  for (let i = 0; i < 16; i++) {
    const spark = document.createElement('span');
    spark.className = 'pf-spark';
    spark.setAttribute('aria-hidden', 'true');
    spark.style.left = event.clientX + 'px';
    spark.style.top = event.clientY + 'px';
    document.body.append(spark);
    const angle = (Math.PI * 2 * i) / 16 + Math.random() * .35;
    const distance = 54 + Math.random() * 82;
    spark.animate([
      { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
      { transform: 'translate(' + Math.cos(angle) * distance + 'px,' + Math.sin(angle) * distance + 'px) scale(.2)', opacity: 0 }
    ], { duration: 680 + Math.random() * 320, easing: 'cubic-bezier(.22,.8,.24,1)' }).onfinish = () => spark.remove();
  }
});

})();
