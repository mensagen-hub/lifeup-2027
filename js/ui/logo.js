// Logotipo LIFE UP: uma linha em pixel, 60 x 17, e a setinha do nível que sai de dentro do U. Duas cores.
//
//   logo({ largura: 120, tema: 'claro' })   devolve um <svg>. Sem tema, a letra segue a página (claro e escuro).
//
// Use largura múltipla de 60 (120, 180, 240) para o pixel cair inteiro. Menor uso: 120. Respiro em volta: a altura da letra dividida por dois.
// Fora da página (canvas, PNG): PARTES traz os caminhos prontos e pintaLogo põe numa Tela.
const L = ['###', '###', '###', '###', '###', '###', '###', '###', '###', '#######', '#######', '######'], I = Array(12).fill('###'), F = ['######', '#######', '#######', '###', '###', '######', '######', '######', '###', '###', '###', '###'], E = ['######', '#######', '#######', '###', '###', '######', '######', '###', '###', '#######', '#######', '######'];
const U = [...Array(8).fill('###........###'), '####......####', '##############', '.############.', '..##########.'], P = ['#######.', '########', '########', '###..###', '###..###', '###..###', '########', '########', '#######.', '###', '###', '###'];
const SETA = ['...##...', '..####..', '.######.', '########', '########', ...Array(7).fill('..####..')];
export const LOGO = { w: 60, h: 17 };
const LETRAS = [[L, 0, 5], [I, 9, 5], [F, 14, 5], [E, 23, 5], [U, 36, 5], [P, 52, 5]], OURO = [[SETA, 39, 0]];
const cada = (l, f) => { for (const [m, x, y] of l) m.forEach((s, j) => { for (let i = 0; i < s.length; i++) if (s[i] === '#') { let n = 1; while (s[i + n] === '#') n++; f(x + i, y + j, n); i += n; } }); };
const caminho = l => { let d = ''; cada(l, (x, y, n) => { d += `M${x} ${y}h${n}v1h-${n}z`; }); return d; };
/** Caminhos em SVG, na caixa de 60 x 17: letras e seta. Servem para Path2D também */
export const PARTES = { letras: caminho(LETRAS), seta: caminho(OURO) }, CORES = { claro: ['#202334', '#FFCB47'], escuro: ['#F2F4FB', '#FFCB47'] };
/** Só a setinha, na caixa de 8 x 12: o símbolo do jogo */
export const SIMBOLO = SETA;
export function pintaLogo(T, x, y, k = 1, tema = 'claro') { const [a, b] = CORES[tema]; cada(LETRAS, (i, j, n) => T.ret(x + i * k, y + j * k, n * k, k, a)); cada(OURO, (i, j, n) => T.ret(x + i * k, y + j * k, n * k, k, b)); return T; }
const NS = 'http://www.w3.org/2000/svg', el = (n, a, ...f) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); e.append(...f); return e; };
export function logo({ largura = 120, tema } = {}) {
  const [a, b] = CORES[tema] || ['var(--tinta, currentColor)', 'var(--ouro, #FFCB47)'];
  return el('svg', { viewBox: `0 0 ${LOGO.w} ${LOGO.h}`, width: largura, height: largura * LOGO.h / LOGO.w, class: 'logo', role: 'img', 'aria-label': 'LIFE UP', 'shape-rendering': 'crispEdges', focusable: 'false' }, el('path', { d: PARTES.letras, style: `fill:${a}` }), el('path', { d: PARTES.seta, style: `fill:${b}` }));
}
