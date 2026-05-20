// ============================================================
//  FINANCEIRO PESSOAL — Amanda Araújo  |  app.js
// ============================================================

// ===== ÍCONES SVG =====
function icon(nome, size = 18) {
  const s = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`;
  const paths = {
    home:          '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    plus:          '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    calendar:      '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    'chart-bar':   '<rect x="3" y="12" width="4" height="8"/><rect x="10" y="8" width="4" height="12"/><rect x="17" y="4" width="4" height="16"/>',
    'chart-line':  '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    settings:      '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    edit:          '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
    trash:         '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
    check:         '<polyline points="20 6 9 17 4 12"/>',
    x:             '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    'alert-triangle': '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    info:          '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
    wallet:        '<path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><circle cx="16" cy="13" r="1" fill="currentColor"/>',
    'arrow-up':    '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
    'arrow-down':  '<line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>',
    'chevron-left': '<polyline points="15 18 9 12 15 6"/>',
    'chevron-right':'<polyline points="9 18 15 12 9 6"/>',
    // Ícones de categoria
    'shopping-cart':'<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
    house:         '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    car:           '<rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 5v3h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
    smartphone:    '<rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
    heart:         '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
    book:          '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    bus:           '<rect x="1" y="3" width="22" height="16" rx="2"/><path d="M1 9h22"/><circle cx="7" cy="22" r="1.5"/><circle cx="17" cy="22" r="1.5"/><path d="M7 19v3"/><path d="M17 19v3"/>',
    film:          '<rect x="2" y="2" width="20" height="20" rx="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="17" y1="7" x2="22" y2="7"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="2" y1="17" x2="7" y2="17"/>',
    'alert-circle':'<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
    user:          '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    'dollar-sign': '<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
    briefcase:     '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    'trending-up': '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
    list:          '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
    grid:          '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
  };
  return `<svg ${s}>${paths[nome] || ''}</svg>`;
}

function iconCat(nome) {
  const mapa = {
    'Alimentação': 'shopping-cart',
    'Moradia':     'house',
    'Carro':       'car',
    'Assinaturas': 'smartphone',
    'Saúde':       'heart',
    'Educação':    'book',
    'Transporte':  'bus',
    'Lazer':       'film',
    'Imprevistos': 'alert-circle',
    'Maria Luiza': 'user',
    'Salário':     'briefcase',
    'Honorários':  'dollar-sign',
    'Benefícios':  'trending-up',
    'Investimentos':'trending-up',
  };
  return icon(mapa[nome] || 'wallet');
}

// ============================================================
//  FIREBASE — CONFIGURAÇÃO
//  ▼▼▼ COLE SUAS CREDENCIAIS AQUI ▼▼▼
// ============================================================
const FIREBASE_CONFIG = {
  apiKey:            "AIzaSyAtzn6KmXVLMffzxy22xxqhYroPB2W_xL0",
  authDomain:        "financeiro-amanda.firebaseapp.com",
  databaseURL:       "https://financeiro-amanda-default-rtdb.firebaseio.com",
  projectId:         "financeiro-amanda",
  storageBucket:     "financeiro-amanda.firebasestorage.app",
  messagingSenderId: "571292967023",
  appId:             "1:571292967023:web:39c36475bc1da450b96d9a",
};
const FIREBASE_CAMINHO = 'financeiro'; // Caminho no banco
// ▲▲▲ FIM DO BLOCO DE CONFIGURAÇÃO ▲▲▲

let db = null; // referência ao Firebase Database

function firebaseAtivo() {
  return db !== null;
}

function firebaseConfigurado() {
  return FIREBASE_CONFIG.apiKey && !FIREBASE_CONFIG.apiKey.startsWith('COLE_');
}

async function iniciarFirebase() {
  if (!firebaseConfigurado()) {
    console.info('[Firebase] Credenciais não configuradas — rodando só com localStorage.');
    atualizarStatusFB('off');
    return;
  }
  try {
    if (typeof firebase === 'undefined') {
      console.warn('[Firebase] SDK não carregado — verifique os scripts no index.html.');
      atualizarStatusFB('off');
      return;
    }
    if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
    db = firebase.database();
    await sincronizarDoFirebase();
    configurarListenerFirebase();
    atualizarStatusFB('ok');
  } catch (e) {
    console.warn('[Firebase] Erro ao iniciar:', e.message);
    db = null;
    atualizarStatusFB('off');
  }
}

async function sincronizarDoFirebase() {
  if (!db) return;
  atualizarStatusFB('syncing');
  mostrarLoading(true, 'Sincronizando dados...');
  try {
    const snap = await Promise.race([
      db.ref(FIREBASE_CAMINHO).once('value'),
      new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 6000)),
    ]);
    const dados = snap.val();
    if (dados) {
      Object.entries(dados).forEach(([k, v]) => {
        localStorage.setItem(k, typeof v === 'object' ? JSON.stringify(v) : String(v));
      });
      console.info('[Firebase] Sincronização concluída.');
    }
    atualizarStatusFB('ok');
  } catch (e) {
    console.warn('[Firebase] Sync falhou (offline?):', e.message);
    atualizarStatusFB('off');
  }
}

function configurarListenerFirebase() {
  if (!db) return;
  let primeiraVez = true;
  db.ref(FIREBASE_CAMINHO).on('value', snap => {
    if (primeiraVez) { primeiraVez = false; return; } // ignora o disparo inicial
    const dados = snap.val();
    if (!dados) return;
    let alterou = false;
    Object.entries(dados).forEach(([k, v]) => {
      const atual = localStorage.getItem(k);
      const novo  = typeof v === 'object' ? JSON.stringify(v) : String(v);
      if (atual !== novo) { localStorage.setItem(k, novo); alterou = true; }
    });
    if (alterou) {
      console.info('[Firebase] Atualização recebida de outro dispositivo.');
      rerenderTelaAtual();
      atualizarStatusFB('ok');
    }
  });
}

function rerenderTelaAtual() {
  const id = document.querySelector('.screen.active')?.id?.replace('screen-', '');
  const renders = { dashboard:renderDashboard, agenda:renderAgenda, diario:renderDiario,
                    semanal:renderSemanal, mensal:renderMensal, categorias:renderCategorias,
                    analise:renderAnalise, metas:renderMetas };
  if (id && renders[id]) renders[id]();
}

function salvarFirebase(chave, valor) {
  if (!db) return;
  db.ref(`${FIREBASE_CAMINHO}/${chave}`).set(valor)
    .catch(e => console.warn('[Firebase] Erro ao salvar:', chave, e));
}

function mostrarLoading(visivel, msg = 'Carregando...') {
  const el = document.getElementById('loading-screen');
  if (!el) return;
  if (visivel) {
    document.getElementById('loading-msg').textContent = msg;
    el.classList.remove('hidden');
  } else {
    el.classList.add('hidden');
  }
}

function atualizarStatusFB(estado) {
  const el = document.getElementById('fb-status');
  if (!el) return;
  el.className = `fb-status ${estado}`;
  el.title = estado === 'ok' ? 'Firebase conectado' :
             estado === 'syncing' ? 'Sincronizando...' : 'Firebase offline / não configurado';
}

// ===== DADOS INICIAIS =====

const CATEGORIAS_INICIAIS = [
  { nome: 'Alimentação',  cor: '#fb923c', subcategorias: ['Mercado', 'Reposição semanal', 'Outros'] },
  { nome: 'Moradia',      cor: '#a78bfa', subcategorias: ['Aluguel', 'Internet', 'Manutenção', 'Conta de luz', 'Conta de água', 'Outros'] },
  { nome: 'Carro',        cor: '#34d399', subcategorias: ['Financiamento', 'Gasolina', 'IPVA', 'Multa', 'Licenciamento', 'Manutenção', 'Outros'] },
  { nome: 'Assinaturas',  cor: '#f472b6', subcategorias: ['Netflix', 'Google One', 'iCloud', 'Claude AI', 'Doutor Online', 'Crédito TIM', 'Outros'] },
  { nome: 'Saúde',        cor: '#60a5fa', subcategorias: ['Psicóloga', 'Dentista', 'Academia Amanda', 'Academia Maria Luiza', 'Farmácia', 'Médico', 'Outros'] },
  { nome: 'Educação',     cor: '#fcd34d', subcategorias: ['Material escolar', 'Curso', 'Outros'] },
  { nome: 'Transporte',   cor: '#22d3ee', subcategorias: ['Ônibus escolar', 'Táxi/Uber', 'Estacionamento', 'Outros'] },
  { nome: 'Lazer',        cor: '#f87171', subcategorias: ['Cinema', 'Restaurante', 'Alimentação fora de casa', 'Viagem', 'Entretenimento', 'Outros'] },
  { nome: 'Imprevistos',  cor: '#94a3b8', subcategorias: ['Emergência', 'Conserto', 'Outros'] },
  { nome: 'Maria Luiza',  cor: '#c084fc', subcategorias: ['Roupas', 'Material', 'Lazer', 'Saúde', 'Outros'] },
];

const CATEGORIAS_RECEITA_INICIAIS = [
  { nome: 'Salário',       cor: '#34d399', subcategorias: ['Escritório', 'Adiantamento', 'Outros'] },
  { nome: 'Honorários',    cor: '#60a5fa', subcategorias: ['Processo', 'Consultoria', 'Avulso', 'Outros'] },
  { nome: 'Benefícios',    cor: '#a78bfa', subcategorias: ['SD', 'Pensão alimentícia', 'Outros'] },
  { nome: 'Investimentos', cor: '#fcd34d', subcategorias: ['Rendimento', 'Resgate', 'Outros'] },
  { nome: 'Outros',        cor: '#94a3b8', subcategorias: ['Outros'] },
];

const CONTAS_INICIAIS = ['Santander', 'PicPay', 'Banestes', 'Itaú', 'Dinheiro'];

const PAGAMENTOS_FIXOS_INICIAIS = [
  { id:'fx01', descricao:'Netflix',               valor:21.90,   dia:2,  conta:'PicPay',    categoria:'Assinaturas', subcategoria:'Netflix' },
  { id:'fx02', descricao:'Google One',            valor:49.90,   dia:2,  conta:'PicPay',    categoria:'Assinaturas', subcategoria:'Google One' },
  { id:'fx03', descricao:'Academia Maria Luiza',  valor:187.00,  dia:3,  conta:'Santander', categoria:'Saúde',       subcategoria:'Academia Maria Luiza' },
  { id:'fx04', descricao:'Aluguel',               valor:1100.00, dia:5,  conta:'Santander', categoria:'Moradia',     subcategoria:'Aluguel' },
  { id:'fx05', descricao:'Ônibus Escolar',        valor:120.00,  dia:5,  conta:'Santander', categoria:'Transporte',  subcategoria:'Ônibus escolar' },
  { id:'fx06', descricao:'Internet',              valor:130.00,  dia:6,  conta:'Santander', categoria:'Moradia',     subcategoria:'Internet' },
  { id:'fx07', descricao:'Crédito TIM',           valor:50.00,   dia:10, conta:'Santander', categoria:'Assinaturas', subcategoria:'Crédito TIM' },
  { id:'fx08', descricao:'iCloud',                valor:19.90,   dia:11, conta:'PicPay',    categoria:'Assinaturas', subcategoria:'iCloud' },
  { id:'fx09', descricao:'Academia Amanda',       valor:187.00,  dia:15, conta:'Santander', categoria:'Saúde',       subcategoria:'Academia Amanda' },
  { id:'fx10', descricao:'Gasolina (estimativa)', valor:150.00,  dia:15, conta:'Santander', categoria:'Carro',       subcategoria:'Gasolina' },
  { id:'fx11', descricao:'Psicóloga Maria Luiza', valor:640.00,  dia:20, conta:'Santander', categoria:'Saúde',       subcategoria:'Psicóloga' },
  { id:'fx12', descricao:'Dentista Maria Luiza',  valor:140.00,  dia:20, conta:'Santander', categoria:'Saúde',       subcategoria:'Dentista' },
  { id:'fx13', descricao:'Financiamento Carro',   valor:1100.00, dia:21, conta:'Santander', categoria:'Carro',       subcategoria:'Financiamento' },
  { id:'fx14', descricao:'Claude AI',             valor:110.00,  dia:28, conta:'PicPay',    categoria:'Assinaturas', subcategoria:'Claude AI' },
];

const LIMITES = {
  'Alimentação': { mensal: 1000, semanal: 250 },
  'Lazer':       { mensal: 250 },
};

// ===== ESTADO GLOBAL =====
let tipoAtual        = 'gasto';
let agendaMesOffset  = 0;
let semanaOffset     = 0;
let mensalOffset     = 0;
let agendaView       = 'lista';
let categoriaEditando = null;
let editandoId       = null;
let fixoEditando     = null;
let metaCrudEditando = null;

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', async () => {
  mostrarLoading(true, 'Carregando...');
  inicializarLocalStorage();
  migrar();
  await iniciarFirebase();
  configurarDataPadrao();
  preencherSelects();
  initComprovante();
  renderDashboard();
  renderAgenda();
  renderDiario();
  renderSemanal();
  renderMensal();
  renderCategorias();
  renderAnalise();
  renderMetas();
  verificarAlertas();
  atualizarLabelMes();
  mostrarLoading(false);
});

function inicializarLocalStorage() {
  if (!localStorage.getItem('categorias'))         salvar('categorias', CATEGORIAS_INICIAIS);
  if (!localStorage.getItem('categorias_receita')) salvar('categorias_receita', CATEGORIAS_RECEITA_INICIAIS);
  if (!localStorage.getItem('contas'))             salvar('contas', CONTAS_INICIAIS);
  if (!localStorage.getItem('pagamentos_fixos'))   salvar('pagamentos_fixos', PAGAMENTOS_FIXOS_INICIAIS);
  if (!localStorage.getItem('lancamentos'))        salvar('lancamentos', []);
  if (!localStorage.getItem('metas'))              salvar('metas', METAS_INICIAIS);
}

// Migração: corrige dados já existentes no localStorage
function migrar() {
  const versao = parseInt(localStorage.getItem('migVersion') || '0');
  if (versao >= 2) return;

  // Corrigir categorias de gasto
  const cats = getCategorias().map(c => {
    const override = CATEGORIAS_INICIAIS.find(x => x.nome === c.nome);
    if (!override) return c;
    // Manter subcategorias do usuário + adicionar 'Outros' e novas do override
    const merged = [...new Set([...c.subcategorias, ...override.subcategorias])];
    return { ...c, subcategorias: merged };
  });
  salvar('categorias', cats);

  // Adicionar categorias de receita se não existir
  if (!localStorage.getItem('categorias_receita')) {
    salvar('categorias_receita', CATEGORIAS_RECEITA_INICIAIS);
  }

  // Corrigir categorias dos pagamentos fixos
  const fixos = getPagamentosFixos().map(f => {
    const original = PAGAMENTOS_FIXOS_INICIAIS.find(x => x.id === f.id);
    return original ? { ...f, categoria: original.categoria, subcategoria: original.subcategoria } : f;
  });
  salvar('pagamentos_fixos', fixos);

  localStorage.setItem('migVersion', '2');
  salvarFirebase('migVersion', '2');
}

function configurarDataPadrao() {
  const hoje = dataHoje();
  document.getElementById('input-data').value = hoje;
  document.getElementById('diario-data').value = hoje;
}

function atualizarLabelMes() {
  const agora = new Date();
  document.getElementById('month-label').textContent =
    agora.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
}

// ===== LOCALSTORAGE =====
function salvar(chave, valor) {
  localStorage.setItem(chave, JSON.stringify(valor));
  salvarFirebase(chave, valor);
}

function carregar(chave) {
  try { return JSON.parse(localStorage.getItem(chave)); }
  catch { return null; }
}

function getLancamentos()      { return carregar('lancamentos') || []; }
function getCategorias()       { return carregar('categorias') || []; }
function getCategoriasReceita(){ return carregar('categorias_receita') || []; }
function getContas()           { return carregar('contas') || []; }
function getPagamentosFixos()  { return carregar('pagamentos_fixos') || []; }
function getSaldoSantander()   { return parseFloat(localStorage.getItem('saldo_santander') || '0'); }

// ===== HELPERS DE DATA =====
function dataHoje() { return toISO(new Date()); }

function toISO(d) {
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

function parseLocal(str) {
  const [y,m,d] = str.split('-').map(Number);
  return new Date(y, m-1, d);
}

function formatarDataBR(str) { return parseLocal(str).toLocaleDateString('pt-BR'); }

function semanaContendo(data) {
  const d = new Date(data.getFullYear(), data.getMonth(), data.getDate());
  const inicio = new Date(d);
  inicio.setDate(d.getDate() - d.getDay());
  const fim = new Date(inicio);
  fim.setDate(inicio.getDate() + 6);
  return { inicio, fim };
}

function mesOffset(offset) {
  const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + offset);
  return { ano: d.getFullYear(), mes: d.getMonth() };
}

// ===== FILTROS =====
function lancamentosDoMes(ano, mes) {
  const reais = getLancamentos().filter(l => {
    const d = parseLocal(l.data);
    return d.getFullYear() === ano && d.getMonth() === mes;
  });

  // Pagamentos fixos marcados como pagos viram transações virtuais
  const statusKey = `agenda_${ano}_${mes}`;
  const status    = carregar(statusKey) || {};
  const diasNoMes = new Date(ano, mes + 1, 0).getDate();
  const virtuais  = getPagamentosFixos()
    .filter(f => status[f.id])
    .map(f => ({
      id:           `fixo_${f.id}_${ano}_${mes}`,
      tipo:         'gasto',
      valor:        f.valor,
      categoria:    f.categoria,
      subcategoria: f.subcategoria || '',
      data:         toISO(new Date(ano, mes, Math.min(f.dia, diasNoMes))),
      conta:        f.conta,
      descricao:    f.descricao,
      _fixo:        true,
    }));

  return [...reais, ...virtuais];
}

// Retorna fixos pagos cujo dia cai dentro do intervalo [inicio, fim]
function fixosPagosNoIntervalo(inicio, fim) {
  const virtuais = [];
  // Coleta todos os pares ano/mês que o intervalo toca
  const meses = new Set();
  meses.add(`${inicio.getFullYear()}_${inicio.getMonth()}`);
  meses.add(`${fim.getFullYear()}_${fim.getMonth()}`);
  // Para intervalos que cruzam mais de um mês (raro mas possível)
  const tmp = new Date(inicio.getFullYear(), inicio.getMonth() + 1, 1);
  while (tmp <= fim) {
    meses.add(`${tmp.getFullYear()}_${tmp.getMonth()}`);
    tmp.setMonth(tmp.getMonth() + 1);
  }

  meses.forEach(key => {
    const [ano, mes] = key.split('_').map(Number);
    const status     = carregar(`agenda_${ano}_${mes}`) || {};
    const diasNoMes  = new Date(ano, mes + 1, 0).getDate();
    getPagamentosFixos()
      .filter(f => status[f.id])
      .forEach(f => {
        const dataISO = toISO(new Date(ano, mes, Math.min(f.dia, diasNoMes)));
        const dataD   = parseLocal(dataISO);
        if (dataD >= inicio && dataD <= fim) {
          virtuais.push({
            id: `fixo_${f.id}_${ano}_${mes}`,
            tipo: 'gasto', valor: f.valor, categoria: f.categoria,
            subcategoria: f.subcategoria || '', data: dataISO,
            conta: f.conta, descricao: f.descricao, _fixo: true,
          });
        }
      });
  });
  return virtuais;
}

function lancamentosDaSemana(dataRef) {
  const { inicio, fim } = semanaContendo(dataRef);
  const reais = getLancamentos().filter(l => {
    const d = parseLocal(l.data);
    return d >= inicio && d <= fim;
  });
  return [...reais, ...fixosPagosNoIntervalo(inicio, fim)];
}

function lancamentosDoDia(isoStr) {
  const reais = getLancamentos().filter(l => l.data === isoStr);
  const d = parseLocal(isoStr);
  return [...reais, ...fixosPagosNoIntervalo(d, d)];
}

// ===== FORMATAÇÃO =====
function R$(v) { return v.toLocaleString('pt-BR', { style:'currency', currency:'BRL' }); }

function getCorCat(nome) {
  const todas = [...getCategorias(), ...getCategoriasReceita()];
  const c = todas.find(x => x.nome === nome);
  return c ? c.cor : '#94a3b8';
}

// ===== NAVEGAÇÃO =====
function irPara(tela) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(`screen-${tela}`).classList.add('active');
  const nb = document.getElementById(`nav-${tela}`);
  if (nb) nb.classList.add('active');
  const titulos = {
    dashboard:'Início', lancamento:'Novo Lançamento', agenda:'Agenda',
    semanal:'Visão Semanal', mensal:'Visão Mensal', categorias:'Categorias', diario:'Visão Diária',
    analise:'Análise', metas:'Metas',
  };
  document.getElementById('page-title').textContent = titulos[tela] || tela;
  const renders = { dashboard:renderDashboard, agenda:renderAgenda, diario:renderDiario,
                    semanal:renderSemanal, mensal:renderMensal, categorias:renderCategorias,
                    analise:renderAnalise, metas:renderMetas };
  if (renders[tela]) renders[tela]();
}

// ===== FORMULÁRIO DE LANÇAMENTO =====
function setTipo(tipo) {
  tipoAtual = tipo;
  const btnG = document.getElementById('btn-gasto');
  const btnR = document.getElementById('btn-receita');
  btnG.className = 'toggle-btn' + (tipo === 'gasto' ? ' active gasto' : '');
  btnR.className = 'toggle-btn' + (tipo === 'receita' ? ' active receita' : '');
  preencherSelects();
  document.getElementById('grupo-subcategoria').style.display = 'none';
}

function preencherSelects() {
  const lista = tipoAtual === 'receita' ? getCategoriasReceita() : getCategorias();
  const catSel = document.getElementById('input-categoria');
  catSel.innerHTML = '<option value="">Selecione...</option>';
  lista.forEach(c => {
    catSel.insertAdjacentHTML('beforeend', `<option value="${esc(c.nome)}">${esc(c.nome)}</option>`);
  });

  const contaSel = document.getElementById('input-conta');
  contaSel.innerHTML = '<option value="">Selecione...</option>';
  getContas().forEach(ct => {
    contaSel.insertAdjacentHTML('beforeend', `<option value="${esc(ct)}">${esc(ct)}</option>`);
  });
}

function atualizarSubcategorias() {
  const nome = document.getElementById('input-categoria').value;
  const grupo = document.getElementById('grupo-subcategoria');
  const sel = document.getElementById('input-subcategoria');
  const lista = tipoAtual === 'receita' ? getCategoriasReceita() : getCategorias();
  const cat = lista.find(c => c.nome === nome);
  sel.innerHTML = '<option value="">Nenhuma</option>';
  if (cat && cat.subcategorias.length > 0) {
    cat.subcategorias.forEach(s => {
      sel.insertAdjacentHTML('beforeend', `<option value="${esc(s)}">${esc(s)}</option>`);
    });
    grupo.style.display = 'flex';
  } else {
    grupo.style.display = 'none';
  }
}

function salvarLancamento(e) {
  e.preventDefault();
  const valor       = parseFloat(document.getElementById('input-valor').value);
  const categoria   = document.getElementById('input-categoria').value;
  const subcategoria= document.getElementById('input-subcategoria').value;
  const data        = document.getElementById('input-data').value;
  const conta       = document.getElementById('input-conta').value;
  const descricao   = document.getElementById('input-descricao').value.trim();

  if (!valor || valor <= 0 || !categoria || !data || !conta) {
    toast('Preencha todos os campos obrigatórios.'); return;
  }

  // Aviso: possível duplicação com pagamento fixo já marcado como pago
  if (!editandoId && tipoAtual === 'gasto') {
    const [anoL, mesL] = data.split('-').map(Number);
    const statusMes = carregar(`agenda_${anoL}_${mesL - 1}`) || {};
    const fixoJaPago = getPagamentosFixos().find(f =>
      statusMes[f.id] &&
      f.descricao.toLowerCase() === descricao.toLowerCase() &&
      Math.abs(f.valor - valor) < 0.01
    );
    if (fixoJaPago) {
      confirmar('Possível duplicação',
        `"${fixoJaPago.descricao}" já está marcado como pago na Agenda deste mês. Deseja registrar mesmo assim?`,
        () => { fecharModal('modal-confirmacao'); gravarLancamento(valor, categoria, subcategoria, data, conta, descricao); });
      return;
    }
  }

  // Aviso: gasto alto fora dos fixos (só em modo novo, não em edição)
  if (!editandoId && tipoAtual === 'gasto' && valor >= 300) {
    const nomesFixos = getPagamentosFixos().map(f => f.descricao.toLowerCase());
    const eFixo = nomesFixos.some(f => descricao.toLowerCase().includes(f.split(' ')[0]));
    if (!eFixo) {
      confirmar('Gasto alto detectado',
        `Você está registrando ${R$(valor)} fora dos pagamentos fixos. Deseja continuar?`,
        () => { fecharModal('modal-confirmacao'); gravarLancamento(valor, categoria, subcategoria, data, conta, descricao); });
      return;
    }
  }

  gravarLancamento(valor, categoria, subcategoria, data, conta, descricao);
}

function gravarLancamento(valor, categoria, subcategoria, data, conta, descricao) {
  const lista = getLancamentos();

  if (editandoId) {
    const idx = lista.findIndex(l => l.id === editandoId);
    if (idx >= 0) {
      lista[idx] = { ...lista[idx], tipo: tipoAtual, valor, categoria, subcategoria, data, conta, descricao };
    }
    editandoId = null;
    document.getElementById('btn-submit-lancamento').textContent = 'Salvar Lançamento';
  } else {
    lista.push({ id: Date.now().toString(), tipo: tipoAtual, valor, categoria, subcategoria, data, conta, descricao });
  }

  salvar('lancamentos', lista);

  let msg = `${tipoAtual === 'gasto' ? 'Gasto' : 'Receita'} de ${R$(valor)} salvo.`;
  if (tipoAtual === 'gasto') {
    const [ano, mesStr] = data.split('-').map(Number);
    const total = lancamentosDoMes(ano, mesStr - 1)
      .filter(l => l.tipo === 'gasto' && l.categoria === categoria)
      .reduce((acc, l) => acc + l.valor, 0);
    const lim = LIMITES[categoria]?.mensal;
    if (lim) msg += lim - total < 0 ? ` Teto de ${categoria} ultrapassado.` : ` Restam ${R$(lim - total)} em ${categoria}.`;
  }

  toast(msg, 4000);

  if (tipoAtual === 'receita' && categoria === 'Honorários') {
    setTimeout(() => abrirModalHonorarios(valor), 500);
  }
  document.getElementById('form-lancamento').reset();
  document.getElementById('input-data').value = dataHoje();
  document.getElementById('grupo-subcategoria').style.display = 'none';
  setTipo('gasto');
  verificarAlertas();
  renderDashboard();
}

// ===== EDITAR LANÇAMENTO =====
function editarLancamento(id) {
  const l = getLancamentos().find(x => x.id === id);
  if (!l) return;
  editandoId = id;
  fecharModal('modal-lancamento');
  irPara('lancamento');

  // Restaurar tipo e selects
  tipoAtual = l.tipo;
  setTipo(l.tipo);

  setTimeout(() => {
    document.getElementById('input-valor').value    = l.valor;
    document.getElementById('input-data').value     = l.data;
    document.getElementById('input-descricao').value= l.descricao || '';
    document.getElementById('input-conta').value    = l.conta;
    document.getElementById('input-categoria').value= l.categoria;
    atualizarSubcategorias();
    setTimeout(() => {
      document.getElementById('input-subcategoria').value = l.subcategoria || '';
    }, 50);
    document.getElementById('btn-submit-lancamento').textContent = 'Salvar Alterações';
  }, 50);
}

// ===== DASHBOARD =====
function renderDashboard() {
  const { ano, mes } = mesOffset(0);
  const todos = lancamentosDoMes(ano, mes);
  const receita = todos.filter(l => l.tipo === 'receita').reduce((a,l) => a+l.valor, 0);
  const gasto   = todos.filter(l => l.tipo === 'gasto').reduce((a,l) => a+l.valor, 0);
  const saldo   = receita - gasto;

  document.getElementById('dash-receita').textContent = R$(receita);
  document.getElementById('dash-gasto').textContent   = R$(gasto);
  const saldoEl = document.getElementById('dash-saldo');
  saldoEl.textContent = R$(saldo);
  saldoEl.style.color = saldo >= 0 ? 'var(--success)' : 'var(--danger)';

  const gastoPorCat = {};
  todos.filter(l => l.tipo === 'gasto').forEach(l => {
    gastoPorCat[l.categoria] = (gastoPorCat[l.categoria] || 0) + l.valor;
  });
  const cats = getCategorias().filter(c => gastoPorCat[c.nome]);
  const maxVal = Math.max(...Object.values(gastoPorCat), 1);
  const catDiv = document.getElementById('dash-categorias');
  catDiv.innerHTML = cats.length
    ? cats.sort((a,b) => (gastoPorCat[b.nome]||0)-(gastoPorCat[a.nome]||0))
          .map(c => barraCategoria(c, gastoPorCat[c.nome]||0, maxVal, LIMITES[c.nome]?.mensal)).join('')
    : emptyState(icon('chart-bar',36), 'Nenhum gasto registrado ainda.<br>Use <strong>Lançar</strong> para começar.');

  const recentes = getLancamentos()
    .sort((a,b) => b.data.localeCompare(a.data) || parseInt(b.id)-parseInt(a.id))
    .slice(0, 5);
  document.getElementById('dash-recentes').innerHTML = recentes.length
    ? recentes.map(l => itemLancamento(l)).join('')
    : emptyState(icon('list',36), 'Nenhum lançamento ainda.');

  atualizarAtalhoMetas();
}

// ===== AGENDA =====
function renderAgenda() {
  const { ano, mes } = mesOffset(agendaMesOffset);
  const d = new Date(ano, mes, 1);
  document.getElementById('agenda-mes-label').textContent =
    d.toLocaleDateString('pt-BR', { month:'long', year:'numeric' });

  const statusKey = `agenda_${ano}_${mes}`;
  const status = carregar(statusKey) || {};
  const fixos = getPagamentosFixos().sort((a,b) => a.dia - b.dia);

  let totalPago = 0, totalPendente = 0;
  fixos.forEach(f => { if (status[f.id]) totalPago += f.valor; else totalPendente += f.valor; });

  document.getElementById('agenda-pago').textContent     = R$(totalPago);
  document.getElementById('agenda-pendente').textContent  = R$(totalPendente);
  document.getElementById('agenda-total').textContent     = R$(totalPago + totalPendente);

  const lista = document.getElementById('agenda-lista');
  if (fixos.length === 0) {
    lista.innerHTML = emptyState(icon('calendar',36), 'Nenhum pagamento fixo cadastrado.');
    return;
  }

  if (agendaView === 'grade') {
    lista.className = 'agenda-grade';
    lista.innerHTML = fixos.map(f => {
      const pago = !!status[f.id];
      return `
        <div class="agenda-grade-item ${pago ? 'pago' : ''}">
          <div class="agenda-grade-day">Dia ${f.dia}</div>
          <div class="agenda-grade-desc">${esc(f.descricao)}</div>
          <div class="agenda-grade-footer">
            <span class="agenda-grade-valor">${R$(f.valor)}</span>
            <button class="badge ${pago ? 'pago' : 'pendente'}"
                    onclick="togglePagamento('${f.id}',${ano},${mes})">
              ${pago ? 'Pago' : 'Pendente'}
            </button>
          </div>
        </div>`;
    }).join('');
  } else {
    lista.className = 'agenda-list';
    lista.innerHTML = fixos.map(f => {
      const pago = !!status[f.id];
      return `
        <div class="agenda-item ${pago ? 'pago' : ''}">
          <div class="agenda-day">${f.dia}</div>
          <div class="agenda-info">
            <div class="agenda-desc">${esc(f.descricao)}</div>
            <div class="agenda-meta">${esc(f.conta)} · ${esc(f.categoria)}</div>
          </div>
          <span class="agenda-valor">${R$(f.valor)}</span>
          <div class="agenda-actions">
            <button class="btn-status ${pago ? 'pago' : 'pendente'}"
                    onclick="togglePagamento('${f.id}',${ano},${mes})">
              ${pago ? 'Pago' : 'Pendente'}
            </button>
            <a class="gcal-btn" href="${linkGoogleCalendar(f, ano, mes)}" target="_blank" rel="noopener" title="Adicionar ao Google Agenda">
              ${icon('calendar', 12)} Cal
            </a>
            <button class="btn-icon" onclick="abrirModalPagamentoFixo('${f.id}')" title="Editar">
              ${icon('edit', 14)}
            </button>
            <button class="btn-icon" onclick="pedirApagarFixo('${f.id}')" title="Apagar">
              ${icon('trash', 14)}
            </button>
          </div>
        </div>`;
    }).join('');
  }
}

function togglePagamento(id, ano, mes) {
  const key = `agenda_${ano}_${mes}`;
  const st = carregar(key) || {};
  st[id] = !st[id];
  salvar(key, st);
  renderAgenda();
}

function toggleAgendaView(modo) {
  agendaView = modo;
  document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(`view-${modo}`).classList.add('active');
  renderAgenda();
}

function mudarMesAgenda(dir) { agendaMesOffset += dir; renderAgenda(); }

// CRUD Pagamentos Fixos
function abrirModalPagamentoFixo(id = null) {
  fixoEditando = id;
  const modal = document.getElementById('modal-pagamento-fixo');
  const titulo = document.getElementById('modal-pf-titulo');

  if (id) {
    const f = getPagamentosFixos().find(x => x.id === id);
    if (!f) return;
    titulo.textContent = 'Editar Pagamento';
    document.getElementById('pf-descricao').value  = f.descricao;
    document.getElementById('pf-valor').value      = f.valor;
    document.getElementById('pf-dia').value        = f.dia;
    document.getElementById('pf-conta').value      = f.conta;
    document.getElementById('pf-categoria').value  = f.categoria;
    document.getElementById('pf-subcategoria').value = f.subcategoria || '';
  } else {
    titulo.textContent = 'Novo Pagamento Fixo';
    document.getElementById('pf-descricao').value   = '';
    document.getElementById('pf-valor').value       = '';
    document.getElementById('pf-dia').value         = '';
    document.getElementById('pf-conta').value       = '';
    document.getElementById('pf-categoria').value   = '';
    document.getElementById('pf-subcategoria').value= '';
  }

  // Preencher selects do modal
  const contaSel = document.getElementById('pf-conta');
  contaSel.innerHTML = '<option value="">Selecione...</option>';
  getContas().forEach(ct => contaSel.insertAdjacentHTML('beforeend',`<option value="${esc(ct)}">${esc(ct)}</option>`));
  if (id) { const f = getPagamentosFixos().find(x=>x.id===id); if(f) contaSel.value = f.conta; }

  const catSel = document.getElementById('pf-categoria');
  catSel.innerHTML = '<option value="">Selecione...</option>';
  getCategorias().forEach(c => catSel.insertAdjacentHTML('beforeend',`<option value="${esc(c.nome)}">${esc(c.nome)}</option>`));
  if (id) { const f = getPagamentosFixos().find(x=>x.id===id); if(f) catSel.value = f.categoria; }

  modal.classList.remove('hidden');
}

function salvarPagamentoFixo() {
  const descricao   = document.getElementById('pf-descricao').value.trim();
  const valor       = parseFloat(document.getElementById('pf-valor').value);
  const dia         = parseInt(document.getElementById('pf-dia').value);
  const conta       = document.getElementById('pf-conta').value;
  const categoria   = document.getElementById('pf-categoria').value;
  const subcategoria= document.getElementById('pf-subcategoria').value.trim();

  if (!descricao || !valor || !dia || dia < 1 || dia > 31 || !conta || !categoria) {
    toast('Preencha todos os campos obrigatórios.'); return;
  }

  const lista = getPagamentosFixos();
  if (fixoEditando) {
    const idx = lista.findIndex(f => f.id === fixoEditando);
    if (idx >= 0) lista[idx] = { ...lista[idx], descricao, valor, dia, conta, categoria, subcategoria };
  } else {
    lista.push({ id: 'fx_' + Date.now(), descricao, valor, dia, conta, categoria, subcategoria });
  }

  salvar('pagamentos_fixos', lista);
  fecharModal('modal-pagamento-fixo');
  renderAgenda();
  toast(`"${descricao}" salvo na agenda.`);
}

function pedirApagarFixo(id) {
  const f = getPagamentosFixos().find(x => x.id === id);
  if (!f) return;
  confirmar('Remover da agenda', `Remover "${f.descricao}" dos pagamentos fixos?`,
    () => { salvar('pagamentos_fixos', getPagamentosFixos().filter(x => x.id !== id)); fecharModal('modal-confirmacao'); renderAgenda(); toast(`"${f.descricao}" removido.`); });
}

// ===== VISÃO DIÁRIA =====
function renderDiario() {
  const data = document.getElementById('diario-data').value || dataHoje();
  const lista = lancamentosDoDia(data).sort((a,b) => parseInt(b.id)-parseInt(a.id));
  const total   = lista.filter(l => l.tipo === 'gasto').reduce((a,l) => a+l.valor, 0);
  const receita = lista.filter(l => l.tipo === 'receita').reduce((a,l) => a+l.valor, 0);
  let txt = `Gastos: <strong>${R$(total)}</strong>`;
  if (receita > 0) txt += ` · Receitas: <strong class="receita">${R$(receita)}</strong>`;
  document.getElementById('diario-total').innerHTML = txt;
  document.getElementById('diario-lista').innerHTML = lista.length
    ? lista.map(l => itemLancamento(l)).join('')
    : emptyState(icon('calendar',36), 'Nenhum lançamento neste dia.');
}

function mudarDia(dir) {
  const inp = document.getElementById('diario-data');
  const d = parseLocal(inp.value || dataHoje());
  d.setDate(d.getDate() + dir);
  inp.value = toISO(d);
  renderDiario();
}

// ===== VISÃO SEMANAL =====
function renderSemanal() {
  const base = new Date();
  base.setDate(base.getDate() + semanaOffset * 7);
  const { inicio, fim } = semanaContendo(base);
  document.getElementById('semanal-label').textContent =
    `${inicio.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'})} – ${fim.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric'})}`;

  const lista = lancamentosDaSemana(base);
  const gastos = lista.filter(l => l.tipo === 'gasto');
  document.getElementById('semanal-total').textContent = R$(gastos.reduce((a,l) => a+l.valor, 0));

  const alimSem = gastos.filter(l => l.categoria === 'Alimentação').reduce((a,l) => a+l.valor, 0);
  const alertEl = document.getElementById('semanal-alerta-alim');
  if (alimSem > 250) {
    alertEl.className = 'alert-box alert-danger';
    alertEl.innerHTML = `${icon('alert-triangle',16)} Teto de alimentação ultrapassado! ${R$(alimSem)} esta semana (limite: R$ 250,00).`;
  } else if (alimSem >= 200) {
    alertEl.className = 'alert-box';
    alertEl.innerHTML = `${icon('alert-triangle',16)} Alimentação em ${R$(alimSem)} esta semana — faltam ${R$(250-alimSem)} para o teto.`;
  } else {
    alertEl.className = 'alert-box hidden';
  }

  const gastoPorCat = {};
  gastos.forEach(l => { gastoPorCat[l.categoria] = (gastoPorCat[l.categoria]||0) + l.valor; });
  const maxVal = Math.max(...Object.values(gastoPorCat), 1);
  const cats = getCategorias().filter(c => gastoPorCat[c.nome])
    .sort((a,b) => (gastoPorCat[b.nome]||0)-(gastoPorCat[a.nome]||0));

  document.getElementById('semanal-categorias').innerHTML = cats.length
    ? cats.map(c => barraCategoria(c, gastoPorCat[c.nome]||0, maxVal, c.nome==='Alimentação'?250:null)).join('')
    : emptyState(icon('chart-bar',36), 'Nenhum gasto esta semana.');

  document.getElementById('semanal-lista').innerHTML = gastos.length
    ? gastos.sort((a,b) => b.data.localeCompare(a.data)||parseInt(b.id)-parseInt(a.id))
             .map(l => itemLancamento(l)).join('')
    : '';
}

function mudarSemana(dir) { semanaOffset += dir; renderSemanal(); }

// ===== VISÃO MENSAL =====
function renderMensal() {
  const { ano, mes } = mesOffset(mensalOffset);
  const d = new Date(ano, mes, 1);
  document.getElementById('mensal-label').textContent =
    d.toLocaleDateString('pt-BR', { month:'long', year:'numeric' });

  const lista = lancamentosDoMes(ano, mes);
  const receita = lista.filter(l => l.tipo === 'receita').reduce((a,l) => a+l.valor, 0);
  const gasto   = lista.filter(l => l.tipo === 'gasto').reduce((a,l) => a+l.valor, 0);
  const saldo   = receita - gasto;

  document.getElementById('mensal-receita').textContent = R$(receita);
  document.getElementById('mensal-gasto').textContent   = R$(gasto);
  const saldoEl = document.getElementById('mensal-saldo');
  saldoEl.textContent = R$(saldo);
  saldoEl.className = saldo >= 0 ? 'value-positive' : 'value-negative';

  const gastoPorCat = {};
  lista.filter(l => l.tipo === 'gasto').forEach(l => { gastoPorCat[l.categoria] = (gastoPorCat[l.categoria]||0)+l.valor; });
  const maxVal = Math.max(...Object.values(gastoPorCat), 1);
  const cats = getCategorias().filter(c => gastoPorCat[c.nome])
    .sort((a,b) => (gastoPorCat[b.nome]||0)-(gastoPorCat[a.nome]||0));

  document.getElementById('mensal-categorias').innerHTML = cats.length
    ? cats.map(c => barraCategoria(c, gastoPorCat[c.nome]||0, maxVal, LIMITES[c.nome]?.mensal)).join('')
    : emptyState(icon('chart-bar',36), 'Nenhum gasto este mês.');

  document.getElementById('mensal-lista').innerHTML = lista.length
    ? lista.sort((a,b) => b.data.localeCompare(a.data)||parseInt(b.id)-parseInt(a.id))
           .map(l => itemLancamento(l)).join('')
    : emptyState(icon('list',36), 'Nenhum lançamento este mês.');
}

function mudarMesMensal(dir) { mensalOffset += dir; renderMensal(); }

// ===== CATEGORIAS =====
function renderCategorias() {
  const gastoCats  = getCategorias();
  const receitaCats = getCategoriasReceita();

  const renderLista = (lista, tipo) => lista.map(cat => `
    <div class="category-card">
      <div class="category-card-header">
        <span class="category-card-color" style="background:${cat.cor}"></span>
        <span class="category-card-name">${esc(cat.nome)}</span>
        <span style="font-size:11px;color:var(--text-dim);margin-right:4px">${tipo}</span>
        <button class="btn-icon" onclick="editarCategoria('${esc(cat.nome)}','${tipo}')">${icon('edit',14)}</button>
        <button class="btn-icon" onclick="pedirApagarCategoria('${esc(cat.nome)}','${tipo}')">${icon('trash',14)}</button>
      </div>
      ${cat.subcategorias.length ? `
        <div class="subcats-list">
          ${cat.subcategorias.map(s => `<span class="subcat-tag">${esc(s)}</span>`).join('')}
        </div>` : ''}
    </div>`).join('');

  document.getElementById('categorias-lista').innerHTML =
    renderLista(gastoCats, 'gasto') + renderLista(receitaCats, 'receita');
}

function abrirModalCategoria(tipo = 'gasto', nomeExistente = null) {
  categoriaEditando = { nome: nomeExistente, tipo };
  document.getElementById('modal-cat-titulo').textContent = nomeExistente ? 'Editar Categoria' : 'Nova Categoria';
  if (nomeExistente) {
    const lista = tipo === 'receita' ? getCategoriasReceita() : getCategorias();
    const cat = lista.find(c => c.nome === nomeExistente);
    document.getElementById('modal-cat-nome').value    = cat.nome;
    document.getElementById('modal-cat-cor').value     = cat.cor;
    document.getElementById('modal-cat-subcats').value = cat.subcategorias.join('\n');
  } else {
    document.getElementById('modal-cat-nome').value    = '';
    document.getElementById('modal-cat-cor').value     = '#6b7280';
    document.getElementById('modal-cat-subcats').value = '';
  }
  document.getElementById('modal-categoria').classList.remove('hidden');
}

function editarCategoria(nome, tipo) { abrirModalCategoria(tipo, nome); }

function salvarCategoria() {
  const nome   = document.getElementById('modal-cat-nome').value.trim();
  const cor    = document.getElementById('modal-cat-cor').value;
  const subcats = document.getElementById('modal-cat-subcats').value
    .split('\n').map(s => s.trim()).filter(Boolean);
  if (!nome) { toast('Digite o nome da categoria.'); return; }

  const tipo = categoriaEditando?.tipo || 'gasto';
  const chave = tipo === 'receita' ? 'categorias_receita' : 'categorias';
  let lista = tipo === 'receita' ? getCategoriasReceita() : getCategorias();

  if (categoriaEditando?.nome) {
    lista = lista.map(c => c.nome === categoriaEditando.nome ? { nome, cor, subcategorias: subcats } : c);
    if (categoriaEditando.nome !== nome) {
      const lancs = getLancamentos().map(l => l.categoria === categoriaEditando.nome ? { ...l, categoria: nome } : l);
      salvar('lancamentos', lancs);
    }
  } else {
    if (lista.find(c => c.nome === nome)) { toast('Já existe essa categoria.'); return; }
    lista.push({ nome, cor, subcategorias: subcats });
  }

  salvar(chave, lista);
  fecharModal('modal-categoria');
  renderCategorias();
  preencherSelects();
  toast(`Categoria "${nome}" salva.`);
}

function pedirApagarCategoria(nome, tipo) {
  const usada = getLancamentos().some(l => l.categoria === nome);
  confirmar('Apagar categoria',
    usada ? `"${nome}" tem lançamentos vinculados. Deseja continuar?` : `Apagar a categoria "${nome}"?`,
    () => apagarCategoria(nome, tipo));
}

function apagarCategoria(nome, tipo) {
  const chave = tipo === 'receita' ? 'categorias_receita' : 'categorias';
  const lista = (tipo === 'receita' ? getCategoriasReceita() : getCategorias()).filter(c => c.nome !== nome);
  salvar(chave, lista);
  fecharModal('modal-confirmacao');
  renderCategorias();
  preencherSelects();
  toast(`Categoria "${nome}" apagada.`);
}

// ===== SALDO SANTANDER =====
function abrirModalSaldo() {
  const atual = getSaldoSantander();
  document.getElementById('modal-saldo-valor').value = atual > 0 ? atual : '';
  document.getElementById('modal-saldo').classList.remove('hidden');
}

function salvarSaldoSantander() {
  const v = parseFloat(document.getElementById('modal-saldo-valor').value);
  if (isNaN(v) || v < 0) { toast('Digite um valor válido.'); return; }
  localStorage.setItem('saldo_santander', v.toString());
  salvarFirebase('saldo_santander', v.toString());
  fecharModal('modal-saldo');
  verificarAlertas();
  toast(`Saldo Santander: ${R$(v)}`);
}

// ===== ALERTAS =====
function verificarAlertas() {
  const alertas = [];
  const saldo = getSaldoSantander();
  if (saldo > 1500) {
    alertas.push({ tipo:'warn', msg:`Saldo Santander: <strong>${R$(saldo)}</strong> — excedente de <strong>${R$(saldo-1500)}</strong> pode ir para o cofrinho.` });
  }
  const alimSem = lancamentosDaSemana(new Date())
    .filter(l => l.tipo==='gasto' && l.categoria==='Alimentação')
    .reduce((a,l) => a+l.valor, 0);
  if (alimSem > 250)
    alertas.push({ tipo:'danger', msg:`Alimentação esta semana: <strong>${R$(alimSem)}</strong> (teto R$ 250,00)` });

  const { ano, mes } = mesOffset(0);
  const lancsmes = lancamentosDoMes(ano, mes);
  ['Alimentação','Lazer'].forEach(cat => {
    const lim = LIMITES[cat]?.mensal;
    if (!lim) return;
    const total = lancsmes.filter(l => l.tipo==='gasto' && l.categoria===cat).reduce((a,l) => a+l.valor, 0);
    if (total > lim)
      alertas.push({ tipo:'danger', msg:`${cat} este mês: <strong>${R$(total)}</strong> (teto ${R$(lim)})` });
  });

  document.getElementById('dash-alerts').innerHTML = alertas.map(a =>
    `<div class="alert-box ${a.tipo==='danger'?'alert-danger':''}">${icon('alert-triangle',15)} ${a.msg}</div>`
  ).join('');
}

// ===== VER / EDITAR / APAGAR LANÇAMENTO =====
function abrirLancamento(id) {
  const l = getLancamentos().find(x => x.id === id);
  if (!l) return;
  const cor = getCorCat(l.categoria);
  document.getElementById('modal-lanc-detalhes').innerHTML = `
    <div class="modal-detail-row">
      <span class="modal-detail-label">Tipo</span>
      <span class="modal-detail-value" style="color:${l.tipo==='gasto'?'var(--danger)':'var(--success)'}">
        ${l.tipo === 'gasto' ? 'Gasto' : 'Receita'}
      </span>
    </div>
    <div class="modal-detail-row">
      <span class="modal-detail-label">Valor</span>
      <span class="modal-detail-value">${R$(l.valor)}</span>
    </div>
    <div class="modal-detail-row">
      <span class="modal-detail-label">Data</span>
      <span class="modal-detail-value">${formatarDataBR(l.data)}</span>
    </div>
    <div class="modal-detail-row">
      <span class="modal-detail-label">Categoria</span>
      <span class="modal-detail-value">
        <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${cor};margin-right:6px;vertical-align:middle"></span>
        ${esc(l.categoria)}${l.subcategoria?' · '+esc(l.subcategoria):''}
      </span>
    </div>
    <div class="modal-detail-row">
      <span class="modal-detail-label">Conta</span>
      <span class="modal-detail-value">${esc(l.conta)}</span>
    </div>
    ${l.descricao?`<div class="modal-detail-row"><span class="modal-detail-label">Descrição</span><span class="modal-detail-value">${esc(l.descricao)}</span></div>`:''}
  `;
  document.getElementById('modal-lanc-editar').onclick = () => editarLancamento(id);
  document.getElementById('modal-lanc-apagar').onclick = () => apagarLancamento(id);
  document.getElementById('modal-lancamento').classList.remove('hidden');
}

function apagarLancamento(id) {
  salvar('lancamentos', getLancamentos().filter(l => l.id !== id));
  fecharModal('modal-lancamento');
  toast('Lançamento apagado.');
  verificarAlertas();
  renderDashboard();
  renderDiario();
  renderSemanal();
  renderMensal();
}

// ===== COMPONENTES =====
function barraCategoria(cat, valor, maxVal, limite) {
  const pct = limite ? Math.min((valor/limite)*100, 100) : (valor/maxVal)*100;
  const over = limite && valor > limite;
  return `
    <div class="cat-row">
      <div class="cat-row-header">
        <span class="cat-name">
          <span class="cat-dot" style="background:${cat.cor}"></span>
          ${esc(cat.nome)}
        </span>
        <span class="cat-value" style="color:${over?'var(--danger)':cat.cor}">
          ${R$(valor)}${limite?' / '+R$(limite):''}
        </span>
      </div>
      <div class="progress-bar-bg">
        <div class="progress-bar-fill ${over?'over-limit':''}" style="width:${pct}%;background:${cat.cor}"></div>
      </div>
    </div>`;
}

function itemLancamento(l) {
  const cor      = getCorCat(l.categoria);
  const desc     = l.descricao || l.subcategoria || l.categoria;
  const fixoBadge = l._fixo ? `<span class="badge-fixo">fixo</span>` : '';
  const clickFn  = l._fixo ? `irPara('agenda')` : `abrirLancamento('${l.id}')`;
  return `
    <div class="transaction-item" onclick="${clickFn}">
      <div class="transaction-dot" style="background:${cor}1a;color:${cor}">
        ${iconCat(l.categoria)}
      </div>
      <div class="transaction-info">
        <div class="transaction-desc">${esc(desc)}${fixoBadge}</div>
        <div class="transaction-meta">${formatarDataBR(l.data)} · ${esc(l.categoria)}${l.subcategoria?' · '+esc(l.subcategoria):''} · ${esc(l.conta)}</div>
      </div>
      <div class="transaction-valor ${l.tipo==='gasto'?'valor-gasto':'valor-receita'}">
        ${l.tipo==='gasto'?'−':'+'}${R$(l.valor)}
      </div>
    </div>`;
}

function emptyState(svgIcon, texto) {
  return `<div class="empty-state"><div>${svgIcon}</div><p>${texto}</p></div>`;
}

// ===== MODAIS =====
function fecharModal(id) { document.getElementById(id).classList.add('hidden'); }
function fecharModalFora(e, id) { if (e.target.id === id) fecharModal(id); }

function confirmar(titulo, texto, callback) {
  document.getElementById('modal-conf-titulo').textContent = titulo;
  document.getElementById('modal-conf-texto').textContent  = texto;
  document.getElementById('modal-conf-btn').onclick = callback;
  document.getElementById('modal-confirmacao').classList.remove('hidden');
}

// ===== TOAST =====
let _tt;
function toast(msg, dur = 3500) {
  const el = document.getElementById('toast');
  el.innerHTML = msg;
  el.classList.remove('hidden');
  clearTimeout(_tt);
  _tt = setTimeout(() => el.classList.add('hidden'), dur);
}

// ===== SANITIZAÇÃO =====
function esc(str) {
  if (!str) return '';
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

// ============================================================
//  FASE 2 — NOVOS DADOS INICIAIS
// ============================================================

const METAS_INICIAIS = [
  {
    id: 'meta_reserva',
    nome: 'Reserva de Emergência',
    descricao: 'Cofrinho PicPay — 1 mês de gastos',
    alvo: 6000,
    cor: '#34d399',
    movimentos: [],
  },
  {
    id: 'meta_ape',
    nome: 'Entrada do Apartamento',
    descricao: 'Meta: R$ 70.000 em 24 meses',
    alvo: 70000,
    cor: '#4f9cf9',
    movimentos: [],
  },
];

// Estado extra
let analiseMesOffset = 0;
let _honorariosValor = 0;

// ===== METAS — STORAGE =====
function getMetas() { return carregar('metas') || METAS_INICIAIS; }
function salvarMetas(lista) { salvar('metas', lista); }

function totalMeta(meta) {
  const inicial = meta.saldoInicial || 0;
  return inicial + meta.movimentos.reduce((a, m) => a + (m.tipo === 'entrada' ? m.valor : -m.valor), 0);
}

// ===== METAS — RENDER =====
function renderMetas() {
  const metas = getMetas();
  const container = document.getElementById('metas-lista');
  if (!container) return;

  container.innerHTML = metas.map(meta => {
    const guardado = Math.max(totalMeta(meta), 0);
    const pct      = Math.min((guardado / meta.alvo) * 100, 100);
    const falta    = Math.max(meta.alvo - guardado, 0);

    // Projeção
    const entradas = meta.movimentos.filter(m => m.tipo === 'entrada').slice(-3);
    let projecaoTxt = '';
    if (falta === 0) {
      projecaoTxt = '🎉 Meta atingida!';
    } else if (meta.prazo) {
      const hoje = new Date(); hoje.setHours(0,0,0,0);
      const prazoD = parseLocal(meta.prazo);
      const diasRestantes = Math.ceil((prazoD - hoje) / 86400000);
      if (diasRestantes < 0) {
        projecaoTxt = `Prazo vencido (${formatarDataBR(meta.prazo)})`;
      } else {
        projecaoTxt = `Prazo: ${formatarDataBR(meta.prazo)} — ${diasRestantes} dia${diasRestantes !== 1 ? 's' : ''}`;
      }
    } else if (entradas.length > 0) {
      const media = entradas.reduce((a,m) => a + m.valor, 0) / entradas.length;
      if (media > 0) {
        const deps = Math.ceil(falta / media);
        projecaoTxt = `~${deps} depósito${deps !== 1 ? 's' : ''} para concluir`;
      }
    }

    const movs = meta.movimentos.slice().reverse().slice(0, 5);

    return `
      <div class="meta-card">
        <div class="meta-header">
          <div>
            <div class="meta-titulo">${esc(meta.nome)}</div>
            <div class="meta-subtitulo">${esc(meta.descricao)}</div>
          </div>
          <div class="meta-valor-wrap">
            <div class="meta-valor">${R$(guardado)}</div>
            <div class="meta-alvo">de ${R$(meta.alvo)}</div>
          </div>
        </div>
        <div class="meta-progress-bg">
          <div class="meta-progress-fill" style="width:${pct}%;background:${meta.cor}"></div>
        </div>
        <div class="meta-footer">
          <span class="meta-pct">${pct.toFixed(1)}%</span>
          <span class="meta-projecao">${projecaoTxt || 'Faltam ' + R$(falta)}</span>
        </div>
        <div class="meta-actions">
          <button class="btn-success" onclick="abrirModalMeta('${meta.id}','entrada')"
                  style="flex:1;justify-content:center">
            ${icon('arrow-up',15)} Depositar
          </button>
          <button class="btn-danger" onclick="abrirModalMeta('${meta.id}','saida')"
                  style="flex:1;justify-content:center">
            ${icon('arrow-down',15)} Retirar
          </button>
          <button class="btn-icon" onclick="abrirModalMetaCrud('${meta.id}')" title="Editar meta" style="padding:8px">
            ${icon('edit',16)}
          </button>
          <button class="btn-icon" onclick="pedirApagarMeta('${meta.id}')" title="Apagar meta" style="padding:8px">
            ${icon('trash',16)}
          </button>
        </div>
        ${movs.length ? `
          <div class="meta-historico-titulo">Últimos movimentos</div>
          ${movs.map(m => `
            <div class="meta-mov">
              <span class="meta-mov-desc">${esc(m.descricao || (m.tipo==='entrada'?'Depósito':'Retirada'))}</span>
              <span class="meta-mov-data">${formatarDataBR(m.data)}</span>
              <span class="meta-mov-val ${m.tipo}">
                ${m.tipo === 'entrada' ? '+' : '−'}${R$(m.valor)}
              </span>
              <button class="btn-icon" onclick="pedirApagarMovMeta('${meta.id}','${m.id}')" title="Apagar">
                ${icon('trash',13)}
              </button>
            </div>`).join('')}
        ` : ''}
      </div>`;
  }).join('');

  // Atualiza atalhos no dashboard
  atualizarAtalhoMetas();
}

function atualizarAtalhoMetas() {
  const el = document.getElementById('dash-metas-resumo');
  if (!el) return;
  const metas = getMetas();
  const partes = metas.map(m => {
    const guardado = Math.max(totalMeta(m), 0);
    const pct = Math.min((guardado / m.alvo) * 100, 100);
    return `${m.nome.split(' ')[0]}: ${pct.toFixed(0)}%`;
  });
  el.textContent = partes.join(' · ');
}

// ===== MODAL META — DEPOSITAR / RETIRAR =====
function abrirModalMeta(metaId, tipo) {
  document.getElementById('modal-meta-titulo').textContent =
    tipo === 'entrada' ? 'Depositar na Meta' : 'Retirar da Meta';
  document.getElementById('modal-meta-id').value    = metaId;
  document.getElementById('modal-meta-tipo').value  = tipo;
  document.getElementById('modal-meta-valor').value = '';
  document.getElementById('modal-meta-desc').value  = '';
  document.getElementById('modal-meta-data').value  = dataHoje();
  document.getElementById('modal-meta').classList.remove('hidden');
}

function salvarMovimentoMeta() {
  const metaId = document.getElementById('modal-meta-id').value;
  const tipo   = document.getElementById('modal-meta-tipo').value;
  const valor  = parseFloat(document.getElementById('modal-meta-valor').value);
  const desc   = document.getElementById('modal-meta-desc').value.trim();
  const data   = document.getElementById('modal-meta-data').value;

  if (!valor || valor <= 0 || !data) { toast('Preencha valor e data.'); return; }

  const metas = getMetas();
  const meta  = metas.find(m => m.id === metaId);
  if (!meta) return;

  meta.movimentos.push({ id: Date.now().toString(), tipo, valor, descricao: desc, data });
  salvarMetas(metas);
  fecharModal('modal-meta');
  renderMetas();
  toast(`${tipo === 'entrada' ? 'Depósito' : 'Retirada'} de ${R$(valor)} registrado.`);
}

function pedirApagarMovMeta(metaId, movId) {
  confirmar('Apagar movimento', 'Remover este movimento da meta?', () => {
    const metas = getMetas();
    const meta  = metas.find(m => m.id === metaId);
    if (!meta) return;
    meta.movimentos = meta.movimentos.filter(m => m.id !== movId);
    salvarMetas(metas);
    fecharModal('modal-confirmacao');
    renderMetas();
    toast('Movimento removido.');
  });
}

// ===== ANÁLISE — RENDER =====
function renderAnalise() {
  const el = document.getElementById('analise-label');
  if (!el) return;

  const { ano, mes } = mesOffset(analiseMesOffset);
  const d = new Date(ano, mes, 1);
  el.textContent = d.toLocaleDateString('pt-BR', { month:'long', year:'numeric' });

  const lancamentos = lancamentosDoMes(ano, mes);
  const gastos = lancamentos.filter(l => l.tipo === 'gasto');
  const receitas = lancamentos.filter(l => l.tipo === 'receita');
  const totalGasto   = gastos.reduce((a,l) => a+l.valor, 0);
  const totalReceita = receitas.reduce((a,l) => a+l.valor, 0);

  // ── Donut por categoria ──
  const porCat = {};
  gastos.forEach(l => { porCat[l.categoria] = (porCat[l.categoria]||0) + l.valor; });
  const cats = getCategorias().filter(c => porCat[c.nome])
    .sort((a,b) => porCat[b.nome] - porCat[a.nome]);

  document.getElementById('analise-donut').innerHTML = cats.length
    ? renderDonut(cats.map(c => ({ label: c.nome, valor: porCat[c.nome], cor: c.cor })), totalGasto)
    : emptyState(icon('chart-bar',36), 'Nenhum gasto este mês.');

  // ── Barras dos últimos 6 meses ──
  const barData = [];
  for (let i = 5; i >= 0; i--) {
    const { ano: a, mes: m } = mesOffset(analiseMesOffset - i);
    const tot = lancamentosDoMes(a, m)
      .filter(l => l.tipo === 'gasto').reduce((acc,l) => acc+l.valor, 0);
    const label = new Date(a, m, 1).toLocaleDateString('pt-BR', { month:'short' })
                    .replace('.','');
    barData.push({ label, valor: tot, atual: i === 0 });
  }
  document.getElementById('analise-barras').innerHTML = renderBarChart(barData);

  // ── Stats ──
  const diasComGasto = new Set(gastos.map(l => l.data)).size;
  const diasNoMes    = new Date(ano, mes+1, 0).getDate();
  const mediaDiaria  = diasComGasto > 0 ? totalGasto / diasComGasto : 0;
  const maiorCat     = cats[0];

  document.getElementById('analise-stats').innerHTML = `
    <div class="stat-item">
      <div class="stat-label">Total gasto</div>
      <div class="stat-value" style="color:var(--danger)">${R$(totalGasto)}</div>
      <div class="stat-sub">${gastos.length} lançamento${gastos.length!==1?'s':''}</div>
    </div>
    <div class="stat-item">
      <div class="stat-label">Total receita</div>
      <div class="stat-value" style="color:var(--success)">${R$(totalReceita)}</div>
      <div class="stat-sub">${receitas.length} lançamento${receitas.length!==1?'s':''}</div>
    </div>
    <div class="stat-item">
      <div class="stat-label">Média por dia com gasto</div>
      <div class="stat-value">${R$(mediaDiaria)}</div>
      <div class="stat-sub">${diasComGasto} dia${diasComGasto!==1?'s':''} de gasto</div>
    </div>
    <div class="stat-item">
      <div class="stat-label">Maior categoria</div>
      <div class="stat-value" style="font-size:14px">${maiorCat ? esc(maiorCat.nome) : '—'}</div>
      <div class="stat-sub">${maiorCat ? R$(porCat[maiorCat.nome]) : 'sem dados'}</div>
    </div>`;
}

function mudarMesAnalise(dir) { analiseMesOffset += dir; renderAnalise(); }

// ── Gráfico donut (SVG) ──
function renderDonut(data, total) {
  if (!data.length) return '';
  const R = 52, cx = 64, cy = 64, stroke = 22;
  const r = R - stroke / 2;
  const circ = 2 * Math.PI * r;

  let offset = 0;
  const arcos = data.map(d => {
    const pct = d.valor / total;
    const arr  = `${(pct * circ).toFixed(2)} ${circ.toFixed(2)}`;
    const off  = (-offset * circ).toFixed(2);
    offset += pct;
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none"
              stroke="${d.cor}" stroke-width="${stroke}"
              stroke-dasharray="${arr}" stroke-dashoffset="${off}"
              transform="rotate(-90 ${cx} ${cy})"/>`;
  }).join('');

  const svg = `
    <svg width="128" height="128" viewBox="0 0 128 128" style="flex-shrink:0">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none"
              stroke="var(--border)" stroke-width="${stroke}"/>
      ${arcos}
      <text x="${cx}" y="${cy - 7}" text-anchor="middle"
            fill="var(--text-muted)" font-size="9" font-weight="600">GASTO</text>
      <text x="${cx}" y="${cy + 8}" text-anchor="middle"
            fill="var(--text)" font-size="12" font-weight="800">${R$(total)}</text>
    </svg>`;

  const legenda = `
    <div class="donut-legend">
      ${data.slice(0, 7).map(d => `
        <div class="donut-legend-row">
          <span class="donut-dot" style="background:${d.cor}"></span>
          <span class="donut-legend-label">${esc(d.label)}</span>
          <span class="donut-legend-val">${R$(d.valor)}</span>
        </div>`).join('')}
    </div>`;

  return `<div class="donut-wrap">${svg}${legenda}</div>`;
}

// ── Gráfico de barras — 6 meses ──
function renderBarChart(data) {
  const max = Math.max(...data.map(d => d.valor), 1);
  const cols = data.map(d => {
    const h = Math.max((d.valor / max) * 66, d.valor > 0 ? 4 : 0);
    return `
      <div class="bar-col">
        ${d.valor > 0 ? `<div class="bar-tip">${abrevR(d.valor)}</div>` : ''}
        <div class="bar-fill${d.atual ? ' current' : ''}"
             style="height:${h}px${d.atual ? ';background:var(--primary)' : ';background:var(--text-dim)'}"></div>
        <div class="bar-label">${esc(d.label)}</div>
      </div>`;
  }).join('');
  return `<div class="bar-chart">${cols}</div>`;
}

function abrevR(v) {
  if (v >= 1000) return `${(v/1000).toFixed(1)}k`;
  return `${Math.round(v)}`;
}

// ===== GOOGLE CALENDAR =====
function linkGoogleCalendar(f, ano, mes) {
  // Monta data no formato YYYYMMDD
  const dia = String(f.dia).padStart(2, '0');
  const mesStr = String(mes + 1).padStart(2, '0');
  const dataInicio = `${ano}${mesStr}${dia}`;
  const dataFim    = `${ano}${mesStr}${dia}`;

  const titulo  = encodeURIComponent(f.descricao);
  const detalhe = encodeURIComponent(`Valor: ${R$(f.valor)} · Conta: ${f.conta} · Categoria: ${f.categoria}`);

  // Regra de recorrência mensal
  const recur = encodeURIComponent('RRULE:FREQ=MONTHLY');

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${titulo}&dates=${dataInicio}/${dataFim}&details=${detalhe}&recur=${recur}`;
}

// ===== HONORÁRIOS 50/30/20 =====
function abrirModalHonorarios(valor) {
  _honorariosValor = valor;
  const v50 = valor * 0.5;
  const v30 = valor * 0.3;
  const v20 = valor * 0.2;

  document.getElementById('hon-total').textContent = R$(valor);
  document.getElementById('hon-split').innerHTML = `
    <div class="honorarios-row">
      <span class="honorarios-dot" style="background:#34d399"></span>
      <span class="honorarios-label">Amortização do carro</span>
      <span class="honorarios-pct">50%</span>
      <span class="honorarios-val">${R$(v50)}</span>
    </div>
    <div class="honorarios-row">
      <span class="honorarios-dot" style="background:#4f9cf9"></span>
      <span class="honorarios-label">Cofrinho / entrada do apê</span>
      <span class="honorarios-pct">30%</span>
      <span class="honorarios-val">${R$(v30)}</span>
    </div>
    <div class="honorarios-row">
      <span class="honorarios-dot" style="background:#fbbf24"></span>
      <span class="honorarios-label">Livre</span>
      <span class="honorarios-pct">20%</span>
      <span class="honorarios-val">${R$(v20)}</span>
    </div>`;

  document.getElementById('modal-honorarios').classList.remove('hidden');
}

function registrarDistribuicaoHonorarios() {
  const v = _honorariosValor;
  const hoje = dataHoje();
  const lista = getLancamentos();

  lista.push({ id: Date.now().toString(),       tipo:'gasto', valor: v*0.5, categoria:'Carro',       subcategoria:'Financiamento', data: hoje, conta:'Santander', descricao:'Amortização (honorários)' });
  lista.push({ id: (Date.now()+1).toString(),   tipo:'gasto', valor: v*0.3, categoria:'Imprevistos',  subcategoria:'Outros',        data: hoje, conta:'Santander', descricao:'Cofrinho / apê (honorários)' });

  salvar('lancamentos', lista);

  // Registrar 30% como depósito na meta do apê
  const metas = getMetas();
  const metaApe = metas.find(m => m.id === 'meta_ape');
  if (metaApe) {
    metaApe.movimentos.push({ id: Date.now().toString(), tipo:'entrada', valor: v*0.3, descricao:'Honorários (30%)', data: hoje });
    salvarMetas(metas);
  }

  fecharModal('modal-honorarios');
  renderDashboard();
  renderMetas();
  toast(`Distribuição registrada: ${R$(v*0.5)} → carro · ${R$(v*0.3)} → cofrinho.`, 5000);
}

// ===== COMPROVANTE (FORMULÁRIO ASSISTIDO) =====
function initComprovante() {
  const fileInput = document.getElementById('comprovante-file');
  if (!fileInput) return;

  fileInput.addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = ev => {
      const preview = document.getElementById('comprovante-preview');
      preview.src = ev.target.result;
      preview.classList.remove('hidden');
      mostrarSugestoes();
    };
    reader.readAsDataURL(file);
  });
}

function toggleComprovante() {
  const area = document.getElementById('comprovante-area');
  area.classList.toggle('hidden');
}

function mostrarSugestoes() {
  const container = document.getElementById('comprovante-sugestoes');
  // Pega os 3 últimos lançamentos como sugestão de referência
  const recentes = getLancamentos()
    .filter(l => l.tipo === 'gasto')
    .sort((a,b) => b.data.localeCompare(a.data) || parseInt(b.id)-parseInt(a.id))
    .slice(0, 3);

  if (!recentes.length) { container.innerHTML = ''; return; }

  container.innerHTML = `
    <div style="font-size:11px;font-weight:700;color:var(--text-dim);text-transform:uppercase;letter-spacing:.07em;margin-bottom:6px">
      Usar como base
    </div>
    ${recentes.map(l => `
      <div class="comprovante-sugestao-item" onclick="preencherComSugestao('${l.id}')">
        <span class="comprovante-sug-desc">${esc(l.descricao || l.categoria)}</span>
        <span class="comprovante-sug-meta">${esc(l.categoria)}</span>
        <span class="comprovante-sug-val">${R$(l.valor)}</span>
      </div>`).join('')}`;
}

function preencherComSugestao(id) {
  const l = getLancamentos().find(x => x.id === id);
  if (!l) return;
  setTipo('gasto');
  setTimeout(() => {
    document.getElementById('input-categoria').value = l.categoria;
    atualizarSubcategorias();
    setTimeout(() => {
      if (l.subcategoria) document.getElementById('input-subcategoria').value = l.subcategoria;
    }, 50);
    document.getElementById('input-conta').value    = l.conta;
    document.getElementById('input-descricao').value = l.descricao || '';
    document.getElementById('input-data').value     = dataHoje();
    document.getElementById('input-valor').focus();
  }, 50);
  toast('Campos preenchidos com base no lançamento anterior. Ajuste o valor.');
}

// ===== META CRUD (criar / editar / apagar metas) =====
function abrirModalMetaCrud(id = null) {
  metaCrudEditando = id;
  const titulo = document.getElementById('modal-mcrud-titulo');
  if (id) {
    const m = getMetas().find(x => x.id === id);
    if (!m) return;
    titulo.textContent = 'Editar Meta';
    document.getElementById('mcrud-nome').value          = m.nome;
    document.getElementById('mcrud-desc').value          = m.descricao || '';
    document.getElementById('mcrud-alvo').value          = m.alvo;
    document.getElementById('mcrud-cor').value           = m.cor || '#4f9cf9';
    document.getElementById('mcrud-saldo-inicial').value = m.saldoInicial || 0;
    document.getElementById('mcrud-prazo').value         = m.prazo || '';
  } else {
    titulo.textContent = 'Nova Meta';
    document.getElementById('mcrud-nome').value          = '';
    document.getElementById('mcrud-desc').value          = '';
    document.getElementById('mcrud-alvo').value          = '';
    document.getElementById('mcrud-cor').value           = '#4f9cf9';
    document.getElementById('mcrud-saldo-inicial').value = 0;
    document.getElementById('mcrud-prazo').value         = '';
  }
  document.getElementById('modal-meta-crud').classList.remove('hidden');
}

function salvarMetaCrud() {
  const nome         = document.getElementById('mcrud-nome').value.trim();
  const desc         = document.getElementById('mcrud-desc').value.trim();
  const alvo         = parseFloat(document.getElementById('mcrud-alvo').value);
  const cor          = document.getElementById('mcrud-cor').value;
  const saldoInicial = parseFloat(document.getElementById('mcrud-saldo-inicial').value) || 0;
  const prazo        = document.getElementById('mcrud-prazo').value;

  if (!nome || !alvo || alvo <= 0) { toast('Preencha nome e valor da meta.'); return; }

  const metas = getMetas();
  if (metaCrudEditando) {
    const idx = metas.findIndex(m => m.id === metaCrudEditando);
    if (idx >= 0) metas[idx] = { ...metas[idx], nome, descricao: desc, alvo, cor, saldoInicial, prazo };
  } else {
    metas.push({ id: 'meta_' + Date.now(), nome, descricao: desc, alvo, cor, saldoInicial, prazo, movimentos: [] });
  }
  salvarMetas(metas);
  fecharModal('modal-meta-crud');
  renderMetas();
  toast(`Meta "${nome}" salva.`);
}

function pedirApagarMeta(id) {
  const m = getMetas().find(x => x.id === id);
  if (!m) return;
  confirmar('Apagar meta', `Apagar a meta "${m.nome}" e todo o histórico de movimentos?`, () => {
    salvarMetas(getMetas().filter(x => x.id !== id));
    fecharModal('modal-confirmacao');
    renderMetas();
    toast('Meta apagada.');
  });
}
