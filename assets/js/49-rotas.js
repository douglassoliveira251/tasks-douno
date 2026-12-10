import { G } from './globais.js';
import { VIEW_TITLES, render } from './48-render-principal.js';
import { NOTAS_UI } from './estado-ui.js';

/* ===================== ROTAS (um endereço por tela) =====================
   A aplicação mora em /app, e o Resumo é a página inicial dela. As outras telas têm caminho próprio:
   /app/tarefas, /app/notas, /app/calendario, /app/projetos, /app/configuracoes. A tela vive em
   currentView; o endereço só acompanha: render() chama syncRouteToView() e o botão voltar/avançar do
   navegador volta aqui. Qualquer outro endereço (/, /app/xyz, /app/resumo) vira /app. Hospedado numa subpasta (onde o servidor
   não devolve o index.html para esses caminhos), usa #/tarefas e, no Resumo, nada depois do endereço. */
export const VIEW_ROUTES = { dashboard: '', tasks: 'tarefas', notes: 'notas', calendar: 'calendario', projects: 'projetos', library: 'biblioteca', settings: 'configuracoes' };
export const ROUTE_VIEWS = Object.fromEntries(Object.entries(VIEW_ROUTES).filter(([, route]) => route).map(([view, route]) => [route, view]));

export const APP_BASE = '/app';
export const pathSegments = () => location.pathname.split('/').filter(Boolean);

export const ROUTE_MODE = (() => {
  if(location.protocol !== 'http:' && location.protocol !== 'https:') return 'hash';
  const segs = pathSegments();
  return (!segs.length || (segs.length === 1 && segs[0] === 'index.html') || segs[0] === 'app') ? 'path' : 'hash';
})();

/* Página HTML em aba própria: /app/pagina/<id> (ou #/pagina/<id>) */
export function standalonePageId(){
  if(ROUTE_MODE === 'path'){ const segs = pathSegments(); return segs[0] === 'app' && segs[1] === 'pagina' && segs[2] ? decodeURIComponent(segs[2]) : null; }
  const parts = location.hash.replace(/^#/, '').split('/').filter(Boolean);
  return parts[0] === 'pagina' && parts[1] ? decodeURIComponent(parts[1]) : null;
}
export function pageUrl(id){
  return ROUTE_MODE === 'path' ? location.origin + APP_BASE + '/pagina/' + encodeURIComponent(id) : location.origin + location.pathname + '#/pagina/' + encodeURIComponent(id);
}
G.standalonePage = standalonePageId();

export function routeFromLocation(){
  let name;
  if(ROUTE_MODE === 'path'){
    const segs = pathSegments();
    name = segs[0] === 'app' ? segs[1] : null;
  } else {
    name = location.hash.replace(/^#/, '').split('/').filter(Boolean)[0];
  }
  return ROUTE_VIEWS[String(name || '').toLowerCase()] || 'dashboard';
}
// o endereço já está no formato exato da tela (ex.: /app/resumo e /app/xyz não estão: viram /app)
export function routeIsCanonical(){
  const route = VIEW_ROUTES[G.currentView];
  if(ROUTE_MODE === 'path') return location.pathname.replace(/\/+$/, '') === APP_BASE + (route ? '/' + route : '');
  return location.hash === (route ? '#/' + route : '');
}

/* ---- Voltar do aparelho no app instalado (PWA) ----
   Instalado, "voltar" no primeiro nível levava para fora do app (a página anterior ou a tela de login). Agora o app deixa
   uma entrada-guarda no fundo do histórico: ao chegar nela, o voltar é absorvido (a entrada do topo é recriada) e o app fica
   onde está. Com tarefa ou nota aberta, o voltar fecha o item em vez de trocar de tela. Só liga no app instalado
   (display-mode: standalone / iOS) ou com localStorage.dounoGuardVoltar = '1' (testes); no navegador comum nada muda. */
const isMobile = () => !!(window.matchMedia && window.matchMedia('(max-width:768px)').matches);
export function guardOn(){
  if(G.standalonePage) return false;
  try{ if(localStorage.getItem('dounoGuardVoltar') === '1') return true; }catch(e){}
  return !!((window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone);
}
const detailOpen = () => !!(G.activeTaskId || G.creatingNewTask || (isMobile() && (G.activeNoteId || NOTAS_UI.creatingNewNote)));
function closeDetail(){
  if(NOTAS_UI.currentNoteComposerCommit) { try{ NOTAS_UI.currentNoteComposerCommit(); }catch(e){} }
  G.activeTaskId = null; G.creatingNewTask = false;
  if(isMobile()) G.activeNoteId = null;
  NOTAS_UI.creatingNewNote = false; NOTAS_UI.pendingNoteNotebookId = null;
  render();
}
let detailPushed = false;
/* chamada a cada render: abrir um item cria uma entrada (o voltar a consome); fechar pela tela a desfaz */
export function syncDetailHistory(){
  if(!guardOn()) return;
  const open = detailOpen();
  if(open && !detailPushed){ detailPushed = true; try{ history.pushState({ dnGuard: 'detail' }, '', location.href); }catch(e){} }
  else if(!open && detailPushed){ detailPushed = false; if(history.state && history.state.dnGuard === 'detail'){ try{ history.back(); }catch(e){} } }
}
function installGuard(){
  if(!guardOn() || (history.state && history.state.dnGuard)) return;
  try{ history.replaceState({ dnGuard: 'base' }, '', location.href); history.pushState({ dnGuard: 'top' }, '', location.href); }catch(e){}
}
window.addEventListener('popstate', (e) => {
  if(!guardOn()) return;
  const st = e.state && e.state.dnGuard;
  if(detailOpen() && st !== 'detail'){ detailPushed = false; closeDetail(); if(st === 'base'){ try{ history.pushState({ dnGuard: 'top' }, '', location.href); }catch(e2){} } return; }
  if(st === 'base'){ try{ history.pushState({ dnGuard: 'top' }, '', location.href); }catch(e2){} } // no fundo: fica no app
});

let routeSynced = false;
export function syncRouteToView(){
  if(G.standalonePage) return;
  const route = VIEW_ROUTES[G.currentView];
  if(route === undefined) return;
  document.title = (G.currentView === 'dashboard' ? '' : (VIEW_TITLES[G.currentView] || '') + ' · ') + 'DOUNO Tasks';
  if(routeFromLocation() === G.currentView && routeIsCanonical()){ routeSynced = true; return; }
  const url = ROUTE_MODE === 'path'
    ? APP_BASE + (route ? '/' + route : '') + location.search
    : location.pathname + location.search + (route ? '#/' + route : '');
  // a primeira acomodação (/ vira /app, /app/xyz vira /app) troca o endereço; as seguintes entram no histórico
  try{ if(routeSynced) history.pushState(guardOn() ? { dnGuard: 'top' } : null, '', url); else history.replaceState(history.state, '', url); }catch(e){}
  routeSynced = true;
}

export function onRouteChange(){
  if(G.standalonePage) return;
  const view = routeFromLocation();
  if(view === G.currentView) return;
  G.currentView = view;
  G.activeTaskId = null;
  G.creatingNewTask = false;
  NOTAS_UI.creatingNewNote = false;
  NOTAS_UI.pendingNoteNotebookId = null;
  render();
}
/* Configurações no celular: a opção aberta tem uma entrada própria no histórico (mesmo endereço, state.sTab).
   Voltar sai da opção para a lista; um segundo voltar sai das Configurações. Roda antes de onRouteChange
   para só agir quando já estávamos nas Configurações. */
window.addEventListener('popstate', () => {
  if(G.currentView !== 'settings' || routeFromLocation() !== 'settings') return;
  if(!window.matchMedia('(max-width:768px)').matches) return;
  const t = history.state && history.state.sTab;
  if(t){ G.settingsTab = t; G.settingsMobileList = false; } else { G.settingsMobileList = true; }
  render();
});
window.addEventListener(ROUTE_MODE === 'path' ? 'popstate' : 'hashchange', onRouteChange);
// o primeiro popstate/hashchange de um voltar absorvido pela guarda não pode trocar de tela
installGuard();

// a tela inicial vem do endereço (sem tela no endereço, é o Resumo)
G.currentView = routeFromLocation();
