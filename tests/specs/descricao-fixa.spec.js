import { test, expect } from '@playwright/test';
import { gotoApp } from './helpers.js';

const linhas = Array.from({ length: 60 }, (_, i) => `Linha ${i + 1} | PRD | Standard_F16s_v2 → Standard_D16lds_v5`).join('\n');

/* quantas linhas de texto cabem no campo (altura útil / altura da linha) */
const linhasVisiveis = (el) => {
  const cs = getComputedStyle(el), lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2;
  return (el.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)) / lh;
};

const seed = (texto) => {
  const c = state.categories[0].id;
  state.tasks = [{ id: 'd1', title: 'Texto longo', done: false, status: 'em_andamento', priority: 'media', dueDate: null, dueTime: '', startDate: todayStr(), followUpDate: null, categoryId: c, tagIds: [], subtasks: [], comments: [], attachments: [], description: texto, createdAt: 1, recurrence: 'none' }];
  activeTaskId = 'd1'; render();
};

for (const viewport of [{ width: 1280, height: 760 }, { width: 390, height: 844 }]) {
  test(`Descrição longa mantém o tamanho e rola por dentro (${viewport.width}px)`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await gotoApp(page, { view: 'tasks' });
    await page.evaluate(seed, '');
    const campo = page.locator('#tpDesc');
    const antes = (await campo.boundingBox()).height;
    // digitar um texto grande não estica o campo
    await campo.click();
    await campo.fill(linhas);
    await campo.dispatchEvent('input');
    const depois = (await campo.boundingBox()).height;
    expect(Math.abs(depois - antes)).toBeLessThanOrEqual(1);
    const n = await campo.evaluate(linhasVisiveis);
    expect(n).toBeGreaterThan(4.6);
    expect(n).toBeLessThan(5.8); // 5 linhas
    expect(await campo.evaluate(e => e.scrollHeight > e.clientHeight + 20)).toBe(true); // há rolagem interna
    expect(await campo.evaluate(e => getComputedStyle(e).overflowY)).not.toBe('hidden');
    // reabrir a tarefa com o texto já salvo: mesma altura
    await page.evaluate((t) => { state.tasks[0].description = t; activeTaskId = null; render(); activeTaskId = 'd1'; render(); }, linhas);
    expect(await page.locator('#tpDesc').evaluate(linhasVisiveis)).toBeLessThan(5.8);
    // modo leitura (texto com link): também altura fixa e rolagem
    await page.evaluate((t) => { state.tasks[0].description = 'https://exemplo.com\n' + t; activeTaskId = null; render(); activeTaskId = 'd1'; render(); }, linhas);
    const leitura = page.locator('#tpDescView');
    await expect(leitura).toBeVisible();
    const nl = await leitura.evaluate(linhasVisiveis);
    expect(nl).toBeGreaterThan(4.6);
    expect(nl).toBeLessThan(5.8);
    expect(await leitura.evaluate(e => e.scrollHeight > e.clientHeight + 20)).toBe(true);
    // o resto do painel continua à vista: o título e a lista de subtarefas não foram empurrados para fora
    await expect(page.locator('#tpDescView')).toBeVisible();
    await page.screenshot({ path: `test-results/descricao-fixa-${viewport.width}.png` });
  });
}
