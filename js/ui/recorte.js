
 
export function quandoMedir(efigie, faz) {
  const img = efigie.querySelector('img'); if (!img) return; const mede = () => {
    if (!img.naturalWidth) return; const w = 96, h = Math.round(w * img.naturalHeight / img.naturalWidth), c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0, w, h); let p; try { p = g.getImageData(0, 0, w, h).data; } catch { return; }
    let y0 = h, y1 = 0, x0 = w, x1 = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (p[(y * w + x) * 4 + 3] > 190) { if (y < y0) y0 = y; if (y > y1) y1 = y; if (x < x0) x0 = x; if (x > x1) x1 = x; }
    if (y1 > y0) faz({ alto: y0 / h, pe: (y1 + 1) / h, esq: x0 / w, dir: (x1 + 1) / w, prop: w / h });
  }; img.addEventListener('load', mede); if (img.complete) mede();
}
 
export function noTamanho(efigie, alvo, { chao = 0, larg } = {}) {
  const caixa = () => efigie.parentElement, poe = m => { const c = caixa(); if (!c) return; let H = c.clientHeight * (typeof alvo === 'function' ? alvo() : alvo) / (m.pe - m.alto); const l = typeof larg === 'function' ? larg() : larg; if (l) H = Math.min(H, l / ((m.dir - m.esq) * m.prop)); efigie.style.height = H + 'px'; efigie.style.bottom = `calc(${chao}% - ${(1 - m.pe) * H}px)`; efigie.classList.add('medida'); };
  let ult; quandoMedir(efigie, m => { ult = m; poe(m); }); efigie.addEventListener('alvo', () => ult && poe(ult)); const o = new ResizeObserver(() => { if (!efigie.isConnected) return o.disconnect(); if (ult) poe(ult); }); requestAnimationFrame(() => caixa() && o.observe(caixa())); return efigie;
}
 
export function noMeio(efigie, larg, alto, { pousa, teto = Infinity } = {}) {
  const poe = m => { const c = efigie.parentElement; if (!c) return; const H = Math.min(c.clientHeight * alto / (m.pe - m.alto), Math.min(c.clientWidth, c.clientHeight * 1.12) * larg / ((m.dir - m.esq) * m.prop), teto); Object.assign(efigie.style, { position: 'absolute', height: H + 'px', left: `${c.clientWidth / 2 - H * m.prop * (m.esq + m.dir) / 2}px`, top: `${pousa ? c.clientHeight - H * m.pe : c.clientHeight / 2 - H * (m.alto + m.pe) / 2}px`, bottom: 'auto', translate: 'none' }); efigie.classList.add('medida'); };
  let ult; quandoMedir(efigie, m => { ult = m; poe(m); }); const o = new ResizeObserver(() => { if (!efigie.isConnected) return o.disconnect(); if (ult) poe(ult); }); requestAnimationFrame(() => efigie.parentElement && o.observe(efigie.parentElement)); return efigie;
}
 
const GRANDE = new URL('../../arte/vivo/pronto/grande/', import.meta.url).href;
export function pousada(e, id) {
  const img = id && e.matches('.da-peca') && e.querySelector('img'); if (img) { const g = new Image(); g.src = `${GRANDE}${id}.webp`; g.decode().then(() => { img.src = g.src; }, () => {}); } return noMeio(e, .96, 1, { pousa: true, teto: 176 });
}
 
export function gruda(barra, marco) { const o = new IntersectionObserver(([e]) => barra.classList.toggle('presa', !e.isIntersecting && e.boundingClientRect.bottom < innerHeight / 2)); o.observe(marco); return () => o.disconnect(); }
