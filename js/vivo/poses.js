



export const MAOS = {
  solta: [.26, .34, .42, -.10, .10, -.62, -.78, -.05, .10, 0, 0, 0], palma: [0, 0, .02, .55, .35, -1, .10, .15, -.30, 0, 0, .6], aberta: [-.04, -.02, 0, .55, .95, -1, -.12, .10, -.10, 0, 0, 0], punho: [1, 1, 1, -.9, 0, -.80, -.60, .1, .05, 0, 0, 0], segura: [.74, .76, .78, -.35, 0, -.20, -.55, .80, 0, 0, 0, 0],
  joia: [1, 1, 1, 1, 0, -.05, -.10, 1, 0, -.42, -.42, 0], aponta: [0, 1, 1, -.8, 0, -.80, -.10, .60, 0, 0, 0, 0], paz: [-.02, -.02, 1, -.9, 1, -1, -.10, .1, 0, 0, 0, .5], rock: [-.02, 1, -.02, -.9, .4, -1, -.10, .1, 0, 0, 0, .4],
  cintura: [.50, .56, .62, .10, 0, -.56, .14, .56, .05, -.45, -.55, -.25], bolso: [.5, .5, .5, .3, 0, -.2, -1, 0, 0, 0, 0, -.5], mostra: [.06, .10, .16, .55, .5, -.1, -.25, 1, -.15, 0, 0, 0], boca: [.03, .05, .12, -.55, .10, .10, -.10, 1, .06, -.95, -.02, .26], copo: [.60, .64, .68, -.35, 0, .05, .25, 1, 0, -.12, -.86, .20], queixo: [.05, .92, .95, .35, 0, .25, -.20, 1, .1, -.3, 0, .35],
  afaga: [.12, .16, .22, .30, .30, -.60, -.80, 0, .15, 0, 0, 0], medita: [.62, .12, .20, -.70, .15, .60, .80, .10, -.10, 0, 0, 0],
  juntas: [.40, .44, .48, -.25, .05, .25, -.40, .90, .10, -.75, -.15, .10], barriga: [.20, .24, .30, .10, .25, .05, -.25, 1, .20, -.75, -.10, .05],
  joelho: [.36, .42, .50, -.05, .12, -.50, .80, .15, .34, 0, 0, 0], apoio: [.46, .50, .54, -.2, 0, -.10, -.25, 1, .1, 0, 0, 0], peito: [.10, .12, .16, .25, .35, -.1, -.35, 1, .25, -.5, .1, 0], coracao: [.38, .41, .44, -1.52, 0, 0, 1, 0, -.02, -.32, -.05, 1],
  folheia: [.46, .50, .54, .35, 0, .10, .35, 1, .05, -.25, -.80, .30], agarra: [.30, .34, .40, .25, .05, .10, -.10, 1, .10, -.95, -.10, -.10],
  flexiona: [1, 1, 1, -.9, 0, -.30, .95, .10, .35, -.55, -.10, .55],
  cruza: [.18, .21, .24, -.10, 0, -.10, -.20, 1, .12, -1, .10, .05], cobre: [.22, .25, .28, -.20, 0, -.10, -.20, 1, .20, -1, .25, 0],
};
export const BRACOS = {
  solto: { E: [.258, .012, .494], W: [.276, -.058, .402], m: [.20, .05, .35], h: 'solta' }, perto: { E: [.250, .004, .490], W: [.262, -.066, .400], m: [.24, .05, .45], h: 'solta' },
  bolso: { E: [.286, .034, .492], W: [.236, -.066, .410], m: [.10, 0, .30], h: 'bolso' }, cintura: { E: [.326, .018, .515], W: [.262, -.080, .440], m: [.55, .10, .50], h: 'cintura' },
  juntas: { E: [.266, -.050, .496], W: [.128, -.186, .436], m: [.25, 0, .60], h: 'juntas' }, barriga: { E: [.276, -.050, .500], W: [.140, -.205, .470], m: [.20, .10, .40], h: 'barriga' }, tras: { E: [.278, .080, .497], W: [.216, .172, .418], m: [.20, 0, 0], h: 'solta' },
  baixo: { E: [.272, -.015, .505], W: [.300, -.055, .435], m: [.10, 0, .15], h: 'solta' }, alto: { E: [.312, -.030, .612], W: [.360, -.070, .728], m: [-.10, 0, 0], h: 'aberta' }, festa: { E: [.312, -.026, .690], W: [.392, -.046, .826], m: [-.16, 0, 0], h: 'aberta' },
  frente: { E: [.262, -.115, .53], W: [.165, -.225, .585], m: [.20, 0, .20], h: 'solta' }, cint: { E: [.330, 0, .50], W: [.255, -.10, .415], m: [.45, .1, .4], h: 'cintura' }, carrega: { E: [.315, -.030, .49], W: [.350, -.150, .470], m: TRES(), h: 'segura' },
};
function TRES() { return [0, 0, 0]; }

export const PES = { base: [0, 0, 0, 0, .10, 0], apoio: [-.004, .010, 0, 0, .10, 0], livre: [.018, -.040, 0, 0, .34, 0], lado: [.034, -.006, 0, 0, .42, 0], ponta: [.006, .046, 0, .34, .16, 0] };


export const POSTURAS = [
    { c: 1.15, abre: 0, peito: [.02, 0, 0], cabeca: [-.02, .03, 0], arranjos: [['bolso', 'perto'], ['solto', 'perto'], ['tras', 'tras']], pes: ['livre', 'ponta', 'livre'], ritmo: [5, 9] },
    { c: 1, abre: .004, peito: [-.02, 0, 0], cabeca: [-.01, 0, 0], arranjos: [['solto', 'bolso'], ['solto', 'solto'], ['cintura', 'solto']], pes: ['livre', 'lado', 'ponta'], ritmo: [5, 10] },
    { c: .90, abre: .012, peito: [-.05, 0, 0], cabeca: [-.03, 0, 0], arranjos: [['solto', 'cintura'], ['solto', 'solto'], ['juntas', 'juntas']], pes: ['lado', 'livre', 'lado'], ritmo: [6, 11] },
    { c: .75, abre: .020, peito: [-.04, 0, 0], cabeca: [-.02, 0, 0], arranjos: [['solto', 'solto'], ['juntas', 'juntas'], ['bolso', 'solto']], pes: ['lado', 'lado', 'livre'], ritmo: [7, 12] },
    { c: 1.25, abre: 0, peito: [-.03, 0, 0], cabeca: [-.02, .04, 0], arranjos: [['cintura', 'solto'], ['solto', 'perto'], ['bolso', 'solto']], pes: ['livre', 'ponta', 'lado'], ritmo: [5, 9] },
    { c: .80, abre: .010, peito: [-.05, 0, 0], cabeca: [0, 0, 0], arranjos: [['solto', 'barriga'], ['bolso', 'bolso'], ['solto', 'solto']], pes: ['livre', 'lado', 'livre'], ritmo: [6, 11] },
];
 
export const SENTADO = { q: [0, .062, -.165], qr: [-.10, 0, .04], br: [.04, .02, .02], tr: [.08, -.03, -.04], cr: [-.05, .04, 0], pe: [.030, -.118, 0, -.95, .26, 0], pd: [.016, -.024, 0, 0, .22, 0], e: { E: [.285, .020, .470], W: [.160, -.110, .390], m: [.1, 0, .3], h: 'joelho' }, d: { E: [.300, -.055, .490], W: [.200, -.200, .455], m: [.1, 0, .3], h: 'joelho' } };
const mais = (a, b) => b ? a.map((x, i) => x + (b[i] || 0)) : a;
 
export const contra = (l, c = 1, livre = 'livre') => ({ q: [l * .021 * c, .004 * c, -.011 * c], qr: [0, -l * .080 * c, -l * .060 * c], br: [0, l * .050 * c, l * .02 * c], tr: [0, l * .068 * c, l * .060 * c], cr: [0, -l * .040 * c, l * .01 * c], pe: l > 0 ? PES.apoio : PES[livre], pd: l > 0 ? PES[livre] : PES.apoio });
const braco = (s, n) => { const b = typeof n === 'string' ? BRACOS[n] : n; return { ['E' + s]: b.E, ['W' + s]: b.W, ['m' + s]: b.m || [0, 0, 0], ['H' + s]: MAOS[b.h || 'solta'] }; };

const pose = (l, c, e, d, x = {}, livre) => { const P = contra(l, c, livre), r = { ...P, ...braco('e', e), ...braco('d', d), ...x }; for (const n of ['q', 'qr', 'br', 'tr', 'cr']) r[n] = mais(P[n], x[n]); return r; };
const RISO = [.070, .006, .068, .6, 0, .018, 0], OH = [.022, .022, .026, 0, 0, .004, 0], ABRE = [.040, .034, .066, 0, 0, .004, 0], CALMA = [.040, 0, 0, 5, .03, -.002, .002], LADINO = [.052, 0, 0, 5.6, .55, 0, .018];
const a = (E, W, m) => ({ E, W, m }), JUNTA = z => a([.275, -.12, .50], [.095, -.275, z], [.1, 0, .3]), UP = a([.312, -.026, .690], [.392, -.046, .826], [-.16, 0, 0]), PUNHO = a([.325, -.03, .665], [.385, -.07, .815], [.1, 0, 0]);
const vitoria = pose(1, .8, UP, UP, { bo: RISO, ar: 1, cv: .030, cr: [-.07, .05, .06], tr: [-.05, 0, 0], oe: [.012, 0], od: [.012, 0] }), heroi = pose(-1, .8, 'cintura', 'cintura', { cr: [-.05, 0, .08], tr: [-.05, 0, 0] }, 'lado');
export const POSES = {
  
  frente: pose(1, 1, 'solto', 'bolso', { cr: [-.02, .02, .11], bl: .62, sor: .35 }), aceno: pose(-1, .8, 'solto', 'alto', { cr: [-.02, -.03, .10], tr: [0, .05, 0], od: [.014, 0], bl: .7, sor: 1 }),
  feliz: pose(1, .8, a([.295, -.05, .52], [.330, -.13, .52], [.1, 0, .2]), a([.295, -.05, .52], [.330, -.13, .53], [.1, 0, .2]), { bo: RISO, ar: 1, cv: .030, cr: [-.03, .09, .05], bl: .75, oe: [.014, 0], od: [.014, 0] }),
  empolgado: { ...vitoria, bl: .8, pd: [.01, .03, .03, .6, .1, 0] }, vitoria, nivel: pose(-1, .9, 'cintura', PUNHO, { bo: RISO, ar: 1, cv: .030, cr: [-.10, -.04, -.04], tr: [-.06, 0, 0], od: [.020, 0], bl: .8 }, 'lado'), pulo: { ...vitoria, p: [0, 0, .15], pe: [.02, .03, .03, .7, .1, 0], pd: [.02, .05, .05, .8, .1, 0] },
  heroi, confiante: pose(-1, 1, 'cintura', 'bolso', { cr: [-.05, .08, .08], bo: LADINO, sx: [.012, -.1, 0, -.004, .10, 0] }, 'lado'),
  curioso: pose(1, .9, 'solto', a([.270, -.155, .56], [.105, -.325, .690], [.2, 0, .3]), { cr: [-.04, .13, .10], o: [.010, .010], sx: [.016, 0, 0, .004, 0, 0], bo: [.032, 0, 0, 5, 0, 0, 0] }),
  surpreso: pose(1, .3, a([.31, -.05, .57], [.36, -.11, .61], [-.3, 0, 0]), a([.31, -.05, .57], [.36, -.11, .61], [-.3, 0, 0]), { bo: OH, ab: 1.14, sx: [.026, 0, .004, .026, 0, .004], cr: [-.06, 0, .06], oe: [.02, 0], od: [.02, 0] }),
  sono: pose(1, 1, 'solto', a([.265, -.17, .63], [.140, -.33, .755], [.2, 0, .3]), { bo: ABRE, ar: 1, cv: -.017, cr: [-.12, .05, 0], sx: [.018, 0, 0, .018, 0, 0] }),
  costas: { ...pose(1, 1, 'solto', 'bolso', { cr: [0, .02, -.12] }), giro: 158 }, lado: { ...pose(1, .7, 'solto', 'solto', { cr: [0, 0, -.10] }), giro: 74 }, manga: { ...pose(1, .7, 'baixo', 'cintura'), giro: 40 }, praia: { ...heroi, bo: RISO },
  rock: pose(1, 1.1, 'cintura', PUNHO, { bo: RISO, cr: [-.02, -.10, .06] }), paz: pose(1, 1.1, 'bolso', a([.305, -.11, .63], [.300, -.20, .80], [0, 0, 0]), { cr: [0, -.09, .08], bo: RISO, wk: 1, cv: .028 }),
  relaxa: pose(1, 1.2, 'solto', 'cintura', { tr: [-.05, 0, 0], cr: [0, .09, .06], bo: CALMA, ab: .84 }), joia: pose(1, 1, 'bolso', a([.285, -.13, .56], [.225, -.275, .640], [-.2, 0, .2]), { cr: [0, -.06, .06], bo: RISO }),
  mostra: pose(-1, 1, 'bolso', a([.315, -.09, .58], [.405, -.19, .62], [-.5, 0, -.3]), { cr: [0, -.06, -.12], o: [-.010, 0], bo: RISO }),
  
  cruzado: pose(1, 1, a([.262, -.130, .480], [.030, -.245, .478]), a([.258, -.150, .500], [.000, -.330, .520]), { cz: 1, es: [.04, .12], oe: [-.004, .020], od: [-.004, .038], tr: [.02, 0, .10], cr: [-.03, .06, .02], sx: [.012, 0, 0, -.004, .12, 0], bo: LADINO }, 'lado'),
  aponta: pose(1, 1, 'cintura', a([.280, -.17, .60], [.235, -.340, .675], [-.1, 0, 0]), { tr: [.04, 0, .06], cr: [0, -.08, 0], wk: 1, cv: .028, bo: RISO }),
  selfie: pose(1, 1.2, 'bolso', a([.310, -.130, .660], [.350, -.270, .775], [0, 0, 0]), { ob: 'telefone', es: [0, .08], od: [.012, .012], tr: [0, .05, -.10], cr: [-.06, .13, -.20], o: [-.009, .004], bo: RISO, bl: .7 }),
  le: pose(1, .8, a([.285, -.10, .49], [.200, -.260, .520], [0, 0, 0]), a([.285, -.10, .49], [.200, -.260, .520], [0, 0, 0]), { ob: 'livro', cr: [.18, .04, -.05], tr: [.02, 0, 0], ab: .74, o: [-.002, -.0135], bo: [.034, 0, 0, 5, .10, 0, .004] }), bolso: pose(1, 1.2, 'bolso', 'bolso', { cr: [-.07, .05, .14], bo: LADINO }),
  bochecha: pose(1, 1.1, 'cintura', a([.285, -.16, .60], [.200, -.320, .780], [.2, 0, .2]), { cr: [0, -.13, .05], bo: CALMA, ab: .85 }),
  forca: pose(-1, .8, a([.330, -.030, .592], [.338, -.085, .735], [.6, 0, 0]), a([.330, -.030, .592], [.338, -.085, .735], [.6, 0, 0]), { bo: LADINO, sx: [.004, .10, 0, .012, .04, 0], bl: .80, tr: [-.07, .03, 0], cr: [.02, 0, .06], oe: [.014, 0], od: [.014, 0] }, 'lado'),
  vento: { ...pose(1, .8, 'cintura', 'cintura', { cr: [-.10, 0, .22], tr: [.05, 0, 0], o: [.008, .006] }), pd: [.02, -.04, .10, -.10, .1, 0] },
  agachado: { ...pose(1, 0, a([.285, -.12, .45], [.215, -.245, .400]), a([.285, -.12, .45], [.215, -.245, .400]), { q: [0, .03, -.095], tr: [.16, 0, 0], cr: [-.12, .10, .08] }), pe: [.045, -.02, 0, 0, .3, 0], pd: [.045, -.02, 0, 0, .3, 0] },
  boia: { ...pose(1, 0, a([.315, -.02, .60], [.420, -.06, .60], [-.3, 0, 0]), a([.315, -.02, .60], [.420, -.06, .57], [-.3, 0, 0]), { tr: [-.12, 0, 0], q: [0, -.02, 0], cr: [-.06, .10, 0] }), p: [0, 0, .17], pe: [.02, -.05, .05, -.25, 0, 0], pd: [.02, -.03, .01, .35, 0, 0], bo: OH },
  controle: pose(1, .5, a([.285, -.09, .49], [.150, -.250, .500], [0, 0, 0]), a([.285, -.09, .49], [.150, -.250, .500], [0, 0, 0]), { ob: 'controle', tr: [.07, .03, 0], cr: [-.03, -.05, .04], ab: 1.04, bo: LADINO, sx: [-.004, .10, 0, -.004, .10, 0], o: [0, -.004] }), drama: { ...pose(1, 1, 'cintura', 'cintura', { cr: [-.06, 0, -.80], tr: [0, 0, -.15] }), giro: 126, bo: CALMA },
  solto: pose(1, 1, 'solto', 'perto', { cr: [-.02, .02, .11], bl: .62, sor: .35 }), encosta: pose(-1, 1, JUNTA(.52), JUNTA(.52), { tr: [0, .10, 0], cr: [.03, .15, 0], ab: .45, bo: CALMA }),
  duvida: pose(1, 1, a([.275, -.10, .49], [.080, -.270, .46], [.2, 0, .3]), a([.270, -.155, .57], [.105, -.325, .700], [.2, 0, .3]), { cr: [0, .10, .20], o: [.012, -.004], sx: [.014, -.08, 0, -.004, .10, 0], bo: [.034, 0, 0, 3, .4, 0, .01] }),
  danca: { ...pose(1, 1.6, 'cintura', UP, { cr: [0, -.09, .06], bo: RISO, ar: 1, cv: .030 }), pd: [.02, 0, .03, .35, .2, 0] }, soco: pose(-1, .8, 'cintura', a([.325, -.03, .665], [.375, -.07, .83], [.2, 0, 0]), { bo: RISO, cr: [-.10, -.06, .04], od: [.02, 0] }),
  coracao: pose(1, 1, a([.240, -.160, .480], [.068, -.290, .522], [0, 0, 0]), a([.240, -.160, .480], [.068, -.290, .522], [0, 0, 0]), { bo: RISO, cr: [.02, -.08, .07], bl: .75 }),
  abraco: pose(1, .8, a([.300, -.115, .52], [.130, -.235, .50], [.2, 0, .3]), a([.300, -.115, .545], [.130, -.24, .56], [.2, 0, .3]), { ar: 1, cv: .030, cr: [.05, .10, 0], bl: .85, oe: [.012, 0], od: [.012, 0] }),
};

const COM = { aceno: [0, 'aberta'], feliz: ['mostra', 'mostra'], empolgado: ['aberta', 'aberta'], vitoria: ['punho', 'punho'], nivel: [0, 'punho'], pulo: ['aberta', 'aberta'], curioso: [0, 'queixo'], surpreso: ['mostra', 'mostra'], sono: [0, 'boca'], rock: [0, 'rock'], paz: [0, 'paz'], joia: [0, 'joia'], mostra: [0, 'mostra'], cruzado: ['cruza', 'agarra'], aponta: [0, 'aponta'], selfie: [0, 'copo'], le: ['folheia', 'folheia'], bochecha: [0, 'boca'], forca: ['flexiona', 'flexiona'], agachado: ['apoio', 'apoio'], boia: ['aberta', 'aberta'], controle: ['folheia', 'folheia'], encosta: ['juntas', 'juntas'], duvida: ['apoio', 'queixo'], danca: [0, 'aponta'], soco: [0, 'punho'], abraco: ['peito', 'peito'], coracao: ['coracao', 'coracao'] };

export const COM_GESTO = { aceno: [0, 'aberta'], oi: [0, 'aberta'], volta: [0, 'aberta'], chega: [0, 'aberta'], festa: ['aberta', 'aberta'], nivel: [0, 'punho'], conquista: [0, 'punho'], xp: [0, 'punho'], bocejo: [0, 'boca'], cocegas: ['barriga', 'barriga'], toca: ['palma', 'palma'], surpresa: ['mostra', 'mostra'], afago: [0, 'afaga'], agua: [0, 'copo'], comida: [0, 'copo'], movimento: ['punho', 'punho'], mente: ['medita', 'medita'], autocuidado: ['peito', 'peito'], ajeita: ['barriga', 'barriga'], cabelo: [0, 'afaga'], pezinho: ['aberta', 'aberta'], espia: [0, 'aberta'], foto: [0, 'aberta'], abertos: ['aberta', 'aberta'], pose: ['cintura', 0], cintura: ['cintura', 0] };
for (const [n, [e, d]] of Object.entries(COM)) { const P = POSES[n]; if (!P) continue; if (e) P.He = MAOS[e]; if (d) P.Hd = MAOS[d]; }

export const APELIDOS = { cocegas: 'feliz', festa: 'empolgado', bocejo: 'sono', afago: 'curioso', agua: 'joia', mov: 'empolgado', comida: 'feliz', mente: 'relaxa', cuidado: 'abraco', parado: 'frente', oi: 'aceno', pcruzado: 'cruzado', paponta: 'aponta', pselfie: 'selfie', ple: 'le', 'nt-pose': 'bolso', 'gl-pose': 'bochecha', 'gb-pose': 'forca', 'dm-pose': 'vento', 'sk-pose': 'agachado', 'se-pose': 'boia', 'br-pose': 'relaxa', 'gr-pose': 'controle', 'bf-pose': 'relaxa', 'dd-pose': 'drama', 'pz-pose': 'solto', 'ps-pose': 'encosta', 'cl-pose': 'duvida', fdanca: 'danca', fpulo: 'soco', fmalha: 'joia', fheroi: 'heroi', 'nt-festa': 'empolgado', 'gl-festa': 'vitoria', 'gb-festa': 'vitoria', 'dm-festa': 'abraco', 'sk-festa': 'agachado', 'se-festa': 'boia', 'br-festa': 'vitoria', 'gr-festa': 'vitoria', 'bf-chuva': 'surpreso', 'bf-sexta': 'danca', 'dd-festa': 'joia', 'pz-festa': 'feliz', 'ps-festa': 'encosta', 'cl-festa': 'aceno', 'nt-entrada': 'aponta', 'gl-entrada': 'heroi', 'gb-entrada': 'soco', 'dm-entrada': 'vento', 'sk-entrada': 'agachado', 'se-entrada': 'boia', 'br-entrada': 'paz', 'gr-entrada': 'mostra', 'bf-entrada': 'le', 'dd-entrada': 'drama', 'pz-entrada': 'solto', 'ps-entrada': 'aceno', 'cl-entrada': 'joia' };
export const poseDe = n => POSES[n] ? n : APELIDOS[n] || 'frente';
