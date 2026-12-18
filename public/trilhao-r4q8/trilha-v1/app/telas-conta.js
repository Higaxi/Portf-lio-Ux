/* Trilha · módulo conta: mais, perfil, conta (dados, celular, endereço, histórico, pacotes, vale), indique, ajuda, regulamentos, manual, notificações.
   Informações do app do Trilhão (rotas /app/perfil, /app/conta/*, /app/indique, /app/ajuda, /app/regulamentos, menu Mais). */
(() => {
  const X = window.X, T = window.TRI;
  if (!X || !T) return;
  const U = X.D.usuaria;
  const AI = "/trilhao-r4q8/app/arte/icones/"; // ícones 3D do app do Trilhão
  const FACE = T.FACE;
  const CORPO = "/trilhao-r4q8/trilha-v1/a/personagem-padrao.svg";

  // estado da demonstração (some ao recarregar a página)
  const S = { cel: U.cel, end: null, emailEnviado: false, lidas: false, celPasso: 0, celNovo: "" };
  const mascCpf = (c) => "***.***." + String(c).slice(-6);
  const mascCel = (c) => { const d = String(c).replace(/\D/g, ""); return `(${d.slice(0, 2)}) ${d.slice(2, 3)}****-${d.slice(-4)}`; };
  const nomeCurto = () => U.completo.split(" ")[0] + " " + U.completo.split(" ").slice(-1)[0];

  /* ---------- peças locais ---------- */
  const sheet = (titulo, corpo) => {
    const ph = T.ph;
    ph.querySelector(".ct-sheet")?.remove();
    ph.insertAdjacentHTML("beforeend", `<div class="ct-sheet" role="dialog" aria-modal="true" aria-label="${X.esc(titulo)}"><button type="button" class="ct-sheet__fundo" data-acao="ct_fecha" aria-label="Fechar"></button><div class="ct-sheet__cx"><div class="ct-sheet__alca"></div><div class="ct-sheet__hd"><h3>${titulo}</h3><button type="button" class="ct-x" data-acao="ct_fecha" aria-label="Fechar">×</button></div><div class="ct-sheet__bd">${corpo}</div></div></div>`);
    requestAnimationFrame(() => ph.querySelector(".ct-sheet")?.classList.add("on"));
  };
  X.acoes.ct_fecha = () => {
    const sh = T.ph.querySelector(".ct-sheet");
    if (!sh) return;
    sh.classList.remove("on");
    setTimeout(() => sh.remove(), 250);
  };
  // pergunta que abre e fecha (uma aberta por vez no grupo)
  const sanfona = (itens, grupo) => `<div class="ct-sanf" data-grupo="${grupo}">${itens.map((i, j) => `<div class="ct-sanf__it ${i.on ? "on" : ""}"><button type="button" class="ct-sanf__q" data-acao="ct_sanf" aria-expanded="${i.on ? "true" : "false"}">${i.ic ? X.ico(i.ic) : ""}<span>${i.q}</span><i class="ct-mais" aria-hidden="true"></i></button><div class="ct-sanf__r"${i.on ? "" : " hidden"}>${i.r}</div></div>`).join("")}</div>`;
  X.acoes.ct_sanf = (b) => {
    const it = b.closest(".ct-sanf__it");
    const abrir = !it.classList.contains("on");
    it.parentElement.querySelectorAll(".ct-sanf__it").forEach((x) => {
      const on = x === it && abrir;
      x.classList.toggle("on", on);
      x.querySelector(".ct-sanf__q").setAttribute("aria-expanded", on);
      x.querySelector(".ct-sanf__r").hidden = !on;
    });
  };
  const copiar = (txt, rot = "Copiar") => `<a class="x-btn2 ct-copiar" data-acao="copiar" data-txt="${X.esc(txt)}">${rot}</a>`;

  /* ================= MAIS (menu da barra de baixo) ================= */
  const MENU = [
    ["Principal", [
      ["Início", "home", "🏠"], ["Sua trilha", "trilha", "estrela"], ["Sorteios", "sorteios", "trevo-nav"],
      ["Meus números", "meus-numeros", "🎟️"], ["Jogos", "jogos", "bola8"], ["Social: amigos e grupos", "social", "💬"], ["Loja", "lojao", AI + "sacola.webp"],
    ]],
    ["Benefícios", [
      ["Mais benefícios", "beneficios", AI + "brilho.webp"], ["Pacotes de boas notícias", "pacote", "presente"], ["Cupons especiais", "cupons", "cupom"],
      ["Álbum de figurinhas", "album", "📒"], ["Missões", "missoes", "🎯"], ["Conquistas", "conquistas", "trofeu"], ["Livro do mês e parceiros", "parceiro", "capelo"],
    ]],
    ["Loja", [["Meus pedidos", "pedidos", AI + "caixa.webp"], ["Favoritos", "favoritos", "❤️"], ["Extrato de créditos", "extrato", "moeda"]]],
    ["Sua conta", [
      ["Meu personagem", "personagem", FACE], ["Meus dados e assinatura", "conta", AI + "cofrinho.webp"], ["Meus pacotes", "conta/pacotes", "presente"],
      ["Vale Trilha", "conta/vale", "cupom"], ["Endereço de entrega", "conta/endereco", "📍"], ["Trocar celular", "conta/celular", AI + "celular.webp"],
      ["Histórico de pagamento", "conta/historico", "🧾"], ["Indique e ganhe", "indique", "presente"],
    ]],
    ["Ajuda", [["Dúvidas frequentes", "ajuda", AI + "ajuda.webp"], ["Regulamentos", "regulamentos", "📄"], ["Manual do app", "manual", "📘"], ["Site da Trilha de Prêmios", "site", "🌐"]]],
  ];
  X.tela("mais", () => X.pg("Mais",
    `<a class="ct-eu" data-ir="perfil"><span class="ct-eu__av"><img src="${FACE}" alt=""></span><span class="ct-eu__tx"><b>${nomeCurto()}</b><small>Meu perfil · Elo Bronze</small></span><span class="ct-eu__seta">${X.s("chev", 18, 2.4)}</span></a>`
    + `<div class="ct-atalhos">${[["3", "números no milhão", "meus-numeros"], [X.moeda(X.D.creditos), "créditos na Loja", "extrato"], ["1", "pacote esperando", "pacote"]].map(([v, l, r]) => `<a data-ir="${r}"><b>${v}</b><small>${l}</small></a>`).join("")}</div>`
    + MENU.map(([t, itens]) => X.sec(t, X.lista(itens.map(([n, r, ic]) => ({ t: n, r, ic }))))).join("")
    + X.sec("", X.lista([
      { t: "Baixar o app", ic: "📲", r: "!demo", cls: "ct-demo-baixar" },
      { t: "Sair da Trilha de Prêmios", ic: "🚪", r: "!ct_sair", cls: "ct-sair" },
    ]))
    + X.nota("Trilha de Prêmios · protótipo. Versão: tecla L ou 3 toques no logo da Home."),
  ));
  X.titulo("mais", "Mais");
  X.acoes.ct_sair = () => { X.toast("Você saiu da Trilha de Prêmios."); setTimeout(() => X.vai("site"), 500); };

  /* ================= PERFIL ================= */
  const ELO = [
    ["Bronze", "Todo assinante começa aqui", "Seu nível", ["Check-in diário que vale +15 XP", "Missões de hoje com +30 XP cada", "1 raspadinha grátis por semana"]],
    ["Prata", "3 meses seguidos com a assinatura em dia", "em 1 mês", ["+1 raspadinha grátis por dia", "5% de volta em créditos no que trocar na Loja", "Moldura Prata no personagem"]],
    ["Gold", "6 meses seguidos com a assinatura em dia", "em 4 meses", ["+1 número da sorte no sorteio do milhão todo mês", "Frete grátis na Loja", "Baú da semana com prêmio em dobro"]],
    ["Platina", "12 meses seguidos com a assinatura em dia", "em 10 meses", ["10% de volta em créditos na Loja", "1 pacote extra grátis a cada 3 meses", "Vitrines da Loja 24 h antes de todo mundo"]],
    ["Esmeralda", "18 meses seguidos com a assinatura em dia", "em 16 meses", ["+2 números da sorte por mês", "Look Esmeralda exclusivo para o personagem", "Torneios exclusivos nos Social Games"]],
    ["Diamante", "24 meses seguidos com a assinatura em dia", "em 22 meses", ["Baú lendário todo mês", "15% de volta em créditos na Loja", "Atendimento VIP no WhatsApp", "Convite para o sorteio do milhão ao vivo"]],
  ];
  const eloPainel = (i) => {
    const [n, req, quando, bens] = ELO[i];
    return `<div class="ct-elo__hd"><span class="ct-elo__sel ct-elo--${i}"></span><span><b>Elo ${n}</b><small>${req}</small></span><em class="x-tag ${i ? "" : "ok"}">${quando}</em></div><ul class="ct-elo__bens">${bens.map((b) => `<li>${b}</li>`).join("")}</ul>${i ? '<p class="ct-elo__mais">E tudo dos níveis anteriores.</p>' : ""}`;
  };
  X.tela("perfil", () => X.pg("Meu perfil",
    X.topo({
      k: "Elo Bronze", t: nomeCurto(), sub: "Assinante desde setembro de 2026",
      extra: `<img class="ct-corpo" src="${CORPO}" alt="">${X.btn2("Editar personagem", "personagem", "claro ct-topo-bt")}`, cls: "ct-topo-perfil",
      dados: [["0", "XP no total", "trilha"], ["7", "dias seguidos"], ["0", "medalhas", "conquistas"]],
    })
    + X.sec("Rumo ao nível Prata", X.card(`<div class="ct-rumo"><b>Mês 2 de 3</b><span class="x-tag">Falta 1 mês</span></div>${X.barra(66)}<p class="ct-p">No nível Prata você ganha <b>+1 raspadinha grátis por dia</b>. Falta 1 mês com a assinatura em dia.</p>`))
    + X.sec("Seu Elo", `<div class="ct-elo"><div class="ct-elo__trilho" role="tablist">${ELO.map(([n], i) => `<button type="button" role="tab" class="${i ? "" : "on"}" data-acao="ct_elo" data-i="${i}" aria-selected="${!i}"><span class="ct-elo__sel ct-elo--${i}"></span>${i ? "" : "<small>você</small>"}${n}</button>`).join("")}</div><div class="x-card ct-elo__painel">${eloPainel(0)}</div></div>`
      + X.nota("O Elo sobe a cada mês seguido com a assinatura em dia. Se atrasar, volta um nível, sem perder o que já ganhou."))
    + X.sec("Minha coleção", X.blocos([
      { ic: FACE, t: "4 peças", s: "do personagem", r: "personagem" },
      { ic: "trofeu", t: "0/23", s: "medalhas", r: "conquistas" },
      { ic: "📒", t: "0/48", s: "figurinhas", r: "album" },
    ], "ct-colecao"))
    + X.sec("", X.lista([{ ic: AI + "cofrinho.webp", t: "Meus dados e assinatura", s: "Trilha + Celso Portiolli · Pix", r: "conta" }])),
  ));
  X.titulo("perfil", "Meu perfil");
  X.acoes.ct_elo = (b) => {
    const el = b.closest(".ct-elo");
    el.querySelectorAll("[data-acao=ct_elo]").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); });
    el.querySelector(".ct-elo__painel").innerHTML = eloPainel(+b.dataset.i);
  };

  /* ================= CONTA ================= */
  const PACOTES = [
    ["lojao", "Loja", "Loja", "20 créditos para trocar por produtos e serviços na Loja", AI + "sacola.webp"],
    ["globoplay", "Streaming", "Trilha com +SBT", "streaming +SBT com novelas, programas e ao vivo", AI + "tv.webp"],
    ["bianca-andrade", "SBT", "Participe do Programa do Ratinho", "lugar na plateia e bastidores do programa", AI + "batom.webp"],
    ["giovanna-antonelli", "SBT", "Bastidores do Domingo Legal", "um domingo no estúdio com o Celso Portiolli", AI + "brilho.webp"],
    ["ana-maria", "SBT", "Plateia do Programa Silvio Santos", "um programa ao vivo com a Patricia Abravanel", AI + "panela.webp"],
    ["angelica", "SBT", "Jogue no Roda a Roda Jequiti", "concorra a uma vaga para rodar a roda", "estrela"],
    ["thiaguinho", "SBT", "Visita aos estúdios do SBT", "tour pelos cenários das novelas e programas", AI + "microfone.webp"],
  ];
  const endTxt = () => (S.end ? `${S.end.rua}, ${S.end.num || "s/n"}${S.end.comp ? " · " + S.end.comp : ""} · ${S.end.bairro} · ${S.end.cidade}/${S.end.uf}` : "");

  const contaHub = () => X.pg("Meus dados",
    X.topo({
      k: "Assinatura ativa", t: "Trilha + Celso Portiolli", sub: "R$ 20/mês · pagamento por Pix",
      dados: [["26/12", "próxima cobrança"], ["Pix", "forma de pagamento"], ["R$ 20", "por mês"]],
    })
    + X.sec("Pagamento", X.lista([
      { ic: AI + "cofrinho.webp", t: "Gerenciar assinatura", s: "Trilha + Celso Portiolli · R$ 20/mês", r: "!ct_assin" },
      { ic: "💠", t: "Alterar forma de pagamento", s: "Pix · próxima cobrança em 26/12/2026", r: "!ct_pagto" },
      { ic: "🧾", t: "Histórico", s: "Pagamentos dos últimos 3 meses", r: "conta/historico" },
    ]))
    + X.sec("Dados de cadastro", X.lista([
      { ic: FACE, t: U.completo, s: "CPF " + mascCpf(U.cpf), cls: "ct-fixo" },
      { ic: AI + "celular.webp", t: "Número do celular", s: mascCel(S.cel), r: "conta/celular" },
      { ic: "✉️", t: "E-mail", s: U.email, tag: S.emailEnviado ? "Link enviado" : "Não verificado", tagc: S.emailEnviado ? "" : "ou", r: "!ct_email" },
      { ic: "📍", t: "Endereço", s: S.end ? endTxt() : "Nenhum endereço cadastrado.", tag: S.end ? "" : "Cadastre", tagc: "cz", r: "conta/endereco" },
    ]))
    + X.sec("Mais da sua conta", X.lista([
      { ic: "presente", t: "Meus Pacotes", r: "conta/pacotes" },
      { ic: "cupom", t: "Vale Trilha", r: "conta/vale" },
      { ic: "📄", t: "Regulamentos", r: "regulamentos" },
      { ic: "presente", t: "Indique e Ganhe", s: "+10 créditos por amigo", r: "indique" },
      { ic: AI + "ajuda.webp", t: "Dúvidas frequentes", r: "ajuda" },
    ])),
  );
  X.acoes.ct_assin = () => sheet("Gerenciar assinatura",
    `<div class="ct-plano"><small class="x-k">SBT</small><b>Trilha + Celso Portiolli</b><span>R$ 20/mês</span></div>
    <ul class="ct-check">${["30 dias de aulas de comunicação com o Celso Portiolli", "1 número da sorte para concorrer a R$ 1 milhão", "1 número da sorte para concorrer a viagens toda semana", "Desconto de até 50% em grandes marcas (1 cupom)", "2 figuras colecionáveis para o álbum", "Livro e audiolivro do mês (Ubook Go)"].map((b) => `<li>${b}</li>`).join("")}</ul>
    <a class="ct-novos" data-ir="beneficios"><span>Quer conhecer novos benefícios?</span><b>Eu quero!</b></a>
    <a class="ct-perigo" data-acao="demo" data-msg="Demonstração: no app real, o cancelamento pede confirmação e mostra o que você perde.">Cancelar minha assinatura</a>`);
  X.acoes.ct_pagto = () => sheet("Alterar pagamento",
    `${X.kv([["Pix", '<em class="x-tag ok">Ativo</em>'], ["Valor", "R$ 20/mês"], ["Próxima cobrança em", "26/12/2026"]])}
    <p class="ct-imp"><b>Importante:</b> a cada cobrança enviamos um código Pix novo, com validade de 24 horas. Avisamos quando ele for liberado.</p>
    <a class="x-btn2" data-acao="demo" data-msg="Demonstração: aqui você cadastraria o cartão de crédito.">Mudar para cartão de crédito</a>`);
  X.acoes.ct_email = () => {
    S.emailEnviado = true;
    X.toast(`Enviamos um link de confirmação para ${U.email}. (demonstração)`);
    T.ph.querySelectorAll(".x-li").forEach((li) => { if (li.textContent.includes("E-mail")) { const t = li.querySelector(".x-tag"); if (t) { t.textContent = "Link enviado"; t.className = "x-tag"; } } });
  };

  const contaCelular = () => {
    const passo = S.celPasso;
    return X.pg("Trocar celular",
      X.topo({ ic: AI + "celular.webp", t: "Confirme o número cadastrado", sub: "É nele que chegam os códigos de entrada e os avisos dos sorteios." })
      + X.sec("", X.card(`<small class="ct-rot">Número cadastrado</small><b class="ct-num">${mascCel(S.cel)}</b>`))
      + (passo === 0 ? `<div class="ct-acoes">${X.btn2("Quero trocar este número", "!ct_cel_trocar")}</div>` : "")
      + (passo === 1 ? X.sec("Novo número", `<div class="x-form">${X.campo({ l: "Novo celular com DDD", id: "ct-cel", ph: "(11) 91234-5678", tipo: "tel", modo: "numeric", v: S.celNovo })}${X.btn("Enviar código por SMS", "!ct_cel_envia")}${X.btn2("Cancelar", "!ct_cel_cancela")}</div>`) : "")
      + (passo === 2 ? X.sec("Digite o código", `<div class="x-form">${X.nota(`Enviamos um código de 6 dígitos para ${X.esc(S.celNovo)}.`, "ct-nota0")}${X.campo({ l: "Código", id: "ct-cod", ph: "000000", modo: "numeric", dica: "No protótipo, qualquer código de 6 dígitos vale." })}${X.btn("Confirmar troca", "!ct_cel_ok")}${X.btn2("Usar outro número", "!ct_cel_trocar")}</div>`) : ""),
    );
  };
  X.acoes.ct_cel_trocar = () => { S.celPasso = 1; T.render(); };
  X.acoes.ct_cel_cancela = () => { S.celPasso = 0; T.render(); };
  X.acoes.ct_cel_envia = () => {
    const i = T.ph.querySelector("#ct-cel");
    if (i.value.replace(/\D/g, "").length !== 11) { i.setAttribute("aria-invalid", "true"); i.focus(); X.toast("Digite o celular com DDD: 11 números."); return; }
    S.celNovo = i.value; S.celPasso = 2; T.render();
    X.toast("Código enviado por SMS. (demonstração)");
  };
  X.acoes.ct_cel_ok = () => {
    const i = T.ph.querySelector("#ct-cod");
    if (i.value.replace(/\D/g, "").length !== 6) { i.setAttribute("aria-invalid", "true"); i.focus(); X.toast("O código tem 6 números."); return; }
    S.cel = S.celNovo; S.celPasso = 0; S.celNovo = "";
    X.vai("conta");
    X.toast("Celular trocado. Os avisos agora chegam no número novo.");
  };

  const contaEndereco = () => {
    const e = S.end || { nome: U.completo };
    return X.pg("Endereço",
      X.topo({ ic: "📍", t: S.end ? "Seu endereço de entrega" : "Cadastre seu endereço", sub: "É para onde vão os produtos que você resgata na Loja." })
      + X.sec("", `<form class="x-form ct-form" onsubmit="return false">
        ${X.campo({ l: "Nome de quem recebe", id: "ct-nome", v: e.nome || "" })}
        ${X.campo({ l: "CEP", id: "ct-cep", v: e.cep || "", ph: "00000-000", modo: "numeric", dica: "Não sabe o CEP? Procure nos Correios." })}
        ${X.campo({ l: "Rua", id: "ct-rua", v: e.rua || "" })}
        <div class="ct-2">${X.campo({ l: "Número", id: "ct-numero", v: e.num || "", modo: "numeric" })}${X.campo({ l: "Complemento", id: "ct-comp", v: e.comp || "", ph: "Opcional" })}</div>
        ${X.marca("Endereço sem número", e.num === "" && !!S.end, "ct-semnum")}
        ${X.campo({ l: "Bairro", id: "ct-bairro", v: e.bairro || "" })}
        <div class="ct-2 ct-2b">${X.campo({ l: "Cidade", id: "ct-cidade", v: e.cidade || "" })}${X.campo({ l: "UF", id: "ct-uf", v: e.uf || "", ph: "SP" })}</div>
        ${X.btn("Salvar endereço", "!ct_end_salva")}
      </form>`),
    );
  };
  X.acoes.ct_end_salva = () => {
    const v = (id) => T.ph.querySelector("#" + id);
    const semNum = v("ct-semnum").checked;
    const obrig = ["ct-nome", "ct-cep", "ct-rua", "ct-bairro", "ct-cidade", "ct-uf"].concat(semNum ? [] : ["ct-numero"]);
    let erro = null;
    obrig.forEach((id) => {
      const el = v(id);
      const ruim = id === "ct-cep" ? el.value.replace(/\D/g, "").length !== 8 : id === "ct-uf" ? !/^[A-Za-z]{2}$/.test(el.value.trim()) : !el.value.trim();
      el.setAttribute("aria-invalid", ruim ? "true" : "false");
      if (ruim && !erro) erro = el;
    });
    if (erro) { erro.focus(); X.toast("Confira os campos marcados em vermelho."); return; }
    S.end = { nome: v("ct-nome").value.trim(), cep: v("ct-cep").value, rua: v("ct-rua").value.trim(), num: semNum ? "" : v("ct-numero").value.trim(), comp: v("ct-comp").value.trim(), bairro: v("ct-bairro").value.trim(), cidade: v("ct-cidade").value.trim(), uf: v("ct-uf").value.trim().toUpperCase() };
    X.vai("conta");
    X.toast("Endereço salvo. Os resgates da Loja vão para ele.");
  };

  const contaHistorico = () => X.pg("Histórico",
    X.topo({ k: "Assinatura ativa", t: "Histórico de pagamento", sub: "Próxima cobrança: 26/12/2026" })
    + X.sec("Movimentações", `<p class="ct-sub">Últimos 3 meses</p>` + X.lista([
      { ic: "💠", t: "Assinatura Trilha + Celso Portiolli", s: "novembro de 2026 · Pagamento via Pix · 26/11/2026", d: "R$ 20,00" },
    ]) + `<div class="ct-status"><em class="x-tag ok">✓ Pagamento realizado</em></div>`)
    + `<div class="ct-acoes">${X.btn2("Extrato completo", "extrato")}</div>`,
  );

  const contaPacotes = () => X.pg("Meus pacotes",
    X.topo({ ic: "presente", t: "A cada pacote, novas boas notícias", sub: "Pacotes chegam com a mensalidade, os pacotes extras e as missões." })
    + X.sec("Seus pacotes", X.lista([{ ic: "presente", t: "Pacote de novembro", s: "Mensalidade · Fechado · toque para abrir", tag: "Abrir", r: "pacote/abrir" }]))
    + X.sec("Comprar pacotes extras", `<p class="ct-sub">Cada pacote extra custa 2.000 créditos e soma chances, figuras e benefícios. Seu saldo: ${X.moeda(X.D.creditos)}</p>`
      + `<div class="ct-pacs">${PACOTES.map(([id, k, t, s, ic]) => `<div class="ct-pac">${X.ico(ic)}<div class="ct-pac__tx"><small class="x-k">${k}</small><b>${t}</b><small>${s}</small><span class="ct-pac__pr">${X.moeda(2000)}</span></div><a class="ct-pac__bt" data-ir="pagar/pacote-${id}">Contratar</a></div>`).join("")}</div>`)
    + X.nota("Igual ao app real: um pacote extra por vez."),
  );

  const contaVale = () => X.pg("Vale Trilha",
    X.topo({ ic: "cupom", k: "Vale Trilha", t: "Entre no clube com o Vale Trilha!", sub: "Tem um Vale Trilha? Digite o código e aproveite todos os benefícios." })
    + X.sec("", `<div class="x-form">${X.campo({ l: "Código do Vale Trilha", id: "ct-vale", ph: "Ex.: TRILHA2026" })}${X.btn("Entrar na Trilha de Prêmios", "!ct_vale")}</div>`)
    + X.nota("Dica do protótipo: o código TRILHA2026 libera um pacote."),
  );
  X.acoes.ct_vale = () => {
    const i = T.ph.querySelector("#ct-vale");
    const c = i.value.trim().toUpperCase();
    if (c === "TRILHA2026") { i.setAttribute("aria-invalid", "false"); X.toast("Vale aceito: 1 pacote de boas notícias liberado."); setTimeout(() => X.vai("pacote"), 600); return; }
    i.setAttribute("aria-invalid", "true");
    X.toast(c ? "Esse código não é válido. Confira e tente de novo." : "Digite o código do seu Vale Trilha.");
  };

  X.tela("conta", (arg) => ({ celular: contaCelular, endereco: contaEndereco, historico: contaHistorico, pacotes: contaPacotes, vale: contaVale })[arg]?.() || contaHub());
  X.titulo("conta", "Minha conta");

  /* ================= INDIQUE ================= */
  const LINK = "https://trilhadepremios.com.br/convite/MARIA-7Q2K";
  X.tela("indique", () => X.pg("Indique e Ganhe",
    X.topo({
      ic: "presente", k: "Indique e Ganhe", t: "Chame a família e ganhe créditos",
      dados: [["+10", "créditos para você por indicação concluída"], ["+10", "créditos para seu amigo ao assinar"]],
    })
    + X.sec("Compartilhe seu convite", X.card(`<small class="ct-rot">Seu link</small><b class="ct-link">${LINK}</b><small class="ct-rot">Código <b>MARIA-7Q2K</b></small><div class="ct-2 ct-2c">${copiar(LINK, "Copiar link")}<a class="btn x-btn ct-zap" data-acao="ct_zap">Compartilhar</a></div>`))
    + X.sec("Como funciona", `<ol class="ct-passos">${["Compartilhe seu link com quem você quer indicar.", "Seu amigo se cadastra e assina um plano pelo link.", "Os dois recebem +10 créditos automaticamente."].map((t, i) => `<li><i>${i + 1}</i><span>${t}</span></li>`).join("")}</ol>`)
    + X.sec("Suas indicações", `<div class="x-card ct-vazio">${X.ico("👥")}<p>Você ainda não possui indicados para a Trilha de Prêmios.</p></div>`)
    + X.sec("", X.lista([{ ic: "📄", t: "Regulamento do Indique e Ganhe", s: "10 créditos para você e 10 para ele, sem limite", r: "regulamentos/indique" }])),
  ));
  X.titulo("indique", "Indique e Ganhe");
  X.acoes.ct_zap = () => X.toast("Demonstração: abriria o WhatsApp com o seu link de convite.");

  /* ================= AJUDA ================= */
  const FAQ = [
    ["Como funciona a Trilha de Prêmios?", "É uma assinatura mensal de R$ 20 que entrega um pacote de benefícios todo mês: números da sorte para os sorteios, créditos na Loja, cupons de desconto e figuras do álbum."],
    ["Quando acontecem os sorteios?", "O milhão é sorteado todo mês e as viagens toda semana, com resultado pela Loteria Federal. As datas de cada sorteio ficam no card dele, em Números da sorte."],
    ["Como pago com Pix?", "A cada mês geramos um código Pix novo, que vale por 24 horas. Se ele vencer, você fica sem as chances daquele mês."],
    ["Os créditos expiram?", "Os créditos do álbum expiram em 60 dias. Os de pacote valem enquanto a assinatura estiver ativa."],
    ["O que são os Social Games?", "Jogos 1 contra 1 do clube (Chute a Gol, Raspadinha, sinuca, dominó, memória, poker, blackjack, bacará, Bac Bo, roleta e Jockey Club) valendo os seus créditos da Loja: você aposta, joga contra outro assinante e quem ganha leva a mesa."],
  ];
  X.tela("ajuda", () => X.pg("Ajuda",
    X.topo({ ic: AI + "ajuda.webp", k: "Ajuda", t: "Como podemos ajudar?" })
    + X.sec("Perguntas frequentes", sanfona(FAQ.map(([q, r], i) => ({ q, r: `<p>${r}</p>`, on: i === 0 })), "faq"))
    + X.sec("Não achou a resposta?", X.card(`<p class="ct-p">Fale com o atendimento da Trilha de Prêmios.</p><div class="ct-acoes0">${X.btn2("💬 Falar com o atendimento", "!ct_atend")}</div>`))
    + X.sec("", X.lista([
      { ic: "📘", t: "Manual do app", s: "Como funcionam trilha, baús, créditos e sorteios", r: "manual" },
      { ic: "📄", t: "Regulamentos", s: "As regras de cada parte da Trilha de Prêmios", r: "regulamentos" },
    ])),
  ));
  X.titulo("ajuda", "Dúvidas frequentes");
  X.acoes.ct_atend = () => X.toast("Demonstração: abriria a conversa com o atendimento.");

  /* ================= REGULAMENTOS ================= */
  const REG = [
    ["milhao", "Sorteio mensal de R$ 1 milhão", "trevo", "Título de capitalização de pagamento mensal. Concorre quem está com a mensalidade em dia na data do sorteio. Resultado pela Loteria Federal; prêmio entregue em barras de ouro."],
    ["viagens", "Sorteios semanais de viagens", "✈️", "Um número da sorte por assinatura ativa, a cada semana. Viagem para o ganhador e até 3 acompanhantes, com prazo de 12 meses para usar."],
    ["jogos", "Raspadinha e Chute a Gol", "bola8", "Jogos com créditos da Loja. O resultado é sorteado no momento da compra ou da cobrança. Créditos não têm valor em dinheiro."],
    ["trilha", "Trilha de prêmios", "estrela", "Cada ação no app vale XP. As paradas abrem baús com créditos, números da sorte, figurinhas e roupas do personagem. A temporada tem 6 mundos e 30 paradas."],
    ["lojao", "Loja e créditos", "moeda", "Créditos de pacote valem enquanto a assinatura estiver ativa; os do álbum expiram em 60 dias. Produtos sujeitos à disponibilidade na sua região."],
    ["indique", "Indique e Ganhe", "presente", "Cada amigo que assinar pelo seu link dá 10 créditos para você e 10 para ele, sem limite de indicações."],
    ["privacidade", "Política de privacidade", "🔒", "Usamos CPF, celular e e-mail só para a assinatura, os sorteios e os avisos que você aceitou receber. Você pode pedir a exclusão a qualquer momento."],
  ];
  X.tela("regulamentos", (arg) => X.pg("Regulamentos",
    X.topo({ ic: "📄", t: "Regulamentos", sub: "As regras de cada parte da Trilha de Prêmios. Textos de exemplo do protótipo." })
    + X.sec("", sanfona(REG.map(([id, q, ic, r]) => ({ q, ic, on: id === arg, r: `<p>${r}</p><a class="x-btn2 ct-pdf" data-acao="demo" data-msg="Demonstração: baixaria o PDF do regulamento “${q}”.">Baixar o PDF</a>` })), "reg")),
  ));
  X.titulo("regulamentos", "Regulamentos");

  /* ================= MANUAL DO APP ================= */
  const MAN = [
    ["assinatura", "Assinatura", AI + "cofrinho.webp", [
      ["O que é", "A Trilha de Prêmios é uma assinatura mensal de R$ 20 que entrega um pacote de benefícios todo mês."],
      ["O que vem no plano Trilha + Celso Portiolli", "1 número da sorte para concorrer a R$ 1 milhão · 1 número da sorte para concorrer a viagens toda semana · desconto de até 50% em grandes marcas (1 cupom) · 2 figuras colecionáveis para o álbum · livro e audiolivro do mês (Ubook Go) · 30 dias de aulas com o Celso Portiolli."],
      ["Pagamento por Pix", "A cada cobrança enviamos um código Pix novo, com validade de 24 horas. Se ele vencer, você fica sem as chances daquele mês."],
    ], ["Meus dados e assinatura", "conta"]],
    ["pacotes", "Pacotes", "presente", [
      ["Pacotes de boas notícias", "Pacotes chegam com a mensalidade, os pacotes extras e as missões. A cada pacote, novas boas notícias: números, créditos, cupons e figurinhas."],
      ["Pacotes extras", "Cada pacote extra custa 2.000 créditos e soma chances, figuras e benefícios: Loja, +SBT e experiências nos programas do SBT."],
      ["Vale Trilha", "Tem um Vale Trilha? Digite o código em Sua conta e aproveite todos os benefícios."],
    ], ["Meus pacotes", "conta/pacotes"]],
    ["trilha", "Trilha e XP", "estrela", [
      ["Como funciona", "Cada ação no app vale XP. A temporada tem 6 mundos e 30 paradas; as paradas abrem baús."],
      ["Como ganhar XP", "Check-in diário: +15 XP. Missões de hoje: até +30 XP cada. No Chute a Gol, cada gol vale +4 XP."],
      ["Missões", "Cada missão mostra quanto XP vale e quando renova. O Baú da semana abre com 15 missões feitas."],
    ], ["Ver a trilha", "trilha"]],
    ["baus", "Baús", "🧰", [
      ["O que tem nos baús", "Créditos, números da sorte, figurinhas e roupas do personagem."],
      ["Quando abrem", "O próximo baú comum da Praia do Rio abre com 100 XP. O Baú da semana abre com 15 missões."],
    ], ["Ver missões", "missoes"]],
    ["creditos", "Créditos e Loja", "moeda", [
      ["Para que servem", "Créditos são trocados por produtos e serviços na Loja e valem nos Social Games. Créditos não têm valor em dinheiro."],
      ["Validade", "Os créditos de pacote valem enquanto a assinatura estiver ativa. Os do álbum expiram em 60 dias."],
      ["Entrega", "Os produtos vão para o endereço de entrega cadastrado e estão sujeitos à disponibilidade na sua região."],
    ], ["Ir à Loja", "lojao"]],
    ["sorteios", "Sorteios", "trevo", [
      ["R$ 1 milhão todo mês", "Título de capitalização de pagamento mensal. Concorre quem está com a mensalidade em dia na data do sorteio. Resultado pela Loteria Federal; prêmio entregue em barras de ouro. Próximo: " + X.D.sorteioMilhao + "."],
      ["Viagens toda semana", "Um número da sorte por assinatura ativa, a cada semana. Viagem para o ganhador e até 3 acompanhantes, com prazo de 12 meses para usar."],
      ["Sorteios dos parceiros", "Virada de Sonhos, Barone Prêmios, Sortudão, Bolada Pix, 68 Prêmios e Lary Premiações: as datas ficam no card de cada um, em Sorteios."],
    ], ["Meus números", "meus-numeros"]],
    ["jogos", "Jogos", "bola8", [
      ["Social Games", "Jogos 1 contra 1 do clube valendo os seus créditos da Loja: você aposta, joga contra outro assinante e quem ganha leva a mesa."],
      ["Raspadinha e Chute a Gol", "O resultado é sorteado no momento da compra ou da cobrança."],
    ], ["Ver jogos", "jogos"]],
    ["elo", "Elo", "trofeu", [
      ["Como sobe", "O Elo sobe a cada mês seguido com a assinatura em dia. Se atrasar, volta um nível, sem perder o que já ganhou."],
      ["Níveis", "Bronze, Prata (3 meses), Gold (6), Platina (12), Esmeralda (18) e Diamante (24 meses seguidos)."],
    ], ["Meu perfil e Elo", "perfil"]],
    ["indique", "Indique e Ganhe", "presente", [
      ["Como funciona", "Cada amigo que assinar pelo seu link dá 10 créditos para você e 10 para ele, sem limite de indicações."],
    ], ["Indicar agora", "indique"]],
  ];
  X.tela("manual", () => X.pg("Manual do app",
    X.topo({ ic: "📘", k: "Manual", t: "Como funciona a Trilha de Prêmios", sub: "Trilha, baús, créditos e sorteios: tudo o que você precisa saber, por seção." })
    + `<nav class="ct-indice" aria-label="Seções do manual">${MAN.map(([id, t]) => `<button type="button" data-acao="ct_man" data-s="${id}">${t}</button>`).join("")}</nav>`
    + MAN.map(([id, t, ic, itens, [lt, lr]]) => `<section class="x-sec ct-man" id="ct-man-${id}"><div class="sh"><h3>${t}</h3></div><div class="x-card ct-man__cx">${X.ico(ic, "ct-man__ic")}${itens.map(([h, p]) => `<div class="ct-man__it"><b>${h}</b><p>${p}</p></div>`).join("")}<a class="ct-man__ir" data-ir="${lr}">${lt} ${X.s("chev", 14, 2.6)}</a></div></section>`).join("")
    + X.nota("Regras completas em Regulamentos.")
    + `<div class="ct-acoes">${X.btn2("Ver regulamentos", "regulamentos")}</div>`,
  ));
  X.titulo("manual", "Manual do app");
  X.acoes.ct_man = (b) => {
    const sc = T.ph.querySelector(".sc");
    const alvo = T.ph.querySelector("#ct-man-" + b.dataset.s);
    if (!sc || !alvo) return;
    b.parentElement.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    b.parentElement.scrollTo({ left: b.offsetLeft - 16, behavior: "smooth" });
    const hd = (sc.querySelector(".hd")?.offsetHeight || 0) + (T.ph.querySelector(".ct-indice")?.offsetHeight || 0);
    sc.scrollTo({ top: alvo.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - hd - 6, behavior: "smooth" });
  };

  /* ================= NOTIFICAÇÕES ================= */
  const AVISOS = [
    ["Hoje", [
      ["trevo", "Sorteio hoje: Virada de Sonhos", "Hoje às 20h. Veja o sorteio e seus números.", "sorteio/sonhos-buq", "Sorteio"],
      ["presente", "É hora de abrir seu pacote!", "1 pacote de boas notícias esperando por você.", "pacote", "Pacote"],
      ["🎯", "Missão renova em 05h33", "Jogue 2 partidas de Sinuca: falta 1 para ganhar +15 XP.", "missoes", "Missão"],
    ]],
    ["Esta semana", [
      [AI + "caixa.webp", "Baú quase pronto", "Praia do Rio: faltam 100 XP para o baú comum.", "trilha", "Trilha"],
      ["moeda", "R$ 40 de volta em dezembro", "Sua assinatura já se pagou 2× este mês.", "extrato", "Créditos"],
      ["trofeu", "Sorteio de R$ 1 milhão", X.D.sorteioMilhao + ". Você tem " + X.D.numerosMilhao + " números.", "milhao", "Sorteio"],
    ]],
  ];
  X.tela("notificacoes", () => X.pg("Notificações",
    `<div class="ct-notif-hd"><span>${S.lidas ? "Tudo lido" : "6 avisos novos"}</span>${S.lidas ? "" : '<a data-acao="ct_lidas">Marcar todos como lidos</a>'}</div>`
    + AVISOS.map(([g, itens]) => X.sec(g, X.lista(itens.map(([ic, t, s, r, tag]) => ({ ic, t, s, r, tag, cls: S.lidas ? "ct-lida" : "ct-nova" })), "ct-notif"))).join("")
    + X.nota("Os avisos também chegam por SMS no celular cadastrado."),
  ));
  X.titulo("notificacoes", "Notificações");
  X.acoes.ct_lidas = () => { S.lidas = true; T.render(); X.toast("Todos os avisos marcados como lidos."); };

  /* ---------- máscaras dos campos ---------- */
  const mascara = (el, f) => el && el.addEventListener("input", () => { el.value = f(el.value.replace(/\D/g, "")); el.removeAttribute("aria-invalid"); });
  X.depois.push((tela, arg, ph) => {
    if ((tela !== "conta" || arg !== "celular") && S.celPasso) { S.celPasso = 0; S.celNovo = ""; }
    if (tela !== "conta") return;
    if (arg === "celular") {
      mascara(ph.querySelector("#ct-cel"), (d) => { d = d.slice(0, 11); return d.length > 7 ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}` : d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2)}` : d; });
      mascara(ph.querySelector("#ct-cod"), (d) => d.slice(0, 6));
    }
    if (arg === "endereco") {
      mascara(ph.querySelector("#ct-cep"), (d) => { d = d.slice(0, 8); return d.length > 5 ? d.slice(0, 5) + "-" + d.slice(5) : d; });
      const sn = ph.querySelector("#ct-semnum"), nu = ph.querySelector("#ct-numero");
      const liga = () => { nu.disabled = sn.checked; if (sn.checked) { nu.value = ""; nu.removeAttribute("aria-invalid"); } };
      sn.addEventListener("change", liga); liga();
      ph.querySelectorAll(".ct-form input").forEach((i) => i.addEventListener("input", () => i.removeAttribute("aria-invalid")));
    }
  });
  // manual: o índice gruda logo abaixo do cabeçalho
  X.depois.push((tela, arg, ph) => {
    if (tela !== "manual") return;
    const hd = ph.querySelector(".sc .hd");
    if (hd) ph.style.setProperty("--ct-hd", hd.offsetHeight + "px");
  });
  // Enter no campo do vale/celular aciona o botão
  X.depois.push((tela, arg, ph) => {
    if (tela !== "conta") return;
    ph.querySelectorAll(".x-campo input").forEach((i) => i.addEventListener("keydown", (e) => {
      if (e.key !== "Enter") return;
      e.preventDefault();
      const b = i.closest(".x-form, form")?.querySelector(".x-btn[data-acao]");
      if (b) X.acoes[b.dataset.acao]?.(b, e);
    }));
  });
})();
