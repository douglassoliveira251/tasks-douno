import { test, expect } from '@playwright/test';
import { gotoApp } from './helpers.js';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

/* Carrega a função daily-digest (Deno) no Node, com Supabase e Resend simulados. */
const { transformSync } = createRequire(new URL('../../package.json', import.meta.url))('esbuild');
function carregarFuncao(estado) {
  let src = readFileSync(new URL('../../supabase/functions/daily-digest/index.ts', import.meta.url), 'utf8');
  src = src.replace(/^import .*supabase-js.*$/m, '');
  const js = transformSync(src, { loader: 'ts' }).code;
  const enviados = [];
  let handler;
  const Deno = { env: { get: (k) => ({ TRIGGER_SECRET: 's', RESEND_SECRET_API: 'r' }[k] || 'x') }, serve: (h) => { handler = h; } };
  const consulta = { select: () => consulta, eq: () => consulta, maybeSingle: async () => ({ data: { data: estado } }), then: (ok) => ok({ data: [{ data: estado }] }) };
  const createClient = () => ({ from: () => consulta, auth: { getUser: async (t) => ({ data: { user: t === 'jwt' ? { id: 'u1', email: 'eu@x.com' } : null } }) } });
  const fetchFalso = async (url, o) => { enviados.push(JSON.parse(o.body)); return new Response('{}', { status: 200 }); };
  new Function('Deno', 'createClient', 'fetch', js)(Deno, createClient, fetchFalso);
  const chamar = (headers, body) => handler(new Request('http://f', { method: 'POST', headers, body: JSON.stringify(body || {}) }));
  return { chamar, enviados };
}

const tarefa = (id, title, categoryId) => ({ id, title, categoryId, done: false, priority: 'media', dueDate: '2020-01-01' });
const estado = (extra = {}) => ({
  profile: { email: 'eu@x.com', name: 'Eu' },
  categories: [{ id: 'trab', name: 'Trabalho', digestEmail: 'eu@empresa.com' }, { id: 'pes', name: 'Pessoal' }],
  tasks: [tarefa('1', 'Relatorio da firma', 'trab'), tarefa('2', 'Comprar pao', 'pes')],
  events: [], projects: [], ...extra,
});
const para = (enviados, to) => enviados.find((e) => e.to[0] === to);

test.describe('Resumo diário por espaço', () => {
  test('o espaço com e-mail recebe só o dele; o principal recebe o geral', async () => {
    const f = carregarFuncao(estado());
    await f.chamar({ 'x-trigger-secret': 's' });
    expect(f.enviados.length).toBe(2);
    const trab = para(f.enviados, 'eu@empresa.com');
    expect(trab.html).toContain('Relatorio da firma');
    expect(trab.html).not.toContain('Comprar pao');
    expect(trab.subject).toContain('(Trabalho)');
    expect(para(f.enviados, 'eu@x.com').html).toContain('Relatorio da firma');
    expect(para(f.enviados, 'eu@x.com').html).toContain('Comprar pao');
  });

  test('sem o resumo geral, o principal recebe só o que não tem destino', async () => {
    const f = carregarFuncao(estado({ digestGeral: false }));
    await f.chamar({ 'x-trigger-secret': 's' });
    expect(para(f.enviados, 'eu@x.com').html).toContain('Comprar pao');
    expect(para(f.enviados, 'eu@x.com').html).not.toContain('Relatorio da firma');
  });

  test('sem e-mail em nenhum espaço, envia como antes', async () => {
    const e = estado();
    delete e.categories[0].digestEmail;
    const f = carregarFuncao(e);
    await f.chamar({ 'x-trigger-secret': 's' });
    expect(f.enviados.length).toBe(1);
    expect(f.enviados[0].subject).toContain('Seu resumo diário —');
  });

  test('teste exige sessão, ignora endereço vindo do pedido e trava repetição; segredo errado não envia', async () => {
    const f = carregarFuncao(estado());
    expect((await f.chamar({ 'x-trigger-secret': 'errado' })).status).toBe(401);
    expect((await f.chamar({ Authorization: 'Bearer outro' }, { categoryId: 'trab' })).status).toBe(401);
    expect((await f.chamar({ Authorization: 'Bearer jwt' }, { categoryId: 'pes', email: 'z@z.com' })).status).toBe(400);
    expect((await f.chamar({ Authorization: 'Bearer jwt' }, { categoryId: 'trab', email: 'z@z.com' })).status).toBe(200);
    expect((await f.chamar({ Authorization: 'Bearer jwt' }, { categoryId: 'trab' })).status).toBe(429);
    expect(f.enviados.map((e) => e.to[0])).toEqual(['eu@empresa.com']);
    expect(f.enviados[0].subject).toContain('[Teste]');
  });

  test('configurações: salva o e-mail no espaço, recusa inválido e mostra a opção do resumo geral', async ({ page }) => {
    await gotoApp(page, { view: 'tasks' });
    await page.evaluate(() => {
      const box = document.createElement('div'); box.id = 'caixaTeste';
      box.style.cssText = 'position:fixed;inset:0;overflow:auto;z-index:99999;background:#fff';
      document.body.appendChild(box); renderCategoriesPanel(box);
    });
    const linha = page.locator('#caixaTeste .cat-row-settings').first();
    await linha.locator('.cat-mail-btn').click();
    const campo = linha.locator('.cat-mail-input');
    await campo.fill('errado');
    await campo.press('Enter');
    await expect(linha.locator('.cat-mail-msg')).toContainText('inválido');
    expect(await page.evaluate(() => state.categories[0].digestEmail)).toBeUndefined();
    await campo.fill('Eu@Empresa.com');
    await campo.press('Enter');
    expect(await page.evaluate(() => state.categories[0].digestEmail)).toBe('eu@empresa.com');
    await page.locator('#digestGeralChk').uncheck();
    expect(await page.evaluate(() => state.digestGeral)).toBe(false);
    await linha.locator('.cat-mail-test').click();
    await expect(linha.locator('.cat-mail-msg')).toContainText('nuvem');
  });
});
