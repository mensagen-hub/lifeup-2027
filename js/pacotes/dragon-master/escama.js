// Escama: telhado de pontas redondas. X em escamas, Y em fileiras. Devolve [parte, coluna, fileira]; parte 0 sombra, 1 corpo, 2 beira acesa
export function escama(X, Y) {
  const q = Math.floor; let r = q(Y), b = Y - r, a = X + (r & 1) * .5, k = q(a); a = a - k - .5; const f = (a * 2) ** 2 * .62;
  if (b < f) { r--; b++; a = X + (r & 1) * .5; k = q(a); a = a - k - .5; } const d = b - (a * 2) ** 2 * .62; return [d < .3 ? 2 : b > .98 && d > .5 ? 0 : 1, k, r];
}
