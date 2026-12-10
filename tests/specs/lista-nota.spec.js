import { test, expect } from '@playwright/test';
import { gotoApp } from './helpers.js';

/* Nota em formato Lista: criada pelo botão "Nova" (Nova nota | Nova lista), itens marcáveis, seções, progresso e conversão. */
test.describe('Notas — formato Lista', () => {
  test.beforeEach(async ({ page }) => { await gotoApp(page, { view: 'notes' }); });

  async function novaLista(page){
    await page.locator('#newBtn').click();
    await page.locator('#taskMenuPortal [data-kind="list"]').click();
    await expect(page.locator('.note-composer-inline[data-kind="list"]')).toBeVisible();
  }

  test('o botão Nova abre as opções Nova nota e Nova lista; Lista abre o editor de itens', async ({ page }) => {
    await expect(page.locator('#newBtnLabel')).toHaveText('Nova');
    await expect(page.locator('#newBtnSplit')).toBeHidden();
    await page.locator('#newBtn').click();
    await expect(page.locator('#taskMenuPortal [data-kind="text"]')).toBeVisible();
    await expect(page.locator('#taskMenuPortal [data-kind="list"]')).toBeVisible();
    await page.locator('#taskMenuPortal [data-kind="list"]').click();
    await expect(page.locator('.ck-wrap')).toBeVisible();
    await expect(page.locator('.ck-row')).toHaveCount(1); // já nasce com o primeiro item para digitar
    await expect(page.locator('.note-body-input')).toBeHidden();
  });

  test('itens: Enter cria o próximo, marcar atualiza o progresso e tudo é salvo na nota', async ({ page }) => {
    await novaLista(page);
    await page.locator('.note-title').fill('Compras do mês');
    await page.locator('.ck-row .ck-tx').first().fill('Arroz');
    await page.locator('.ck-row .ck-tx').first().press('Enter');
    await page.locator('.ck-row .ck-tx').nth(1).fill('Feijão');
    await page.locator('.ck-row .ck-tx').nth(1).press('Enter');
    await page.locator('.ck-row .ck-tx').nth(2).fill('Café');
    await page.locator('.ck-row .ck-box').first().click();
    await expect(page.locator('.ck-count')).toHaveText(/1 de 3/);
    await expect(page.locator('.ck-row.done')).toHaveCount(1);
    await page.waitForTimeout(1000);
    const n = await page.evaluate(() => state.notes[0]);
    expect(n.kind).toBe('list');
    expect(n.items.map(i => i.text)).toEqual(['Arroz', 'Feijão', 'Café']);
    expect(n.items.map(i => i.done)).toEqual([true, false, false]);
    expect(n.body).toContain('Arroz');            // busca/prévia/exportar usam o texto gerado
    await page.locator('#nbAllRow').click();
    await expect(page.locator('.notes-list-item .ck-prog').first()).toHaveText('1 de 3');
    await expect(page.locator('.notes-list-item .nli-kind').first()).toBeVisible();
    // toda nota da lista tem o ícone do seu tipo (nota de texto ou lista)
    await page.evaluate(() => { const cat = state.categories[0].id; state.notes.push({ id: 'tx', kind: 'text', title: 'Texto', body: '<div>abc</div>', notebookId: state.notes[0].notebookId, categoryId: cat, createdAt: 1, updatedAt: 1, archived: false, pinned: false, tagIds: [], attachments: [] }); render(); });
    await expect(page.locator('.notes-list-item .nli-kind')).toHaveCount(2);
    await expect(page.locator('.notes-list-item[data-note-id="tx"] .nli-kind')).toHaveAttribute('title', 'Nota');
  });

  test('seções agrupam itens; Desmarcar tudo e Ocultar concluídos', async ({ page }) => {
    await novaLista(page);
    await page.locator('.note-title').fill('Mercado');
    await page.locator('.ck-row .ck-tx').first().fill('Pão');
    await page.getByRole('button', { name: 'Nova seção' }).click();
    await page.locator('.ck-sec-name').first().fill('Limpeza');
    await page.locator('.ck-group').nth(1).getByRole('button', { name: 'Adicionar item' }).click();
    await page.locator('.ck-group').nth(1).locator('.ck-tx').first().fill('Detergente');
    await page.locator('.ck-box').first().click();
    await page.locator('.ck-box').nth(1).click();
    await expect(page.locator('.ck-count')).toHaveText(/2 de 2/);
    await expect(page.locator('.ck-sec i').first()).toHaveText('1 de 1');
    await page.locator('#ckHideDone').click();
    await expect(page.locator('.ck-row')).toHaveCount(0);
    await page.locator('#ckHideDone').click();
    await page.locator('#ckUncheckAll').click();
    await expect(page.locator('.ck-row.done')).toHaveCount(0);
    await expect(page.locator('.ck-count')).toHaveText(/0 de 2/);
    await page.waitForTimeout(1000);
    const n = await page.evaluate(() => state.notes[0]);
    expect(n.sections.map(s => s.name)).toEqual(['Limpeza']);
    expect(n.items[1].sectionId).toBe(n.sections[0].id);
  });

  test('converter para texto devolve as linhas; texto vira lista e volta com a formatação original', async ({ page }) => {
    await novaLista(page);
    await page.locator('.note-title').fill('Viagem');
    await page.locator('.ck-row .ck-tx').first().fill('Carregador');
    await page.locator('.ck-row .ck-tx').first().press('Enter');
    await page.locator('.ck-row .ck-tx').nth(1).fill('Documentos');
    await page.locator('.ck-box').first().click();
    await page.locator('.ck-seg button[data-kind="text"]').click();
    await expect(page.locator('.note-composer-inline[data-kind="text"]')).toBeVisible();
    const html = await page.evaluate(() => state.notes[0].body);
    expect(html).toContain('☑ Carregador');
    expect(html).toContain('☐ Documentos');
    expect(await page.evaluate(() => state.notes[0].kind)).toBe('text');

    // texto com formatação -> lista -> texto (sem mexer): a formatação volta
    await page.evaluate(() => { const n = state.notes[0]; n.body = '<div><b>Leite</b></div><div>Ovos</div>'; render(); });
    await page.locator('.ck-seg button[data-kind="list"]').click();
    await expect(page.locator('.ck-row')).toHaveCount(2);
    await expect(page.locator('.ck-row .ck-tx').first()).toHaveValue('Leite');
    await page.locator('.ck-seg button[data-kind="text"]').click();
    expect(await page.evaluate(() => state.notes[0].body)).toContain('<b>Leite</b>');
  });

  test('duplicar e exportar em Markdown preservam a lista', async ({ page }) => {
    await page.evaluate(() => {
      const cat = state.categories[0].id, nb = { id: 'nbx', name: 'Pessoal', categoryId: cat, createdAt: 1 };
      state.notebooks = [nb];
      state.notes = [{ id: 'l1', kind: 'list', title: 'Lista', body: '', notebookId: 'nbx', categoryId: cat, createdAt: 1, updatedAt: 1, archived: false, pinned: false, tagIds: [], attachments: [], hideDone: false,
        sections: [{ id: 's1', name: 'Frios' }], items: [{ id: 'i1', text: 'Queijo', qty: '300 g', done: true, sectionId: 's1' }, { id: 'i2', text: 'Pão', qty: '', done: false, sectionId: null }] }];
      activeNoteId = 'l1'; expandedNotebookIds.add('nbx'); render();
    });
    expect(await page.evaluate(() => listToMarkdown(state.notes[0]))).toBe('- [ ] Pão\n\n## Frios\n- [x] Queijo (300 g)');
    await page.locator('#composerDuplicateBtn').click();
    const copia = await page.evaluate(() => state.notes.find(n => n.id !== 'l1'));
    expect(copia.items).toHaveLength(2);
    expect(await page.evaluate(() => state.notes.find(n => n.id !== 'l1').items === state.notes.find(n => n.id === 'l1').items)).toBe(false);
  });
  test('arrastar um item para outra seção; a busca da lupa mostra o andamento da lista', async ({ page }) => {
    await page.evaluate(() => {
      const cat = state.categories[0].id;
      state.notebooks = [{ id: 'nbx', name: 'Pessoal', categoryId: cat, createdAt: 1 }];
      state.notes = [{ id: 'l1', kind: 'list', title: 'Mercado', body: '', notebookId: 'nbx', categoryId: cat, createdAt: 1, updatedAt: 1, archived: false, pinned: false, tagIds: [], attachments: [], hideDone: false,
        sections: [{ id: 's1', name: 'Frios' }],
        items: [{ id: 'i1', text: 'Pão', qty: '', done: true, sectionId: null }, { id: 'i2', text: 'Arroz', qty: '', done: false, sectionId: null },
                { id: 'i3', text: 'Queijo', qty: '', done: false, sectionId: 's1' }, { id: 'i4', text: 'Presunto', qty: '', done: false, sectionId: 's1' }] }];
      activeNoteId = 'l1'; expandedNotebookIds.add('nbx'); render();
    });
    const alca = await page.locator('.ck-row[data-id="i2"] .drag-grip').boundingBox();
    const alvo = await page.locator('.ck-row[data-id="i4"]').boundingBox();
    await page.mouse.move(alca.x + alca.width / 2, alca.y + alca.height / 2);
    await page.mouse.down();
    await page.mouse.move(alvo.x + 40, alvo.y + 2, { steps: 8 });
    await page.mouse.up();
    await page.waitForTimeout(1000); // salvamento automático da lista
    const n = await page.evaluate(() => state.notes[0]);
    expect(n.items.find(i => i.id === 'i2').sectionId).toBe('s1');
    expect(n.items.filter(i => i.sectionId === 's1').map(i => i.id)).toEqual(['i3', 'i2', 'i4']);
    expect(n.items.filter(i => !i.sectionId).map(i => i.id)).toEqual(['i1']);

    await page.locator('#searchInput').fill('Mercado');
    await expect(page.locator('body')).toContainText('Lista · 1 de 4 concluídos');
  });
});
