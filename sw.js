// Abre sem internet. Cada versão do jogo fica inteira em um cofre próprio: nunca mistura arquivos de versões diferentes.
const BASE = 'lifeup-', LISTA = new URL('arquivos.json', self.registration.scope).href, META = 'lifeup-meta';
const versao = async () => (await (await caches.open(META)).match('versao'))?.text();
async function guarda() {
  const r = await fetch(LISTA, { cache: 'no-store' }); if (!r.ok) throw Error('lista'); const { versao: v, arquivos } = await r.json(); if (await versao() === v) return false;
  const c = await caches.open(BASE + v); await Promise.all(arquivos.map(async a => { const u = new URL(a, self.registration.scope).href, q = await fetch(u, { cache: 'no-cache' }); if (!q.ok) throw Error(a); await c.put(u, q); }));
  await (await caches.open(META)).put('proxima', new Response(v)); return true;
}
// a versão baixada só entra quando o jogo é aberto de novo
async function assume() { const m = await caches.open(META), p = await (await m.match('proxima'))?.text(); if (!p) return; await m.put('versao', new Response(p)); await m.delete('proxima'); for (const k of await caches.keys()) if (k.startsWith(BASE) && k !== META && k !== BASE + p) await caches.delete(k); }
self.addEventListener('install', e => e.waitUntil(guarda().then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(assume().then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'confere') e.waitUntil(guarda().then(n => n && e.source?.postMessage('nova')).catch(() => {})); if (e.data === 'troca') e.waitUntil(assume().then(() => e.source?.postMessage('pronta'))); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope) || u.href === LISTA || u.href.startsWith(self.registration.scope + 'painel/')) return;
  e.respondWith((async () => { const nav = e.request.mode === 'navigate'; if (nav) { const abertas = await self.clients.matchAll({ type: 'window' }); if (abertas.length <= 1) await assume().catch(() => {}); }
    const v = await versao(), c = v && await caches.open(BASE + v), k = nav ? self.registration.scope : u.origin + u.pathname; return (c && await c.match(k)) || fetch(e.request); })());
});
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window' }).then(l => l[0] ? l[0].focus() : self.clients.openWindow('./?aviso'))); });
