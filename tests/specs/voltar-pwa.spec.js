import { test, expect } from '@playwright/test';
import { gotoApp } from './helpers.js';

/* App instalado (PWA): o voltar do aparelho não pode sair do app. Liga a guarda com a chave de teste. */
const abrir = async (page) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => { try { localStorage.setItem('dounoGuardVoltar', '1'); } catch (e) {} });
  await gotoApp(page, { view: 'tasks' });
  await page.evaluate(() => {
    const c = state.categories[0].id;
    state.tasks = [{ id: 't1', title: 'Tarefa de teste', done: false, status: 'nao_iniciado', priority: 'media', dueDate: null, dueTime: '', categoryId: c, tagIds: [], subtasks: [], comments: [], attachments: [], description: '', createdAt: 1, recurrence: 'none' }];
    render();
  });
};
const view = (page) => page.evaluate(() => currentView);

test('PWA: voltar no primeiro nível não sai do app', async ({ page }) => {
  await abrir(page);
  const url = page.url();
  await page.goBack();
  await page.waitForTimeout(300);
  expect(page.url()).toBe(url); // não foi para a página anterior (about:blank)
  expect(await view(page)).toBe('tasks');
  await page.goBack();
  await page.waitForTimeout(300);
  expect(page.url()).toBe(url);
});

test('PWA: voltar acompanha as telas e, no fundo, fica no app', async ({ page }) => {
  await abrir(page);
  await page.locator('.nav-item[data-view="notes"]').click();
  expect(await view(page)).toBe('notes');
  await page.goBack();
  await expect.poll(() => view(page)).toBe('tasks');
  await page.goBack();
  await page.waitForTimeout(300);
  expect(await view(page)).toBe('tasks');
  expect(page.url()).toContain('/app/tarefas');
});

test('PWA: com uma tarefa aberta, voltar fecha a tarefa e não troca de tela', async ({ page }) => {
  await abrir(page);
  await page.evaluate(() => { activeTaskId = 't1'; render(); });
  await expect(page.locator('#tpMobileBack')).toBeVisible();
  await page.goBack();
  await expect.poll(() => page.evaluate(() => activeTaskId)).toBeNull();
  expect(await view(page)).toBe('tasks');
  await expect(page.locator('#tpMobileBack')).toBeHidden();
});

test('PWA: fechar a tarefa pela tela não deixa entrada extra (um voltar só)', async ({ page }) => {
  await abrir(page);
  await page.locator('.nav-item[data-view="notes"]').click();
  await page.locator('.nav-item[data-view="tasks"]').click();
  await page.evaluate(() => { activeTaskId = 't1'; render(); });
  await page.click('#tpMobileBack');
  await expect.poll(() => page.evaluate(() => activeTaskId)).toBeNull();
  await page.waitForTimeout(300);
  await page.goBack(); // volta uma tela (Notas), não "gasta" o voltar com a entrada do item
  await expect.poll(() => view(page)).toBe('notes');
});

test('Fora do app instalado nada muda: sem guarda, o histórico é o de sempre', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await gotoApp(page, { view: 'tasks' });
  expect(await page.evaluate(() => history.state && history.state.dnGuard)).toBeFalsy();
});
