// Chave única do que custa dinheiro de verdade: pacotes, clube, passe, PLAYER ZERO e apoio. Desligada, nada disso aparece; quem já tem continua usando.
// Moeda ganha jogando não tem nada a ver com isto. O teste liga com ?venda=1, que só vale em localhost.
export const VENDA = false || !!globalThis.location && /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && new URLSearchParams(location.search).get('venda') === '1';
