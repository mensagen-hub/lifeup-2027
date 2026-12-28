// Materiais raros e desenhos de estampa. Chegam com extras.js e com moldes.js.
import { TIPOS, fixa, luzes } from './materiais.js';
import { rampa } from './cor.js';
import { ARTES } from './roupas.js';
const { sin, floor } = Math, HOLO = ['#2a1a6a', '#5a48c8', '#8f74f4', '#bfa6ff', '#ffa6e0', '#ff7ccb', '#84eeff', '#baffe6'];
Object.assign(TIPOS, {
  // lascas grandes: a cor depende da normal, então corre pela peça quando o boneco gira
  holo: () => ({ r: fixa(HOLO), fx: (nx, ny, nz, u, v, f, t) => { if (f < 2) return 1; const q = nx * 1.3 + ny * .8 + v * .8 + floor(u * 6) * .17 + t * .2, k = ((floor(q * 2.2) % 5) + 5) % 5; return f === 2 ? (k & 1 ? 2 : 1) : 3 + k; } }),
  escama: c => ({ r: rampa(c, { contraste: 1.25 }), fx: (nx, ny, nz, u, v, f, t, x, y, m) => { const n = m.n || 20, V = v * (m.nv || 12), l = floor(V), U = u * n + (l & 1) * .5, a = U - floor(U) - .5, b = V - l, d = a * a * 3.2 + (b - .1) ** 2; return d > .62 ? Math.max(1, f - 1) : d < .16 && b > .3 ? Math.min(5, f + 1) : f; } }),
  obsidiana: c => ({ r: fixa(['#0c0716', '#150d26', '#231640', '#34235e', '#7a5cc4', '#e6dcff']), fx: (nx, ny, nz, u, v, f, t) => { const a = floor(u * 9 + v * 3), b = floor(v * 5 - u * 4), k = ((a * 7 + b * 13) % 5 + 5) % 5, q = nx * -.6 + ny * .7 + (k - 2) * .16; return q > .72 ? 5 : q > .5 ? 4 : q > .1 ? 3 : q > -.2 ? 2 : 1; } }),
  energia: c => ({ r: luzes(c), luz: 1, fx: (nx, ny, nz, u, v, f, t) => { const k = sin(v * 13 - t * 9 + sin(u * 12.57 + t * 5) * 1.6); return k > .6 ? 5 : k > .1 ? 4 : k > -.5 ? 3 : 2; } }),
  galaxia: c => ({ r: Array.isArray(c) ? fixa(c) : rampa(c, { contraste: 1.2 }), fx: (nx, ny, nz, u, v, f, t) => { const a = floor(u * 40), b = floor(v * 26), h = ((a * 73 ^ b * 151) % 97 + 97) % 97; return h < 6 ? (sin(t * 5 + h * 9) > -.3 ? 5 : 4) : f; } }),
});
Object.assign(ARTES, { x2027: ['xxx.xxx.xxx.xxx', '..x.x.x...x...x', 'xxx.x.x.xxx...x', 'x...x.x.x.....x', 'xxx.xxx.xxx...x'], estrela: ['....x....', '....x....', '...xxx...', 'xxxxxxxxx', '.xxxxxxx.', '..xxxxx..', '..xxxxx..', '.xxx.xxx.', '.x.....x.'], caveira: ['.xxxxx.', 'xxxxxxx', 'x..x..x', 'x..x..x', 'xxx.xxx', '.xxxxx.', '.x.x.x.'], onda: ['..xx...xx..', '.x..x.x..x.', 'x....x....x', '..xx...xx..', '.x..x.x..x.', 'x....x....x'], up: ['....x....', '...xxx...', '..xxxxx..', '.xxxxxxx.', '...xxx...', '...xxx...', '...xxx...'], palma: ['..xx.xx.', '.x.xxx.x', '...yx...', '...x....', '..x.....', '..x.....', 'xxxxxx..'], seta: ['....x....', '...xxx...', '..xxxxx..', 'x...x....', 'xx..x....', 'xx.xx....', '.xxx.....'], chama: ['...x...', '..xx...', '..xxx.x', '.xxxxxx', 'xxxyxxx', 'xxyyyxx', '.xyyyx.'] });
