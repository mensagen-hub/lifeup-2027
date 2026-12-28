// Sons de fliperama e brinquedo, sintetizados na hora. Nada toca antes do primeiro toque. som('ficha')
let a, saida, eco, quieto = false, chiado; const hz = n => 440 * 2 ** ((n - 69) / 12);
export const mudo = q => { quieto = q; if (q && a?.state === 'running') a.suspend().catch(() => {}); else if (!q && a) a.resume().catch(() => {}); };
export function liga() {
  if (quieto) return;
  try {
    if (!a) {
      a = new (window.AudioContext || window.webkitAudioContext)(); const junta = a.createDynamicsCompressor(), doce = a.createBiquadFilter(); junta.threshold.value = -16; junta.ratio.value = 5; doce.type = 'lowpass'; doce.frequency.value = 7200;
      saida = a.createGain(); saida.gain.value = .3; saida.connect(doce).connect(junta).connect(a.destination);
      // sala pequena: um quarto com tapete, não uma catedral
      const n = a.sampleRate * .34 | 0, b = a.createBuffer(2, n, a.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3.4; }
      eco = a.createConvolver(); eco.buffer = b; const g = a.createGain(); g.gain.value = .2; eco.connect(g).connect(doce);
      const m = a.sampleRate * .4 | 0; chiado = a.createBuffer(1, m, a.sampleRate); const d = chiado.getChannelData(0); for (let i = 0; i < m; i++) d[i] = Math.random() * 2 - 1;
    }
    if (a.state !== 'running') a.resume();
  } catch {}
}
const caixa = (t, d, v, sobe = .003) => { const g = a.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + sobe); g.gain.exponentialRampToValueAtTime(.0001, t + d); g.connect(saida); return g; };
// nota simples: onda, altura que escorrega
function nota(f, t, d, { v = .1, onda = 'triangle', ate, sala = 0 } = {}) { const o = a.createOscillator(), g = caixa(t, d, v); o.type = onda; o.frequency.setValueAtTime(f, t); if (ate) o.frequency.exponentialRampToValueAtTime(ate, t + d * .8); o.connect(g); if (sala) g.connect(eco); o.start(t); o.stop(t + d + .02); }
// sino de metal: uma onda modula a outra (moeda, ficha, medalha)
function sino(f, t, d, v = .1, k = 3.01, brilho = 2.4) { const o = a.createOscillator(), m = a.createOscillator(), mg = a.createGain(), g = caixa(t, d, v, .002); o.frequency.value = f; m.frequency.value = f * k; mg.gain.setValueAtTime(f * brilho, t); mg.gain.exponentialRampToValueAtTime(f * .02, t + d * .6); m.connect(mg).connect(o.frequency); o.connect(g); g.connect(eco); for (const x of [o, m]) { x.start(t); x.stop(t + d + .02); } }
// tecla de madeira de brinquedo
const tecla = (n, t, v = .13, d = .22) => { nota(hz(n), t, d, { v, sala: 1 }); nota(hz(n) * 4, t, .05, { v: v * .3, onda: 'sine' }); };
// sopro de ruído filtrado: papel, plástico, vento
function sopro(t, d, v, f0, f1 = f0, q = 1.2, tipo = 'bandpass') { const b = a.createBufferSource(), f = a.createBiquadFilter(), g = caixa(t, d, v, d * .15); b.buffer = chiado; f.type = tipo; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + d); b.connect(f).connect(g); b.start(t, Math.random() * .1, d + .05); }
// som de fliperama: quadrada fina
const arcade = (n, t, d, v = .035) => nota(hz(n), t, d, { v, onda: 'square' });
const seq = (ns, p, f) => t => ns.forEach((n, i) => n && f(n, t + i * p, i));
const S = {
  clique: t => { sopro(t, .025, .1, 3200, 2200, 3); nota(420, t, .04, { v: .06, ate: 300 }); },
  aperta: t => { sopro(t, .02, .22, 2600, 1400, 2); nota(170, t, .09, { v: .34, ate: 70, onda: 'sine' }); },
  solta: t => { sopro(t, .02, .12, 3800, 3000, 3); nota(230, t, .05, { v: .1, ate: 320, onda: 'sine' }); },
  lanca: t => { sino(1480, t, .1, .025); nota(620, t, .4, { v: .025, ate: 1500, onda: 'sine' }); },
  ficha: t => { sino(988, t, .07, .085); sino(1319, t + .065, .42, .1); },
  moeda: t => { sino(1319, t, .05, .05); sino(1760, t + .05, .3, .055); },
  feito: seq([72, 76, 79, 84], .06, (n, t, i) => { tecla(n, t, .12 + i * .012); if (i === 3) sino(hz(n + 12), t, .4, .03); }),
  xp: seq([84, 86, 88, 91], .035, (n, t) => arcade(n, t, .05, .016)),
  volta: seq([76, 71, 67], .07, (n, t) => tecla(n, t, .09)),
  completo: t => { seq([72, 0, 72, 76, 79, 0, 76, 79, 84], .08, (n, q) => { tecla(n, q, .12); arcade(n, q, .07, .018); })(t); seq([48, 0, 0, 0, 55, 0, 0, 0, 60], .08, (n, q) => nota(hz(n), q, .3, { v: .16 }))(t); },
  nivel: t => {
    sopro(t, .32, .05, 500, 5200, .8); const c = t + .14; seq([60, 64, 67, 72, 0, 67, 72, 76, 0, 79, 0, 84], .085, (n, q) => { arcade(n, q, .14, .03); arcade(n + 7, q, .1, .01); tecla(n, q, .08, .3); })(c);
    seq([48, 0, 48, 0, 53, 0, 53, 0, 55, 0, 60], .085, (n, q) => nota(hz(n), q, .2, { v: .2 }))(c); for (const n of [84, 88, 91, 96]) sino(hz(n), c + .94 + (n - 84) * .012, 1.1, .035);
  },
  medalha: seq([79, 83, 86, 91], .1, (n, t) => sino(hz(n), t, .6, .06, 2.76, 1.6)), compra: t => { seq([67, 71, 74], .055, (n, q) => tecla(n, q, .1))(t); sino(1568, t + .17, .5, .07); },
  nao: t => { nota(196, t, .1, { v: .13, ate: 176 }); nota(156, t + .11, .16, { v: .13, ate: 132 }); },
  golpe: t => { sopro(t, .12, .3, 900, 160, .8); nota(150, t, .2, { v: .34, ate: 42, onda: 'sine' }); arcade(52, t, .06, .04); },
  vitoria: t => { seq([67, 67, 67, 72, 0, 70, 72, 0, 79], .11, (n, q) => { arcade(n, q, .13, .032); tecla(n, q, .1, .3); })(t); sino(hz(91), t + .9, .9, .05); },
  oi: t => { nota(520, t, .09, { v: .08, ate: 760 }); nota(700, t + .09, .1, { v: .07, ate: 940 }); }, surpresa: seq([79, 0, 86], .06, (n, t) => tecla(n, t, .11)),
  latido: t => { for (const q of [0, .15]) { nota(430, t + q, .08, { v: .1, onda: 'sawtooth', ate: 210 }); sopro(t + q, .06, .09, 1400, 700, 1); } }, carinho: seq([76, 79, 83], .09, (n, t) => sino(hz(n), t, .3, .03, 2, .8)),
  miau: t => nota(640, t, .28, { v: .09, ate: 390 }), dado: seq([64, 71, 66, 74, 69, 78], .035, (n, t) => { tecla(n, t, .07, .06); sopro(t, .02, .06, 2600); }),
  folha: t => sopro(t, .16, .05, 900, 3400, .9), fecha: t => sopro(t, .12, .04, 3000, 800, .9), varre: t => sopro(t, .2, .035, 1200, 4600, 1.4),
  acende: t => { sopro(t, .018, .14, 4200, 3600, 4); nota(880, t + .02, .2, { v: .03, onda: 'sine' }); }, gira: t => sopro(t, .03, .03, 2400, 2800, 5), carimbo: t => { nota(120, t, .16, { v: .4, ate: 50, onda: 'sine' }); sopro(t, .07, .22, 1800, 500, .8); },
};
let ultimo = {};
export function som(k) { if (quieto || !a || a.state !== 'running' || !S[k]) return; const t = a.currentTime; if (t - (ultimo[k] ?? -1) < .03) return; ultimo[k] = t; try { S[k](t + .004); } catch {} }
export const SONS = Object.keys(S);
