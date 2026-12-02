import '@fontsource/cinzel/latin-400.css';
import '@fontsource/cinzel/latin-ext-400.css';
import '@fontsource/cinzel/latin-600.css';
import '@fontsource/cinzel/latin-ext-600.css';
import '@fontsource/figtree/latin-400.css';
import '@fontsource/figtree/latin-ext-400.css';
import '@fontsource/figtree/latin-500.css';
import '@fontsource/figtree/latin-ext-500.css';
import '@fontsource/figtree/latin-600.css';
import '@fontsource/figtree/latin-ext-600.css';
import './style.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CHAPTERS, CH10, PHOTOS, PARTS, AREAS, photo, Chapter, Photo } from './data';
import { UI, Lang } from './i18n';
import { planSVG } from './plan';

gsap.registerPlugin(ScrollTrigger);

// ---------- state ----------
let lang: Lang = 'en';
try { const s = localStorage.getItem('vd56-lang'); if (s === 'ro' || s === 'en') lang = s; } catch (e) { /* storage unavailable */ }
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const u = (k: string) => UI[k][lang];
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as unknown as T;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll(s)) as unknown as T[];
const pad = (n: number) => String(n).padStart(2, '0');
const img = (id: string, size: '480' | '900' | '1600') => `img/${id}-${size}.webp`;
const srcset = (id: string) => `${img(id, '900')} 900w, ${img(id, '1600')} 1600w`;
const seasonText = (p: Photo) => (p.season ? ' · ' + u(p.season) : '');
const metaText = (p: Photo) => `${u('real')}${seasonText(p)} · ${p.id}`;

// ---------- build page ----------
const app = $('#app');

function headerHTML() {
  const ticks = [...CHAPTERS.map(c => c.n), 10]
    .map(n => `<button class="tick" data-go="${n}" aria-label="${u('chapter')} ${n}"><span></span></button>`).join('');
  return `<header class="top" id="top">
    <a class="mark" href="#ch-1" data-go="1">Villa Dacia 56</a>
    <nav class="ticks" aria-label="Chapters">${ticks}</nav>
    <span class="now" id="now"></span>
    <div class="tools">
      <button class="tbtn" data-go="10" data-i18n="plan">${u('plan')}</button>
      <button class="tbtn" data-go="gallery" data-i18n="gallery">${u('gallery')}</button>
      <div class="lang" role="group" aria-label="Language">
        <button data-lang="en" aria-pressed="${lang === 'en'}">EN</button><button data-lang="ro" aria-pressed="${lang === 'ro'}">RO</button>
      </div>
    </div>
  </header>`;
}

function chapterHTML(c: Chapter) {
  const figs = c.shots.map((s, i) => {
    const p = photo(s.id);
    const portrait = p.h > p.w;
    return `<figure class="shot${portrait ? ' portrait' : ''}" data-i="${i}">
      ${portrait ? `<img class="bg" src="${img(s.id, '480')}" alt="" aria-hidden="true">` : ''}
      <img class="fg" src="${img(s.id, '1600')}" srcset="${srcset(s.id)}" sizes="100vw" alt="${p.cap[lang]}" data-cap="${s.id}"
        style="transform-origin:${s.ox}% ${s.oy}%" ${c.n === 1 && i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
    </figure>`;
  }).join('');
  let extra = '';
  if (c.extra === 'drawing') extra = `<aside class="card drawing"><img src="img/s05-d1.png" alt=""><h3 data-i18n="drawingTitle">${u('drawingTitle')}</h3><p data-i18n="drawingNote">${u('drawingNote')}</p></aside>`;
  if (c.extra === 'east') extra = `<aside class="card east"><div class="mini-east">${planSVG({ lang, mini: true })}</div><h3 data-i18n="eastTitle">${u('eastTitle')}</h3><p data-i18n="eastNote">${u('eastNote')}</p></aside>`;
  return `<section class="chapter" id="ch-${c.n}" data-n="${c.n}">
    <div class="scene">
      <div class="shots">${figs}</div>
      <div class="scrim"></div>
      <div class="copy ${c.place || 'bl'}">
        <span class="num"><span data-i18n="chapter">${u('chapter')}</span> ${pad(c.n)}</span>
        <h2 data-ct="${c.n}">${c.title[lang]}</h2>
        <p data-cl="${c.n}">${c.line[lang]}</p>
        ${c.n === 1 ? `<span class="hint" data-i18n="scroll">${u('scroll')}</span>` : ''}
      </div>
      ${extra}
      <div class="meta"><div class="mini" data-mini="${c.n}"></div><span class="tag" data-tag="${c.n}"></span></div>
    </div>
  </section>`;
}

app.innerHTML = headerHTML() + `<main>
  ${CHAPTERS.map(chapterHTML).join('')}
  <section class="estate paper" id="ch-10" data-n="10">
    <div class="wrap">
      <div class="head">
        <span class="num"><span data-i18n="chapter">${u('chapter')}</span> 10</span>
        <h2 data-ct="10">${CH10.title[lang]}</h2>
        <p data-cl="10">${CH10.line[lang]}</p>
      </div>
      <div class="estate-grid">
        <div class="plan-box"><div id="plan"></div><p class="small" data-i18n="approx">${u('approx')}</p><div class="legend" id="legend"></div></div>
        <div class="panel" id="panel" aria-live="polite"></div>
      </div>
    </div>
  </section>
  <section class="gallery paper" id="gallery">
    <div class="wrap">
      <div class="head"><h2 data-i18n="galleryTitle">${u('galleryTitle')}</h2><p data-i18n="galleryLine">${u('galleryLine')}</p></div>
      <div class="chips" id="chips" role="tablist"></div>
      <div class="grid" id="grid"></div>
    </div>
  </section>
  <section class="coda paper"><div class="wrap"><p class="interior" data-i18n="interior">${u('interior')}</p></div></section>
</main>
<footer class="foot paper"><div class="wrap">
  <strong>Villa Dacia 56</strong><span>Bulevardul Dacia 56, București</span>
  <span data-i18n="prelim">${u('prelim')}</span><span class="rodraft" data-i18n="roDraft">${u('roDraft')}</span>
</div></footer>
<div class="viewer" id="viewer" hidden role="dialog" aria-modal="true" aria-label="Photograph">
  <div class="v-stage"><img id="v-img" alt=""></div>
  <div class="v-side">
    <button class="v-close" id="v-close" data-i18n-aria="close" aria-label="${u('close')}">×</button>
    <p class="v-cap" id="v-cap"></p><p class="v-tag" id="v-tag"></p>
    <p class="small" data-i18n="where">${u('where')}</p><div class="v-mini" id="v-mini"></div>
    <div class="v-nav"><button id="v-prev" aria-label="${u('prev')}">‹</button><span id="v-count"></span><button id="v-next" aria-label="${u('next')}">›</button></div>
  </div>
</div>`;

// ---------- plan + panel ----------
let activePart = 'villa';
function renderPlan() {
  $('#plan').innerHTML = planSVG({ lang, active: activePart, cams: true });
  $('#legend').innerHTML = `<span class="l-h">${u('legend')}</span>` + ['P', 'E', 'U', 'S'].map(t => `<span class="ev ${t}">${u(t)}</span>`).join('');
}
function renderPanel() {
  const p = PARTS.find(x => x.id === activePart)!;
  $('#panel').innerHTML = `<p class="kind">${p.kind[lang]}</p><h3>${p.name[lang]}</h3><p class="desc">${p.desc[lang]}</p>
    <dl>${p.facts.map(f => `<div class="fact"><dt>${f.k[lang]}</dt><dd>${f.v[lang]}<small>${f.src[lang]}</small></dd><span class="ev ${f.t}">${u(f.t)}</span></div>`).join('')}</dl>
    <p class="small">${u('photos')}</p>
    <div class="thumbs">${p.photos.map((id, i) => `<button class="th" data-list="${p.photos.join(',')}" data-i="${i}"><img src="${img(id, '480')}" alt="${photo(id).cap[lang]}" loading="lazy"></button>`).join('')}</div>
    <button class="go" data-go="${p.chapter}">${u('seeChapter')} ${p.chapter} →</button>`;
}
function selectPart(id: string) { activePart = id; renderPlan(); renderPanel(); }

// ---------- gallery ----------
let area = 'all';
const GAL = PHOTOS; // 23 distinct exterior views (v05, the neighbouring park, is excluded by design)
function renderGallery() {
  $('#chips').innerHTML = AREAS.map(a => `<button class="chip" role="tab" aria-selected="${a.id === area}" data-area="${a.id}">${a.name[lang]}</button>`).join('');
  const list = GAL.filter(p => area === 'all' || p.area === area);
  $('#grid').innerHTML = list.map((p, i) => `<button class="gi${p.h > p.w ? ' tall' : ''}" data-list="${list.map(x => x.id).join(',')}" data-i="${i}">
      <img src="${img(p.id, '480')}" alt="${p.cap[lang]}" loading="lazy"><span>${p.cap[lang]}</span></button>`).join('');
}

// ---------- viewer ----------
let vList: string[] = [], vI = 0, lastFocus: HTMLElement | null = null;
function openViewer(list: string[], i: number) {
  vList = list; vI = (i + list.length) % list.length;
  const p = photo(vList[vI]);
  const im = $<HTMLImageElement>('#v-img'); im.src = img(p.id, '1600'); im.alt = p.cap[lang];
  $('#v-cap').textContent = p.cap[lang];
  $('#v-tag').textContent = metaText(p);
  $('#v-mini').innerHTML = planSVG({ lang, mini: true, cam: p.id });
  $('#v-count').textContent = `${vI + 1} / ${vList.length}`;
  const v = $('#viewer');
  if (v.hidden) { lastFocus = document.activeElement as HTMLElement; v.hidden = false; document.body.classList.add('locked'); $<HTMLButtonElement>('#v-close').focus(); }
}
function closeViewer() { $('#viewer').hidden = true; document.body.classList.remove('locked'); lastFocus?.focus(); }

// ---------- navigation ----------
const triggers: Record<string, ScrollTrigger> = {};
function go(target: string) {
  const smooth = reduced ? 'auto' : 'smooth';
  if (target === 'gallery') { $('#gallery').scrollIntoView({ behavior: smooth as ScrollBehavior }); return; }
  const st = triggers[target];
  const top = st ? st.start + 2 : ($(`#ch-${target}`) as HTMLElement).getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top, behavior: smooth as ScrollBehavior });
}
function setNow(n: number | 'gallery') {
  $$('.tick').forEach(t => t.classList.toggle('on', t.getAttribute('data-go') === String(n)));
  $$('.tick').forEach(t => t.classList.toggle('past', Number(t.getAttribute('data-go')) < Number(n === 'gallery' ? 11 : n)));
  const c = n === 'gallery' ? null : n === 10 ? CH10 : CHAPTERS.find(x => x.n === n);
  $('#now').textContent = n === 'gallery' ? u('gallery') : c ? `${pad(n as number)} · ${c.title[lang]}` : '';
  document.body.classList.toggle('on-paper', n === 10 || n === 'gallery');
}

// per-chapter meta (mini plan + corner tag) for the shot on screen
const shown: Record<number, number> = {};
function setShot(c: Chapter, i: number) {
  if (shown[c.n] === i) return; shown[c.n] = i;
  const p = photo(c.shots[i].id);
  $(`[data-tag="${c.n}"]`).textContent = metaText(p);
  $(`[data-mini="${c.n}"]`).innerHTML = planSVG({ lang, mini: true, cam: p.id });
}

// ---------- scroll choreography ----------
function buildScroll() {
  if (reduced) {
    document.documentElement.classList.add('rm');
    CHAPTERS.forEach(c => setShot(c, 0));
    return;
  }
  CHAPTERS.forEach(c => {
    const sec = $(`#ch-${c.n}`), figs = $$('.shot', sec), fgs = $$('.fg', sec);
    const copy = $('.copy', sec), card = $('.card', sec);
    gsap.set(figs.slice(1), { opacity: 0 });
    const n = c.shots.length;
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: sec, start: 'top top', end: `+=${Math.round(n * 90 + 40)}%`, pin: $('.scene', sec), scrub: 0.6,
        onUpdate: self => setShot(c, Math.min(n - 1, Math.floor(self.progress * (n + 0.4)))),
        onToggle: self => { if (self.isActive) setNow(c.n); },
      },
    });
    c.shots.forEach((s, i) => {
      tl.fromTo(fgs[i], { scale: s.s0 }, { scale: s.s1, duration: 1 }, i);
      if (i > 0) tl.fromTo(figs[i], { opacity: 0 }, { opacity: 1, duration: 0.3 }, i - 0.15);
    });
    if (c.n !== 1) tl.fromTo(copy, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.25 }, 0);
    else tl.to('.hint', { opacity: 0, duration: 0.2 }, 0.1);
    if (card) tl.fromTo(card, { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.3 }, c.extra === 'drawing' ? 0.45 : n - 0.6);
    tl.to({}, { duration: 0.4 });
    triggers[String(c.n)] = tl.scrollTrigger!;
    setShot(c, 0);
  });
  triggers['10'] = ScrollTrigger.create({ trigger: '#ch-10', start: 'top 60%', end: 'bottom 40%', onToggle: s => s.isActive && setNow(10) });
  ScrollTrigger.create({ trigger: '#gallery', start: 'top 60%', end: 'bottom top', onToggle: s => s.isActive && setNow('gallery') });
  ScrollTrigger.create({ trigger: '#ch-1', start: 'top top', end: 'bottom top', onEnter: () => setNow(1), onEnterBack: () => setNow(1) });
}

// ---------- language ----------
function applyLang() {
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach(el => { el.textContent = u(el.getAttribute('data-i18n')!); });
  $$('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', u(el.getAttribute('data-i18n-aria')!)));
  $$('[data-ct]').forEach(el => { const n = +el.getAttribute('data-ct')!; el.textContent = (n === 10 ? CH10 : CHAPTERS.find(c => c.n === n)!).title[lang]; });
  $$('[data-cl]').forEach(el => { const n = +el.getAttribute('data-cl')!; el.textContent = (n === 10 ? CH10 : CHAPTERS.find(c => c.n === n)!).line[lang]; });
  $$('img[data-cap]').forEach(el => el.setAttribute('alt', photo(el.getAttribute('data-cap')!).cap[lang]));
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)));
  $$('.mini-east').forEach(el => el.innerHTML = planSVG({ lang, mini: true }));
  for (const k in shown) delete shown[k];
  CHAPTERS.forEach(c => { const st = triggers[String(c.n)]; const n = c.shots.length; setShot(c, st ? Math.min(n - 1, Math.floor(st.progress * (n + 0.4))) : 0); });
  renderPlan(); renderPanel(); renderGallery();
  const cur = $('.tick.on')?.getAttribute('data-go'); if (cur) setNow(cur === 'gallery' ? 'gallery' : +cur);
}

// ---------- events ----------
document.addEventListener('click', e => {
  const t = e.target as HTMLElement;
  const goEl = t.closest('[data-go]'); if (goEl) { e.preventDefault(); go(goEl.getAttribute('data-go')!); return; }
  const l = t.closest('[data-lang]'); if (l) { lang = l.getAttribute('data-lang') as Lang; try { localStorage.setItem('vd56-lang', lang); } catch (er) { /* ignore */ } applyLang(); return; }
  const part = t.closest('[data-part]'); if (part) { selectPart(part.getAttribute('data-part')!); return; }
  const cam = t.closest('[data-photo]'); if (cam) { const id = cam.getAttribute('data-photo')!; openViewer(GAL.map(p => p.id), GAL.findIndex(p => p.id === id)); return; }
  const th = t.closest('[data-list]'); if (th) { openViewer(th.getAttribute('data-list')!.split(','), +th.getAttribute('data-i')!); return; }
  const chip = t.closest('[data-area]'); if (chip) { area = chip.getAttribute('data-area')!; renderGallery(); return; }
  if (t.id === 'v-close' || t.id === 'viewer') closeViewer();
  if (t.id === 'v-prev') openViewer(vList, vI - 1);
  if (t.id === 'v-next') openViewer(vList, vI + 1);
});
document.addEventListener('keydown', e => {
  const k = e.key;
  if (!$('#viewer').hidden) {
    if (k === 'Escape') closeViewer(); else if (k === 'ArrowLeft') openViewer(vList, vI - 1); else if (k === 'ArrowRight') openViewer(vList, vI + 1);
    return;
  }
  const el = document.activeElement as HTMLElement;
  if ((k === 'Enter' || k === ' ') && el?.matches('[data-part],[data-photo]')) { e.preventDefault(); el.click(); }
});
let tx: number | null = null;
$('#viewer').addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
$('#viewer').addEventListener('touchend', e => { if (tx === null) return; const d = e.changedTouches[0].clientX - tx; tx = null; if (Math.abs(d) > 50) openViewer(vList, vI + (d < 0 ? 1 : -1)); }, { passive: true });

// ---------- start ----------
renderPlan(); renderPanel(); renderGallery();
buildScroll();
setNow(1);
applyLang();
window.addEventListener('load', () => ScrollTrigger.refresh());
