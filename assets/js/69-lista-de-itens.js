import { escapeHtml, uid } from './10-helpers.js';
import { icon } from './icones.js';
import { gripHtml, makeSortable } from './56-arrastar-ordem.js';

/* ===================== NOTA EM FORMATO "LISTA" =====================
   Uma nota com kind === 'list' guarda:
     items:    [{ id, text, qty, done, sectionId }]  (sectionId null = fora de seção, mostrado primeiro, sem título)
     sections: [{ id, name }]
     hideDone: boolean (esconde os itens concluídos na tela)
   O campo body continua preenchido (texto simples gerado dos itens), para que busca, prévia, exportar
   e a conversão para nota de texto funcionem como nas demais notas. */

export const isList = (n) => !!n && n.kind === 'list';

export function listProgress(items){
  const list = items || [];
  const done = list.filter(i => i.done).length;
  return { done, total: list.length, pct: list.length ? Math.round(done / list.length * 100) : 0 };
}
export const listProgressLabel = (items) => { const p = listProgress(items); return p.done + ' de ' + p.total; };

/* itens agrupados na ordem da tela: fora de seção primeiro, depois cada seção */
export function groupItems(items, sections){
  const groups = [{ section: null, items: (items || []).filter(i => !i.sectionId || !(sections || []).some(s => s.id === i.sectionId)) }];
  (sections || []).forEach(s => groups.push({ section: s, items: (items || []).filter(i => i.sectionId === s.id) }));
  return groups;
}

/* prévia na lista lateral: os itens que faltam; tudo marcado vira "Tudo concluído" */
export function listPreview(note){
  const items = note.items || [];
  if(!items.length) return 'Lista vazia';
  const pend = items.filter(i => !i.done).map(i => i.text).filter(Boolean);
  return pend.length ? pend.join(' · ') : 'Tudo concluído';
}

/* texto simples (HTML) que acompanha a lista no campo body */
export function listToHtml(items, sections){
  const line = (i) => '<div>' + (i.done ? '☑ ' : '☐ ') + escapeHtml(i.text || '') + (i.qty ? ' (' + escapeHtml(i.qty) + ')' : '') + '</div>';
  return groupItems(items, sections).map(g => (g.section ? '<h3>' + escapeHtml(g.section.name || 'Seção') + '</h3>' : '') + g.items.map(line).join('')).join('');
}

/* Markdown da lista: "- [ ] item" / "- [x] item", seções como "## Nome" */
export function listToMarkdown(note){
  const out = [];
  groupItems(note.items, note.sections).forEach(g => {
    if(g.section) out.push('', '## ' + (g.section.name || 'Seção'));
    g.items.forEach(i => out.push('- [' + (i.done ? 'x' : ' ') + '] ' + (i.text || '') + (i.qty ? ' (' + i.qty + ')' : '')));
  });
  return out.join('\n').trim();
}

/* nota de texto -> itens: cada linha vira um item; títulos viram seções; marcadores (☐ ☑ [ ] [x] - •) são aproveitados */
export function htmlToList(html){
  const doc = new DOMParser().parseFromString('<body>' + (html || '') + '</body>', 'text/html');
  const lines = [];
  const walk = (el) => {
    el.childNodes.forEach(n => {
      if(n.nodeType === 3){ n.textContent.split('\n').forEach(t => lines.push({ t, h: false })); return; }
      if(n.nodeType !== 1) return;
      const tag = n.tagName;
      if(tag === 'BR') return;
      if(/^H[1-6]$/.test(tag)){ lines.push({ t: n.textContent, h: true }); return; }
      if(/^(UL|OL|DIV|P|BLOCKQUOTE)$/.test(tag) && n.querySelector('div,p,li,ul,ol')){ walk(n); return; }
      if(tag === 'LI' || tag === 'DIV' || tag === 'P'){
        n.innerHTML.split(/<br\s*\/?>/i).forEach(part => { const d = document.createElement('div'); d.innerHTML = part; lines.push({ t: d.textContent, h: false }); });
        return;
      }
      lines.push({ t: n.textContent, h: false });
    });
  };
  walk(doc.body);
  const items = [], sections = [];
  let sectionId = null;
  lines.forEach(({ t, h }) => {
    let text = (t || '').replace(/ /g, ' ').trim();
    if(!text) return;
    if(h){ const s = { id: uid('sec'), name: text }; sections.push(s); sectionId = s.id; return; }
    let done = false;
    const m = text.match(/^(?:[-*•]\s*)?(?:(☑|✓|✔|\[[xX]\])|(☐|\[\s?\]))\s*(.*)$/);
    if(m){ done = !!m[1]; text = m[3]; } else text = text.replace(/^[-*•]\s+/, '');
    if(text) items.push({ id: uid('it'), text, qty: '', done, sectionId });
  });
  return { items, sections };
}

/* itens sem texto e sem quantidade não são guardados */
export const cleanItems = (items) => (items || []).filter(i => (i.text || '').trim() || (i.qty || '').trim()).map(i => ({ id: i.id, text: (i.text || '').trim(), qty: (i.qty || '').trim(), done: !!i.done, sectionId: i.sectionId || null }));

/* Atualiza, sem redesenhar a tela, a etiqueta "n de m" da nota na lista lateral */
export function refreshListBadge(note){
  document.querySelectorAll('.notes-list-item[data-note-id="' + note.id + '"] .ck-prog').forEach(el => { el.textContent = listProgressLabel(note.items); });
}

/* ===================== EDITOR =====================
   state: { items, sections, hideDone } é alterado no lugar; onChange() é chamado a cada mudança (o chamador salva).
   Devolve { element, refresh } — refresh() redesenha tudo (depois de converter de texto para lista). */
export function buildListEditor(state, onChange){
  const root = document.createElement('div');
  root.className = 'ck-wrap';
  let focusId = null;       // item que deve receber o foco depois de redesenhar
  let focusSection = null;  // seção cujo nome recebe o foco

  const changed = () => { if(typeof onChange === 'function') onChange(); };
  const find = (id) => state.items.find(i => i.id === id);

  function itemHtml(i){
    return `<div class="ck-row${i.done ? ' done' : ''}" data-id="${i.id}">
      ${gripHtml('Arrastar para reordenar o item')}
      <button type="button" class="ck-box" role="checkbox" aria-checked="${i.done}" aria-label="Marcar item" data-act="toggle">${i.done ? icon('check') : ''}</button>
      <input type="text" class="ck-tx" value="${escapeHtml(i.text || '')}" placeholder="Item" aria-label="Texto do item" data-f="text" autocomplete="off">
      <input type="text" class="ck-qt" value="${escapeHtml(i.qty || '')}" placeholder="qtd" aria-label="Quantidade" data-f="qty" autocomplete="off" maxlength="14">
      <button type="button" class="ck-del" title="Excluir item" aria-label="Excluir item" data-act="del">${icon('x')}</button>
    </div>`;
  }

  function render(){
    const prog = listProgress(state.items);
    const groups = groupItems(state.items, state.sections);
    root.innerHTML = `
      <div class="ck-progress"><div class="ck-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${prog.pct}"><b style="width:${prog.pct}%"></b></div><span class="ck-count">${prog.done} de ${prog.total}${prog.total ? ' · ' + prog.pct + '%' : ''}</span></div>
      ${groups.map(g => {
        const secDone = listProgress(g.items);
        const visible = state.hideDone ? g.items.filter(i => !i.done) : g.items;
        return `<section class="ck-group" data-sec="${g.section ? g.section.id : ''}">
          ${g.section ? `<div class="ck-sec"><input type="text" class="ck-sec-name" value="${escapeHtml(g.section.name || '')}" placeholder="Nome da seção" aria-label="Nome da seção" data-sec-name="${g.section.id}" autocomplete="off"><i>${secDone.done} de ${secDone.total}</i><button type="button" class="ck-del" title="Excluir seção (os itens ficam na lista)" aria-label="Excluir seção" data-act="del-sec" data-sec-id="${g.section.id}">${icon('x')}</button></div>` : ''}
          <div class="ck-rows" data-grp="${g.section ? g.section.id : '_'}">${visible.map(itemHtml).join('')}</div>
          <div class="ck-add"><button type="button" class="ck-add-btn" data-act="add" data-sec-id="${g.section ? g.section.id : ''}">${icon('plus')}<span>Adicionar item</span></button></div>
        </section>`;
      }).join('')}
      <div class="ck-foot"><button type="button" class="ck-sec-btn" data-act="add-sec">${icon('plus')}<span>Nova seção</span></button></div>`;

    // um só conjunto de linhas: dá para arrastar o item de uma seção para outra
    makeSortable(root, { rowSel: '.ck-row', onReorder: (ids) => {
      const secOf = {};
      root.querySelectorAll('.ck-group').forEach(g => g.querySelectorAll('.ck-row').forEach(r => { secOf[r.dataset.id] = g.dataset.sec || null; }));
      const byId = new Map(state.items.map(i => [i.id, i]));
      const shown = new Set(ids);
      const next = [];
      [null, ...state.sections.map(s => s.id)].forEach(gid => {
        const visible = ids.filter(id => (secOf[id] || null) === gid).map(id => byId.get(id)).filter(Boolean);
        visible.forEach(i => { i.sectionId = gid; });
        const hidden = state.items.filter(i => !shown.has(i.id) && (i.sectionId || null) === gid);
        next.push(...visible, ...hidden);
      });
      state.items.forEach(i => { if(!next.includes(i)) next.push(i); });
      state.items = next; changed(); render();
    } });

    if(focusId){ const el = root.querySelector(`.ck-row[data-id="${focusId}"] .ck-tx`); if(el){ el.focus(); const n = el.value.length; el.setSelectionRange(n, n); } focusId = null; }
    if(focusSection){ const el = root.querySelector(`[data-sec-name="${focusSection}"]`); if(el) el.focus(); focusSection = null; }
  }

  function addItem(sectionId, afterId){
    const it = { id: uid('it'), text: '', qty: '', done: false, sectionId: sectionId || null };
    let idx = afterId ? state.items.findIndex(i => i.id === afterId) : -1;
    if(idx >= 0) state.items.splice(idx + 1, 0, it);
    else {
      // fim da lista do grupo: logo depois do último item da mesma seção
      let last = -1; state.items.forEach((x, k) => { if((x.sectionId || null) === (sectionId || null)) last = k; });
      if(last >= 0) state.items.splice(last + 1, 0, it); else state.items.push(it);
    }
    focusId = it.id; changed(); render();
  }

  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]');
    if(!b) return;
    const row = b.closest('.ck-row');
    const act = b.dataset.act;
    if(act === 'toggle'){ const it = find(row.dataset.id); if(it){ it.done = !it.done; changed(); render(); } }
    else if(act === 'del'){ state.items = state.items.filter(i => i.id !== row.dataset.id); changed(); render(); }
    else if(act === 'add'){ addItem(b.dataset.secId || null); }
    else if(act === 'add-sec'){ const s = { id: uid('sec'), name: '' }; state.sections.push(s); focusSection = s.id; changed(); render(); }
    else if(act === 'del-sec'){ const sid = b.dataset.secId; state.items.forEach(i => { if(i.sectionId === sid) i.sectionId = null; }); state.sections = state.sections.filter(s => s.id !== sid); changed(); render(); }
  });

  root.addEventListener('input', (e) => {
    const inp = e.target;
    if(inp.dataset.f){ const it = find(inp.closest('.ck-row').dataset.id); if(it){ it[inp.dataset.f] = inp.value; changed(); } }
    else if(inp.dataset.secName){ const s = state.sections.find(x => x.id === inp.dataset.secName); if(s){ s.name = inp.value; changed(); } }
  });

  root.addEventListener('keydown', (e) => {
    const inp = e.target;
    if(inp.classList.contains('ck-tx')){
      const row = inp.closest('.ck-row'); const it = find(row.dataset.id); if(!it) return;
      if(e.key === 'Enter'){ e.preventDefault(); if(!inp.value.trim()) return; addItem(it.sectionId, it.id); }
      else if(e.key === 'Backspace' && inp.value === ''){
        e.preventDefault();
        const rows = Array.from(root.querySelectorAll('.ck-row')); const k = rows.indexOf(row);
        const prev = rows[k - 1] || rows[k + 1];
        state.items = state.items.filter(i => i.id !== it.id);
        focusId = prev ? prev.dataset.id : null; changed(); render();
      }
      else if(e.key === 'ArrowDown' || e.key === 'ArrowUp'){
        const rows = Array.from(root.querySelectorAll('.ck-row')); const nx = rows[rows.indexOf(row) + (e.key === 'ArrowDown' ? 1 : -1)];
        if(nx){ e.preventDefault(); nx.querySelector('.ck-tx').focus(); }
      }
    } else if(inp.classList.contains('ck-sec-name') && e.key === 'Enter'){ e.preventDefault(); inp.blur(); }
    else if(inp.classList.contains('ck-qt') && e.key === 'Enter'){ e.preventDefault(); inp.closest('.ck-row').querySelector('.ck-tx').focus(); }
  });

  render();
  return { element: root, refresh: render, addFirstIfEmpty(){ if(!state.items.length) addItem(null); } };
}
