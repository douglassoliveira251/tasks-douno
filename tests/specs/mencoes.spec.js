import { test, expect } from '@playwright/test';
import { gotoApp } from './helpers.js';

const seed = () => {
  const c = state.categories[0].id, hoje = todayStr();
  const t = (id, short, title, o = {}) => Object.assign({ id, shortId: short, title, done: false, status: 'em_andamento', priority: 'media', dueDate: addDaysStr(hoje, 2), dueTime: '', categoryId: c, tagIds: [], subtasks: [], comments: [], attachments: [], description: '', createdAt: 1, recurrence: 'none' }, o);
  state.tasks = [t('m1', '0001', 'Fechamento de novembro'), t('m2', '0042', 'Conciliação bancária - Matriz'), t('m3', '0057', 'Provisão de férias - ajuste'), t('m4', '0031', 'Conferir impostos retidos', { done: true, status: 'concluida' })];
  activeTaskId = 'm1'; creatingNewTask = false; render();
};

for (const [nome, vp] of [['desktop', { width: 1280, height: 800 }], ['celular', { width: 390, height: 844 }]]) {
  test(`@ na descrição (${nome}): lista filtra por nome e número, escolher vira chip que abre a tarefa`, async ({ page }) => {
    await page.setViewportSize(vp);
    await gotoApp(page, { view: 'tasks' });
    await page.evaluate(seed);
    const desc = page.locator('#tpDesc');
    await desc.click();
    await desc.pressSequentially('Depende de @conc');
    const pop = page.locator('.men-pop');
    await expect(pop).toBeVisible();
    await expect(pop.locator('.men-r')).toHaveCount(1);
    await expect(pop.locator('.men-r').first()).toContainText('#0042');
    await page.screenshot({ path: `test-results/mencoes-pop-${nome}.png` });
    // pelo número: 0057; a tarefa aberta (0001) não aparece
    await desc.fill('Ver @0');
    await expect(pop.locator('.men-r')).toHaveCount(3); // 0042, 0057, 0031 (a própria 0001 fica de fora)
    await desc.fill('Ver @0057');
    await expect(pop.locator('.men-r')).toHaveCount(1);
    await desc.press('Enter');
    await expect(pop).toHaveCount(0);
    expect(await desc.inputValue()).toBe('Ver @[#0057 Provisão de férias - ajuste] ');
    // sair do campo: aparece o texto com o chip, e a descrição foi salva
    await page.locator('#tpName').evaluate(el => el.blur());
    await page.locator('.tp-label', { hasText: 'Descrição' }).click();
    const view = page.locator('#tpDescView');
    await expect(view).toBeVisible();
    await expect(view.locator('.men')).toContainText('Provisão de férias - ajuste');
    await page.screenshot({ path: `test-results/mencoes-chip-${nome}.png` });
    expect(await page.evaluate(() => state.tasks[0].description)).toContain('@[#0057 ');
    // clicar fora do chip volta a editar
    await view.click({ position: { x: 4, y: 4 } });
    await expect(page.locator('#tpDesc')).toBeVisible();
    await page.locator('#tpName').evaluate(el => el.blur());
    await page.locator('#tpDesc').evaluate(el => el.blur());
    // clicar no chip abre a tarefa citada
    await page.locator('#tpDescView .men').click();
    await expect(page.locator('#tpName')).toHaveValue('Provisão de férias - ajuste');
  });
}

test('@ no comentário: Enter escolhe da lista (não envia), depois envia e o chip abre a tarefa; Esc fecha a lista', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await gotoApp(page, { view: 'tasks' });
  await page.evaluate(seed);
  const ta = page.locator('#tpNewComment');
  await ta.click();
  await ta.pressSequentially('Aguardando @conc');
  await expect(page.locator('.men-pop')).toBeVisible();
  await ta.press('Escape');
  await expect(page.locator('.men-pop')).toHaveCount(0);
  await ta.press('Backspace');
  await ta.pressSequentially('c');
  await expect(page.locator('.men-pop .men-r')).toHaveCount(1);
  await ta.press('Enter');
  expect(await page.evaluate(() => state.tasks[0].comments.length)).toBe(0); // só escolheu o item
  expect(await ta.inputValue()).toBe('Aguardando @[#0042 Conciliação bancária - Matriz] ');
  await ta.press('Enter');
  await expect(page.locator('#tpCommentList .men')).toContainText('Conciliação bancária - Matriz');
  expect(await page.evaluate(() => state.tasks[0].comments[0].text)).toContain('@[#0042 ');
  await page.screenshot({ path: 'test-results/mencoes-comentario.png' });
  // editar o comentário mostra o texto cru; salvar volta ao chip
  await page.locator('.tp-comment-edit').click();
  await expect(page.locator('.tp-comment-text')).toContainText('@[#0042');
  await page.locator('.tp-comment-edit').click();
  await expect(page.locator('#tpCommentList .men')).toHaveCount(1);
  await page.locator('#tpCommentList .men').click();
  await expect(page.locator('#tpName')).toHaveValue('Conciliação bancária - Matriz');
});

test('@ cita tarefa que foi removida: chip fica cinza e não abre nada', async ({ page }) => {
  await gotoApp(page, { view: 'tasks' });
  await page.evaluate(seed);
  await page.evaluate(() => { state.tasks[0].description = 'Veja @[#0099 Tarefa que sumiu] e @[#0042 nome antigo]'; render(); });
  const view = page.locator('#tpDescView');
  await expect(view.locator('.men.gone')).toContainText('Tarefa que sumiu');
  await expect(view.locator('.men:not(.gone)')).toContainText('Conciliação bancária - Matriz'); // mostra o nome atual
});

test('links na descrição e nos comentários viram link clicável em nova aba', async ({ page }) => {
  await gotoApp(page, { view: 'tasks' });
  const r = await page.evaluate(() => ({
    a: renderMencoes('Veja https://exemplo.com/a?b=1, e www.site.com.br. (https://x.com/p_(1))'),
    b: renderMencoes('sem link aqui'),
    c: renderMencoes('javascript:alert(1) <b>x</b> http://a.com/"onmouseover="x'),
  }));
  expect(r.a).toContain('href="https://exemplo.com/a?b=1" target="_blank" rel="noopener noreferrer">https://exemplo.com/a?b=1</a>,');
  expect(r.a).toContain('href="https://www.site.com.br"');
  expect(r.a).toContain('href="https://x.com/p_(1)"');
  expect(r.b).not.toContain('<a');
  expect(r.c).not.toContain('<b>');
  expect(r.c).not.toContain('href="javascript');
  expect(r.c).not.toMatch(/ onmouseover=/);
});

test('descrição com link aparece em modo leitura e o clique no link não entra em edição', async ({ page }) => {
  await gotoApp(page, { view: 'tasks' });
  await page.evaluate(() => {
    const c = state.categories[0].id;
    state.tasks = [{ id: 'l1', shortId: '0001', title: 'T', done: false, status: 'em_andamento', priority: 'media', dueDate: addDaysStr(todayStr(), 2), dueTime: '', categoryId: c, tagIds: [], subtasks: [], comments: [{ id: 'c1', text: 'olhe https://exemplo.com/x', createdAt: 1 }], attachments: [], description: 'Doc: https://exemplo.com/doc', createdAt: 1, recurrence: 'none' }];
    activeTaskId = 'l1'; creatingNewTask = false; render();
  });
  const link = page.locator('#tpDescView a.auto-link');
  await expect(link).toHaveAttribute('href', 'https://exemplo.com/doc');
  await expect(link).toHaveAttribute('target', '_blank');
  await expect(page.locator('.tp-comment-text a.auto-link')).toHaveAttribute('href', 'https://exemplo.com/x');
  await page.evaluate(() => document.querySelector('#tpDescView a').addEventListener('click', e => e.preventDefault()));
  await link.click();
  await expect(page.locator('#tpDescView')).toBeVisible();
  await page.locator('#tpDescView').click({ position: { x: 5, y: 60 } });
  await expect(page.locator('#tpDesc')).toBeVisible();
});

/* ---------- projetos no @ ---------- */
const seedProj = () => {
  const c = state.categories[0].id;
  state.projects = [
    { id: 'pj1', name: 'Reforma da sede', categoryId: c, stages: [], startDate: '', endDate: '', icon: 'building-2', color: '#3B82F6' },
    { id: 'pj2', name: 'Migração de servidores', categoryId: c, stages: [], startDate: '', endDate: '', icon: 'laptop', color: '#8B5CF6' },
  ];
};

test('@ lista projetos; escolher só relaciona (a tarefa não entra no projeto) e o chip abre o projeto', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await gotoApp(page, { view: 'tasks' });
  await page.evaluate(seed);
  await page.evaluate(seedProj);
  await page.evaluate(() => render());
  const desc = page.locator('#tpDesc');
  const pop = page.locator('.men-pop');
  // sem texto: aparecem tarefas e projetos
  await desc.click();
  await desc.pressSequentially('Ver @');
  await expect(pop.locator('.men-r')).toHaveCount(4); // 2 tarefas abertas (fora a própria) + 2 projetos
  await expect(pop.locator('.men-pj')).toHaveCount(2);
  // com texto: o projeto aparece pelo nome
  await desc.fill('Ver @refor');
  await expect(pop.locator('.men-r')).toHaveCount(1);
  await expect(pop.locator('.men-r').first()).toContainText('Reforma da sede');
  await expect(pop.locator('.men-r').first()).toContainText('projeto');
  await page.screenshot({ path: 'test-results/mencoes-projeto-pop.png' });
  await desc.press('Enter');
  expect(await desc.inputValue()).toBe('Ver @[proj:pj1 Reforma da sede] ');
  // sair do campo: chip do projeto; relacionado, mas sem vincular a tarefa ao projeto
  await page.locator('#tpName').evaluate(el => el.blur());
  await page.locator('.tp-label', { hasText: 'Descrição' }).click();
  await expect(page.locator('#tpDescView .men-proj')).toContainText('Reforma da sede');
  const t = await page.evaluate(() => ({ rel: state.tasks[0].relatedProjectIds, proj: state.tasks[0].projectId || null, etapa: state.tasks[0].stageId || null }));
  expect(t).toEqual({ rel: ['pj1'], proj: null, etapa: null });
  // aba Relacionados mostra o projeto
  await page.locator('#tpTabs [data-tab="rel"]').click();
  await expect(page.locator('#tpRelProjs .rl-row')).toHaveCount(1);
  await expect(page.locator('#tpRelProjs')).toContainText('Reforma da sede');
  await page.screenshot({ path: 'test-results/mencoes-projeto-relacionados.png' });
  // relacionar outro pelo botão
  await page.locator('#tpAddRelProj').click();
  await page.locator('.pdoc-pr', { hasText: 'Migração de servidores' }).locator('input').check();
  await expect(page.locator('#trelOk')).toHaveText('Relacionar 1');
  await page.locator('#trelOk').click();
  await expect(page.locator('#tpRelProjs .rl-row')).toHaveCount(2);
  // tirar a relação não apaga o projeto
  await page.locator('#tpRelProjs .rl-row').last().locator('[data-x]').click();
  await expect(page.locator('#tpRelProjs .rl-row')).toHaveCount(1);
  expect(await page.evaluate(() => state.projects.length)).toBe(2);
  // o chip abre o projeto
  await page.locator('#tpTabs [data-tab="det"]').click();
  await page.locator('#tpDescView .men-proj').click();
  await expect.poll(() => page.evaluate(() => ({ v: currentView, p: activeProjectId }))).toEqual({ v: 'projects', p: 'pj1' });
});

test('@ cita projeto que foi removido: chip cinza e sem relação ativa', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await gotoApp(page, { view: 'tasks' });
  await page.evaluate(seed);
  await page.evaluate(seedProj);
  await page.evaluate(() => { state.tasks[0].description = 'Foi @[proj:pj1 Reforma da sede] antes'; state.tasks[0].relatedProjectIds = ['pj1']; state.projects = state.projects.filter(p => p.id !== 'pj1'); render(); });
  await expect(page.locator('#tpDescView .men.gone')).toContainText('Reforma da sede');
  await page.locator('#tpTabs [data-tab="rel"]').click();
  await expect(page.locator('#tpRelProjs .rl-row')).toHaveCount(0);
});
