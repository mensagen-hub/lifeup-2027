// Calendário: feriados, eventos e datas pessoais. Datas sempre como 'AAAA-MM-DD'; as contas usam UTC para não depender do fuso.
const iso = (a, m, d) => new Date(Date.UTC(a, m - 1, d)).toISOString().slice(0, 10);
const soma = (dia, n) => new Date(Date.parse(dia + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);
const diaSemana = dia => new Date(dia + 'T00:00:00Z').getUTCDay();
const nesimo = (a, m, semana, n) => iso(a, m, 1 + (semana - diaSemana(iso(a, m, 1)) + 7) % 7 + (n - 1) * 7);

// Páscoa pelo algoritmo gregoriano anônimo (Meeus/Jones/Butcher)
export function pascoa(ano) {
  const a = ano % 19, b = Math.floor(ano / 100), c = ano % 100, d = b >> 2, e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = c >> 2, k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
  return iso(ano, Math.floor(n / 31), n % 31 + 1);
}

export function feriadosDe(ano) {
  const p = pascoa(ano), f = (dia, nome, facultativo = false) => ({ dia, nome, facultativo });
  return [f(iso(ano, 1, 1), 'Confraternização Universal'), f(soma(p, -48), 'Carnaval', true), f(soma(p, -47), 'Carnaval', true), f(soma(p, -2), 'Sexta-feira Santa'), f(iso(ano, 4, 21), 'Tiradentes'), f(iso(ano, 5, 1), 'Dia do Trabalho'), f(soma(p, 60), 'Corpus Christi', true), f(iso(ano, 9, 7), 'Independência'), f(iso(ano, 10, 12), 'Nossa Senhora Aparecida'), f(iso(ano, 11, 2), 'Finados'), f(iso(ano, 11, 15), 'Proclamação da República'), f(iso(ano, 11, 20), 'Consciência Negra'), f(iso(ano, 12, 25), 'Natal')].sort((x, y) => x.dia < y.dia ? -1 : 1);
}
export const FERIADOS = Object.fromEntries([2026, 2027, 2028].flatMap(a => feriadosDe(a).map(f => [f.dia, f])));

const ultimoDia = (a, m) => new Date(Date.UTC(a, m, 0)).getUTCDate();
// Dia 31 em mês curto vira o último dia do mês
export const ehPagamento = (dia, pagamento) => { const [a, m, d] = dia.split('-').map(Number); return !!pagamento && d === Math.min(+pagamento, ultimoDia(a, m)); };
export const ehAniversario = (dia, mmdd) => { if (!mmdd) return false; const [a, m, d] = dia.split('-').map(Number), [am, ad] = mmdd.split('-').map(Number); return m === am && d === Math.min(ad, ultimoDia(a, am)); };

// Um evento por dia: o mais pessoal ganha, depois a data exata, e o período junino fica por último
export function eventoDe(dia, { aniversario, pagamento } = {}) {
  const [a, m, d] = dia.split('-').map(Number), p = pascoa(a), md = dia.slice(5);
  if (ehAniversario(dia, aniversario)) return 'aniversario';
  if (md === '12-31' || md === '01-01') return 'anonovo';
  if (md === '12-24' || md === '12-25') return 'natal';
  if (dia >= soma(p, -50) && dia <= soma(p, -47)) return 'carnaval';
  if (dia >= soma(p, -2) && dia <= p) return 'pascoa';
  if (dia === nesimo(a, 5, 0, 2)) return 'maes';
  if (md === '06-12') return 'namorados';
  if (dia === nesimo(a, 8, 0, 2)) return 'pais';
  if (md === '09-07') return 'independencia';
  if (md === '10-12') return 'criancas';
  if (md === '10-31') return 'halloween';
  if (dia === soma(nesimo(a, 11, 4, 4), 1)) return 'blackfriday';
  if (ehPagamento(dia, pagamento)) return 'pagamento';
  if (m === 6 && d >= 13 && d <= 29) return 'junina';
  return null;
}
