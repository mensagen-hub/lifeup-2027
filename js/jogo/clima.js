// Clima pelo Open-Meteo, sem chave. Coordenadas vão arredondadas a 2 casas (cerca de 1 km) e nada mais sai do aparelho.
const PREVISAO = 'https://api.open-meteo.com/v1/forecast', AR = 'https://air-quality-api.open-meteo.com/v1/air-quality', LUGARES = 'https://geocoding-api.open-meteo.com/v1/search';
const CHAVE = 'lifeup2027:clima', MIN = 6e4, FRESCO = 45 * MIN, VELHO = 360 * MIN, PAUSA_FALHA = 5 * MIN, LIMITE = 6000;
const num = v => typeof v === 'number' && Number.isFinite(v) ? v : null;
const red = v => Math.round(v * 100) / 100;
const cofre = () => { try { return globalThis.localStorage ?? null; } catch { return null; } };

// Códigos WMO usados pelo Open-Meteo
export function tipoWMO(c) {
  if (c === 0 || c === 1) return 'sol';
  if (c === 45 || c === 48) return 'neblina';
  if ((c >= 71 && c <= 77) || c === 85 || c === 86) return 'neve';
  if (c >= 95) return 'tempestade';
  if (c >= 51) return 'chuva';
  return 'nuvens';
}

// Índice UV aproximado de céu limpo, só para decidir se é prudente mandar alguém para a rua
export function uvEstimado(agora, lat = -15) {
  const dia = (Date.UTC(agora.getFullYear(), agora.getMonth(), agora.getDate()) - Date.UTC(agora.getFullYear(), 0, 1)) / 864e5;
  const decl = -23.4 * Math.cos((dia + 10) / 365 * 2 * Math.PI), h = agora.getHours() + agora.getMinutes() / 60;
  const altura = Math.max(0, Math.cos((h - 12.3) / 6.3 * Math.PI / 2)) * Math.max(0, Math.cos((lat - decl) * Math.PI / 180));
  return Math.abs(h - 12.3) > 6.3 ? 0 : Math.round(125 * altura ** 2.4) / 10;
}

// Sem rede: temperatura típica do mês e da hora. fonte 'estimado' impede qualquer frase que afirme sol, chuva, frio ou calor.
export function estimado(agora = new Date(), { lat } = {}) {
  lat = num(lat) ?? -15;
  const h = agora.getHours() + agora.getMinutes() / 60, sul = lat < 0 ? 1 : -1, longe = Math.abs(lat);
  const verao = sul * Math.cos((agora.getMonth() - .5) / 12 * 2 * Math.PI);
  const media = 27.5 - Math.max(0, longe - 10) * .42 + verao * Math.max(.5, (longe - 5) * .22);
  const temp = Math.round(media + 4 * Math.cos((h - 15) / 12 * Math.PI));
  return { tipo: 'nuvens', temp, sensacao: temp, uv: uvEstimado(agora, lat), vento: 0, iqa: null, noite: h < 6 || h >= 18, fonte: 'estimado' };
}

export function lerPrevisao(previsao, ar) {
  const c = previsao?.current, temp = num(c?.temperature_2m), codigo = num(c?.weather_code); if (temp === null || codigo === null) return null;
  let tipo = tipoWMO(codigo); if (num(c.precipitation) > .1 && (tipo === 'sol' || tipo === 'nuvens' || tipo === 'neblina')) tipo = 'chuva';
  return { tipo, temp, sensacao: num(c.apparent_temperature) ?? temp, uv: num(c.uv_index) ?? num(previsao.hourly?.uv_index?.[0]), vento: num(c.wind_speed_10m) ?? 0, iqa: num(ar?.current?.us_aqi), noite: c.is_day === 0 };
}

async function pega(url, params, busca) {
  const corte = new AbortController(); let relogio; const fim = new Promise((_, nao) => { relogio = setTimeout(() => { corte.abort(); nao(new Error('tempo')); }, LIMITE); });
  try { return await Promise.race([(async () => { const r = await busca(url + '?' + new URLSearchParams(params), { signal: corte.signal }); if (!r.ok) throw new Error(String(r.status)); return r.json(); })(), fim]); }
  finally { clearTimeout(relogio); }
}

const ler = guarda => { try { return JSON.parse(guarda?.getItem(CHAVE)) || null; } catch { return null; } };
const gravar = (guarda, v) => { try { guarda?.setItem(CHAVE, JSON.stringify(v)); } catch { /* sem espaço ou bloqueado: segue sem cache */ } };

// Nunca rejeita. Sem lat/lon devolve o estimado. forca ignora o cache fresco.
export async function buscaClima({ lat, lon, agora = new Date(), fetch: busca = globalThis.fetch?.bind(globalThis), guarda = cofre(), forca = false } = {}) {
  if (num(lat) === null || num(lon) === null) return estimado(agora);
  lat = red(lat); lon = red(lon);
  const t = agora.getTime(), local = lat + ',' + lon, salvo = ler(guarda), meu = salvo?.local === local ? salvo : null, idade = meu?.clima ? t - meu.t : Infinity;
  const doCache = () => {
    if (!(idade >= 0 && idade <= VELHO)) return estimado(agora, { lat });
    const est = idade > FRESCO ? estimado(agora, { lat }) : null; // o sol andou desde a leitura
    return { ...meu.clima, ...(est && { uv: Math.max(meu.clima.uv ?? 0, est.uv), noite: est.noite }), fonte: 'cache' };
  };
  if (!forca && idade >= 0 && idade < FRESCO) return doCache();
  if (!busca || (!forca && meu?.falhou && t - meu.falhou >= 0 && t - meu.falhou < PAUSA_FALHA)) return doCache();
  const onde = { latitude: lat, longitude: lon, timezone: 'auto' };
  const [previsao, ar] = await Promise.allSettled([
    pega(PREVISAO, { ...onde, current: 'temperature_2m,apparent_temperature,is_day,weather_code,wind_speed_10m,precipitation', hourly: 'uv_index', forecast_hours: 1 }, busca),
    pega(AR, { ...onde, current: 'us_aqi' }, busca),
  ]);
  const clima = previsao.status === 'fulfilled' ? lerPrevisao(previsao.value, ar.value) : null;
  if (!clima) { gravar(guarda, { local, t: meu?.t ?? 0, clima: meu?.clima ?? null, falhou: t }); return doCache(); }
  gravar(guarda, { local, t, clima });
  return { ...clima, fonte: 'real' };
}

// Cidade digitada -> até 5 opções. Lista vazia quando não acha, null quando o serviço não responde.
export async function buscaCidade(nome, { fetch: busca = globalThis.fetch?.bind(globalThis) } = {}) {
  const name = String(nome ?? '').trim().slice(0, 80); if (name.length < 2 || !busca) return [];
  try {
    const r = await pega(LUGARES, { name, count: 5, language: 'pt', format: 'json' }, busca);
    return (r.results ?? []).filter(c => num(c.latitude) !== null && num(c.longitude) !== null).map(c => ({ cidade: c.name, estado: c.admin1 ?? '', pais: c.country ?? '', lat: red(c.latitude), lon: red(c.longitude) }));
  } catch { return null; }
}
