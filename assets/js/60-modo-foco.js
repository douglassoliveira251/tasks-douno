import { G } from './globais.js';
import { markDirty } from './08-persistencia.js';
import { escapeHtml, fmtDate, todayStr, completeRecurring, catById } from './10-helpers.js';
import { openNewTaskPanel } from './16-painel-lateral-de-tarefa.js';
import { addDaysStr, eventsOnDate } from './25-calendario.js';
import { projectById } from './31-projetos.js';
import { showToast } from './42-nuvem-persistencia.js';
import { isMobileViewport } from './01-estado.js';
import { render } from './48-render-principal.js';
import { NOTAS_UI } from './estado-ui.js';
import { isList, listProgress } from './69-lista-de-itens.js';

/* ===================== MODO FOCO (só no celular) =====================
   Um botão no topo liga/desliga. Ligado, o app mostra só o dia de hoje: a tarefa de agora em destaque (ou a reunião que
   está chegando), as próximas embaixo e o progresso do dia. No celular o app SEMPRE abre no Foco (é a tela principal); o botão desliga
   só até fechar o app. Não vai para a nuvem: no computador o app continua normal. */
const KEY = 'dounoFoco';
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const DIAS = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
const PRIO_LABEL = { critica: 'Crítica', alta: 'Alta', media: 'Média', baixa: 'Baixa' };
const PRIO_W = { critica: 0, alta: 1, media: 2, baixa: 3 };
const MEETING_AHEAD_MIN = 30; // a reunião toma o lugar do cartão faltando tanto tempo

G.focoMode = !window.__semFoco; // abre sempre no Foco (os testes automáticos desligam com window.__semFoco)
const FOCO = { skipped: [], ack: new Set(), sheet: false, tab: 'hoje' }; // tab: 'hoje' | 'fav'

/* enquanto uma tarefa ou nota está aberta (aberta pelo Foco ou não) o Foco sai da frente; ao fechar, volta sozinho */
const detailOpen = () => !!(G.activeTaskId || G.creatingNewTask || G.activeNoteId || NOTAS_UI.creatingNewNote);
export const focoActive = () => !!(isMobileViewport() && G.focoMode && !detailOpen());
export function setFoco(on){
  G.focoMode = !!on;
  try{ localStorage.setItem(KEY, on ? '1' : '0'); }catch(e){}
  FOCO.sheet = false;
  render();
}

const inSpace = (x) => !G.activeCategoryFilter || x.categoryId === G.activeCategoryFilter;
const toMin = (hhmm) => { const m = /^(\d{1,2}):(\d{2})/.exec(hhmm || ''); return m ? Number(m[1]) * 60 + Number(m[2]) : null; };
const prioOf = (t) => t.priority || 'media';

/* tipo da linha no Foco: atrasada (prazo passou), hoje (prazo hoje) ou retomar ("Retomar em" chegou; sem prazo para hoje) */
function kindOf(t, today){
  if(t.dueDate && t.dueDate < today) return 'late';
  if(t.dueDate && t.dueDate === today) return 'today';
  return 'resume';
}

/* tarefas com prazo até hoje, ou com a data de retomar até hoje, na ordem em que devem ser feitas */
function poolOf(today){
  const list = G.state.tasks.filter(t => !t.done && inSpace(t) && ((t.dueDate && t.dueDate <= today) || (t.followUpDate && t.followUpDate <= today)));
  const rank = { late: 0, today: 1, resume: 2 };
  list.sort((a, b) => {
    const ka = kindOf(a, today), kb = kindOf(b, today);
    if(ka !== kb) return rank[ka] - rank[kb];
    if(ka === 'late' && a.dueDate !== b.dueDate) return a.dueDate < b.dueDate ? -1 : 1;
    if(ka === 'resume' && (a.followUpDate || '') !== (b.followUpDate || '')) return (a.followUpDate || '') < (b.followUpDate || '') ? -1 : 1;
    if(ka === 'today'){ const at = a.dueTime || '99:99', bt = b.dueTime || '99:99'; if(at !== bt) return at < bt ? -1 : 1; }
    const pw = (PRIO_W[prioOf(a)] ?? 2) - (PRIO_W[prioOf(b)] ?? 2);
    if(pw) return pw;
    return (a.createdAt || 0) - (b.createdAt || 0);
  });
  // "Pular" manda para o fim da fila (só nesta sessão)
  const sk = FOCO.skipped.filter(id => list.some(t => t.id === id));
  if(sk.length >= list.length) FOCO.skipped = [];
  else FOCO.skipped = sk;
  return list.filter(t => !FOCO.skipped.includes(t.id)).concat(FOCO.skipped.map(id => list.find(t => t.id === id)));
}

/* reunião de hoje que começa em até 30 min (ou já está em andamento) e ainda não foi dispensada */
function meetingNow(today){
  const now = new Date(); const nowMin = now.getHours() * 60 + now.getMinutes();
  const evs = eventsOnDate(G.state.events.filter(inSpace), today).filter(ev => !ev.allDay && ev.startTime);
  for(const ev of evs){
    const s = toMin(ev.startTime); if(s == null) continue;
    let e = toMin(ev.endTime); if(e == null || e <= s) e = s + 60;
    if(nowMin >= s - MEETING_AHEAD_MIN && nowMin < e && !FOCO.ack.has(ev.id + today)) return { ev, s, e, nowMin };
  }
  return null;
}

function doneToday(t, today){
  if(!t.done || !t.completedAt) return false;
  const d = new Date(t.completedAt);
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') === today;
}

/* mesma regra do círculo da lista: conclui, e as recorrentes geram a próxima */
function complete(t){
  const prevStatus = t.status;
  t.done = true; t.status = 'concluida'; t.completedAt = Date.now(); t.pinned = false;
  if(t.recurrence && t.recurrence !== 'none'){
    const next = completeRecurring(t, prevStatus);
    if(next) G.state.tasks = G.state.tasks.filter(x => x.id !== t.id);
  }
  markDirty();
}
function postpone(t, dateStr){
  t.dueDate = dateStr;
  if(t.followUpDate && t.followUpDate < dateStr) t.followUpDate = dateStr;
  markDirty();
  showToast('Adiada para ' + fmtDate(dateStr) + '.');
}
const nextMonday = (today) => { const d = new Date(today + 'T00:00:00'); const add = ((8 - d.getDay()) % 7) || 7; return addDaysStr(today, add); };

const ring = (pct, size, inner, label, color) => `<div class="fc-ring" style="--p:${pct}%; width:${size}px; height:${size}px; ${color ? `--c:${color};` : ''}"><div style="width:${inner}px; height:${inner}px;">${label}</div></div>`;

function whenText(t, today){
  const proj = t.projectId ? projectById(t.projectId) : null;
  let when;
  const k = kindOf(t, today);
  if(k === 'late'){ when = 'Venceu ' + (t.dueDate === addDaysStr(today, -1) ? 'ontem' : fmtDate(t.dueDate)); }
  else if(k === 'today') when = 'Vence hoje' + (t.dueTime ? ' · ' + t.dueTime : '');
  else when = 'Retomar ' + (t.followUpDate < today ? 'desde ' + fmtDate(t.followUpDate) : 'hoje') + (t.dueDate ? ' · prazo ' + fmtDate(t.dueDate) : '');
  return [when, proj ? proj.name : ''].filter(Boolean).join(' · ');
}

/* ---- Favoritos: tarefas e notas com a estrela, a um toque ---- */
const favTasks = () => G.state.tasks.filter(t => t.pinned && !t.done && inSpace(t)).sort((a, b) => (b.pinnedAt || 0) - (a.pinnedAt || 0));
const favNotes = () => G.state.notes.filter(n => n.pinned && !n.archived && inSpace(n)).sort((a, b) => (b.pinnedAt || 0) - (a.pinnedAt || 0));
const textOf = (h) => { const d = document.createElement('div'); d.innerHTML = h || ''; return (d.textContent || '').replace(/\s+/g, ' ').trim(); };
const FIC = {
  task: '<svg viewBox="0 0 256 256" fill="currentColor"><path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>',
  note: '<svg viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Zm-32-80a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,136Zm0,32a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,168Z"/></svg>',
  list: '<svg viewBox="0 0 256 256" fill="currentColor"><path d="M80,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H88A8,8,0,0,1,80,64Zm136,56H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,64H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16ZM44,52A12,12,0,1,0,56,64,12,12,0,0,0,44,52Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,116Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,180Z"/></svg>',
  star: '<svg viewBox="0 0 256 256" fill="currentColor"><path d="M234.5,114.38l-45.1,39.36,13.51,58.6a16,16,0,0,1-23.84,17.34l-51.11-31-51,31a16,16,0,0,1-23.84-17.34L66.61,153.8,21.5,114.38a16,16,0,0,1,9.11-28.06l59.46-5.15,23.21-55.36a15.95,15.95,0,0,1,29.44,0h0L166,81.17l59.44,5.15a16,16,0,0,1,9.11,28.06Z"/></svg>',
  target: '<svg viewBox="0 0 256 256" fill="currentColor"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm0-144a56,56,0,1,0,56,56A56.06,56.06,0,0,0,128,72Zm0,96a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z"/></svg>',
  grid: '<svg viewBox="0 0 256 256" fill="currentColor"><path d="M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48ZM104,136H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48Z"/></svg>'
};

function favTaskSub(t, today){
  const bits = [];
  if(t.priority === 'alta' || t.priority === 'critica') bits.push(PRIO_LABEL[t.priority]);
  if(t.dueDate){
    if(t.dueDate < today) bits.push('venceu ' + fmtDate(t.dueDate));
    else if(t.dueDate === today) bits.push('vence hoje' + (t.dueTime ? ' · ' + t.dueTime : ''));
    else bits.push('vence ' + fmtDate(t.dueDate));
  } else bits.push('sem data');
  return bits.join(' · ');
}

function favHtml(today){
  const tasks = favTasks(), notes = favNotes();
  if(!tasks.length && !notes.length){
    return `<div class="fc-cen"><div class="fc-sun fc-star-big">${FIC.star}</div><div class="fc-big">Nenhum favorito ainda</div><div class="fc-mm">Marque a estrela numa tarefa ou nota e ela aparece aqui, a um toque.</div></div>`;
  }
  const cards = [
    ...tasks.map(t => ({ at: t.pinnedAt || 0, html: `<button type="button" class="fc-fcard" data-open="${t.id}"><span class="fc-ftop">${FIC.task}Tarefa<i>${FIC.star}</i></span><b>${escapeHtml(t.title || 'Sem título')}</b><span class="fc-mm">${escapeHtml(favTaskSub(t, today))}</span></button>` })),
    ...notes.map(n => {
      const nb = (G.state.notebooks || []).find(x => x.id === n.notebookId);
      const list = isList(n);
      let body;
      if(list){ const pr = listProgress(n.items); body = `<span class="fc-fprog"><i style="width:${pr.pct}%"></i></span><span class="fc-mm">${pr.done} de ${pr.total} concluídos</span>`; }
      else { const tx = textOf(n.body); body = tx ? `<span class="fc-mm fc-fprev">${escapeHtml(tx.slice(0, 120))}</span>` : ''; }
      return { at: n.pinnedAt || 0, wide: !list, html: `<button type="button" class="fc-fcard${list ? '' : ' wide'}" data-open-note="${n.id}"><span class="fc-ftop">${list ? FIC.list : FIC.note}${list ? 'Lista' : 'Nota'}${nb ? ' · ' + escapeHtml(nb.name) : ''}<i>${FIC.star}</i></span><b>${escapeHtml(n.title || 'Sem título')}</b>${body}</button>` };
    })
  ].sort((a, b) => b.at - a.at);
  return `<div class="fc-fgrid">${cards.map(c => c.html).join('')}</div>`;
}

function tabsHtml(queueN){
  const fav = favTasks().length + favNotes().length;
  return `<div class="fc-tabs" role="tablist"><button type="button" role="tab" data-tab="hoje" class="${FOCO.tab === 'hoje' ? 'on' : ''}" aria-selected="${FOCO.tab === 'hoje'}">Hoje<span>${queueN}</span></button><button type="button" role="tab" data-tab="fav" class="${FOCO.tab === 'fav' ? 'on' : ''}" aria-selected="${FOCO.tab === 'fav'}"><i class="fc-tstar">${FIC.star}</i>Favoritos<span>${fav}</span></button></div>`;
}
const switchHtml = () => `<div class="fc-switch"><div class="fc-switch-in" role="group" aria-label="Modo"><button type="button" class="on" aria-pressed="true">${FIC.target}Foco</button><button type="button" id="fcFull" aria-pressed="false">${FIC.grid}Modo completo</button></div></div>`;

function hojeHtml(today){
  const d = new Date(today + 'T00:00:00');
  const dateTxt = DIAS[d.getDay()] + ', ' + d.getDate() + ' de ' + MESES[d.getMonth()];
  const tasks = G.state.tasks.filter(inSpace);
  const queue = poolOf(today);
  const feitas = tasks.filter(t => doneToday(t, today)).length;
  const abertasHoje = tasks.filter(t => !t.done && t.dueDate === today).length;
  const totalHoje = abertasHoje + feitas;
  const pct = totalHoje ? Math.round(feitas / totalHoje * 100) : 0;
  const meet = meetingNow(today);
  const foot = totalHoje ? `<div class="fc-foot fc-foot-top">${ring(pct, 44, 34, feitas + '/' + totalHoje)}<span>${feitas} de ${totalHoje} feitas hoje</span></div>` : '';

  if(!queue.length && !meet){
    if(feitas > 0){
      return `<div class="fc-cen"><div id="fcRing">${ring(100, 120, 94, feitas + '/' + feitas, 'var(--success, #1f9d62)')}</div>
        <div class="fc-big">Tudo feito por hoje</div><div class="fc-mm">${feitas} ${feitas === 1 ? 'tarefa concluída' : 'tarefas concluídas'}. Bom descanso.</div>
        <button type="button" class="fc-btn fc-gho" id="fcExit" style="width:100%">Abrir modo completo</button></div>`;
    }
    const next = tasks.filter(t => !t.done && t.dueDate && t.dueDate > today).sort((a, b) => (a.dueDate + (a.dueTime || '')).localeCompare(b.dueDate + (b.dueTime || '')))[0];
    return `<div class="fc-cen"><div class="fc-sun">☀</div><div class="fc-big">Nada para hoje</div><div class="fc-mm">Você não tem tarefas atrasadas, com prazo hoje ou para retomar hoje.</div>
      ${next ? `<button type="button" class="fc-card fc-next" data-open="${next.id}"><span class="fc-mm">Próxima tarefa com data</span><b>${escapeHtml(next.title || 'Sem título')}</b><span class="fc-mm">${fmtDate(next.dueDate)}${next.dueTime ? ' · ' + next.dueTime : ''}</span></button>` : ''}
      <button type="button" class="fc-btn fc-pri" id="fcNew" style="width:100%">+ Nova tarefa para hoje</button></div>`;
  }

  let card;
  let rest = queue;
  if(meet){
    const { ev, s, nowMin } = meet;
    const lab = nowMin < s ? 'Começa em ' + (s - nowMin) + ' min' : 'Em andamento' + (ev.endTime ? ' · termina às ' + ev.endTime : '');
    const cat = catById(ev.categoryId);
    card = `<div class="fc-card fc-main fc-meet"><div class="fc-tags"><span class="fc-warn">⏰ ${escapeHtml(lab)}</span></div>
      <div class="fc-title">${escapeHtml(ev.title || 'Sem título')}</div>
      <div class="fc-mm fc-meta">${escapeHtml(ev.startTime)}${ev.endTime ? ' – ' + escapeHtml(ev.endTime) : ''}${cat ? ' · ' + escapeHtml(cat.name) : ''}${ev.location ? ' · ' + escapeHtml(ev.location) : ''}</div>
      <div class="fc-acts"><button type="button" class="fc-btn fc-pri" id="fcAck" style="flex:1">Entendi</button><button type="button" class="fc-btn fc-gho" id="fcAgenda" style="width:132px; white-space:nowrap">Abrir agenda</button></div></div>`;
  } else {
    const t = queue[0]; rest = queue.slice(1);
    const kd = kindOf(t, today), pr = prioOf(t);
    const rv = kd === 'resume' && t.followUpDate < today ? 'Retomada vencida' : 'Retomar hoje';
    const late = kd === 'late' || rv === 'Retomada vencida';
    const cat = catById(t.categoryId);
    card = `<div class="fc-card fc-main"><div class="fc-tags"><span class="fc-tag${late ? ' late' : ''}">${kd === 'late' ? 'Atrasada' : (kd === 'today' ? 'Hoje' : rv)}${pr === 'alta' || pr === 'critica' ? ' · ' + PRIO_LABEL[pr] : ''}</span>${cat ? `<span class="fc-tag">${escapeHtml(cat.name)}</span>` : ''}</div>
      <button type="button" class="fc-title fc-link" data-open="${t.id}">${escapeHtml(t.title || 'Sem título')}</button>
      <div class="fc-mm fc-meta">${escapeHtml(whenText(t, today))}</div>
      <div class="fc-acts"><button type="button" class="fc-btn fc-pri" id="fcDone" style="flex:1">✓ Concluir</button><button type="button" class="fc-btn fc-gho" id="fcLater" style="width:96px">Adiar</button></div></div>
      ${queue.length > 1 ? '<button type="button" class="fc-skip" id="fcSkip">Pular para a próxima</button>' : ''}`;
  }
  const list = rest.slice(0, 6).map(t => `<div class="fc-li"><button type="button" class="fc-chk" data-done="${t.id}" aria-label="Concluir ${escapeHtml(t.title || 'tarefa')}"></button><button type="button" class="fc-lt" data-open="${t.id}"><b>${escapeHtml(t.title || 'Sem título')}</b><span class="${kindOf(t, today) === 'late' || (kindOf(t, today) === 'resume' && t.followUpDate < today) ? 'late' : ''}">${kindOf(t, today) === 'late' ? 'Atrasada' : (kindOf(t, today) === 'resume' ? (t.followUpDate < today ? 'Retomada vencida' : 'Retomar') : (t.dueTime ? 'Hoje · ' + t.dueTime : 'Hoje'))}</span></button></div>`).join('');
  return `<div class="fc-date">${escapeHtml(dateTxt)}</div><div class="fc-h">Agora</div>${foot}${card}
    ${rest.length ? `<div class="fc-sec">Depois · ${rest.length}</div>${list}${rest.length > 6 ? `<div class="fc-mm fc-more">e mais ${rest.length - 6}</div>` : ''}` : ''}`;
}

function sheetHtml(today){
  return `<div class="fc-sheet-bg" id="fcSheetBg"><div class="fc-sheet" role="dialog" aria-label="Adiar tarefa">
    <div class="fc-sheet-t">Adiar para quando?</div>
    <button type="button" class="fc-opt" data-to="${addDaysStr(today, 1)}">Amanhã<small>${fmtDate(addDaysStr(today, 1))}</small></button>
    <button type="button" class="fc-opt" data-to="${nextMonday(today)}">Próxima semana<small>${fmtDate(nextMonday(today))}</small></button>
    <label class="fc-opt fc-datep">Escolher data<input type="date" id="fcDate" min="${addDaysStr(today, 1)}"></label>
    <button type="button" class="fc-btn fc-gho" id="fcSheetX" style="width:100%; margin-top:6px">Cancelar</button></div></div>`;
}

function html(today){
  const queueN = poolOf(today).length + (meetingNow(today) ? 1 : 0);
  const body = FOCO.tab === 'fav' ? favHtml(today) : hojeHtml(today);
  const d = new Date(today + 'T00:00:00');
  return (FOCO.tab === 'fav' ? `<div class="fc-date">${escapeHtml(DIAS[d.getDay()] + ', ' + d.getDate() + ' de ' + MESES[d.getMonth()])}</div>` : '') + tabsHtml(queueN) + body;
}

const FOCO_X_ICON = '<path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/>';
let timer = null;
export function renderFoco(){
  const view = document.getElementById('focoView');
  if(!view) return;
  const btn = document.getElementById('focoBtn'); // fora do Foco vira a bolinha que volta ao Foco
  if(btn){
    btn.classList.toggle('on', !!G.focoMode); btn.setAttribute('aria-pressed', G.focoMode ? 'true' : 'false');
    btn.classList.toggle('foco-away', detailOpen());
    btn.title = 'Voltar ao Modo Foco'; btn.setAttribute('aria-label', 'Voltar ao Modo Foco');
    if(!btn.dataset.bound){ btn.dataset.bound = '1'; btn.onclick = () => setFoco(!G.focoMode); }
  }
  const on = focoActive();
  document.body.classList.toggle('foco-on', on);
  if(timer){ clearInterval(timer); timer = null; }
  if(!on){ view.style.display = 'none'; return; }
  document.querySelectorAll('.main > .view').forEach(v => { if(v !== view) v.style.display = 'none'; });
  view.style.display = 'block';
  const today = todayStr();
  view.innerHTML = '<div class="fc">' + html(today) + (FOCO.sheet ? sheetHtml(today) : '') + '</div>' + switchHtml();
  const $ = (s) => view.querySelector(s);
  const first = poolOf(today)[0];
  const openTask = (id) => { G.currentView = 'tasks'; G.activeTaskId = id; G.creatingNewTask = false; render(); window.scrollTo(0, 0); };
  const openNote = (id) => { G.currentView = 'notes'; G.activeNoteId = id; NOTAS_UI.creatingNewNote = false; render(); window.scrollTo(0, 0); };
  view.querySelectorAll('[data-open-note]').forEach(b => { b.onclick = () => openNote(b.dataset.openNote); });
  view.querySelectorAll('[data-tab]').forEach(b => { b.onclick = () => { FOCO.tab = b.dataset.tab; renderFoco(); window.scrollTo(0, 0); }; });
  const full = $('#fcFull'); if(full) full.onclick = () => setFoco(false);
  view.querySelectorAll('[data-open]').forEach(b => { b.onclick = () => openTask(b.dataset.open); });
  view.querySelectorAll('[data-done]').forEach(b => { b.onclick = () => { const t = G.state.tasks.find(x => x.id === b.dataset.done); if(t) complete(t); }; });
  const done = $('#fcDone'); if(done) done.onclick = () => { if(first) complete(first); };
  const later = $('#fcLater'); if(later) later.onclick = () => { FOCO.sheet = true; renderFoco(); };
  const skip = $('#fcSkip'); if(skip) skip.onclick = () => { if(first){ FOCO.skipped.push(first.id); renderFoco(); } };
  const ack = $('#fcAck'); if(ack) ack.onclick = () => { const m = meetingNow(today); if(m) FOCO.ack.add(m.ev.id + today); renderFoco(); };
  const ag = $('#fcAgenda'); if(ag) ag.onclick = () => { G.focoMode = false; try{ localStorage.setItem(KEY, '0'); }catch(e){} G.calendarFocusDate = today; G.calendarView = 'day'; G.currentView = 'calendar'; render(); };
  const ex = $('#fcExit'); if(ex) ex.onclick = () => setFoco(false);
  const nw = $('#fcNew'); if(nw) nw.onclick = () => { G.currentView = 'tasks'; openNewTaskPanel({ dueDate: today }); };
  if(FOCO.sheet){
    const close = () => { FOCO.sheet = false; renderFoco(); };
    $('#fcSheetX').onclick = close;
    $('#fcSheetBg').onclick = (e) => { if(e.target.id === 'fcSheetBg') close(); };
    view.querySelectorAll('.fc-opt[data-to]').forEach(b => { b.onclick = () => { FOCO.sheet = false; if(first) postpone(first, b.dataset.to); else renderFoco(); }; });
    $('#fcDate').onchange = (e) => { const v = e.target.value; if(v && v > today){ FOCO.sheet = false; if(first) postpone(first, v); } };
  }
  // a reunião aparece/some com o passar do tempo: reavalia a cada 30 s sem refazer o app inteiro
  timer = setInterval(() => { if(focoActive() && !FOCO.sheet) renderFoco(); }, 30000);
}
