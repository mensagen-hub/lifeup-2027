// Só céu e chão. É também o que qualquer lugar vira com ctx.simples.
import { cenario, ceu, chaoCurvo, tons } from './base.js';
export default cenario({ id: 'simples', nome: 'Céu e chão', fundo(g, w, h, ctx, t = tons(ctx)) { ceu(g, w, h, t.ceu); chaoCurvo(g, w, h, t.c('#b7dfca')); } });
