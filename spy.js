(async () => {
  if (window.__vspy) { window.__vspy.panel.remove(); }
  const S = { map: new Map(), stop: false, busy: false };
  const ID_RE = /(?:Identifica[çc][ãa]o da biblioteca|ID da biblioteca|Library ID)\s*:?\s*(\d{6,})/i;
  const ID_RE_G = /(?:Identifica[çc][ãa]o da biblioteca|ID da biblioteca|Library ID)\s*:?\s*\d{6,}/gi;
  const MES = { jan: 0, fev: 1, feb: 1, mar: 2, abr: 3, apr: 3, mai: 4, may: 4, jun: 5, jul: 6, ago: 7, aug: 7, set: 8, sep: 8, out: 9, oct: 9, nov: 10, dez: 11, dec: 11 };
  const DATE_PT = /(\d{1,2})\s+de\s+([a-zç]{3})[a-zç]*\.?\s+de\s+(\d{4})/gi;
  const DATE_EN = /\b([A-Z][a-z]{2})[a-z]*\.?\s+(\d{1,2}),\s+(\d{4})/g;
  const DATE_NUM = /\b(\d{1,2})\/(\d{1,2})\/(\d{4})\b/g;
  // ---------- categorias ----------
  // Palavras sem acento. "!" na frente = sinal forte (vale 3). "$" no fim = palavra inteira.
  const BASE_CATS = [
    ['Encapsulados / suplementos', '!encapsul,!capsula,!suplement,termogenic,colagen,creatina,whey$,multivitamin,vitamina,!nutraceut,frascos,potes$,gomas$,gummies,seca barriga,queima de gordura,emagrecedor,anvisa,detox$,compre 3,compre 2'],
    ['Mercado imobiliário', '!imovel,!imoveis,!imobiliaria,!corretor,!creci,apartamento,apto$,casa a venda,casas a venda,aluguel,alugar,condominio,terreno,lote$,lotes$,quartos,suite$,suites$,beira mar,pe na areia,metros quadrados,m2$,m²,financiamento,minha casa minha vida,mcmv,studio$,studios$,flat$,cobertura,vista mar,area de lazer,rooftop'],
    ['Construtora / incorporadora', '!construtora,!incorporadora,empreendimento,lancamento imobiliario,na planta,entrega prevista,decorado,stand de vendas,breve lancamento,residencial,obras$,engenharia,unidades$,tabela de vendas'],
    ['Clínica de estética', '!estetica,!harmonizacao,!botox,toxina botulinica,preenchimento,bioestimulador,limpeza de pele,depilacao,criolipolise,drenagem,peeling,microagulhamento,rinomodelacao,bichectomia,fios de pdo,micropigmentacao,sobrancelha,cilios,lash$,lipo$,papada,flacidez,celulite,estrias,avaliacao gratuita,procedimento,clinica'],
    ['Odontologia', '!dentista,!odonto,implante dentario,implantes dentarios,lente de contato dental,lentes de contato dental,facetas,clareamento,ortodont,aparelho dental,protese dentaria,sorriso'],
    ['Saúde / médicos', '!medico,!medica$,consulta,cardiolog,dermatolog,nutricionista,psicolog,fisioterap,exames,laboratorio,plano de saude,telemedicina,ginecolog,pediatra,oftalmo,ortoped'],
    ['Infoproduto low ticket', ''],
    ['Infoproduto médio / high ticket', ''],
    ['Concursos', '!concurso,!edital,policia,pm-,pmsp,pm sp,aprovacao,aprovado,banca$,questoes,cespe,fgv$,vunesp,servidor publico'],
    ['Religioso / católico', '!catolic,!biblia,!terco,oracao,oracoes,jesus,deus$,igreja,santo$,santa$,nossa senhora,maria$,evangel,devocional,salmo,novena,fe$,cristao,crista$'],
    ['Moda / roupas e calçados', '!moda$,vestido,blusa,calca$,jeans,roupas,look$,looks$,tenis$,sandalia,bolsa$,bolsas$,colecao,plus size,lingerie,moda praia,biquini,camiseta,camisa$,body$,conjunto$'],
    ['Beleza / cosméticos', 'perfume,maquiagem,batom,shampoo,cabelo,skincare,serum$,hidratante,cosmetic,progressiva,kit capilar,base$,protetor solar'],
    ['Eletrônicos / celulares', '!iphone,celular,smartphone,notebook,airpods,apple watch,xiaomi,samsung,fone de ouvido,carregador,ipad,macbook'],
    ['Finanças / crédito / investimentos', '!investimento,!emprestimo,renda fixa,acoes$,bolsa de valores,trader,day trade,cripto,bitcoin,credito,consignado,cartao de credito,limpar nome,score$,consorcio,seguro$,fgts,renda extra'],
    ['Advocacia / jurídico', '!advogad,!advocacia,juridic,inss$,aposentadoria,revisao da vida toda,indenizacao,bpc$,loas$,trabalhista,direito do'],
    ['Educação / faculdade / idiomas', '!faculdade,graduacao,pos-graduacao,pos graduacao,ead$,vestibular,enem$,matricula,bolsa de estudo,escola,colegio,ingles$,espanhol,idiomas'],
    ['Fitness / academia', '!academia,musculacao,crossfit,personal trainer,pilates,treino funcional,hipertrofia'],
    ['Alimentação / delivery', '!restaurante,!delivery,ifood,pizza,hamburguer,lanche,cardapio,marmita,acai$,doces$,bolo$,bolos$,rodizio,cafeteria'],
    ['Automotivo', '!concessionaria,seminovo,seminovos,veiculo,carro$,carros$,moto$,motos$,test drive,oficina,funilaria,pneu,0km,auto center'],
    ['Turismo / viagens', '!turismo,!viagem,!viagens,pacote de viagem,passagem,passagens,hotel$,pousada,resort,cruzeiro,passeio,passeios,all inclusive,milhas'],
    ['Casa / móveis / decoração', 'moveis,sofa$,colchao,decoracao,planejados,cozinha planejada,marcenaria,tapete,cortina,persiana'],
    ['Energia solar', '!energia solar,placas solares,painel solar,paineis solares,conta de luz'],
    ['Pet', '!pet$,!pets$,cachorro,gato$,gatos$,racao,veterinar,banho e tosa'],
    ['Marketing / serviços B2B', '!agencia,marketing digital,trafego pago,gestao de trafego,gestor de trafego,criacao de sites,software,sistema de gestao,crm$,automacao,chatbot,saas$,erp$,contabilidade,contador'],
    ['E-commerce / produtos físicos', 'frete gratis,frete gratis,envio para todo,estoque,% off,parcele,compre agora,loja$,loja oficial,achadinho,pague na entrega,oferta relampago'],
  ];
  const INFO = '!hotmart,!kiwify,!eduzz,!monetizze,!cakto,!kirvano,!perfectpay,!ticto,!greenn,!lastlink,!e-book,!ebook,curso online,curso$,cursos$,aula$,aulas$,pdf$,metodo,!mentoria,!consultoria,sessao estrategica,high ticket,treinamento,acesso imediato,acesso vitalicio,area de membros,guia$,planner,apostila,masterclass,webinar,imersao,desafio de,bonus,garantia de 7 dias,100% online,certificado,modulos,templates,pack$,receitas,passo a passo,do zero';
  const HIGH = /mentoria|consultoria|aplicacao|agend(e|ar)|sessao estrategica|diagnostico|imersao|formacao|turma|lista de espera|vagas limitadas|webinar|aula gratuita|masterclass|lancamento|evento online|high ticket|ao vivo/;
  const LOW = /e-?book|pdf|planner|apostila|acesso imediato|\bkit\b|\bpack\b|receitas|templates|por apenas|so hoje|menos de r\$|preco de um/;
  const CHECKOUT = /hotmart|kiwify|eduzz|monetizze|cakto|kirvano|perfectpay|ticto|greenn|lastlink|pay\./;
  const norm = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  function compile(list) {
    return list.split(',').map((k) => k.trim()).filter(Boolean).map((k) => {
      let w = 1; if (k[0] === '!') { w = 3; k = k.slice(1); }
      let whole = false; if (k.endsWith('$')) { whole = true; k = k.slice(0, -1); }
      return { w, re: new RegExp('(?:^|[^a-z0-9])' + esc(norm(k)) + (whole ? '(?![a-z0-9])' : '')) };
    });
  }
  const LS = 'vspy_cats';
  let custom = [];
  try { custom = JSON.parse(localStorage.getItem(LS) || '[]'); } catch (e) {}
  let CATS = [];
  const INFO_K = compile(INFO);
  function buildCats() {
    CATS = custom.map(([n, k]) => ({ n, k: compile(k), custom: true })).concat(BASE_CATS.map(([n, k]) => ({ n, k: compile(k) })));
  }
  buildCats();
  function hits(keys, s) { let t = 0; for (const k of keys) if (k.re.test(s)) t += k.w; return t; }
  function precos(s) {
    const out = [];
    const num = (v) => +v.replace(/\./g, '').replace(',', '.');
    let m; const reP = /(?:(\d{1,2})\s?x\s?(?:de\s)?)?r\$\s?(\d{1,3}(?:\.\d{3})*(?:,\d{1,2})?|\d+(?:,\d{1,2})?)/g;
    while ((m = reP.exec(s))) { const v = num(m[2]); if (v > 0) out.push(m[1] ? v * +m[1] : v); }
    return out;
  }
  function classify(txt, pagina, destino) {
    const s = norm(txt + ' ' + destino), p = norm(pagina);
    const sc = [];
    for (const c of CATS) {
      if (!c.k.length) continue;
      const v = hits(c.k, s) + 2 * hits(c.k, p) + (c.custom ? 2 * hits(c.k, s) : 0);
      if (v) sc.push([c.n, v]);
    }
    const info = hits(INFO_K, s) + (CHECKOUT.test(norm(destino)) ? 5 : 0);
    let ticket = '';
    if (info >= 2) {
      const pr = precos(s);
      const max = pr.length ? Math.max(...pr) : 0;
      if (max) ticket = max < 100 ? 'low' : 'high';
      else ticket = HIGH.test(s) && !LOW.test(s) ? 'high' : 'low';
      sc.push([ticket === 'low' ? 'Infoproduto low ticket' : 'Infoproduto médio / high ticket', info + 1, max]);
    }
    sc.sort((a, b) => b[1] - a[1]);
    if (!sc.length) return { cats: ['Outros'], preco: 0 };
    const cats = [sc[0][0]];
    if (sc[1] && sc[1][1] >= 2 && sc[1][1] >= sc[0][1] * 0.4) cats.push(sc[1][0]);
    const inf = sc.find((x) => x[2] !== undefined);
    return { cats, preco: inf ? inf[2] : 0 };
  }
  const PAL = ['#0fb5ae', '#e07a2e', '#7a5af5', '#d6336c', '#2f9e44', '#1c7ed6', '#b08900', '#c2255c', '#0b7285', '#862e9c', '#5c940d', '#e8590c'];
  const catColor = (n) => { if (n === 'Outros') return '#8a9ba1'; let i = CATS.findIndex((c) => c.n === n); if (i < 0) i = n.length; return PAL[i % PAL.length]; };

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const h = (t, css, txt) => { const e = document.createElement(t); if (css) e.style.cssText = css; if (txt != null) e.textContent = txt; return e; };
  const fmt = (d) => d ? d.toLocaleDateString('pt-BR') : '—';

  function datesIn(s) {
    const out = [];
    let m;
    for (const re of [DATE_PT, DATE_EN, DATE_NUM]) {
      re.lastIndex = 0;
      while ((m = re.exec(s))) {
        let d = null;
        if (re === DATE_NUM) d = new Date(+m[3], +m[2] - 1, +m[1]);
        else if (re === DATE_EN) { const mo = MES[m[1].toLowerCase()]; if (mo != null) d = new Date(+m[3], mo, +m[2]); }
        else { const mo = MES[m[2].toLowerCase()]; if (mo != null) d = new Date(+m[3], mo, +m[1]); }
        if (d && !isNaN(d)) out.push({ i: m.index, d });
      }
    }
    return out.sort((a, b) => a.i - b.i).map((x) => x.d);
  }

  function cardFor(node) {
    let el = node.parentElement;
    while (el && el.parentElement && el.parentElement !== document.body) {
      const n = (el.parentElement.textContent.match(ID_RE_G) || []).length;
      if (n > 1) break;
      el = el.parentElement;
    }
    return el;
  }

  function parse(card, id) {
    const txt = card.innerText || card.textContent || '';
    const inactive = /\bInativo\b|\bInactive\b/i.test(txt);
    const active = !inactive && /\bAtivo\b|\bActive\b/i.test(txt);
    let line = (txt.match(/(?:Veicula[çc][ãa]o iniciada em|Started running on)[^\n]*/i) || [])[0];
    if (!line) { const idx = txt.search(ID_RE); line = txt.slice(Math.max(0, idx), idx + 300); }
    let ds = datesIn(line);
    if (!ds.length) ds = datesIn(txt);
    const start = ds[0] || null;
    const end = inactive && ds[1] ? ds[1] : new Date();
    const dias = start ? Math.max(1, Math.round((end - start) / 864e5) + 1) : 0;
    let vers = 1;
    const vm = txt.match(/(\d+)\s+(?:an[úu]ncios|ads)\s+(?:usam|use)/i);
    if (vm) vers = +vm[1];
    else if (/v[áa]rias vers[õo]es|multiple versions/i.test(txt)) vers = 2;
    const video = card.querySelector('video');
    const imgs = [...card.querySelectorAll('img')].filter((i) => {
      const r = i.getBoundingClientRect();
      return r.width >= 100 || i.naturalWidth >= 200 || (+i.getAttribute('width') || 0) >= 200;
    });
    let tipo = 'Texto/Outro';
    if (video) tipo = 'Vídeo';
    else if (imgs.length >= 2) tipo = 'Carrossel';
    else if (imgs.length === 1) tipo = 'Imagem';
    let thumb = video ? (video.getAttribute('poster') || '') : '';
    if (!thumb && imgs.length) thumb = imgs[0].currentSrc || imgs[0].src;
    let pagina = '—';
    for (const a of card.querySelectorAll('a[href]')) {
      const t = (a.textContent || '').trim();
      if (t.length > 1 && /facebook\.com\/(?!ads\/library|l\.php)/.test(a.href) && !/ver detalhes|see ad details|see summary/i.test(t)) { pagina = t; break; }
    }
    const copyEl = card.querySelector('div[style*="pre-wrap"]');
    const copy = (copyEl ? copyEl.textContent : '').trim();
    let destino = '';
    const out = card.querySelector('a[href*="l.facebook.com/l.php"], a[href^="http"]:not([href*="facebook.com"])');
    if (out) {
      try { let u = new URL(out.href); if (u.searchParams.get('u')) u = new URL(u.searchParams.get('u')); destino = u.hostname.replace(/^www\./, ''); } catch (e) {}
    }
    const score = Math.round((dias + 10 * (vers - 1)) * (active ? 1 : 0.5));
    const raw = (copy + ' ' + txt).replace(ID_RE_G, '');
    const { cats, preco } = classify(raw, pagina, destino);
    return { id, pagina, tipo, start, dias, vers, active, inactive, copy, thumb, destino, score, raw, cats, preco, el: card };
  }

  function scan() {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (ID_RE.test(n.nodeValue) && !panel.contains(n) ? 1 : 3),
    });
    let n;
    while ((n = w.nextNode())) {
      const id = (n.nodeValue.match(ID_RE) || [])[1];
      if (!id) continue;
      const card = cardFor(n);
      if (!card) continue;
      const prev = S.map.get(id);
      const ad = parse(card, id);
      if (prev && prev.thumb && !ad.thumb) ad.thumb = prev.thumb;
      S.map.set(id, ad);
    }
  }

  // ---------- painel ----------
  const T = '#0fb5ae';
  const panel = h('div', 'position:fixed;top:0;right:0;width:500px;height:100vh;background:#fff;color:#1c2b36;z-index:2147483647;box-shadow:-6px 0 24px rgba(0,0,0,.18);display:flex;flex-direction:column;font:13px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;');
  window.__vspy = { panel };
  const head = h('div', `background:${T};color:#fff;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;`);
  head.append(h('div', 'font-weight:700;font-size:15px;', '🔎 Espião de Anúncios Meta'));
  const close = h('button', 'background:transparent;border:0;color:#fff;font-size:20px;cursor:pointer;', '×');
  close.onclick = () => { S.stop = true; panel.remove(); };
  head.append(close);
  panel.append(head);

  const ctrl = h('div', 'padding:10px 14px;border-bottom:1px solid #e3eef0;display:flex;flex-direction:column;gap:8px;');
  const row = (...els) => { const r = h('div', 'display:flex;gap:6px;align-items:center;flex-wrap:wrap;'); r.append(...els); return r; };
  const btn = (t, primary) => { const b = h('button', `padding:6px 10px;border-radius:6px;cursor:pointer;font:inherit;font-weight:600;border:1px solid ${T};background:${primary ? T : '#fff'};color:${primary ? '#fff' : T};`, t); return b; };
  const sel = (opts) => { const s = h('select', 'padding:5px;border:1px solid #cfdfe2;border-radius:6px;font:inherit;'); for (const [v, l] of opts) { const o = h('option', '', l); o.value = v; s.append(o); } return s; };
  const inp = (v, w) => { const i = h('input', `width:${w}px;padding:5px;border:1px solid #cfdfe2;border-radius:6px;font:inherit;`); i.type = 'number'; i.value = v; return i; };

  const qtd = inp(150, 70);
  const bScroll = btn('Rolar e escanear', true);
  const bStop = btn('Parar');
  const bScan = btn('Escanear tela');
  const bCsv = btn('CSV');
  ctrl.append(row(h('span', '', 'Carregar até'), qtd, h('span', '', 'anúncios'), bScroll, bStop));
  ctrl.append(row(bScan, bCsv));
  const fTipo = sel([['', 'Todos os formatos'], ['Vídeo', 'Vídeo'], ['Imagem', 'Imagem'], ['Carrossel', 'Carrossel'], ['Texto/Outro', 'Outro']]);
  const fOrd = sel([['score', 'Mais escalados'], ['antigos', 'Início mais antigo'], ['recentes', 'Início mais recente'], ['vers', 'Mais versões'], ['dias', 'Mais dias no ar']]);
  const fAtivo = h('input'); fAtivo.type = 'checkbox'; fAtivo.checked = true;
  const fMin = inp(0, 55);
  const fBusca = h('input', 'flex:1;min-width:120px;padding:5px;border:1px solid #cfdfe2;border-radius:6px;font:inherit;'); fBusca.placeholder = 'filtrar por página/texto';
  const lAtivo = h('label', 'display:flex;gap:4px;align-items:center;'); lAtivo.append(fAtivo, h('span', '', 'Só ativos'));
  ctrl.append(row(fTipo, fOrd, lAtivo));
  ctrl.append(row(h('span', '', 'Mín. dias'), fMin, fBusca));
  const nova = h('input', 'flex:1;min-width:160px;padding:5px;border:1px solid #cfdfe2;border-radius:6px;font:inherit;');
  nova.placeholder = 'Nova categoria — ex.: Bíblia: biblia, etiope, 88 livros';
  const bNova = btn('＋ Categoria');
  ctrl.append(row(nova, bNova));
  const minhas = h('div', 'display:flex;gap:6px;flex-wrap:wrap;');
  ctrl.append(minhas);
  const status = h('div', 'color:#5b7480;font-size:12px;', 'Pronto. Faça a busca na Biblioteca e clique em "Rolar e escanear".');
  ctrl.append(status);
  panel.append(ctrl);
  const chips = h('div', 'padding:8px 10px;border-bottom:1px solid #e3eef0;display:flex;gap:6px;flex-wrap:wrap;max-height:150px;overflow:auto;background:#fff;');
  panel.append(chips);
  S.cat = '';
  const list = h('div', 'flex:1;overflow:auto;padding:8px 10px;background:#f5fafb;');
  panel.append(list);
  document.body.append(panel);

  function filtered() {
    const q = fBusca.value.trim().toLowerCase();
    let a = [...S.map.values()].filter((x) =>
      (!S.cat || x.cats.includes(S.cat)) &&
      (!fTipo.value || x.tipo === fTipo.value) &&
      (!fAtivo.checked || !x.inactive) &&
      x.dias >= (+fMin.value || 0) &&
      (!q || (x.pagina + ' ' + x.copy + ' ' + x.destino).toLowerCase().includes(q)));
    const k = fOrd.value;
    const t = (x) => (x.start ? +x.start : 0);
    a.sort((x, y) => k === 'antigos' ? t(x) - t(y) : k === 'recentes' ? t(y) - t(x) : k === 'vers' ? y.vers - x.vers || y.dias - x.dias : k === 'dias' ? y.dias - x.dias : y.score - x.score);
    return a;
  }

  function badge(t, bg, fg) { return h('span', `display:inline-block;padding:1px 7px;border-radius:10px;background:${bg};color:${fg || '#1c2b36'};font-size:11px;font-weight:600;margin:0 4px 3px 0;`, t); }

  function reclassify() { for (const x of S.map.values()) Object.assign(x, classify(x.raw, x.pagina, x.destino)); }
  function renderMinhas() {
    minhas.replaceChildren();
    custom.forEach(([n], i) => {
      const c = h('span', 'display:inline-flex;gap:4px;align-items:center;padding:2px 8px;border-radius:12px;background:#e0f6f5;font-size:12px;', n + ' ');
      const x = h('button', 'border:0;background:transparent;cursor:pointer;font-size:14px;color:#5b7480;', '×');
      x.title = 'Remover categoria';
      x.onclick = () => { custom.splice(i, 1); saveCustom(); };
      c.append(x); minhas.append(c);
    });
  }
  function saveCustom() {
    try { localStorage.setItem(LS, JSON.stringify(custom)); } catch (e) {}
    buildCats(); reclassify(); renderMinhas(); render();
  }
  bNova.onclick = () => {
    const v = nova.value; const i = v.indexOf(':');
    if (i < 1 || !v.slice(i + 1).trim()) { status.textContent = 'Use o formato  Nome: palavra1, palavra2'; return; }
    const n = v.slice(0, i).trim();
    custom = custom.filter((c) => c[0] !== n);
    custom.unshift([n, v.slice(i + 1)]);
    nova.value = ''; saveCustom();
  };
  function renderChips() {
    const keep = S.cat; S.cat = '';
    const base = filtered(); S.cat = keep;
    const cnt = new Map();
    for (const x of base) for (const c of x.cats) cnt.set(c, (cnt.get(c) || 0) + 1);
    chips.replaceChildren();
    const chip = (n, k, col) => {
      const on = S.cat === n;
      const c = h('button', `padding:4px 9px;border-radius:14px;cursor:pointer;font:600 12px system-ui,sans-serif;border:1.5px solid ${col};background:${on ? col : '#fff'};color:${on ? '#fff' : '#1c2b36'};`, `${n} (${k})`);
      c.onclick = () => { S.cat = on ? '' : n; render(); };
      chips.append(c);
    };
    chip('', base.length, T); chips.lastChild.textContent = `Todas (${base.length})`;
    [...cnt.entries()].sort((a, b) => (a[0] === 'Outros') - (b[0] === 'Outros') || b[1] - a[1]).forEach(([n, k]) => chip(n, k, catColor(n)));
    if (S.cat && !cnt.has(S.cat)) chip(S.cat, 0, catColor(S.cat));
  }

  function render() {
    renderChips();
    const a = filtered();
    list.replaceChildren();
    const cnt = { 'Vídeo': 0, 'Imagem': 0, 'Carrossel': 0 };
    for (const x of S.map.values()) if (cnt[x.tipo] != null) cnt[x.tipo]++;
    status.textContent = `${S.map.size} anúncios lidos (${cnt['Vídeo']} vídeo · ${cnt['Imagem']} imagem · ${cnt['Carrossel']} carrossel) — mostrando ${a.length}.`;
    a.slice(0, 400).forEach((x, i) => {
      const c = h('div', 'display:flex;gap:10px;background:#fff;border:1px solid #e3eef0;border-radius:10px;padding:8px;margin-bottom:8px;');
      const th = h('div', 'width:84px;height:84px;flex:none;border-radius:8px;background:#e3eef0;overflow:hidden;display:flex;align-items:center;justify-content:center;font-size:26px;color:#7a959f;', x.thumb ? null : (x.tipo === 'Vídeo' ? '▶' : '🖼'));
      if (x.thumb) { const im = h('img', 'width:100%;height:100%;object-fit:cover;'); im.src = x.thumb; th.append(im); }
      const b = h('div', 'flex:1;min-width:0;');
      b.append(h('div', 'font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;', `#${i + 1} · ${x.pagina}`));
      const bs = h('div', 'margin:3px 0;');
      for (const c of x.cats) bs.append(badge(c + (c.startsWith('Infoproduto') && x.preco ? ` · R$ ${Math.round(x.preco)}` : ''), catColor(c), '#fff'));
      bs.append(
        badge(`Escala ${x.score}`, T, '#fff'),
        badge(x.tipo, '#e0f6f5'),
        badge(`${x.dias} dias`, '#fff4d6'),
        badge(`${x.vers} ${x.vers > 1 ? 'versões' : 'versão'}`, x.vers > 1 ? '#ffe1e1' : '#eef2f3'),
        badge(`início ${fmt(x.start)}`, '#eef2f3'),
        badge(x.inactive ? 'Inativo' : 'Ativo', x.inactive ? '#eee' : '#dff5e3'));
      b.append(bs);
      if (x.destino) b.append(h('div', 'font-size:11px;color:#5b7480;', '↗ ' + x.destino));
      if (x.copy) b.append(h('div', 'font-size:12px;color:#33454f;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;', x.copy));
      const links = h('div', 'margin-top:4px;display:flex;gap:10px;font-size:12px;');
      const a1 = h('a', `color:${T};font-weight:600;`, 'Abrir anúncio'); a1.href = 'https://www.facebook.com/ads/library/?id=' + x.id; a1.target = '_blank';
      const a2 = h('a', `color:${T};font-weight:600;cursor:pointer;`, 'Ver na página');
      a2.onclick = () => { if (x.el && x.el.isConnected) { x.el.scrollIntoView({ behavior: 'smooth', block: 'center' }); x.el.style.outline = `3px solid ${T}`; setTimeout(() => (x.el.style.outline = ''), 2500); } };
      links.append(a1, a2);
      b.append(links);
      c.append(th, b);
      list.append(c);
    });
    if (!a.length) list.append(h('div', 'padding:20px;color:#5b7480;text-align:center;', S.map.size ? 'Nenhum anúncio com esses filtros.' : 'Nenhum anúncio lido ainda. Confira se você está em facebook.com/ads/library com resultados na tela.'));
  }

  async function autoScroll() {
    if (S.busy) return;
    S.busy = true; S.stop = false;
    const alvo = +qtd.value || 150;
    let last = -1, stall = 0;
    while (!S.stop) {
      scan();
      status.textContent = `Rolando… ${S.map.size}/${alvo} anúncios lidos`;
      if (S.map.size >= alvo) break;
      if (S.map.size === last) { if (++stall >= 5) break; } else stall = 0;
      last = S.map.size;
      window.scrollTo(0, document.documentElement.scrollHeight);
      await sleep(1600);
    }
    S.busy = false;
    render();
  }

  function csv() {
    const cols = ['posicao', 'id', 'pagina', 'categoria', 'categoria_2', 'preco_detectado', 'formato', 'inicio', 'dias_no_ar', 'versoes', 'status', 'indice_escala', 'destino', 'texto', 'link'];
    const esc = (v) => '"' + String(v ?? '').replace(/"/g, '""').replace(/\s+/g, ' ') + '"';
    const rows = filtered().map((x, i) => [i + 1, x.id, x.pagina, x.cats[0], x.cats[1] || '', x.preco ? Math.round(x.preco) : '', x.tipo, fmt(x.start), x.dias, x.vers, x.inactive ? 'Inativo' : 'Ativo', x.score, x.destino, x.copy, 'https://www.facebook.com/ads/library/?id=' + x.id].map(esc).join(';'));
    const blob = new Blob(['﻿' + cols.join(';') + '\n' + rows.join('\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'espiao-anuncios-' + new Date().toISOString().slice(0, 10) + '.csv';
    document.body.append(a); a.click(); a.remove();
  }

  bScroll.onclick = autoScroll;
  bStop.onclick = () => { S.stop = true; };
  bScan.onclick = () => { scan(); render(); };
  bCsv.onclick = csv;
  for (const e of [fTipo, fOrd, fAtivo]) e.onchange = render;
  for (const e of [fMin, fBusca]) e.oninput = render;

  renderMinhas(); scan(); render();
})();
