import { test, expect } from '@playwright/test';
import { gotoApp } from './helpers.js';

/* Excluir agenda recorrente: só esta ocorrência, esta e as seguintes ou todas */
const abrir = async (page, dia, ex = {}, excluir = true) => {
  await gotoApp(page, { view: 'calendar' });
  await page.evaluate(([dia, ex]) => {
    const c = state.categories[0].id;
    state.events = [Object.assign({ id: 'e1', title: 'Reunião semanal', categoryId: c, tagIds: [], date: '2026-06-01', endDate: '2026-06-01', startTime: '10:00', endTime: '11:00', allDay: false, recurrence: 'daily', recurrenceInterval: 1, linkedTaskId: null, description: '', createdAt: 1 }, ex)];
    calendarView = 'day'; calendarFocusDate = dia; currentView = 'calendar'; render();
  }, [dia, ex]);
  await page.locator('.cal-dayblk[data-event-id="e1"]').click();
  if (excluir) await page.locator('#evDeleteBtn').click();
};
const editar = async (page, dia, ex = {}) => {
  await abrir(page, dia, ex, false);
};
const ocorre = (page, d) => page.evaluate((d) => eventOccursOn(state.events[0], d), d);

test.describe('Excluir ocorrência de agenda recorrente', () => {
  test('pergunta só esta, esta e as seguintes ou todas', async ({ page }) => {
    await abrir(page, '2026-06-03');
    await expect(page.locator('.confirm-choice')).toHaveCount(3);
    await expect(page.locator('.confirm-choice').nth(0)).toContainText('Só esta ocorrência');
    await expect(page.locator('.confirm-choice').nth(1)).toContainText('Esta e as seguintes');
    await expect(page.locator('.confirm-choice').nth(2)).toContainText('Todas as ocorrências');
    await page.screenshot({ path: 'test-results/excluir-ocorrencia.png' });
  });

  test('só esta: tira apenas o dia clicado; as outras continuam', async ({ page }) => {
    await abrir(page, '2026-06-03');
    await page.locator('.confirm-choice').nth(0).click();
    expect(await page.evaluate(() => state.events.length)).toBe(1);
    expect(await page.evaluate(() => state.events[0].exdates)).toEqual(['2026-06-03']);
    expect(await ocorre(page, '2026-06-02')).toBe(true);
    expect(await ocorre(page, '2026-06-03')).toBe(false);
    expect(await ocorre(page, '2026-06-04')).toBe(true);
    await expect(page.locator('.cal-dayblk')).toHaveCount(0); // o dia aberto ficou sem a reunião
  });

  test('esta e as seguintes: a série termina no dia anterior', async ({ page }) => {
    await abrir(page, '2026-06-03');
    await page.locator('.confirm-choice').nth(1).click();
    expect(await page.evaluate(() => state.events[0].recurrenceEndDate)).toBe('2026-06-02');
    expect(await ocorre(page, '2026-06-02')).toBe(true);
    expect(await ocorre(page, '2026-06-03')).toBe(false);
    expect(await ocorre(page, '2026-06-10')).toBe(false);
  });

  test('todas: apaga a série inteira', async ({ page }) => {
    await abrir(page, '2026-06-03');
    await page.locator('.confirm-choice').nth(2).click();
    expect(await page.evaluate(() => state.events.length)).toBe(0);
  });

  test('na primeira ocorrência só há "só esta" e "todas"', async ({ page }) => {
    await abrir(page, '2026-06-01');
    await expect(page.locator('.confirm-choice')).toHaveCount(2);
    await expect(page.locator('.confirm-choice').nth(1)).toContainText('Todas as ocorrências');
  });

  test('agenda que não repete mantém a confirmação simples', async ({ page }) => {
    await abrir(page, '2026-06-01', { recurrence: 'none' });
    await expect(page.locator('.confirm-choice')).toHaveCount(0);
    await page.click('#confirmActionOk');
    expect(await page.evaluate(() => state.events.length)).toBe(0);
  });

  test('ocorrência excluída também some na visão semanal', async ({ page }) => {
    await abrir(page, '2026-06-03');
    await page.locator('.confirm-choice').nth(0).click();
    await page.evaluate(() => { calendarView = 'week'; calendarFocusDate = '2026-06-03'; render(); });
    await expect(page.locator('.cal-event-block-timed')).toHaveCount(5); // a semana vai de domingo (31/05, antes do início) a sábado: seg, ter, qui, sex, sáb; sem a quarta
  });

  test.describe('Salvar edição de agenda recorrente', () => {
    test('o formulário mostra o dia da ocorrência e pergunta a abrangência ao salvar', async ({ page }) => {
      await editar(page, '2026-06-03');
      await expect(page.locator('#evDate')).toHaveValue('2026-06-03');
      await page.fill('#evTitle', 'Reunião remarcada');
      await page.click('#evSaveBtn');
      await expect(page.locator('.confirm-choice')).toHaveCount(3);
      await expect(page.locator('.confirm-choice').nth(0)).toContainText('Só esta ocorrência');
      await expect(page.locator('.confirm-choice').nth(1)).toContainText('Esta e as seguintes');
      await expect(page.locator('.confirm-choice').nth(2)).toContainText('Todas as ocorrências');
    });

    test('só esta: vira um evento avulso nesse dia e a série ganha uma exceção', async ({ page }) => {
      await editar(page, '2026-06-03');
      await page.fill('#evTitle', 'Só hoje diferente');
      await page.fill('#evStartTime', '15:00');
      await page.click('#evSaveBtn');
      await page.locator('.confirm-choice').nth(0).click();
      const r = await page.evaluate(() => ({ n: state.events.length, serie: state.events[0], avulso: state.events[1] }));
      expect(r.n).toBe(2);
      expect(r.serie.title).toBe('Reunião semanal');
      expect(r.serie.exdates).toEqual(['2026-06-03']);
      expect(r.avulso.title).toBe('Só hoje diferente');
      expect(r.avulso.date).toBe('2026-06-03');
      expect(r.avulso.startTime).toBe('15:00');
      expect(r.avulso.recurrence).toBe('none');
      expect(await ocorre(page, '2026-06-04')).toBe(true);
    });

    test('esta e as seguintes: a série se divide em duas', async ({ page }) => {
      await editar(page, '2026-06-03');
      await page.fill('#evTitle', 'Nova fase');
      await page.click('#evSaveBtn');
      await page.locator('.confirm-choice').nth(1).click();
      const r = await page.evaluate(() => ({ n: state.events.length, antes: state.events[0], depois: state.events[1] }));
      expect(r.n).toBe(2);
      expect(r.antes.title).toBe('Reunião semanal');
      expect(r.antes.recurrenceEndDate).toBe('2026-06-02');
      expect(r.depois.title).toBe('Nova fase');
      expect(r.depois.date).toBe('2026-06-03');
      expect(r.depois.recurrence).toBe('daily');
    });

    test('todas: altera a série e mantém o início dela', async ({ page }) => {
      await editar(page, '2026-06-03');
      await page.fill('#evTitle', 'Título novo');
      await page.click('#evSaveBtn');
      await page.locator('.confirm-choice').nth(2).click();
      const r = await page.evaluate(() => ({ n: state.events.length, ev: state.events[0] }));
      expect(r.n).toBe(1);
      expect(r.ev.title).toBe('Título novo');
      expect(r.ev.date).toBe('2026-06-01'); // o início da série não andou para o dia aberto
    });

    test('sem mudar nada, salvar não pergunta', async ({ page }) => {
      await editar(page, '2026-06-03');
      await page.click('#evSaveBtn');
      await expect(page.locator('.confirm-choice')).toHaveCount(0);
      expect(await page.evaluate(() => state.events[0].date)).toBe('2026-06-01');
    });

    test('na primeira ocorrência não há "esta e as seguintes"', async ({ page }) => {
      await editar(page, '2026-06-01');
      await page.fill('#evTitle', 'Outra');
      await page.click('#evSaveBtn');
      await expect(page.locator('.confirm-choice')).toHaveCount(2);
    });
  });
});
