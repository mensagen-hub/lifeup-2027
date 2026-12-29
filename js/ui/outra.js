
import { J, R, M, h, ic, grava, hoje, contexto, desfaz, alvoCtx, sinais, visto, petAtual, refaz } from './app.js';
import { troca, aviso, calmo } from './base.js';
import { dentro, palavra, chip, linha, marcar } from './pecas.js';
import { PRONTAS, avulsa, escrita, atalhoDa, foraDoPainel, painel } from '../jogo/atalhos.js';
import { naoHoje } from '../jogo/ciclo.js';
import { nomeDaMeta, nomeDoFeito } from '../jogo/modelos.js';
import { carregaTextos } from '../jogo/textos.js';
import { bicho } from './palco.js';
import { registro, notaMeta } from './registro.js';
import { alvoDe } from './cuidados.js';
import { escolhe } from './frases.js';
import { som } from './som.js';

const VISTA = 6;   

const QUIETA = ['Vale até o que ninguém viu.', 'Pequeno também conta.', 'Fez, anotou, acabou.', 'Ligar pra vó vale. Sempre valeu.', 'Se te fez bem, cabe aqui.'];
export async function outraAtividade(faz) {
  await carregaTextos().catch(() => {}); const dito = escolhe(QUIETA, J.s.visto.falas || []); visto({ falas: [...(J.s.visto.falas || []).filter(x => x !== dito), dito].slice(-20) }); let sug = null, tudo = false, aberta = null, jaFoi = false, indo = false; const cx = h('div'), evDe = id => J.s.eventos.find(e => e.id === `${hoje()}:${id}`);
  
  const fez = (alvo, b) => { if (indo) return; indo = true; b?.setAttribute('aria-pressed', 'true'); setTimeout(() => { j.fecha(); faz(alvo); }, b && !calmo() ? 280 : 0); };
  const guarda = l => { const c = { ...J.s, visto: { ...J.s.visto } }; M.marcarSugestoes(c, contexto(), l); grava(c, true); }, abre = id => () => { som('clique'); aberta = aberta === id ? null : id; pinta(); };
  
  const daMeta = () => new Set(R.missoesHoje(J.s, hoje()).filter(m => !m.feita && !['boleto', 'pendencia'].includes(m.meta.tag)).map(m => m.meta.tag).filter(Boolean));
  const outras = () => { som('clique'); const t = daMeta(), vistas = sug.map(x => x.id); let n; for (let i = 0; i < 12; i++) { n = M.trocar(contexto(), J.s, sug[0].id, vistas); if (!n || !t.has(n.tag)) break; vistas.push(n.id); n = null; } if (!n) return aviso('Acabaram as ideias deste horário.'); sug = [...sug.slice(1), n]; guarda(sug); pinta(); };

   
  const pref = h('span', 'Hoje eu também'), campo = h('textarea', { placeholder: 'liguei pra vó', maxLength: 60, rows: 1, 'aria-label': 'Hoje eu também: escreva o que você fez', enterKeyHint: 'done', autocomplete: 'off', 'data-foco': 'escreve' }), dica = h('span.nota', 'Qualquer coisa boa vale.'), anotar = h('button.botao.menor', { type: 'submit', hidden: true }, 'Anotar'), rotulo = h('label.tambem', pref, campo);
  const manda = () => { const a = escrita(campo.value); if (!a) return campo.focus(); if (evDe(a.id)) return aviso('Essa já está na conta de hoje.'); fez({ ...a, sinais: sinais() }); }, cresce = () => { const v = campo.value.trim(); anotar.hidden = !v; dica.textContent = v ? '' : 'Qualquer coisa boa vale.'; campo.style.height = 'auto'; campo.style.height = campo.scrollHeight + 'px'; };
  campo.addEventListener('input', cresce); campo.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); manda(); } }); const forma = h('form', { onsubmit: e => { e.preventDefault(); manda(); } }, rotulo, h('div.anota', dica, anotar));

  function pinta() {
    const ctx = contexto(), dia = hoje(), foco = document.activeElement?.dataset?.foco, fora = naoHoje(J.s, dia), ms = R.missoesHoje(J.s, dia).filter(m => !m.feita && !fora.includes(m.meta.id)), soltas = foraDoPainel(ms), metas = [...soltas, ...ms.filter(m => !soltas.includes(m))], sp = M.surpresa(ctx, J.s), feitas = J.s.eventos.filter(e => e.d === dia);
    if (!sug) { const t = daMeta(); sug = R.emFerias(J.s, dia) ? [] : M.sugestoes(ctx, J.s, 6).filter(m => !t.has(m.tag)).slice(0, 2); if (sug.length) guarda(sug); }
    const nome = m => nomeDaMeta(m.meta), cuidado = m => { const id = atalhoDa(m.meta); return id && painel(J.s, dia, R.missoesHoje(J.s, dia)).find(a => a.id === id); };
    const L = metas.map(m => linha(nome(m), { nota: notaMeta(m), abre: () => { som('clique'); registro(m, cuidado(m), alvo => fez(alvo)); }, at: { 'data-foco': 'n' + m.meta.id }, fim: marcar('Concluir: ' + nome(m), false, e => fez(alvoDe(m.meta), e.currentTarget), { 'data-foco': 'm' + m.meta.id }) }));
    const uma = (m, alvo, nota) => { const ev = evDe(m.id), sim = aberta === m.id; return linha(m.nome, { nota: sim && nota, abre: abre(m.id), at: { 'data-foco': 'n' + m.id, 'aria-expanded': String(sim) }, fim: marcar((ev ? 'Desfazer: ' : 'Concluir: ') + m.nome, ev, e => { if (ev) { desfaz(ev.id); pinta(); } else fez(alvo(), e.currentTarget); }, { 'data-foco': 'm' + m.id }) }); };
    const vale = a => { const ev = evDe(a.id), n = ev ? ev.xp : R.valorCtx(J.s, dia, avulsa(a)).xp; return n ? `${ev ? 'Valeu' : 'Vale'} ${n} XP` : ev ? 'Por você.' : 'Por você. O XP volta amanhã.'; };   
    const S = [...sug.map(m => uma(m, () => alvoCtx(m), m.frase)), ...PRONTAS.filter(a => evDe(a.id) || !daMeta().has(a.tag)).map(a => uma(a, () => avulsa(a), vale(a)))], nM = tudo ? L.length : Math.max(3, VISTA - 2), nS = tudo ? S.length : Math.max(2, VISTA - Math.min(L.length, nM));
    const bloco = (t, lado, l) => l.length > 0 && h('section', h('div.seclinha', h('h2.t2', t), lado), h('ul.lista', l.map(x => h('li', x)))), ideia = sp && !evDe(sp.id) && J.s.visto.naoSp !== dia + sp.id, pet = petAtual();
    troca(cx, bloco('Suas metas de hoje', null, L.slice(0, nM)),
      ideia ? h('section.ideia', { 'aria-label': 'Uma ideia só de hoje' }, h('div.balao.dela', h('span.nota', 'Uma ideia só de hoje'), h('p.t3', sp.nome), h('div.chips', chip('Fiz', () => fez(alvoCtx(sp)), '.agir', { 'data-foco': 'ideia' }), chip('Hoje não', () => { visto({ naoSp: dia + sp.id }); som('clique'); pinta(); }, '.leve'))), h('span.bicho', { 'aria-hidden': 'true' }, bicho(pet?.id || 'caramelo'))) : h('section.ideia.quieta', h('p.balao.dela', dito), h('span.bicho', { 'aria-hidden': 'true' }, bicho(pet?.id || 'caramelo'))),
      bloco('Coisas rápidas', sug.length > 0 && palavra([ic('trocar', 'p'), 'Trocar'], outras, { 'data-foco': 'outras' }), S.slice(0, nS)), (L.length > nM || S.length > nS) && h('div.no-centro', palavra('Mostrar mais', () => { som('clique'); tudo = true; pinta(); })),
      feitas.length > 0 && h('section', h('button.ja-foi', { 'aria-expanded': String(jaFoi), 'data-foco': 'jafoi', onclick: () => { som('clique'); jaFoi = !jaFoi; pinta(); } }, `Já fiz (${feitas.length})`, ic('baixo', 'p')), jaFoi && h('ul.lista', feitas.map(e => { const n = nomeDoFeito(e) || nomeDaMeta(J.s.metas.find(m => m.id === e.m)) || 'Atividade'; return h('li', linha(n, { fim: chip('Desfazer', () => { desfaz(e.id); pinta(); }, '.leve', { 'aria-label': `Desfazer: ${n}` }) })); }))));
    if (foco && foco !== 'escreve') cx.querySelector(`[data-foco="${CSS.escape(foco)}"]`)?.focus({ preventScroll: true });
  }
  
  const j = dentro({ titulo: 'Outra atividade', corpo: [forma, cx], aoFechar: refaz }); const w = pref.offsetWidth; if (w > rotulo.clientWidth * .54)   rotulo.classList.add('solta'); else campo.style.textIndent = w + 9 + 'px'; pinta(); cresce(); return j;
}
