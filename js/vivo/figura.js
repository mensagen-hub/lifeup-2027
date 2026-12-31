 
export class Figura {
  constructor(m) { this.m = m; this.itens = []; this.vez = 0; m.figuras.add(this); }
  poe(itens) { const k = itens.map(i => i.p.n + (i.fora ? i.fora.join('') : '') + (i.cobre ? i.cobre.k : '')).join(); this.itens = itens; if (k !== this.chave) { this.chave = k; this.fus = itens.length ? this.m.junta(itens, this.fus, this.esq.c0) : (this.m.soltaFus(this.fus), null); } }
  fim() { this.vez++; this.m.soltaFus(this.fus); this.fus = null; this.itens = []; this.chave = null; this.m.figuras.delete(this); }
}
