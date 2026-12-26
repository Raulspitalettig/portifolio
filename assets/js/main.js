(() => {
'use strict';

/* =========================================================
   3) UTILITÁRIOS
   ========================================================= */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
const pad = n => String(n).padStart(2, '0');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const hostOf = url => { try { return new URL(url).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
const hasGSAP = typeof window.gsap !== 'undefined';
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const animate = hasGSAP && !reduceMotion;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
if (hasGSAP && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
const ARROW_SVG = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.4"/></svg>';

$$('[data-config]').forEach(el => { const v = CONFIG[el.dataset.config]; if (v) el.textContent = v; });
$('#year').textContent = CONFIG.year;
if (CONFIG.instagram) { const ig = $('#igHeader'); ig.href = CONFIG.instagram; ig.hidden = false; }

/* =========================================================
   4) WHATSAPP
   ========================================================= */
function buildWhatsAppUrl(message) {
  const text = encodeURIComponent(message || CONFIG.whatsappMessage);
  const num = String(CONFIG.whatsappNumber || '').replace(/\D/g, '');
  return num ? `https://wa.me/${num}?text=${text}` : `https://wa.me/?text=${text}`;
}
function openWhatsApp(message) { window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer'); }
function bindWhatsApp(root = document) {
  $$('[data-whatsapp]', root).forEach(el => {
    if (el.tagName === 'A') { el.href = buildWhatsAppUrl(el.dataset.whatsapp); el.target = '_blank'; el.rel = 'noopener noreferrer'; }
    el.addEventListener('click', e => { e.preventDefault(); openWhatsApp(el.dataset.whatsapp); });
  });
}

/* =========================================================
   5) CONTEÚDO ESTÁTICO
   ========================================================= */
function formatPhone(n) {
  const d = String(n).replace(/\D/g, '');
  const m = d.match(/^55(\d{2})(\d{4,5})(\d{4})$/);
  return m ? `(${m[1]}) ${m[2]}-${m[3]}` : '+' + d;
}
function renderAutomations() {
  const tabs = $('#autoTabs'), panels = $('#autoPanels');
  tabs.innerHTML = automations.map((a, i) => `<button class="chip ${i ? '' : 'is-active'}" type="button" aria-pressed="${!i}">${esc(a[0])}</button>`).join('');
  panels.innerHTML = automations.map((a, i) => `
    <div class="auto-panel ${i ? '' : 'is-active'}" data-spot>
      <div class="auto-flow"><h3>${esc(a[1])}</h3>
        <ol>${a[2].map(s => `<li><b>${esc(s[0])}</b><span>${esc(s[1])}</span></li>`).join('')}</ol></div>
      <div class="auto-chat">${a[3].map((m, k) => `<p class="msg msg--${m[0]}" style="--i:${k}">${esc(m[1])}</p>`).join('')}</div>
    </div>`).join('');
  const buttons = $$('.chip', tabs);
  buttons.forEach((b, i) => b.addEventListener('click', () => {
    buttons.forEach((x, k) => { x.classList.toggle('is-active', k === i); x.setAttribute('aria-pressed', k === i); });
    $$('.auto-panel', panels).forEach((p, k) => p.classList.toggle('is-active', k === i));
  }));
}
/* Luz que acompanha o mouse nos cards (um único listener para a página) */
function initSpotlight() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.addEventListener('pointermove', e => {
    const card = e.target.closest('[data-spot], .why-item, .thumb-view, .cta-box');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });
}
function renderStatic() {
  renderAutomations();
  $('#servicesList').innerHTML = services.map((s, i) => `
    <li class="service"><span class="service-num">${pad(i + 1)}</span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p><span class="service-arrow" aria-hidden="true">${ARROW_SVG}</span></li>`).join('');

  $('#whyList').innerHTML = reasons.map((r, i) => `
    <li class="why-item"><span class="n">${pad(i + 1)}</span><div><h3>${esc(r[0])}</h3><p>${esc(r[1])}</p></div></li>`).join('') + `
    <li class="why-item cta-cell"><span class="n">→</span><div><h3>Vamos tirar sua ideia do papel?</h3><p><a href="#contato" class="link-u">Fale comigo sobre o seu projeto</a></p></div></li>`;

  const channels = [{ label: 'WhatsApp', value: CONFIG.whatsappNumber ? formatPhone(CONFIG.whatsappNumber) : 'Iniciar conversa', href: buildWhatsAppUrl(), wa: true }];
  if (CONFIG.instagram) channels.push({ label: 'Instagram', value: '@' + CONFIG.instagram.replace(/\/+$/, '').split('/').pop().replace('@', ''), href: CONFIG.instagram });
  if (CONFIG.email) channels.push({ label: 'E-mail', value: CONFIG.email, href: 'mailto:' + CONFIG.email });
  $('#channels').innerHTML = channels.map(c => `
    <li><a class="channel" href="${esc(c.href)}" ${c.wa ? 'data-whatsapp' : ''} ${c.href.startsWith('mailto:') ? '' : 'target="_blank" rel="noopener noreferrer"'} data-cursor="Abrir">
      <span class="c-label">${esc(c.label)}</span><span class="c-value">${esc(c.value)}</span><span class="service-arrow" aria-hidden="true">${ARROW_SVG}</span>
    </a></li>`).join('');
}

/* =========================================================
   6) PRÉVIAS (mock gerado / screenshot / iframe)
   ========================================================= */
function themeStyle(p) {
  const t = p.theme || {};
  return `--m-bg:${t.bg};--m-fg:${t.fg};--m-ac:${t.accent};--m-btn:${t.button || t.accent};--m-btnfg:${t.buttonText || t.bg};--m-tint:${t.heroTint || '#1e120c'};--m-line:${(t.fg || '#000') + '26'}`;
}
function mockHero(p, lazy) {
  const m = p.mock || {};
  const im = (src, extra = '') => src ? `<img src="${esc(src)}" alt="" ${lazy ? 'loading="lazy"' : ''} decoding="async" onerror="this.remove()" ${extra}>` : '';
  return `
  <div class="mock mock--hero ${p.theme?.display === 'sans' ? 'sans' : ''}" style="${themeStyle(p)}" aria-hidden="true">
    <div class="mh-top ${p.theme?.heroDark ? 'mh-dark' : ''}">
      <div class="m-media">${im(p.image)}</div>
      <div class="m-nav">
        <span class="mh-logo"><b>${esc(m.logoTop || p.name)}</b>${m.logoSub ? `<small>${esc(m.logoSub)}</small>` : ''}</span>
        <span class="m-links">${(m.nav || []).map(n => `<span>${esc(n)}</span>`).join('')}</span>
        <span class="m-pill">${esc(m.pill || m.cta)}</span>
      </div>
      <div class="mh-copy">
        <div class="m-kicker">${esc(m.kicker)}</div>
        <div class="m-h">${esc(m.headline)} ${m.headlineEm ? `<em>${esc(m.headlineEm)}</em>` : ''}</div>
        <div class="m-p">${esc(m.text)}</div>
        <div class="m-btns"><span class="m-btn">${esc(m.cta)}</span>${m.cta2 ? `<span class="m-btn ghost">${esc(m.cta2)}</span>` : ''}</div>
      </div>
      ${m.aside ? `<div class="mh-aside"><small>${esc(m.aside[0])}</small><span>${esc(m.aside[1])}</span></div>` : ''}
    </div>
    ${m.photos ? `<div class="mh-sec">
      <div class="mh-sec-title">${esc(m.sectionTitle || '')}</div>
      <div class="mh-photos">${m.photos.map(ph => `<div class="mh-photo"><div>${im(ph[1])}</div><b>${esc(ph[0])}</b></div>`).join('')}</div>
    </div>` : ''}
  </div>`;
}
function mockDesktop(p, lazy) {
  const m = p.mock || {};
  if (m.layout === 'hero') return mockHero(p, lazy);
  const img = p.image ? `<img src="${esc(p.image)}" alt="" ${lazy ? 'loading="lazy"' : ''} decoding="async" onerror="this.remove()">` : '';
  return `
  <div class="mock ${m.layout === 'full' ? 'mock--full' : ''} ${p.theme?.display === 'serif' ? 'serif' : ''}" style="${themeStyle(p)}" aria-hidden="true">
    <div class="m-nav"><span class="m-logo">${esc(p.name)}</span><span class="m-links">${(m.nav || []).map(n => `<span>${esc(n)}</span>`).join('')}</span><span class="m-pill">${esc(m.cta)}</span></div>
    <div class="m-hero">
      <div class="m-copy">
        <div class="m-kicker">${esc(m.kicker)}</div>
        <div class="m-h">${esc(m.headline)}</div>
        <div class="m-p">${esc(m.text)}</div>
        <div class="m-btns"><span class="m-btn">${esc(m.cta)}</span><span class="m-btn ghost">Saiba mais</span></div>
      </div>
      <div class="m-media">${img}</div>
    </div>
    <div class="m-cards">${(m.cards || []).map(c => `<div class="m-card"><b>${esc(c[0])}</b><span>${esc(c[1])}</span></div>`).join('')}</div>
  </div>`;
}
/* Print automático do site publicado (serviço gratuito mShots). Se falhar, a prévia gerada aparece por baixo. */
function autoShot(url) { return `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=1600&h=1000`; }
function shotOf(p) { return p.screenshot || (p.autoScreenshot && p.url ? autoShot(p.url) : ''); }
const SHOT_SIZES = '(max-width:900px) 86vw, 60vw'; // igual ao imagesizes do preload no index.html
const smallShot = p => p.screenshot.replace('.webp', '-sm.webp');
function previewHTML(p, lazy) {
  if (p.screenshot) return `<img class="sc-shot" srcset="${esc(smallShot(p))} 720w, ${esc(p.screenshot)} 1440w" sizes="${lazy ? '(max-width:900px) 320px, 33vw' : SHOT_SIZES}" src="${esc(p.screenshot)}" alt="" width="1440" height="900" ${lazy ? 'loading="lazy"' : ''} decoding="async">`;
  const shot = shotOf(p);
  if (shot) return `<div class="sc-scale">${mockDesktop(p, lazy)}</div><img class="sc-shot" src="${esc(shot)}" alt="" ${lazy ? 'loading="lazy"' : ''} decoding="async" onerror="this.remove()">`;
  if (p.embed && p.url) return `<div class="sc-scale"><iframe src="${esc(p.url)}" title="Prévia ao vivo de ${esc(p.name)}" loading="lazy" tabindex="-1" sandbox="allow-scripts allow-same-origin" referrerpolicy="no-referrer"></iframe></div>`;
  return `<div class="sc-scale">${mockDesktop(p, lazy)}</div>`;
}
/* =========================================================
   7) SHOWCASE
   ========================================================= */
const els = {
  stage: $('#ccStage'), progress: $('#ccProgress i'), info: $('#ccInfo'), filters: $('#filters'),
  counter: $('#pCounter'), cat: $('#pCat'), status: $('#pStatus'), name: $('#pName'), type: $('#pType'),
  desc: $('#pDesc'), tags: $('#pTags'), visit: $('#pVisit'), visitText: $('#pVisitText'), like: $('#pLike'),
  live: $('#scLive'), niches: $('#niches'), moreCount: $('#moreCount')
};
/* pos = card no centro. Cresce sem limite nos dois sentidos; o resto da divisão dá o projeto. */
const state = { list: projects.slice(), pos: 0, filter: 'Todos', cards: [] };
const mod = (a, n) => ((a % n) + n) % n;
const current = () => state.list[mod(state.pos, state.list.length)];

/* Escala das prévias geradas (mock de 1280px) */
function fitPreviews() {
  $$('.cc-card, .thumb-view').forEach(v => v.style.setProperty('--ts', (v.clientWidth / 1280).toFixed(5)));
}
if ('ResizeObserver' in window) { const ro = new ResizeObserver(() => { fitPreviews(); layout(); }); ro.observe(els.stage); ro.observe(els.niches); }

/* Filtros */
function renderFilters() {
  const cats = ['Todos', ...niches.map(n => n[0])];
  els.filters.innerHTML = cats.map(c =>
    `<button class="chip ${c === state.filter ? 'is-active' : ''}" type="button" data-filter="${esc(c)}" aria-pressed="${c === state.filter}">${esc(c)}</button>`
  ).join('');
}
els.filters.addEventListener('click', e => {
  const btn = e.target.closest('[data-filter]');
  if (!btn || btn.dataset.filter === state.filter) return;
  const prev = current();
  state.filter = btn.dataset.filter;
  state.list = state.filter === 'Todos' ? projects.slice() : projects.filter(p => p.category === state.filter);
  state.pos = Math.max(0, state.list.indexOf(prev));
  $$('.chip', els.filters).forEach(c => { const on = c === btn; c.classList.toggle('is-active', on); c.setAttribute('aria-pressed', on); });
  renderCards();
  layout(); updateInfo(true);
});

/* Monta os cards. Com 2 a 4 projetos eles se repetem, para sempre haver um de cada lado. */
function renderCards() {
  const n = state.list.length;
  const total = n === 1 ? 1 : n * Math.ceil(5 / n);
  els.stage.innerHTML = Array.from({ length: total }, () => '<div class="cc-card"></div>').join('');
  state.cards = $$('.cc-card', els.stage);
  $('#btnPrev').disabled = $('#btnNext').disabled = n === 1;
  els.progress.style.width = 100 / n + '%';
}

/* Posiciona os cards em volta de "at" (fracionário durante o arrasto) */
function layout(at = state.pos) {
  const total = state.cards.length;
  const css = getComputedStyle(els.stage);
  const dx = parseFloat(css.getPropertyValue('--dx')) / 100 * els.stage.clientWidth;
  const side = parseFloat(css.getPropertyValue('--side'));
  state.cards.forEach((el, i) => {
    const d = total === 1 ? at * -1 : mod(i - at + total / 2, total) - total / 2;
    const a = Math.min(Math.abs(d), 2), near = Math.min(a, 1), far = a - near;
    if (Math.abs(d) <= 2 && !el.firstChild && (near < 1 || far === 0 || document.readyState === 'complete')) {
      const p = state.list[i % state.list.length];
      el.innerHTML = previewHTML(p, false) + '<span class="cc-shade"></span>';
      el.style.setProperty('--ts', (el.clientWidth / 1280).toFixed(5));
    }
    el.style.transform = `translate3d(${(Math.sign(d) * dx * (near + far * .4)).toFixed(1)}px,0,0) scale(${(1 - (1 - side) * near - .12 * far).toFixed(4)})`;
    el.style.opacity = (1 - .15 * near - .85 * far).toFixed(3);
    el.style.zIndex = 10 - Math.round(a * 2);
    el.style.visibility = a < 2 ? 'visible' : 'hidden';
    el.style.setProperty('--shade', (.38 * near).toFixed(3));
    el.dataset.d = Math.round(d);
    el.dataset.cursor = Math.round(d) ? 'Ver' : state.list[i % state.list.length].url ? 'Abrir' : 'Arraste';
  });
}
window.addEventListener('load', () => layout()); // completa os cards que ainda estão fora da vista

/* Dados do projeto selecionado */
function updateInfo(animateIn) {
  const p = current(), n = state.list.length, i = mod(state.pos, n);
  const soon = p.status === 'breve';
  els.counter.textContent = `${pad(i + 1)} / ${pad(n)}`;
  els.cat.textContent = p.category;
  els.status.textContent = soon ? 'Em breve no ar' : p.status === 'no-ar' ? 'Site no ar' : p.status === 'real' ? 'Projeto real' : 'Projeto conceitual';
  els.name.textContent = p.name;
  els.type.textContent = `${p.type} · ${p.location}`;
  els.desc.textContent = p.description;
  els.tags.innerHTML = (p.tags || []).map(t => `<li>${esc(t)}</li>`).join('');
  if (p.url) {
    els.visit.href = p.url;
    els.visit.removeAttribute('aria-disabled');
    els.visit.setAttribute('aria-label', `Visitar site ${p.name} (abre em nova aba)`);
  } else {
    els.visit.removeAttribute('href');
    els.visit.removeAttribute('aria-label');
    els.visit.setAttribute('aria-disabled', 'true');
  }
  els.visitText.textContent = p.url ? 'Visitar site' : 'Em breve';
  els.progress.style.transform = `translateX(${i * 100}%)`;
  if (!animateIn) return;
  els.live.textContent = `Projeto ${i + 1} de ${n}: ${p.name}`;
  if (!reduceMotion) $$(':scope > *', els.info).forEach((el, k) => el.animate(
    [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }],
    { duration: 450, delay: k * 50, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }));
}
function select(pos) {
  const changed = pos !== state.pos;
  state.pos = pos;
  layout();
  if (changed) updateInfo(true);
}
function nextProject() { if (state.list.length > 1) select(state.pos + 1); }
function previousProject() { if (state.list.length > 1) select(state.pos - 1); }
$('#btnNext').addEventListener('click', nextProject);
$('#btnPrev').addEventListener('click', previousProject);
els.like.addEventListener('click', () => {
  openWhatsApp(`Olá! Vi o projeto "${current().name}" no seu portfólio e gostaria de um site parecido para o meu negócio.`);
});

/* Arrastar com o mouse ou o dedo. A rolagem vertical continua com o navegador (touch-action: pan-y). */
let drag = null, dragged = false;
els.stage.addEventListener('pointerdown', e => {
  if (e.button || !e.isPrimary) return;
  dragged = false;
  drag = { x: e.clientX, t: e.timeStamp, step: state.cards[0].clientWidth * .7, dx: 0 };
});
els.stage.addEventListener('pointermove', e => {
  if (!drag) return;
  drag.dx = e.clientX - drag.x;
  if (!dragged) {
    if (Math.abs(drag.dx) < 6) return;
    dragged = true;
    els.stage.setPointerCapture(e.pointerId);
    els.stage.classList.add('is-dragging');
  }
  const move = Math.max(-1, Math.min(1, -drag.dx / drag.step));
  layout(state.pos + (state.list.length > 1 ? move : move * .15));
});
function endDrag(e) {
  if (!drag) return;
  const { dx, t, step } = drag;
  drag = null;
  if (!dragged) return;
  els.stage.classList.remove('is-dragging');
  const fast = Math.abs(dx) / Math.max(1, e.timeStamp - t) > .4;
  const go = e.type === 'pointerup' && state.list.length > 1 && (Math.abs(dx) > step * .25 || (fast && Math.abs(dx) > 24));
  select(state.pos + (go ? -Math.sign(dx) : 0));
}
els.stage.addEventListener('pointerup', endDrag);
els.stage.addEventListener('pointercancel', endDrag);

/* Clique: card lateral vem para o centro; card central abre o site */
els.stage.addEventListener('click', e => {
  if (dragged) { dragged = false; return; }
  const card = e.target.closest('.cc-card');
  if (!card) return;
  const d = +card.dataset.d;
  if (d) select(state.pos + d);
  else if (current().url) window.open(current().url, '_blank', 'noopener,noreferrer');
});

/* Teclado */
document.addEventListener('keydown', e => {
  const tag = (e.target.tagName || '').toLowerCase();
  if (['input', 'textarea', 'select'].includes(tag) || e.target.isContentEditable) return;
  if (e.key === 'Escape') { closeMenu(); return; }
  if (e.altKey || e.ctrlKey || e.metaKey || document.body.classList.contains('menu-open')) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); nextProject(); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); previousProject(); }
});

/* Cartões que abrem o site (seções por segmento) */
function siteCard(p) {
  const note = p.status === 'conceito' ? 'Conceito' : p.status === 'breve' ? 'Em breve' : '';
  const body = `
      <span class="thumb-view">${previewHTML(p, true)}</span>
      <span class="thumb-meta"><b>${esc(p.name)}</b>${note ? `<i>${note}</i>` : ''}<span>${esc(p.type + ' · ' + p.location)}</span></span>`;
  return p.url
    ? `<a class="thumb" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir o site ${esc(p.name)}${note ? ' (' + note.toLowerCase() + ')' : ''} em nova aba" data-cursor="Abrir">${body}</a>`
    : `<div class="thumb">${body}</div>`;
}
function renderNiches() {
  els.niches.innerHTML = niches.map(([name, text]) => {
    const list = projects.filter(p => p.category === name);
    return `
    <section class="niche niche--${list.length}" aria-label="${esc(name)}" data-reveal>
      <h3>${esc(name)}</h3><p>${esc(text)}</p>
      <div class="thumbs">${list.map(p => siteCard(p)).join('')}</div>
    </section>`;
  }).join('');
  els.moreCount.textContent = `${projects.length} projetos`;
}

function initShowcase() {
  renderFilters(); renderCards(); renderNiches();
  fitPreviews(); layout(); updateInfo(false);
}

/* =========================================================
   8) MENU MOBILE
   ========================================================= */
const menu = $('#mobileMenu');
const toggle = $('#menuToggle');
function openMenu() {
  document.body.classList.add('menu-open');
  document.body.style.overflow = 'hidden';
  toggle.setAttribute('aria-expanded', 'true');
  toggle.setAttribute('aria-label', 'Fechar menu');
  menu.inert = false;
}
function closeMenu() {
  if (!document.body.classList.contains('menu-open')) return;
  document.body.classList.remove('menu-open');
  document.body.style.overflow = '';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Abrir menu');
  menu.inert = true;
}
toggle.addEventListener('click', () => document.body.classList.contains('menu-open') ? closeMenu() : openMenu());
$$('nav a', menu).forEach(a => a.addEventListener('click', closeMenu));
window.addEventListener('resize', () => { if (window.innerWidth > 900) closeMenu(); }, { passive: true });

/* Destaque do link atual no header */
const navLinks = $$('.center-nav a');
const sectionsForNav = navLinks.map(a => document.querySelector(a.getAttribute('href')));
window.addEventListener('scroll', () => {
  const y = window.scrollY + 140;
  let idx = 0;
  sectionsForNav.forEach((s, k) => { if (s && s.offsetTop <= y) idx = k; });
  navLinks.forEach((a, k) => a.classList.toggle('is-current', k === idx));
}, { passive: true });

/* =========================================================
   9) MICROINTERAÇÕES
   ========================================================= */
function initCursor() {
  if (!animate || !finePointer) return;
  const c = document.createElement('div');
  c.className = 'cursor';
  c.setAttribute('aria-hidden', 'true');
  c.innerHTML = '<span class="cursor-label"></span>';
  document.body.appendChild(c);
  const label = $('.cursor-label', c);
  const xTo = gsap.quickTo(c, 'x', { duration: .35, ease: 'power3' });
  const yTo = gsap.quickTo(c, 'y', { duration: .35, ease: 'power3' });
  window.addEventListener('pointermove', e => { xTo(e.clientX); yTo(e.clientY); c.classList.add('is-visible'); }, { passive: true });
  document.addEventListener('pointerover', e => {
    const lab = e.target.closest('[data-cursor]');
    const hov = e.target.closest('a, button');
    const useLabel = lab && !(hov && hov !== lab && lab.contains(hov));
    c.classList.toggle('is-label', !!useLabel);
    c.classList.toggle('is-hover', !useLabel && !!hov);
    if (useLabel) label.textContent = lab.dataset.cursor;
  });
  document.documentElement.addEventListener('pointerleave', () => c.classList.remove('is-visible'));
}

/* =========================================================
   10) ANIMAÇÕES
   ========================================================= */
function initScrollAnimations() {
  if (!animate || !window.ScrollTrigger) return;
  $$('[data-reveal]').forEach(el => gsap.from(el, { y: 40, opacity: 0, duration: 1.05, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
  $$('[data-reveal-stagger]').forEach(el => gsap.from(el.children, { y: 32, opacity: 0, duration: .9, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } }));
  const fill = $('#stepsFill');
  fill.style.setProperty('--p', 0);
  ScrollTrigger.create({ trigger: '#steps', start: 'top 75%', end: 'bottom 60%', scrub: .5, onUpdate: self => fill.style.setProperty('--p', self.progress.toFixed(3)) });
  gsap.from('[data-step]', { y: 30, opacity: 0, duration: .9, stagger: .14, ease: 'power3.out', scrollTrigger: { trigger: '#steps', start: 'top 80%', once: true } });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

/* =========================================================
   11) INIT
   ========================================================= */
renderStatic();
bindWhatsApp();
initShowcase();
initSpotlight();
initScrollAnimations();

})();
