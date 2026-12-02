import { PHOTOS, PARTS } from './data';

// Shapes in the satellite-derived drawing grid (north up). Footprints: satellite (photo-derived).
// Tower, porch, bay and stair tower positions: placed by eye from photographs (estimates).
export const VB = '286 64 266 466';

type Lang = 'en' | 'ro';
const LBL: Record<string, { en: string; ro: string }> = {
  street: { en: 'BULEVARDUL DACIA', ro: 'BULEVARDUL DACIA' },
  villa: { en: 'Main villa', ro: 'Vila' },
  courtyard: { en: 'Courtyard', ro: 'Curte' },
  annex: { en: 'Rear annex', ro: 'Anexa' },
  pav1: { en: 'West pav.', ro: 'Pav. vest' },
  pav2: { en: 'East pav.', ro: 'Pav. est' },
  gate: { en: 'gate', ro: 'poartă' },
  east: { en: 'east side not photographed', ro: 'latura de est nefotografiată' },
  drive: { en: 'driveway', ro: 'alee' },
};

const SHAPES: Record<string, string> = {
  villa: '<rect class="s" x="334" y="150" width="166" height="183" rx="1"/>',
  courtyard: '<rect class="s pav" x="375" y="335" width="125" height="95"/>',
  pav1: '<rect class="s" x="306" y="345" width="69" height="85"/>',
  pav2: '<rect class="s" x="430" y="398" width="70" height="35"/>',
  annex: '<rect class="s" x="302" y="427" width="198" height="93"/>',
  stair: '<rect class="s est" x="405" y="333" width="44" height="20"/>',
  tower: '<rect class="s est" x="440" y="150" width="46" height="46"/>',
  porch: '<rect class="s est" x="490" y="176" width="24" height="28"/>',
  bay: '<path class="s est" d="M370 150 Q390 128 410 150 Z"/>',
  gate: '<path class="s line" d="M318 134 H331"/><circle class="s gatept" cx="324" cy="134" r="3.4"/>',
};
const ORDER = ['courtyard', 'pav1', 'pav2', 'annex', 'villa', 'stair', 'tower', 'porch', 'bay', 'gate'];

const cone = (x: number, y: number, a: number, len = 17) => {
  const r = (d: number) => (d * Math.PI) / 180;
  const x1 = x + len * Math.cos(r(a - 24)), y1 = y + len * Math.sin(r(a - 24));
  const x2 = x + len * Math.cos(r(a + 24)), y2 = y + len * Math.sin(r(a + 24));
  return `M${x} ${y}L${x1.toFixed(1)} ${y1.toFixed(1)}A${len} ${len} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}Z`;
};

export function planSVG(opts: { lang: Lang; mini?: boolean; active?: string; cam?: string; cams?: boolean }) {
  const { lang, mini, active, cam, cams } = opts;
  const t = (k: string) => LBL[k][lang];
  let s = `<svg class="plan${mini ? ' mini' : ''}" viewBox="${VB}" role="img" aria-label="${lang === 'en' ? 'Estate plan, north up' : 'Planul proprietății, nordul în sus'}">`;
  s += `<defs><pattern id="pv${mini ? 'm' : ''}" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M7 0H0V7" fill="none" class="pvline"/></pattern></defs>`;
  s += `<rect class="street" x="286" y="64" width="266" height="68"/>`;
  if (!mini) s += `<text class="lb street-t" x="419" y="103">${t('street')}</text>`;
  s += `<path class="fence" d="M331 134 H514"/>`;
  s += `<rect class="bound" x="298" y="138" width="222" height="388" rx="4"/>`;
  s += `<path class="drive" d="M320 140 V340"/>`;
  for (const id of ORDER) {
    const on = active === id ? ' on' : '';
    const sel = mini ? '' : ` tabindex="0" role="button" data-part="${id}" aria-label="${PARTS.find(p => p.id === id)?.name[lang] ?? id}"`;
    let shape = SHAPES[id];
    if (id === 'courtyard') shape = shape.replace('class="s pav"', `class="s pav" style="fill:url(#pv${mini ? 'm' : ''})"`);
    s += `<g class="part${on}"${sel}>${shape}</g>`;
  }
  s += `<path class="eastside" d="M503 152 V331"/>`;
  if (!mini) {
    s += `<text class="lb b" x="417" y="262">${t('villa')}</text>`;
    s += `<text class="lb" x="437" y="372">${t('courtyard')}</text>`;
    s += `<text class="lb" x="401" y="486">${t('annex')}</text>`;
    s += `<text class="lb sm" x="340" y="392">${t('pav1')}</text>`;
    s += `<text class="lb sm" x="465" y="419">${t('pav2')}</text>`;
    s += `<text class="lb sm q" x="309" y="150" text-anchor="end">${t('gate')}</text>`;
    s += `<text class="lb sm q" x="531" y="240" transform="rotate(90 531 240)">${t('east')}</text>`;
    s += `<g class="north" transform="translate(300 84)"><path d="M0 14V-8M-4 -3L0 -9L4 -3"/><text x="0" y="26">N</text></g>`;
    s += `<g class="scale" transform="translate(300 510)"><rect x="0" y="0" width="46" height="3"/><rect class="o" x="46" y="0" width="46" height="3"/><text x="0" y="13">0</text><text x="92" y="13" text-anchor="end">10 m</text></g>`;
  }
  if (cams || cam) {
    for (const p of PHOTOS) {
      if (cam && p.id !== cam && mini) continue;
      const on = cam === p.id ? ' on' : '';
      const attr = mini ? '' : ` tabindex="0" role="button" data-photo="${p.id}" aria-label="${p.cap[lang]}"`;
      s += `<g class="cam${on}"${attr}><path d="${cone(p.cam.x, p.cam.y, p.cam.a)}"/><circle cx="${p.cam.x}" cy="${p.cam.y}" r="3"/></g>`;
    }
  }
  return s + '</svg>';
}
