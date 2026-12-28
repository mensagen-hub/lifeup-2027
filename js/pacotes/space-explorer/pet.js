// Ué: cientista de tudo. Só diz "ué". Um olho grande, um pequeno e a antena que pensa por ele.
import { pet, filho, rot, vai, solta, onda, trecho, suave, pico } from '../../boneco/pets/_kit.js';
const { sin, cos, abs, min, max, PI, floor, round, sqrt } = Math, TAU = PI * 2;
const PELE = '#7CF0C8', BARRIGA = '#E4FFF2', TINTA = '#231A5E', ROSA = '#FFB5E0', CAPA = '#FF9A5C';
// pupilas em três tamanhos; o olho pequeno é sempre um ponto com brilho
const GR = {
  aberto: [['.KKK.', 'KWWKK', 'KWKKK', 'KKKKK', '.KBK.'], ['.KKKK.', 'KWWKKK', 'KWWKKK', 'KKKKKK', 'KKKKBK', '.KKKK.'], ['..KKKK.', '.KWWKKK', 'KKWWKKK', 'KKKKKKK', 'KKKKKBK', 'KKKKBBK', '.KKKKK.']],
  pequeno: [['KK', 'WK', 'KK'], ['.KK.', 'KWKK', 'KKKK', '.KK.'], ['.KK.', 'KWWK', 'KWKK', 'KKKK', '.KK.']],
  riso: [['.KKK.', 'K...K'], ['.KKKK.', 'KK..KK', 'K....K'], ['..KKKK..', '.KK..KK.', 'KK....KK', 'K......K']], risinho: [['KK'], ['.KK.', 'K..K'], ['.KK.', 'K..K']],
  sono: [['K...K', '.KKK.'], ['K....K', '.KKKK.'], ['K......K', 'KK....KK', '.KKKKKK.']], soninho: [['KK'], ['K..K', '.KK.'], ['K..K', '.KK.']],
  boca: { quieta: [['KK'], ['KKKK'], ['K....', '.KKKK']], ri: [['KKKK', '.RR.'], ['KKKKKK', '.RRRR.', '..RR..'], ['KKKKKKKK', '.RRRRRR.', '..RPPR..']], o: [['.K.', 'KRK', '.K.'], ['.KK.', 'KRRK', '.KK.'], ['.KKK.', 'KRRRK', 'KRRRK', '.KKK.']] },
};
const BALAO = ['.xxxxxxxxxxxxxxx.', 'xxxxxxxxxxxx.xxxx', 'xxxxxxxxxxx.xxxxx', 'xxx.xx.xxx..xxxxx', 'xxx.xx.xx.xx.xxxx', 'xxx.xx.xx....xxxx', 'xxx.xx.xx.xxxxxxx', 'xxxx...xxx...xxxx', 'xxxxxxxxxxxxxxxxx', '.xxxxxxxxxxxxxxx.', '...xxx...........', '...xx............', '...x.............'];
const ue = pet({
  id: 'se-ue', nome: 'Ué', jeito: 'Só diz "ué". Com sete entonações, e está certo em todas.', tipo: 'bipede', brilho: ROSA, amor: ROSA,
  medidas: [
    { cab: [9.6, 8.8, 9], comp: 1.6, rq: 4.4, rp: 4, pf: 3.6, pt: 2.6, rm: 1.6, pata: 2.1, alto: 7, avanco: .6, tam: 'p', ant: 8 },
    { cab: [11.4, 10.6, 10.4], comp: 4.4, rq: 6.2, rp: 5, pf: 6.6, pt: 6.4, rm: 1.9, pata: 3.1, alto: 9, avanco: .8, tam: 'm', ant: 9.4 },
    { cab: [13, 12.2, 11.8], comp: 5.8, rq: 7.2, rp: 5.8, pf: 8, pt: 7.6, rm: 2.2, pata: 3.7, alto: 10.6, avanco: 1, tam: 'g', ant: 11 }],
  desenha(c, m, e, p) {
    const V = c.mat(PELE), Ve = c.mat('#4cc4a8'), B = c.mat(BARRIGA), R = c.mat(ROSA), [a, b, z] = m.cab, h = c.cabeca, i = e - 1, K = c.mat(TINTA, 'chapado'), W = c.mat('#ffffff', 'chapado'), ch = x => c.mat(x, 'chapado');
    const olho = c.pisca && (p.olho || 'aberto') === 'aberto' ? 'fecha' : p.olho || 'aberto', w = c.k * TAU, pote = e === 1;
    if (pote) h.p = [h.p[0], h.p[1] + 1.4, h.p[2]];
    /* corpo e capa de chuva */
    if (!pote) {
      const C = c.mat(CAPA), Ce = c.mat('#d8683c'), Cl = c.mat('#ffc48f');
      c.pernas({ mat: V, pata: e === 3 ? c.mat('#5A4FA8') : V, coxa: 0, so: ['TE', 'TD'] }); c.tronco({ mat: V });
      // capa em sino: gola, botões e barra que passa do joelho
      const y1 = max(c.peito.p[1] + m.rp * .8, c.cabeca.p[1] - b * .9) - c.quadril.p[1], y0 = -m.rq * .62, r0 = m.rq * 1.3, r1 = m.rp * .98;
      const T = { R: rotacao(c, p), p: c.quadril.p }; c.torno(T, [[y0, .1, .1], [y0 + .2, r0, r0 * .96], [y0 + (y1 - y0) * .3, r0 * .97, r0 * .94], [y0 + (y1 - y0) * .62, (r0 + r1) * .5 + .3, (r0 + r1) * .49], [y1 - 1, r1 + .4, r1 + .2], [y1, r1 * .8, r1 * .8], [y1 + .1, .1, .1]], { mat: C, g: 'capa', lados: 24, li: 1, pinta: (u, v) => v < .16 ? (v > .12 ? Ce : Cl) : abs(u + .012) < .012 && v < .9 ? Ce : undefined });
      for (let k = 0; k < 2; k++) c.bola(T, [m.rq * .22, y0 + (y1 - y0) * (.36 + k * .28), r0 * (1.02 - k * .16)], [1.1 + i * .15, 1.1 + i * .15, .8], { mat: c.mat('#fff2cc'), g: 'botao' + k });
      // braços: manga laranja e mãozinha
      for (const k of ['FE', 'FD']) { const l = c.membro[k], r = m.rm; c.tubo(null, [l.pe, l.junta, l.topo], [[0, r * 1.1], [.12, r * 1.36], [.5, r * 1.3], [1, r * 1.2]], { mat: C, g: 'braco' + k, lados: 10, ref: [c.raiz.R[0], c.raiz.R[3], c.raiz.R[6]], pinta: (u, v) => v < .14 ? Cl : undefined }); c.bola({ R: c.raiz.R, p: l.pe }, [0, 0, 0], [m.pata * .82, m.pata * .82, m.pata * .8], { mat: V, g: 'mao' + k }); }
      if (e === 3) { // mochila com bandeirinha e caderno de desenhos
        const lado = c.giro > 0 ? -1 : 1, q = filho(T, [0, y1 * .36, -r0 - 1.6]); c.torno(q, [[-6, .1, .1, 4], [-5.7, 6, 3.4, 4], [5, 6, 3.4, 4], [6.4, 4.4, 2.4, 4], [6.5, .1, .1, 4]], { mat: c.mat('#6A5CE0'), g: 'mochila', lados: 18, pinta: (u, v) => abs(v - .62) < .05 ? c.mat('#4a3aa8') : undefined }); c.tubo(q, [[lado * 5.4, 4, 0], [lado * 11.4, 14, -1], [lado * 13.6, 26, -1]], [[0, .8], [1, .7]], { mat: c.mat('#fff2dc'), g: 'mastro', lados: 6 }); c.placa(filho(q, [lado * 13.4, 22, -1]), [[0, 4], [lado * 9, 1.4], [0, -2.6]], .8, { mat: R, g: 'bandeira' });
        if (['parado', 'gesto', 'anda'].includes(c.anim)) { const l = c.membro.FD, n = filho({ R: c.raiz.R, p: l.pe }, [2.6, 1.4, 2.4], rot(-.3, -.2, -.12)); c.placa(n, [[-4, -5], [4, -5], [4, 5], [-4, 5]], 1.6, { mat: c.mat('#5A4FA8'), g: 'caderno' }); c.placa(filho(n, [.3, 0, 1]), [[-3.4, -4.4], [3.4, -4.4], [3.4, 4.4], [-3.4, 4.4]], .8, { mat: c.mat('#fffaf0'), g: 'folha' }); c.decalque({ osso: n, pos: [.3, 0, 2], sprite: ['..A..', '.A.A.', 'AAAAA', '.A.A.', '.....', 'BB.B.'], mats: { A: ch('#ff7a5c'), B: ch('#8f86c0') }, em: ['folha'], reto: 1, folga: 5 }); } }
    }
    /* cabeça de ovo com papo claro */
    const f = pote ? 1 : 1.02; c.bola(h, [0, 0, 0], [a, b, z], { mat: V, g: 'cab', forte: 9 }); c.bola(h, [0, -b * .34, z * .06], [a * 1.07 * f, b * .66, z * .98], { mat: V, g: 'cab', forte: 9 });
    c.bola(h, [0, -b * .44, z * .34], [a * .8, b * .5, z * .78], { mat: B, g: 'cab', forte: 9, nome: 'papo' });
    for (const s of [-1, 1]) c.bola(h, [s * a * .98, -b * .3, -.6], [a * .16, b * .24, z * .2], { mat: Ve, g: 'orelha' + s }); // guelrinhas
    // olho grande: globo que salta. olho pequeno: um ponto curioso
    const ox = -a * .32, oy = b * .2, or = a * .43, px = p.olhar?.[0] || 0, py = p.olhar?.[1] || 0; const dec = (sp, x, y, zz, em, mt) => c.decalque({ osso: h, pos: [x, y, zz], n: [x / a * .8, 0, 1], sprite: sp, mats: { K, W, B: ch('#7d6cf0'), R: ch('#c23a6a'), P: ch('#ff9ab8'), ...mt }, em, reto: 1, folga: 12, min: .1 });
    const aberto = olho === 'aberto' || olho === 'susto' || olho === 'meio'; c.bola(h, [ox, oy, z * .68], [or, or * (aberto ? 1.04 : .98), or * .72], { mat: aberto ? c.mat('#ffffff', 'normal', { contraste: .7 }) : V, g: 'globo', forte: 1.2, pinta: olho === 'meio' ? (u, v) => v > .56 ? Ve : undefined : undefined });
    dec(aberto ? GR.aberto[i] : olho === 'feliz' ? GR.riso[i] : GR.sono[i], ox + px, oy + py - (olho === 'meio' ? 1 : 0), z * .68 + or * .7, ['globo']); dec(aberto ? GR.pequeno[i] : olho === 'feliz' ? GR.risinho[i] : GR.soninho[i], a * .44 + px * .5, oy - .2 + py * .5, z * .92, ['cab']);
    dec(GR.boca[p.boca === 'ri' ? 'ri' : p.boca === 'o' ? 'o' : 'quieta'][i], a * .1, -b * .42, z * 1.06, ['cab']); if (e > 1) dec(i > 1 ? ['PPP', '.P.'] : ['PP'], a * .72, -b * .22, z * .8, ['cab'], { P: ch('#ff9ec8') });
    /* antena: haste mole e bolinha. ant 1 de pé, 0 arriada. toca: estica para a mão */
    { const L = m.ant, k = p.ant ?? 1, sw = (p.sw || 0), y = b * .94 + (pote ? 3.4 : 0), P0 = [1, y - (pote ? 4 : 1), 0], P1 = [1 + sw * 1.6 + (1 - k) * 3, y + L * (.5 * k + .2), 0], P2 = [1 + sw * 4 + (1 - k) * (a * .9), y + L * (k * 1.1 - .12) , (1 - k) * 3 + (p.toca || 0) * 4]; c.tubo(h, [P0, P1, P2], [[0, 1.3 + i * .15], [.5, .9 + i * .1], [1, .9 + i * .1]], { mat: Ve, g: 'antena', lados: 7, ref: [0, 0, 1] }); const r = 2.2 + i * .45 + (p.bola || 0); c.bola(h, [P2[0], P2[1] + r * .6, P2[2]], [r, r, r], { mat: p.luz || p.bola ? c.mat(ROSA, 'neon') : R, g: 'bolinha' }); }
    /* o pote: casa no estágio 1, capacete no 3 */
    if (pote) { const o = { R: rotacao(c, p), p: [c.quadril.p[0], (c.raiz.p[1] || 0), c.quadril.p[2]] }, Rr = a * 1.34, t = h.p[1] - o.p[1] + b * 1.02; c.torno(o, [[0, .1, .1], [.2, Rr * .8, Rr * .8], [2.2, Rr, Rr], [t * .8, Rr, Rr], [t, Rr * .82, Rr * .82]], { mat: c.mat('#8fb8ea', 'chapado'), g: 'pote', vidro: .12, brilho: 0, lados: 26 }); c.torno(o, [[t - .6, Rr * .8, Rr * .8], [t, Rr * .93, Rr * .93], [t + 2, Rr * .93, Rr * .93], [t + 2.1, Rr * .8, Rr * .8], [t + 2.2, .1, .1]], { mat: c.mat(CAPA), g: 'tampa', lados: 24, pinta: (u, v) => v > .3 && v < .7 && abs(((u * 12 % 1) + 1) % 1 - .5) < .16 ? c.mat('#d8683c') : undefined }); c.bola(o, [0, t + 2, 0], [Rr * .9, 1.7, Rr * .9], { mat: c.mat('#ffb27a'), g: 'tampa', forte: 9 }); c.torno(o, [[0, .1, .1], [.2, Rr * .74, Rr * .74], [1, Rr * .8, Rr * .8], [1.6, Rr * .74, Rr * .74], [1.7, .1, .1]], { mat: c.mat('#a58fd8'), g: 'fundo', lados: 22 }); const br = c.mat('#ffffff', 'chapado'), O = { R: [1, 0, 0, 0, 1, 0, 0, 0, 1], p: o.p }; c.tubo(O, [[-Rr * .72, t * .74, Rr * .72], [-Rr * .72, t * .44, Rr * .72]], [[0, .5], [.2, 1], [.8, 1], [1, .5]], { mat: br, g: 'br', vidro: .92, brilho: 0, lados: 6 }); }
    if (e === 3) { const Q = a * 1.42; c.bola(h, [0, 1, 0], [Q, b * 1.4, z * 1.4], { mat: c.mat('#8fb8ea', 'chapado'), g: 'bolha', vidro: .08, brilho: 0 }); c.torno(h, [[-b * 1.16, a * .86, z * .86], [-b * 1.12, a * 1.08, z * 1.08], [-b * .9, a * 1.16, z * 1.16], [-b * .84, a * 1.02, z * 1.02]], { mat: c.mat(CAPA), g: 'aro', lados: 26, pinta: (u, v) => abs(((u * 12 % 1) + 1) % 1 - .5) < .14 && v > .3 && v < .8 ? c.mat('#d8683c') : undefined }); const O = { R: [1, 0, 0, 0, 1, 0, 0, 0, 1], p: h.p }, A = []; for (let k = 0; k <= 6; k++) { const g = 2.05 + k * .11; A.push([cos(g) * Q * .8, 1 + sin(g) * b * 1.12, z * .82]); } c.tubo(O, A, A.map((_, k) => [k / 6, .5 + sin(k / 6 * PI) * 1.2]), { mat: c.mat('#ffffff', 'chapado'), g: 'br', vidro: .92, brilho: 0, lados: 6, ref: [0, 0, 1] }); }
  },
  // um movimento de cada vez: respira e a antena balança
  anims: {
    parado: { n: 16, fps: 7, f: (k, m, q, p) => { bracos(p, m); p.sw = sin(k * TAU); return p; } },
    anda: { n: 12, fps: 12, f: (k, m, q, p) => { const s = sin(k * TAU); p.rol = cos(k * TAU) * .22; p.pulo = abs(s) * 2; p.c = [.04, 0, -cos(k * TAU) * .06]; p.sw = -cos(k * TAU) * 1.4; p.boca = 'quieta'; bracos(p, m, cos(k * TAU) * 1.4); return p; } },
    dorme: { n: 12, fps: 4, f: (k, m) => { const p = ANDAR(m), r = onda(k); p.olho = 'fecha'; p.ant = .12; p.bola = r * .5; p.est = -.03 + r * .02; p.c = [.08, 0, .08]; return p; } },
    carinho: { n: 12, fps: 8, f: (k, m, q, p) => { const s = sin(k * TAU); p.c = [-.1, 0, .16 + s * .05]; p.rol = -.05; p.toca = 1; p.sw = 1.2 + s * .7; p.olho = 'feliz'; p.boca = 'ri'; bracos(p, m); p.FD = [m.rq * .9, m.rq * 1.3, m.rp * .4, 'c']; return p; } },
    festa: { n: 16, fps: 12, f: (k, m) => { const p = ANDAR(m), j = pico(k, .08, .5); p.pulo = j * 6; p.est = j * .06 - pico(k, 0, .1) * .08; p.olho = k > .5 && k < .82 ? 'aberto' : 'feliz'; p.boca = k > .5 && k < .82 ? 'o' : 'ri'; p.olhar = k > .5 && k < .82 ? [0, 1.4] : [0, 0]; p.luz = 1; p.sw = sin(k * TAU) * .8; return p; } },
    // cresce por um segundo e murcha
    nivel: { n: 24, fps: 12, f: (k, m) => { const p = ANDAR(m), u = suave(trecho(k, .04, .5)) * (1 - trecho(k, .58, .84)); p.est = u * .34 - pico(k, .84, .96) * .08; p.co[1] += u * m.rq * .7; p.olho = u > .5 ? 'aberto' : k > .9 ? 'feliz' : 'aberto'; p.boca = u > .2 ? 'o' : 'ri'; p.luz = 1; p.sw = k > .58 && k < .84 ? sin(k * 60) * .8 : 0; return p; } },
  },
  gesto: { cada: 11, n: 18, fps: 9, f: (k, m, q, p) => { const a = suave(trecho(k, .04, .24)) * (1 - suave(trecho(k, .8, 1))); bracos(p, m); p.c = [0, 0, .22 * a]; p.boca = k > .22 && k < .55 ? 'o' : 'quieta'; p.sw = a * 1.3; p.olhar = [0, a * 1.2]; return p; } },
  frente(T, x, y, { anim, t, g, estagio }) { if (anim !== 'gesto') return; const r = t % 11; if (r > .45 && r < 1.75) { const X = x + g.x + g.w + 6, Y = y + g.y + 4; solta(T, BALAO, X, Y, '#fffaf0', '#fffaf0', TINTA); } },
  // desmontou o relógio e montou um chapéu. Funciona
  arte(T, x, y, t, op, r) { x = round(x); r.pinta(T, x, y, { ...op, anim: 'parado', t, giro: .3 }); const g = r.quadro({ estagio: op.estagio || 1, giro: .3 }), Y = y + g.y; solta(T, ['..xxxxx..', '.xxxxxxx.', 'xxxxoxxxx', 'xxxxoxxxx', 'xxxxooxxx', 'xxxxxxxxx', '.xxxxxxx.', '..xxxxx..'], x + 1, Y + (op.estagio === 3 ? 12 : 11), '#fff6e0', TINTA, TINTA); for (const [a, b] of [[-24, -2], [-30, -5], [26, -3]]) solta(T, ['.x.x.', 'xxxxx', '.x.x.'], x + a, y + b, '#E8B45A', '#E8B45A', '#7a4a2a'); },
});
const rotacao = (c, p) => filho(c.raiz, [0, 0, 0], rot(1.5 - (p.inc ?? 1.5), 0, p.rol || 0)).R;
const bracos = (p, m, d = 0) => { const a = ANDAR(m); p.FE = a.FE; p.FD = a.FD; p.FE[2] += d; p.FD[2] -= d; };
const ANDAR = m => ({ q: [0, m.pt * .9 + m.rq * .3, 0], inc: 1.5, co: [0, m.alto, m.avanco * .5], c: [0, 0, 0], FE: [m.rq * 1.62, 1, -m.pf * .62, 'c'], FD: [m.rq * 1.62, 1, -m.pf * .62, 'c'], TE: [m.rq * .6, 0, 1.4], TD: [m.rq * .6, 0, 1.4], r: [0, 0, 0], vira: .2 });
export default ue;
