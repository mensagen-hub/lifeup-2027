


export const CAPRICHO = [
  { dpr: 2.5, sombra: 1024, taps: 8, amostras: 4, folga: .004, ar: .045, pula: 0 }, { dpr: 2.1, sombra: 1024, taps: 7, amostras: 4, folga: .004, ar: .045, pula: 0 }, { dpr: 1.75, sombra: 1024, taps: 5, amostras: 4, folga: .006, ar: .06, pula: 1 },
  { dpr: 1.5, sombra: 512, taps: 4, amostras: 4, folga: .008, ar: .08, pula: 1 }, { dpr: 1.2, sombra: 512, taps: 3, amostras: 2, folga: .010, ar: .10, pula: 1 },
];
 
export const ESCADA = [[60, 0], [60, 1], [60, 2], [60, 3], [30, 2], [30, 3], [30, 4]];
export const DEPOIS = { ativo: 8000, manso: 60000, dorme: 240000 }; 
const JANELA = 45, lim = (x, a, b) => Math.min(b, Math.max(a, x));
export class Ritmo {
  constructor(i = 1) { this.i = lim(i | 0, 0, ESCADA.length - 1); this.per = 1000 / 60; this.ts = []; this.zera(); this.espera = 10000; this.bom = 0; this.mudou = 0; this.exausto = false; }
  zera() { this.n = this.s = this.tarde = 0; }
  get alvo() { return ESCADA[this.i][0]; } get capricho() { return CAPRICHO[ESCADA[this.i][1]]; }
   
  tela(dt) { if (dt < 3 || dt > 60) return; this.ts.push(dt); if (this.ts.length < 24) return; this.ts.sort((a, b) => a - b); this.per = lim(this.ts[5], 4, 40); this.ts = []; }
   
  intervalo({ ag, vel = 0, parado = 0, eco }) {
    let q = eco ? 30 : this.alvo; this.cheio = ag || parado < DEPOIS.ativo; if (!this.cheio) { const fundo = parado > (eco ? 20000 : DEPOIS.manso); q = Math.min(q, vel > .35 ? (fundo || eco ? 30 : 60) : fundo ? 15 : vel > .05 && !eco ? 30 : 20); }
    return this.per * Math.max(1, Math.floor(1000 / q / this.per + .15));
  }
   
  conta(real, devia, placa) {
    if (!this.cheio || real > 1500) return false; this.n++; this.s += real; if (real > devia * 1.45) this.tarde++; if (this.n < JANELA) return false; const m = this.s / this.n, f = this.tarde / this.n, dur = this.s; this.zera();
    if (f > .22 || m > devia * 1.35) { this.bom = 0; const provava = this.prova; this.prova = 0; if (provava) this.espera = Math.min(300000, this.espera * 2.5);   return this.vai(this.i + (m > devia * 2.6 ? 2 : 1), m); }
    if (this.prova && --this.prova === 0) this.espera = Math.max(10000, this.espera / 1.5); if (f > .06) { this.bom = 0; return false; }
    this.bom += dur; if (this.i === 0 || this.prova) return false; const de = CAPRICHO[ESCADA[this.i][1]].dpr, [q, c] = ESCADA[this.i - 1], cabe = placa ? placa * (CAPRICHO[c].dpr / de) ** 2 / (1000 / q) : .5; if (cabe > .8 || this.bom < (placa && cabe < .5 ? this.espera * .4 : this.espera)) return false; this.bom = 0; this.prova = 4; return this.vai(this.i - 1);
  }
  vai(i, m = 0) { if (i >= ESCADA.length && m > 80) this.exausto = true; i = lim(i, 0, ESCADA.length - 1); if (i === this.i) return false; this.i = i; this.mudou++; return true; }
}
