

export const VENDA = false || !!globalThis.location && /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && new URLSearchParams(location.search).get('venda') === '1';
