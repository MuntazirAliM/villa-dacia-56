// All content for the exterior experience.
// Evidence rule: nothing here is invented. Every fact carries an evidence tag:
//   P = photo-derived, E = estimated, U = unknown / not yet photographed, S = supplied by the owner.
// Plan coordinates use one drawing grid measured from the satellite view (about 9.2 units = 1 m),
// north up, Bulevardul Dacia at the top. Camera positions (cam) are estimates.

export type L = { en: string; ro: string };
export type Season = 'winter' | 'spring' | 'summer' | '';

export interface Photo {
  id: string; area: string; season: Season;
  cap: L;
  cam: { x: number; y: number; a: number }; // a = direction faced, degrees (0 east, 90 south)
  w: number; h: number;                       // original pixel size
}

const ph = (id, area, season, en, ro, x, y, a, w, h): Photo =>
  ({ id, area, season, cap: { en, ro }, cam: { x, y, a }, w, h });

export const PHOTOS: Photo[] = [
  ph('v21', 'street', 'summer', 'Street front from across the boulevard', 'Fațada dinspre stradă, de peste bulevard', 425, 96, 92, 948, 768),
  ph('p11', 'street', 'spring', 'Street front, straight on', 'Fațada dinspre stradă, din față', 417, 112, 90, 1178, 860),
  ph('p03', 'street', 'winter', 'Street front from the pavement', 'Fațada dinspre stradă, de pe trotuar', 452, 114, 100, 1280, 1133),
  ph('p02', 'street', 'winter', 'Front and west side, three-quarter view', 'Fațada și latura de vest, din trei sferturi', 330, 112, 48, 1600, 1062),
  ph('p08', 'west', 'winter', 'Front and west side from the north-west', 'Fațada și latura de vest, dinspre nord-vest', 324, 116, 52, 1280, 849),
  ph('v08', 'west', 'summer', 'Gate open onto the west driveway', 'Poarta deschisă spre aleea de vest', 318, 126, 70, 1024, 763),
  ph('v18', 'entrance', 'summer', 'North-west corner and gate', 'Colțul de nord-vest și poarta', 316, 128, 40, 768, 968),
  ph('v17', 'entrance', '', 'Marble steps up to the front door', 'Treptele de marmură spre ușa de la intrare', 501, 172, 90, 670, 1024),
  ph('v48', 'entrance', '', 'Entrance steps from the lower landing', 'Treptele intrării, de pe palierul de jos', 499, 168, 90, 1200, 1599),
  ph('v14', 'entrance', '', 'Front door with arched transom', 'Ușa de la intrare, cu supralumină arcuită', 501, 182, 90, 683, 1024),
  ph('v60', 'entrance', '', 'Front door ironwork, close', 'Feroneria ușii de la intrare, de aproape', 501, 188, 90, 1200, 1600),
  ph('v13', 'entrance', '', 'Open arcade at the porch, looking out', 'Arcada deschisă a porticului, spre exterior', 494, 196, 270, 1024, 683),
  ph('p05', 'loggia', 'winter', 'Loggia arches, looking out', 'Arcadele loggiei, spre exterior', 362, 160, 270, 1280, 849),
  ph('v19', 'loggia', 'summer', 'Loggia, wide view', 'Loggia, vedere largă', 368, 166, 270, 1024, 683),
  ph('v59', 'loggia', '', 'Loggia, carved capitals', 'Loggia, capiteluri sculptate', 356, 166, 275, 1600, 1200),
  ph('v23', 'loggia', 'summer', 'Bulevardul Dacia seen from the loggia', 'Bulevardul Dacia văzut din loggia', 362, 156, 280, 1024, 683),
  ph('p01', 'court', 'winter', 'Rear stair tower, from the courtyard', 'Turnul scării din spate, din curte', 427, 404, 270, 1062, 1600),
  ph('v12', 'court', 'summer', 'Courtyard and rear elevation', 'Curtea și fațada din spate', 437, 424, 270, 1024, 683),
  ph('p06', 'court', '', 'Courtyard and pavilion from above', 'Curtea și pavilionul, de sus', 392, 338, 120, 849, 1280),
  ph('p07', 'annex', '', 'Rear annex from an upper window', 'Anexa din spate, de la o fereastră de sus', 437, 338, 90, 1280, 849),
  ph('p09', 'annex', '', 'West pavilion and annex', 'Pavilionul de vest și anexa', 452, 362, 140, 1280, 849),
  ph('p10', 'annex', '', 'Annex and east pavilion', 'Anexa și pavilionul de est', 392, 362, 40, 1280, 849),
  ph('v15', 'annex', 'summer', 'Annex and pavilion in summer', 'Anexa și pavilionul, vara', 388, 368, 40, 1024, 675),
];
export const photo = (id: string) => PHOTOS.find(p => p.id === id)!;

export const AREAS: { id: string; name: L }[] = [
  { id: 'all', name: { en: 'All', ro: 'Toate' } },
  { id: 'street', name: { en: 'Street front', ro: 'Fațada' } },
  { id: 'entrance', name: { en: 'Entrance', ro: 'Intrarea' } },
  { id: 'loggia', name: { en: 'Loggia', ro: 'Loggia' } },
  { id: 'west', name: { en: 'West side', ro: 'Latura de vest' } },
  { id: 'court', name: { en: 'Courtyard and rear', ro: 'Curtea și spatele' } },
  { id: 'annex', name: { en: 'Annex and pavilions', ro: 'Anexa și pavilioanele' } },
];

// A shot = one photo on screen, with a slow camera move done in the browser (scale/origin only).
export interface Shot { id: string; s0: number; s1: number; ox: number; oy: number }
const sh = (id, s0, s1, ox = 50, oy = 50): Shot => ({ id, s0, s1, ox, oy });

export interface Chapter {
  n: number; key: string; title: L; line: L; shots: Shot[];
  place?: 'bl' | 'tl' | 'br'; extra?: 'drawing' | 'east';
}

export const CHAPTERS: Chapter[] = [
  { n: 1, key: 'street', title: { en: 'Bulevardul Dacia 56', ro: 'Bulevardul Dacia 56' },
    line: { en: 'A Neo-Romanian villa from around 1925, with its courtyard, annex and pavilions.', ro: 'O vilă neoromânească din jurul anului 1925, cu curtea, anexa și pavilioanele sale.' },
    shots: [sh('v21', 1, 1.06, 50, 55), sh('p11', 1, 1.08, 48, 45)] },
  { n: 2, key: 'approach', title: { en: 'Some doors open only once', ro: 'Unele uși se deschid o singură dată' },
    line: { en: 'From the corner gate to the marble steps and the iron-and-glass front door.', ro: 'De la poarta din colț, pe treptele de marmură, până la ușa de fier și sticlă.' },
    shots: [sh('v18', 1, 1.06, 50, 45), sh('v17', 1, 1.14, 50, 30), sh('v14', 1, 1.06, 50, 35), sh('v60', 1.06, 1, 50, 40)] },
  { n: 3, key: 'seasons', title: { en: 'One façade, three seasons', ro: 'O fațadă, trei anotimpuri' },
    line: { en: 'Winter, spring and summer, photographed from the boulevard.', ro: 'Iarna, primăvara și vara, fotografiată din bulevard.' },
    shots: [sh('p03', 1, 1.04), sh('p11', 1, 1.04), sh('v21', 1, 1.04)] },
  { n: 4, key: 'tower', title: { en: 'Drawn by hand, read up close', ro: 'Desenată de mână, citită de aproape' },
    line: { en: 'The street-front tower: a loggia of trilobed arches on spiral columns.', ro: 'Turnul dinspre stradă: o loggia cu arcade trilobate pe coloane torsadate.' },
    shots: [sh('p11', 1, 2.3, 45, 12)], extra: 'drawing', place: 'bl' },
  { n: 5, key: 'loggia', title: { en: 'An arcade above the boulevard', ro: 'O arcadă deasupra bulevardului' },
    line: { en: 'From the curved bay outside to the arches, columns and capitals of the loggia.', ro: 'De la bovindoul curbat, la arcadele, coloanele și capitelurile loggiei.' },
    shots: [sh('p02', 1, 1.08, 72, 40), sh('p05', 1, 1.1), sh('v59', 1, 1.06), sh('v23', 1, 1.06)] },
  { n: 6, key: 'west', title: { en: 'The west side', ro: 'Latura de vest' },
    line: { en: 'The corner gate opens onto a driveway along the west side.', ro: 'Poarta din colț se deschide spre o alee de-a lungul laturii de vest.' },
    shots: [sh('p08', 1.06, 1, 30, 50), sh('v08', 1, 1.07, 40, 50)], extra: 'east' },
  { n: 7, key: 'courtyard', title: { en: 'Behind the villa, a courtyard', ro: 'În spatele vilei, o curte' },
    line: { en: 'A paved courtyard, with the rear stair tower at the centre of the villa’s rear.', ro: 'O curte pavată, cu turnul scării în mijlocul fațadei din spate.' },
    shots: [sh('v12', 1, 1.12, 50, 40)] },
  { n: 8, key: 'rear', title: { en: 'Around the courtyard', ro: 'În jurul curții' },
    line: { en: 'The rear stair tower, then the annex across the courtyard.', ro: 'Turnul scării, apoi anexa de peste curte.' },
    shots: [sh('p01', 1, 1.08, 50, 15), sh('p07', 1, 1.07, 50, 45), sh('p10', 1, 1.05, 45, 55)] },
  { n: 9, key: 'pavilions', title: { en: 'Two pavilions', ro: 'Două pavilioane' },
    line: { en: 'One on each side of the courtyard, between the villa and the annex.', ro: 'Câte unul de fiecare parte a curții, între vilă și anexă.' },
    shots: [sh('p09', 1, 1.06, 30, 55), sh('p06', 1, 1.06, 50, 50), sh('p10', 1.05, 1, 70, 55)] },
];

export const CH10: { title: L; line: L } = {
  title: { en: 'One estate, offered whole', ro: 'O singură proprietate, oferită întreagă' },
  line: { en: 'Select a building or a camera mark to see the photographs and what is known about it.', ro: 'Selectați o clădire sau un marcaj de fotografie pentru a vedea imaginile și ce se știe despre ea.' },
};

// ---------- estate plan ----------
export type Tag = 'P' | 'E' | 'U' | 'S';
export interface Fact { k: L; v: L; t: Tag; src: L }
export interface Part {
  id: string; kind: L; name: L; desc: L; facts: Fact[]; photos: string[]; chapter: number;
}
const f = (ken, kro, ven, vro, t: Tag, sen, sro): Fact => ({ k: { en: ken, ro: kro }, v: { en: ven, ro: vro }, t, src: { en: sen, ro: sro } });
const SAT = ['Satellite view, 10 m scale bar', 'Imagine satelitară, scară de 10 m'];
const PHO = ['Photographs', 'Fotografii'];

export const PARTS: Part[] = [
  { id: 'villa', chapter: 1, kind: { en: 'Main building', ro: 'Clădirea principală' }, name: { en: 'Main villa', ro: 'Vila principală' },
    desc: { en: 'A historic monument from around 1925, late Neo-Romanian with Brâncovenesc motifs, including the tower and the loggia.', ro: 'Monument istoric din jurul anului 1925, în stil neoromânesc târziu, cu motive brâncovenești, inclusiv turnul și loggia.' },
    facts: [
      f('Style and date', 'Stil și dată', 'Late Neo-Romanian, about 1925', 'Neoromânesc târziu, circa 1925', 'S', 'Description supplied by the owner', 'Descriere furnizată de proprietar'),
      f('Roof outline', 'Conturul acoperișului', 'about 18 × 20 m', 'circa 18 × 20 m', 'P', SAT[0], SAT[1]),
      f('Wall footprint', 'Amprenta zidurilor', 'about 16.5 × 18.5 m', 'circa 16,5 × 18,5 m', 'E', 'Calibrated photographs; drawing S01 gives about 15.8 × 13 m, so the sources disagree', 'Fotografii calibrate; planșa S01 indică circa 15,8 × 13 m, deci sursele diferă'),
      f('Eave and ridge', 'Streașină și coamă', 'about 9.9 m and 15.0 m', 'circa 9,9 m și 15,0 m', 'P', 'Calibrated street photograph', 'Fotografie calibrată din stradă'),
      f('Levels', 'Niveluri', 'basement, ground, first floor, attic', 'demisol, parter, etaj, mansardă', 'E', 'Basement windows and attic roof visible', 'Ferestre de demisol și acoperiș de mansardă vizibile'),
      f('East side', 'Latura de est', 'not yet photographed', 'încă nefotografiată', 'U', 'No photograph', 'Nicio fotografie'),
    ], photos: ['p11', 'p03', 'v21', 'p02', 'p08'] },
  { id: 'tower', chapter: 4, kind: { en: 'Part of the villa', ro: 'Parte a vilei' }, name: { en: 'Street-front tower', ro: 'Turnul dinspre stradă' },
    desc: { en: 'Square tower on the street front, with an arcaded loggia under a truncated roof.', ro: 'Turn pătrat pe fațada dinspre stradă, cu o loggia cu arcade sub un acoperiș trunchiat.' },
    facts: [
      f('Width', 'Lățime', 'about 4.9 m', 'circa 4,9 m', 'E', 'Scale reference of the drawings', 'Referința de scară a planșelor'),
      f('Top', 'Partea de sus', 'truncated roof with iron cresting', 'acoperiș trunchiat cu creastă de fier', 'P', 'Straight street photograph p11', 'Fotografia frontală p11'),
      f('Loggia', 'Loggia', 'trilobed arches on spiral columns', 'arcade trilobate pe coloane torsadate', 'P', 'Photographs; drawing S05', 'Fotografii; planșa S05'),
    ], photos: ['p11', 'p03', 'p02'] },
  { id: 'porch', chapter: 2, kind: { en: 'Part of the villa', ro: 'Parte a vilei' }, name: { en: 'Entrance porch and steps', ro: 'Porticul și treptele intrării' },
    desc: { en: 'Marble steps rise inside the porch to an arched door of iron and glass.', ro: 'Trepte de marmură urcă în portic spre o ușă arcuită din fier și sticlă.' },
    facts: [
      f('Steps', 'Trepte', 'white marble', 'marmură albă', 'P', PHO[0], PHO[1]),
      f('Door', 'Ușă', 'double door, iron grille, arched transom', 'ușă dublă, grilaj de fier, supralumină arcuită', 'P', PHO[0], PHO[1]),
      f('Position', 'Poziție', 'east end of the street front', 'capătul de est al fațadei', 'E', 'Placed from the street photographs', 'Poziționat după fotografiile din stradă'),
    ], photos: ['v17', 'v48', 'v14', 'v60', 'v13'] },
  { id: 'bay', chapter: 5, kind: { en: 'Part of the villa', ro: 'Parte a vilei' }, name: { en: 'Curved bay and loggia', ro: 'Bovindoul curbat și loggia' },
    desc: { en: 'A curved bay with arched windows on the street front, and an open arcaded loggia on the upper floor.', ro: 'Un bovindou curbat cu ferestre arcuite pe fațadă și o loggia deschisă, cu arcade, la etaj.' },
    facts: [
      f('Windows', 'Ferestre', 'arched, ground floor', 'arcuite, la parter', 'P', PHO[0], PHO[1]),
      f('Loggia', 'Loggia', 'open arcade with carved capitals', 'arcadă deschisă cu capiteluri sculptate', 'P', PHO[0], PHO[1]),
      f('Size', 'Dimensiuni', 'not measured', 'nemăsurate', 'U', 'No reference gives it', 'Nicio sursă nu o indică'),
    ], photos: ['p02', 'p05', 'v19', 'v59', 'v23'] },
  { id: 'stair', chapter: 7, kind: { en: 'Part of the villa', ro: 'Parte a vilei' }, name: { en: 'Rear stair tower', ro: 'Turnul scării din spate' },
    desc: { en: 'A tower at the centre of the villa’s rear, with tall triple windows facing the courtyard.', ro: 'Un turn în mijlocul fațadei din spate, cu ferestre triple înalte spre curte.' },
    facts: [
      f('Windows', 'Ferestre', 'tall triple windows, offset at the landings', 'ferestre triple înalte, decalate la paliere', 'P', 'Photographs; drawing S03', 'Fotografii; planșa S03'),
      f('Position', 'Poziție', 'centre of the rear elevation', 'mijlocul fațadei din spate', 'P', 'Courtyard photograph v12', 'Fotografia din curte v12'),
    ], photos: ['p01', 'v12'] },
  { id: 'courtyard', chapter: 7, kind: { en: 'Open space', ro: 'Spațiu deschis' }, name: { en: 'Paved courtyard', ro: 'Curtea pavată' },
    desc: { en: 'The stone-paved courtyard joining the villa, the annex and both pavilions.', ro: 'Curtea pavată cu piatră care leagă vila, anexa și cele două pavilioane.' },
    facts: [
      f('Size', 'Dimensiuni', 'about 13.5 × 9.7 m', 'circa 13,5 × 9,7 m', 'P', SAT[0], SAT[1]),
      f('Paving', 'Pavaj', 'square stone pavers', 'dale pătrate de piatră', 'P', PHO[0], PHO[1]),
      f('Level', 'Nivel', 'about 1.8 m below the street', 'circa 1,8 m sub nivelul străzii', 'E', 'Drawing S03', 'Planșa S03'),
    ], photos: ['v12', 'p09', 'p10', 'v15', 'p06'] },
  { id: 'annex', chapter: 8, kind: { en: 'Rear building', ro: 'Clădirea din spate' }, name: { en: 'Rear annex', ro: 'Anexa din spate' },
    desc: { en: 'The long building closing the courtyard, two storeys under a mansard roof with roof windows.', ro: 'Clădirea lungă care închide curtea, cu două niveluri sub un acoperiș mansardat cu ferestre de acoperiș.' },
    facts: [
      f('Footprint', 'Amprentă', 'about 21.5 × 10 m', 'circa 21,5 × 10 m', 'P', 'Satellite view; drawing S04 gives about 13.25 m wide, so the sources disagree', 'Imagine satelitară; planșa S04 indică circa 13,25 m lățime, deci sursele diferă'),
      f('Storeys', 'Niveluri', 'two plus mansard', 'două plus mansardă', 'P', PHO[0], PHO[1]),
      f('Courtyard side', 'Spre curte', 'two glazed doors on the ground floor', 'două uși vitrate la parter', 'P', 'Photograph p07', 'Fotografia p07'),
      f('Outer sides', 'Laturile exterioare', 'not yet photographed', 'încă nefotografiate', 'U', 'No photograph', 'Nicio fotografie'),
    ], photos: ['p07', 'p10', 'v15', 'p09'] },
  { id: 'pav1', chapter: 9, kind: { en: 'Pavilion', ro: 'Pavilion' }, name: { en: 'West pavilion', ro: 'Pavilionul de vest' },
    desc: { en: 'A hip-roofed pavilion on the west side of the courtyard.', ro: 'Un pavilion cu acoperiș în patru ape, pe latura de vest a curții.' },
    facts: [
      f('Footprint', 'Amprentă', 'about 7.5 × 9 m', 'circa 7,5 × 9 m', 'P', SAT[0], SAT[1]),
      f('Roof', 'Acoperiș', 'hip roof, clay tiles', 'în patru ape, țiglă', 'P', PHO[0], PHO[1]),
      f('Outer sides', 'Laturile exterioare', 'not yet photographed', 'încă nefotografiate', 'U', 'No photograph', 'Nicio fotografie'),
    ], photos: ['p09', 'p06'] },
  { id: 'pav2', chapter: 9, kind: { en: 'Pavilion', ro: 'Pavilion' }, name: { en: 'East pavilion', ro: 'Pavilionul de est' },
    desc: { en: 'A smaller pavilion with a hip roof and a balcony, on the east side of the courtyard.', ro: 'Un pavilion mai mic, cu acoperiș în patru ape și balcon, pe latura de est a curții.' },
    facts: [
      f('Footprint', 'Amprentă', 'about 7.5 × 4 m', 'circa 7,5 × 4 m', 'P', SAT[0], SAT[1]),
      f('Balcony', 'Balcon', 'on the upper floor, facing the courtyard', 'la etaj, spre curte', 'P', 'Photograph p10', 'Fotografia p10'),
      f('Outer sides', 'Laturile exterioare', 'not yet photographed', 'încă nefotografiate', 'U', 'No photograph', 'Nicio fotografie'),
    ], photos: ['p10', 'v15'] },
  { id: 'gate', chapter: 6, kind: { en: 'Boundary', ro: 'Împrejmuire' }, name: { en: 'Gate and street fence', ro: 'Poarta și gardul dinspre stradă' },
    desc: { en: 'Iron railings on a stone plinth with stone piers; the gate stands at the north-west corner.', ro: 'Grilaj de fier pe soclu de piatră, cu stâlpi de piatră; poarta se află în colțul de nord-vest.' },
    facts: [
      f('Gate', 'Poartă', 'north-west corner, onto the west driveway', 'colțul de nord-vest, spre aleea de vest', 'P', 'Photographs v18 and v08', 'Fotografiile v18 și v08'),
      f('Fence', 'Gard', 'iron railings, stone plinth and piers', 'grilaj de fier, soclu și stâlpi de piatră', 'P', PHO[0], PHO[1]),
    ], photos: ['v18', 'v08', 'p11'] },
];
