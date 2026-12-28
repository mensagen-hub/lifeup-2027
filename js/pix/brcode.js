// Pix Copia e Cola estático (BR Code), conforme o Manual de Padrões para Iniciação do Pix, do Banco Central.
// Só texto: não fala com banco nenhum e não sabe se alguém pagou.
const GUI = 'br.gov.bcb.pix';

/** CRC16 CCITT-FALSE: polinômio 0x1021, começa em 0xFFFF. */
export function crc16(s) {
  let c = 0xffff; for (const b of new TextEncoder().encode(s)) { c ^= b << 8; for (let i = 0; i < 8; i++) c = (c & 0x8000 ? c << 1 ^ 0x1021 : c << 1) & 0xffff; }
  return c.toString(16).toUpperCase().padStart(4, '0');
}
const campo = (id, v) => { if (v.length > 99) throw new Error('campo ' + id + ' longo demais'); return id + String(v.length).padStart(2, '0') + v; };
// sem acento e sem símbolo: nem todo banco lê outra coisa
const liso = (s, n) => String(s ?? '').normalize('NFD').replace(/[^\x20-\x7e]/g, '').replace(/\s+/g, ' ').trim().slice(0, n).trim();

const pesos = (c, p) => { const r = [...c].slice(0, p.length).reduce((s, x, i) => s + (x.charCodeAt(0) - 48) * p[i], 0) % 11; return r < 2 ? 0 : 11 - r; };
const cpfBom = c => /^\d{11}$/.test(c) && !/^(\d)\1+$/.test(c) && [9, 10].every(n => pesos(c, Array.from({ length: n }, (_, i) => n + 1 - i)) === +c[n]);
// aceita também o CNPJ com letras: cada caractere vale o código ASCII menos 48
const cnpjBom = c => /^[0-9A-Z]{12}\d{2}$/.test(c) && !/^(.)\1+$/.test(c) && [[5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2], [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]].every((p, i) => pesos(c, p) === +c[12 + i]);

/** Descobre o tipo e devolve a chave no formato que o Pix exige: { tipo, chave }, ou null se não for chave. Telefone precisa do +55. */
export function leChave(texto) {
  const t = String(texto ?? '').trim(); if (!t) return null;
  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(t)) return { tipo: 'aleatoria', chave: t.toLowerCase() };
  if (t.includes('@')) return t.length <= 77 && /^[a-z0-9.!#$&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i.test(t) ? { tipo: 'email', chave: t.toLowerCase() } : null;
  if (t.startsWith('+')) { const n = '+' + t.replace(/\D/g, ''); return /^[+\d\s().-]+$/.test(t) && /^\+55[1-9]\d(?:9\d{8}|[2-5]\d{7})$/.test(n) ? { tipo: 'telefone', chave: n } : null; }
  if (!/^[\dA-Za-z./\s-]+$/.test(t)) return null; const d = t.replace(/[./\s-]/g, '').toUpperCase();
  return cpfBom(d) ? { tipo: 'cpf', chave: d } : cnpjBom(d) ? { tipo: 'cnpj', chave: d } : null;
}

/** Monta o Copia e Cola. `valor` em centavos (sem valor, a pessoa digita no banco). Dado ruim vira erro: nunca sai um código pela metade. */
export function brcode({ chave, beneficiario, cidade, valor = null, txid = '***', mensagem = '' }) {
  const k = leChave(chave), nome = liso(beneficiario, 25), cid = liso(cidade, 15);
  if (!k) throw new Error('chave Pix inválida'); if (!nome || !cid) throw new Error('falta beneficiário ou cidade');
  if (valor !== null && !(Number.isSafeInteger(valor) && valor > 0 && valor <= 99999999)) throw new Error('valor inválido');
  if (txid !== '***' && !/^[A-Za-z0-9]{1,25}$/.test(txid)) throw new Error('txid inválido');
  const conta = campo('00', GUI) + campo('01', k.chave), sobra = 99 - conta.length - 4, msg = liso(mensagem, Math.max(0, Math.min(72, sobra)));
  const s = campo('00', '01') + campo('26', conta + (msg ? campo('02', msg) : '')) + campo('52', '0000') + campo('53', '986') + (valor ? campo('54', Math.floor(valor / 100) + '.' + String(valor % 100).padStart(2, '0')) : '')
    + campo('58', 'BR') + campo('59', nome) + campo('60', cid) + campo('62', campo('05', txid)) + '6304';
  return s + crc16(s);
}

/** Lê um BR Code e confere o CRC. Devolve { campos, dinamico, chave, url, valor, beneficiario, cidade, txid } ou null. */
export function leBrcode(texto) {
  const s = String(texto ?? '').trim(); if (!/6304[0-9A-F]{4}$/i.test(s) || crc16(s.slice(0, -4)) !== s.slice(-4).toUpperCase()) return null;
  const abre = t => { const o = {}; for (let i = 0; i < t.length;) { const n = Number(t.slice(i + 2, i + 4)); if (!/^\d{4}$/.test(t.slice(i, i + 4)) || i + 4 + n > t.length) return null; o[t.slice(i, i + 2)] = t.slice(i + 4, i + 4 + n); i += 4 + n; } return o; };
  const c = abre(s); if (!c || c['00'] !== '01') return null; let conta = null; for (let i = 26; i <= 51 && !conta; i++) { const m = c[i] && abre(c[i]); if (m && m['00']?.toLowerCase() === GUI) conta = m; } if (!conta) return null;
  return { campos: c, dinamico: !!conta['25'], chave: conta['01'] ?? null, url: conta['25'] ?? null, mensagem: conta['02'] ?? '', valor: c['54'] ? Math.round(Number(c['54']) * 100) : null, beneficiario: c['59'], cidade: c['60'], txid: abre(c['62'] ?? '')?.['05'] ?? null };
}
