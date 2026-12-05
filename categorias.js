// Categorias por nicho — usado pelo app (index.html). O bookmarklet (spy.js) tem a mesma lógica embutida.
window.CAT = (() => {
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


  return {
    classify,
    catColor,
    list: () => CATS.map((c) => c.n),
    custom: () => custom.slice(),
    setCustom(c) { custom = c; try { localStorage.setItem(LS, JSON.stringify(custom)); } catch (e) {} buildCats(); },
  };
})();
