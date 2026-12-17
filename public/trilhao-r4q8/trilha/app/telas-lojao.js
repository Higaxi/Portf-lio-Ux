/* telas-lojao: produto, troca (resgate), pedidos, extrato, favoritos, cupons, mais benefícios e Trilha + Celso Portiolli.
   Mesmas informações da Loja do app antigo (/trilhao-r4q8/app/lojao/...); visual da Trilha.
   O estado (pedidos feitos, favoritos, cupom resgatado, pacote escolhido) vale só para esta sessão do protótipo. */
(() => {
  const X = window.X, T = window.TRI;
  if (!X || !T) return;
  const { esc, fmt } = X;
  const L = "/trilhao-r4q8/app/covers/loja/";
  const HOJE = "16/12/2026";

  /* ---------- produtos da Loja (vitrine do app antigo) ---------- */
  // tipo: fisico (entrega com frete), voucher (BeFly, digital), incluso (Ubook Go, incluso no plano)
  const BF = "Black Friday Trilha", ST = "Stick Pele Multifuncional", CA = "Para a sua casa", PET = "Acessórios e Higiene Pet", VI = "Viagens para você e sua família", LI = "Meus Livros Digitais";
  const p = (id, marca, nome, de, por, img, cat, desc, o = {}) => ({ id, marca, nome, de, por, img: L + img + ".webp", cat, desc, tipo: "fisico", esgotado: false, ...o });
  X.D.PRODUTOS = [
    p("toalhas", "BUETTNER", "Kit 2 Toalhas Sociais Buettner Platine", 50, 20, "toalhas", BF, "Kit com 2 toalhas de rosto 100% algodão.", { esgotado: true, tipoCat: "Cama e banho" }),
    p("bule", "TRAMONTINA", "Bule Térmico Tramontina Exata Preto", 75, 20, "bule", BF, "Bule térmico de 1 L com ampola de vidro.", { esgotado: true, tipoCat: "Casa e cozinha" }),
    p("frigideira", "TRAMONTINA", "Frigideira Tramontina Turim 24 cm", 70, 20, "frigideira", BF, "Antiaderente, cabo baquelite.", { esgotado: true, tipoCat: "Casa e cozinha" }),
    p("fone-bud", "BUD AUDIO", "Fone Bluetooth Bud 5.4 ANC 34 h", 200, 80, "fone-bud", BF, "Cancelamento de ruído e 34 horas de bateria.", { tipoCat: "Eletrônicos" }),
    p("cafeteira", "ARNO", "Cafeteira Elétrica Arno Classic", 199, 100, "cafeteira", BF, "Para até 30 xícaras, 110 V ou 220 V.", { tipoCat: "Eletrodomésticos" }),
    p("br22", "BOCA ROSA", "Stick BR22 Amarelado Quente", 40, 20, "stick", ST, "Stick multifuncional Boca Rosa para pele.", { tipoCat: "Beleza" }),
    p("br10", "BOCA ROSA", "Stick BR10 Oliva Quente", 40, 20, "stick", ST, "Stick multifuncional Boca Rosa para pele.", { tipoCat: "Beleza" }),
    p("talheres", "TRAMONTINA", "Conjunto de Talheres Tramontina Leme", 0, 54, "talheres", CA, "24 peças em aço inox.", { tipoCat: "Casa e cozinha" }),
    p("panettone", "KOPENHAGEN", "Panettone Kopenhagen Chocolate", 0, 130, "panettone", CA, "Recheio de chocolate, 700 g.", { tipoCat: "Alimentos" }),
    p("jogo-cama", "BUETTNER", "Jogo de Cama Solteiro Buettner", 0, 100, "jogo-cama", CA, "Percal 150 fios, 3 peças.", { tipoCat: "Cama e banho" }),
    p("bola-pet", "BRAZUCA PET", "Brinquedo Mini Crazy Ball Brazuca", 0, 40, "bola-pet", PET, "Bola interativa para cães.", { tipoCat: "Pet" }),
    p("repelente", "ZEN", "Repelente Eletrônico Zen", 66, 45, "repelente", PET, "Repelente eletrônico silencioso.", { tipoCat: "Pet" }),
    ...[100, 300, 500].map((v) => p("viagem-" + v, "BEFLY TRAVEL", `Desconto de R$ ${v} na sua próxima viagem`, 0, v, "viagem-" + v, VI, "Voucher BeFly Travel para hotel ou pacote.", { tipo: "voucher", tipoCat: "Viagens" })),
    p("livro", "UBOOK", "Seu livro do mês chegou, pra ler", 0, 0, "livro", LI, "Livro digital do mês no Ubook Go, incluso na assinatura.", { tipo: "incluso", tipoCat: "Livros" }),
    p("audiolivro", "UBOOK", "Seu audiolivro do mês chegou, pra ouvir", 0, 0, "audiolivro", LI, "Audiolivro do mês no Ubook Go, incluso na assinatura.", { tipo: "incluso", tipoCat: "Livros" }),
  ];
  const prod = (id) => X.D.PRODUTOS.find((x) => x.id === id);

  /* ---------- estado da sessão ---------- */
  const S = (X.D.lojao = X.D.lojao || { favs: [], pedidos: [], cupom: null, pacote: null });
  const FLUENCY = { id: "76751607", nome: "Aulas com o Celso Portiolli", cr: 20, data: "26/11/2026", r: "parceiro", img: "estrela" };
  const gasto = () => S.pedidos.reduce((t, x) => t + x.cr, 0);
  const saldo = () => X.D.creditos - gasto();
  const ehFav = (id) => S.favs.includes(id);
  const heart = (on) => `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9.4C1.5 7.8 3.7 4.5 7.1 4.5c2 0 3.6 1.1 4.9 2.9 1.3-1.8 2.9-2.9 4.9-2.9 3.4 0 5.6 3.3 4.4 6.6-1.8 4.8-9.3 9.4-9.3 9.4z" fill="${on ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`;
  const cr = (n) => `${X.moeda(n)}<span class="lj-u">créditos</span>`;
  const naoAchou = (o) => X.pg("Loja", X.topo({ ic: "presente", k: "Loja", t: "Produto não encontrado", sub: "Esse item não está mais na vitrine.", cta2: ["Ver a Loja", "lojao"] }) + (o || ""));
  const bloco = (x) => ({ img: x.img, k: x.marca, t: x.nome, v: x.tipo === "incluso" ? "Incluso no plano" : `${x.de ? `<s class="lj-de">${x.de}</s>` : ""}${X.moeda(x.por)}`, tag: x.esgotado ? "Esgotado" : "", r: "produto/" + x.id });

  /* ---------- produto/<id> ---------- */
  X.tela("produto", (id) => {
    const x = prod(id);
    if (!x) return naoAchou();
    const preco = x.tipo === "incluso"
      ? `<div class="lj-preco"><span class="x-tag ok">Incluso no plano</span></div>`
      : `<div class="lj-preco">${x.de ? `<span class="lj-de2">De: <s>${x.de} créditos</s></span>` : ""}<span class="lj-por"><small>Por:</small>${X.moeda(x.por, "g")}<span class="lj-u">créditos</span></span>${x.de ? `<em class="x-tag la">−${Math.round((1 - x.por / x.de) * 100)}%</em>` : ""}</div>`;
    const fav = `<a class="lj-fav ${ehFav(x.id) ? "on" : ""}" data-acao="lj_favoritar" role="button" aria-pressed="${ehFav(x.id)}" aria-label="Favoritar">${heart(ehFav(x.id))}</a>`;
    const cta = x.esgotado
      ? `<button type="button" class="btn x-btn lj-off" disabled>Produto esgotado</button>${X.btn2("Avise-me quando chegar", "!lj_avise")}`
      : x.tipo === "incluso"
        ? X.btn("Abrir no Ubook Go", "!lj_ubook")
        : X.btn(`Trocar por ${x.por} créditos`, "resgate/" + x.id);
    const info = [["Marca", esc(x.marca)], ["Vitrine", esc(x.cat)], ["Tipo", esc(x.tipoCat)]];
    if (x.tipo !== "incluso") info.push(["Preço", `${x.de ? `<s class="lj-de">${x.de}</s> ` : ""}${x.por} créditos`]);
    if (x.de) info.push(["Você economiza", `${x.de - x.por} créditos`]);
    const entrega = x.tipo === "fisico"
      ? X.sec("Entrega e frete", X.lista([{ ic: "📦", t: "Entrega no seu endereço", s: "Pagamento do frete na finalização da compra.", d: `<span class="lj-link">Calcular</span>`, r: "!lj_frete" }]))
      : x.tipo === "voucher"
        ? X.sec("Como você recebe", X.lista([{ ic: "🎟️", t: "Voucher BeFly Travel", s: "Para hotel ou pacote. Fica em Meus pedidos depois da troca." }]))
        : X.sec("Como você recebe", X.lista([{ ic: "capelo", t: "No Ubook Go", s: "Incluso na assinatura: sem gastar créditos." }]));
    const mais = X.D.PRODUTOS.filter((o) => o.cat === x.cat && o.id !== x.id);
    return X.pg("Loja", `
      ${X.topo({ cls: "lj-prod", img: x.img, k: esc(x.marca), t: esc(x.nome), sub: esc(x.desc), extra: `<div class="lj-linha">${preco}${fav}</div>${x.esgotado ? `<span class="x-tag cz lj-esg">Produto esgotado</span>` : ""}` })}
      <div class="lj-cta">${cta}</div>
      ${entrega}
      ${X.sec("Informações", X.card(X.kv(info)))}
      ${mais.length ? X.sec("Mais de " + esc(x.cat), X.blocos(mais.map(bloco)), "Ver tudo", "lojao") : ""}`);
  }, { on: "loja" });
  X.titulo("produto", "Produto");

  X.acoes.lj_favoritar = (el) => {
    const id = T.arg;
    S.favs = ehFav(id) ? S.favs.filter((f) => f !== id) : [...S.favs, id];
    const on = ehFav(id);
    el.classList.toggle("on", on);
    el.setAttribute("aria-pressed", on);
    el.innerHTML = heart(on);
    X.toast(on ? "Guardado nos seus favoritos." : "Tirado dos favoritos.");
  };
  X.acoes.lj_avise = () => X.toast("Combinado: avisamos você quando o produto voltar ao estoque.");
  X.acoes.lj_ubook = () => X.toast("Demonstração: no app real abre o Ubook Go.");
  X.acoes.lj_frete = () => X.toast("Demonstração: no app real o frete é calculado pelo seu CEP.");

  /* ---------- resgate/<id>: confirmar a troca ---------- */
  const mini = (x) => `<div class="lj-mini"><img src="${x.img}" alt=""><span><small class="x-k">${esc(x.marca)}</small><b>${esc(x.nome)}</b><span class="lj-mini__p">${x.de ? `<s class="lj-de">${x.de}</s>` : ""}${X.moeda(x.por)}</span></span></div>`;
  X.tela("resgate", (id) => {
    const x = prod(id);
    if (!x) return naoAchou();
    if (x.esgotado || x.tipo === "incluso") {
      return X.pg("Confirmar troca", `${X.card(mini(x))}<div class="lj-cta">${X.aviso(x.esgotado ? "Este produto está esgotado e não pode ser trocado agora." : "Este item já é incluso no seu plano: não precisa trocar créditos.")}${X.btn2("Voltar ao produto", "produto/" + x.id)}</div>`);
    }
    const s0 = saldo(), s1 = s0 - x.por, falta = s1 < 0;
    const u = X.D.usuaria;
    const end = X.D.endereco || "Rua das Acácias, 120, ap. 32 · Vila Mariana · São Paulo/SP · CEP 04101-000";
    const entrega = x.tipo === "voucher"
      ? X.sec("Como você recebe", X.lista([{ ic: "🎟️", t: "Voucher BeFly Travel", s: `Enviado para ${esc(u.email)} e guardado em Meus pedidos.` }]))
      : X.sec("Endereço de entrega", X.lista([{ ic: "📦", t: esc(u.completo), s: esc(end), r: "conta/endereco" }])) + X.nota("Pagamento do frete na finalização da compra. Toque no endereço para alterar.");
    return X.pg("Confirmar troca", `
      ${X.passos(1, ["Produto", "Confirmar", "Pronto"])}
      ${X.sec("", X.card(mini(x)))}
      ${X.sec("Seus créditos", X.card(X.kv([["Saldo atual", cr(s0)], ["Esta troca", `<span class="lj-menos">− ${fmt(x.por)}</span>`], ["Saldo depois", falta ? `<span class="lj-menos">faltam ${fmt(-s1)}</span>` : cr(s1)]])))}
      ${entrega}
      <div class="lj-cta">${falta ? X.btn("Eu quero ganhar", "chances") : X.btn("Confirmar troca", "!lj_confirmar")}${X.btn2("Voltar", "!voltar")}</div>
      ${X.nota(`Vão sair ${x.por} créditos do seu saldo de ${fmt(s0)}. A troca vale para a missão “Troque 1 item na Loja”.`)}`);
  }, { on: "loja" });
  X.titulo("resgate", "Confirmar troca");

  X.acoes.lj_confirmar = () => {
    const x = prod(T.arg);
    if (!x) return;
    const n = 76751608 + S.pedidos.length;
    S.pedidos.unshift({ id: String(n), pid: x.id, nome: x.nome, cr: x.por, data: HOJE, img: x.img, tipo: x.tipo });
    X.vai("resgate-ok/" + x.id);
  };

  /* ---------- resgate-ok/<id> ---------- */
  X.tela("resgate-ok", (id) => {
    const x = prod(id);
    const ped = S.pedidos.find((o) => o.pid === id);
    if (!x || !ped) return `<div class="x-fx">${X.ok({ ic: "presente", t: "Nenhuma troca por aqui", sub: "Escolha um produto na Loja para trocar seus créditos.", cta: ["Ir à Loja", "lojao"] })}</div>`;
    const prazo = x.tipo === "voucher" ? `Voucher enviado para ${esc(X.D.usuaria.email)}` : "Acompanhe a entrega em Meus pedidos";
    const extra = `<div class="lj-okcard">${X.kv([["Pedido", "# " + ped.id], ["Data", ped.data], ["Créditos", `${fmt(ped.cr)} créditos`], [x.tipo === "voucher" ? "Entrega" : "Prazo", prazo]])}</div>
      <div class="lj-xp">${X.ico("estrela")}<span><b>+25 XP</b><small>Missão “Troque 1 item na Loja” cumprida</small></span></div>`;
    return `<div class="x-fx lj-ok">${X.ok({ img: x.img, k: "Troca confirmada", t: "Pedido feito!", sub: `${esc(x.nome)} é seu. Seu saldo agora é de ${fmt(saldo())} créditos.`, extra, cta: ["Ver meus pedidos", "pedidos"], cta2: ["Voltar à Loja", "lojao"] })}</div>`;
  }, { fx: 1 });
  X.titulo("resgate-ok", "Troca confirmada");

  /* ---------- pedidos ---------- */
  X.tela("pedidos", () => {
    const todos = [...S.pedidos.map((o) => ({ ...o, r: "produto/" + o.pid })), FLUENCY];
    return X.pg("Meus pedidos", `
      ${X.topo({ k: "Loja", t: "Meus pedidos", sub: "Tudo o que você trocou com seus créditos.", dados: [[todos.length, todos.length > 1 ? "pedidos" : "pedido"], [fmt(gasto() + FLUENCY.cr), "créditos usados"]] })}
      ${X.sec("Pedidos", X.lista(todos.map((o) => ({ ic: o.img, t: esc(o.nome), s: `Pedido feito em ${o.data} · ${o.cr} créditos<br>Pedido # ${o.id}`, tag: "Confirmado", tagc: "ok", r: o.r }))))}
      ${X.nota("As aulas também ficam em Trilha + Celso Portiolli: toque no pedido para abrir.")}
      <div class="lj-cta">${X.btn2("Continuar na Loja", "lojao")}</div>`);
  }, { on: "loja" });
  X.titulo("pedidos", "Meus pedidos");

  /* ---------- extrato ---------- */
  X.tela("extrato", () => {
    const linha = (t, s, v, mais) => ({ ic: mais ? "moeda" : "📤", t, s, d: `<span class="${mais ? "lj-mais" : "lj-menos"}">${mais ? "+" : "−"} ${v}</span>` });
    const usados = [...S.pedidos.map((o) => linha(esc(o.nome), "Usado em " + o.data, o.cr)), linha(FLUENCY.nome, "Usado em " + FLUENCY.data, FLUENCY.cr)];
    const painel = (i, itens) => `<div data-painel="lj-ext" ${i ? "hidden" : ""}>${X.lista(itens)}</div>`;
    return X.pg("Extrato de créditos", `
      ${X.topo({ ic: "moeda", k: "Saldo atual", t: `${fmt(saldo())} créditos`, sub: "Seus créditos para trocar na Loja.", cta: ["Eu quero ganhar", "chances"] })}
      ${X.abas(["Recebidos", "Utilizados", "Expirados"], 0, "lj-ext")}
      ${X.sec("Movimentação", painel(0, [linha("Pacote de novembro", "Recebido em 26/11/2026", 20, 1)]) + painel(1, usados) + painel(2, [{ ...linha("Créditos de agosto (90 dias)", "Expirou em 24/11/2026", 5), ic: "⏳" }]))}
      ${X.nota("Créditos de pacote valem enquanto a assinatura estiver ativa; os do álbum expiram em 60 dias.")}`, { bal: false });
  }, { on: "loja" });
  X.titulo("extrato", "Extrato de créditos");

  /* ---------- favoritos ---------- */
  X.tela("favoritos", () => {
    const fs = S.favs.map(prod).filter(Boolean);
    const corpo = fs.length
      ? X.sec(`${fs.length} ${fs.length > 1 ? "produtos guardados" : "produto guardado"}`, X.blocos(fs.map(bloco)))
      : `<div class="lj-vazio">${X.card(`<span class="lj-vazio__ic">${heart(false)}</span><b>Nenhum produto encontrado.</b><small>Toque no coração de um produto para guardar aqui.</small>`)}</div>`;
    return X.pg("Favoritos", `
      ${X.topo({ k: "Loja", t: "Favoritos", sub: "Os produtos que você guardou para trocar depois." })}
      ${corpo}
      <div class="lj-cta">${X.btn2("Ver a vitrine da Loja", "lojao")}</div>`);
  }, { on: "loja" });
  X.titulo("favoritos", "Favoritos");

  /* ---------- cupons especiais ---------- */
  const PASSOS = ["Toque em resgatar cupom.", "Copie o código ou o link.", "No site ou app do parceiro, insira o código no campo cupom de desconto."];
  const c = (id, marca, oferta, bf, passo, regras, prazo, cor) => ({ id, marca, oferta, bf, passo, regras, prazo, cor });
  const CUPONS = [
    c("cinepolis", "Cinépolis", "Ingressos com até 64% de desconto", 1, ["Acesse o site da Cinépolis e escolha a sessão", "Faça o cadastro com o CPF e o código resgatado", "Informe seus dados e pague", "Pronto: o voucher fica em Meus Pedidos"], ["Válido para até 10 ingressos", "Uma única utilização por CPF", "Consulte a sala mais perto de você"], "30 dias após o resgate", "#1b3f8f"),
    c("avon", "Avon", "70% OFF + 25% do cupom", 1, ["Acesse o site da Avon", "Escolha os produtos", "Aplique o cupom no pagamento"], ["Não cumulativo com outros cupons"], "30/11/26", "#c2185b"),
    c("stanley", "Stanley", "R$ 26 de desconto em compras acima de R$ 100", 1, ["Acesse o site da Stanley", "Monte o carrinho acima de R$ 100", "Aplique o cupom"], ["Compra mínima de R$ 100"], "30/11/26", "#2e6b3a"),
    c("cinemark", "Cinemark", "Ingressos com até 52% OFF", 0, ["Acesse o site da Cinemark", "Escolha a sessão", "Use o código no pagamento"], ["Uma utilização por CPF"], "31/12/26", "#b3121b"),
    c("descomplica", "Descomplica", "50% OFF na matrícula + 4 cursos de IA gratuitos", 1, ["Acesse descomplica.com.br", "Procure o curso e toque em começar agora", "Faça login ou crie sua conta", "Na etapa Pagamento, aplique o cupom"], ["Acumulativo com outras promoções", "Não cumulativo com outros cupons", "Cursos de IA acessíveis por 30 dias"], "30/11/26", "#0a7d5a"),
    c("natura", "Natura", "70% OFF + 8% de desconto", 0, ["Acesse o site da Natura", "Aplique o cupom no pagamento"], ["Não cumulativo"], "31/12/26", "#e0701a"),
    c("uci", "UCI", "Ingressos com até 50% de desconto", 0, ["Acesse o site da UCI", "Use o código no pagamento"], ["Uma utilização por CPF"], "31/12/26", "#5a2d91"),
    c("mapa", "Mapa Astral Premium", "80% de desconto", 0, ["Acesse o site", "Aplique o cupom"], ["Uma utilização por CPF"], "31/12/26", "#3b3f9a"),
  ];
  const cupom = (id) => CUPONS.find((x) => x.id === id);
  const codigo = (x) => "TRILHA-" + x.id.toUpperCase().slice(0, 8) + "-1226";
  const ini = (x) => `<b class="lj-ini" style="background:${x.cor}">${esc(x.marca[0])}</b>`;
  const liCupom = (x) => ({ ic: ini(x), t: esc(x.marca), s: esc(x.oferta), tag: S.cupom === x.id ? "Resgatado" : x.bf ? "Black Friday" : "", tagc: S.cupom === x.id ? "ok" : "la", r: "cupom/" + x.id });

  X.tela("cupons", () => {
    const resg = cupom(S.cupom);
    const disp = `<div data-painel="lj-cup">
      ${X.aviso(resg ? `Você já escolheu o cupom do mês: ${esc(resg.marca)}.` : "Você tem 1 cupom para escolher este mês.", "cupom")}
      ${X.sec("Escolha 1 de 4 marcas", X.lista(CUPONS.slice(0, 4).map(liCupom)))}
      ${X.sec("Outras marcas parceiras", X.lista(CUPONS.slice(4).map(liCupom)))}
    </div>`;
    const res = `<div data-painel="lj-cup" hidden>${resg
      ? X.sec("Seu cupom do mês", X.lista([{ ...liCupom(resg), s: `Código ${codigo(resg)} · prazo: ${esc(resg.prazo)}` }]))
      : `<div class="lj-vazio">${X.card(`<span class="lj-vazio__ic">${X.ico("cupom")}</span><b>Você ainda não resgatou nenhum benefício.</b><small>Escolha uma marca em Disponíveis.</small>`)}</div>`}</div>`;
    return X.pg("Cupons especiais", `
      ${X.topo({ ic: "cupom", k: "Cupom do mês", t: "Escolha e resgate seu cupom", sub: "1 cupom de desconto por mês nas marcas parceiras." })}
      ${X.abas(["Disponíveis", "Resgatados"], 0, "lj-cup")}
      ${disp}${res}
      ${X.nota("Aqui o cupom aparece em Resgatados assim que você resgata.")}`);
  }, { on: "loja" });
  X.titulo("cupons", "Cupons especiais");

  X.tela("cupom", (id) => {
    const x = cupom(id);
    if (!x) return X.pg("Cupons especiais", X.topo({ ic: "cupom", t: "Cupom não encontrado", cta2: ["Ver os cupons", "cupons"] }));
    const meu = S.cupom === x.id, outro = S.cupom && !meu;
    const acao = meu
      ? `<div class="lj-cod"><small>Seu código</small><b>${codigo(x)}</b>${X.btn2("Copiar código", "!copiar").replace("<a ", `<a data-txt="${codigo(x)}" `)}</div>`
      : outro
        ? `<button type="button" class="btn x-btn lj-off" disabled>Você já usou o cupom do mês</button>`
        : X.btn("Resgatar cupom", "!lj_cupom");
    return X.pg(esc(x.marca), `
      ${X.topo({ k: x.bf ? "Black Friday" : "Cupom do mês", t: esc(x.marca), sub: esc(x.oferta), extra: `<div class="lj-topoini">${ini(x)}</div>` , cls: "lj-cuptopo" })}
      <div class="lj-cta">${acao}</div>
      ${X.sec("Veja como aproveitar", `<ol class="lj-num">${PASSOS.map((t) => `<li>${t}</li>`).join("")}</ol>`)}
      ${X.sec("Passo a passo", X.card(`<ol class="lj-pp">${x.passo.map((t) => `<li>${esc(t)}</li>`).join("")}</ol>`))}
      ${X.sec("Confira as regras", X.card(`<ul class="lj-regras">${x.regras.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>${X.kv([["Prazo de utilização", esc(x.prazo)]])}`))}
      ${X.nota(meu ? "Código de demonstração do protótipo." : "1 cupom de desconto por mês nas marcas parceiras.")}`);
  }, { on: "loja" });
  X.titulo("cupom", "Cupom");

  X.acoes.lj_cupom = () => {
    if (S.cupom) return X.toast("Você já usou o cupom do mês.");
    S.cupom = T.arg;
    T.render();
    X.toast("Cupom resgatado: copie o código e use no site do parceiro.");
  };

  /* ---------- mais benefícios ---------- */
  const PACOTES = [
    ["Loja", "20 créditos", "para trocar por produtos e serviços na Loja", "moeda"],
    ["Streaming", "Trilha com +SBT", "streaming +SBT com novelas, programas e ao vivo", "📺"],
    ["SBT", "Participe do Programa do Ratinho", "lugar na plateia e bastidores do programa", "estrela"],
    ["SBT", "Bastidores do Domingo Legal", "um domingo no estúdio com o Celso Portiolli", "estrela"],
    ["SBT", "Plateia do Programa Silvio Santos", "um programa ao vivo com a Patricia Abravanel", "estrela"],
    ["SBT", "Jogue no Roda a Roda Jequiti", "concorra a uma vaga para rodar a roda", "estrela"],
    ["SBT", "Visita aos estúdios do SBT", "tour pelos cenários das novelas e programas", "estrela"],
  ];
  const PRECO_PAC = 2000;
  X.tela("beneficios", () => {
    const pac = PACOTES.map(([k, t, s, ic], i) => {
      const on = S.pacote === i;
      return `<a class="x-li lj-pac ${on ? "on" : ""}" data-acao="lj_pacote" data-i="${i}" role="button" aria-pressed="${on}">${X.ico(ic)}<span class="x-li__tx"><small class="lj-pk">${k}</small><b>${t}</b><small>${s}</small><span class="lj-pac__v">${X.moeda(PRECO_PAC)} créditos</span></span><em class="lj-add">${on ? "✓ Escolhido" : "+ Adicionar"}</em></a>`;
    }).join("");
    const total = S.pacote == null ? 0 : PRECO_PAC;
    return X.pg("Mais benefícios", `
      ${X.topo({ k: "Benefícios", t: "Seus benefícios de dezembro", sub: "Incluídos na sua assinatura." })}
      ${X.sec("", X.blocos([
        { ic: "cupom", k: "Cupom do mês", t: "Até 70% off em marcas parceiras", s: "Escolha 1 de 4 marcas · Cinépolis, Avon, Stanley, Cinemark", v: "Economize até R$ 40", r: "cupons" },
        { ic: "capelo", k: "Livro do mês", t: "O Poder do Hábito", s: "E-book e audiolivro liberados", v: "Vale R$ 45 na livraria", r: "produto/livro" },
        { ic: "estrela", k: "Parceiro", t: "Aulas com o Celso Portiolli", s: "30 dias de aulas no pacote extra", v: "Economize R$ 49", r: "parceiro" },
      ], "lj-benef"))}
      ${X.nota("Economia estimada com preços de referência.")}
      ${X.sec("Escolha o seu pacote de benefícios", `<p class="lj-sub">Cada pacote extra custa 2.000 créditos e soma chances, figuras e benefícios.</p>
        <div class="lj-saldo"><span>Seu saldo</span>${cr(saldo())}${X.btn2("Eu quero ganhar", "chances")}</div>
        <div class="x-lista lj-pacs">${pac}</div>`)}
      <div class="lj-total"><span><small>Total</small>${cr(total)}</span>${X.btn("Pagar com créditos", "!lj_pagar")}</div>`);
  }, { on: "loja" });
  X.titulo("beneficios", "Mais benefícios");

  X.acoes.lj_pacote = (el) => {
    const i = +el.dataset.i;
    S.pacote = S.pacote === i ? null : i;
    const sc = T.ph.querySelector(".sc"), y = sc ? sc.scrollTop : 0;
    T.render();
    const sc2 = T.ph.querySelector(".sc");
    if (sc2) sc2.scrollTop = y;
  };
  X.acoes.lj_pagar = () => {
    if (S.pacote == null) return X.toast("Escolha um pacote para continuar.");
    if (saldo() < PRECO_PAC) return X.toast(`Faltam ${fmt(PRECO_PAC - saldo())} créditos para este pacote. Toque em Eu quero ganhar.`);
    X.toast("Demonstração: pacote adicionado.");
  };

  /* ---------- parceiro: Trilha + Celso Portiolli ---------- */
  X.tela("parceiro", () => X.pg("Trilha + Celso Portiolli", `
    ${X.topo({ ic: "capelo", k: "Trilha + Celso Portiolli", t: "Aulas liberadas", sub: "Seu acesso está liberado: 30 dias de aulas com o Celso Portiolli. Bons estudos!", cta: ["Assistir às aulas", "!lj_fluency"] })}
    <div class="lj-cta">${X.btn2("Compartilhe a Trilha de Prêmios + Celso Portiolli no WhatsApp", "!lj_whats")}</div>
    ${X.sec("E tem mais!", X.blocos([
      { ic: "trevo", v: String(X.D.numerosMilhao), t: "chances nos sorteios", r: "meus-numeros" },
      { ic: "moeda", v: fmt(saldo()), t: "créditos na Loja", r: "lojao" },
      { ic: "cupom", v: S.cupom ? "0" : "1", t: "cupom de desconto", r: "cupons" },
      { ic: "estrela", v: "0", t: "figuras do álbum", r: "album" },
    ], "lj-mais4"))}
    <div class="lj-cta">${X.btn2("Ver outros pacotes", "beneficios")}</div>
    ${X.nota("Pedido de 26/11/2026 · 20 créditos · Pedido # 76751607.")}`), { on: "loja" });
  X.titulo("parceiro", "Trilha + Celso Portiolli");
  X.acoes.lj_fluency = () => X.toast("Demonstração: no app real abre as aulas.");
  X.acoes.lj_whats = () => X.toast("Demonstração: no app real abre o WhatsApp para compartilhar.");
})();
