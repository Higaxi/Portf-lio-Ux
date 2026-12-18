/* telas-trilha: baú, missões e quizzes, conquistas, álbum, personagem, jogos (lista e mesas), social e conversa.
   Informações do app do Trilhão (missões, quizzes, 23 conquistas, álbum de 48 figuras, 11 jogos, amigos e conversas);
   visual da Trilha. Classes tr-*, ações tr_*. O estado da sessão (créditos, XP, gols, quizzes) fica em TRI.trEstado. */
(() => {
  const X = window.X, T = window.TRI;
  if (!X || !T) return;
  const { fmt, esc, s } = X;
  const A = X.A; // /trilhao-r4q8/app/
  const BAU = T.BAU, BAU_ABERTO = A + "maps/bau-aberto.svg", FACE = T.FACE;
  const CAPA = (id) => `${A}covers/games/${id}.webp`;

  /* ---------- estado da sessão ---------- */
  const E = (T.trEstado = T.trEstado || {
    cred: X.D.creditos, xp: 0, gols: 0, quiz: {}, bauAberto: false, memoriaVenceu: false,
    social: { amigos: ["carla", "joao", "debora", "rafael", "simone"], recebidos: ["marcos"], enviados: ["patricia"], grupos: ["g-familia"], convitesGrupo: ["g-sinuca"], aba: 0 },
    look: { looks: 1, camisa: 1, short: 1, tenis: 1, cabelo: 1, cor: "castanho", barba: 0, olhos: 1, corpo: "masculino", cat: "looks" },
    conversas: null,
  });
  const XP_BAU = 100;
  const credito = (d) => { E.cred = Math.max(0, E.cred + d); pintaSaldo(); };
  const pintaSaldo = () => {
    T.ph.querySelectorAll(".hd .bal").forEach((b) => { const t = [...b.childNodes].find((n) => n.nodeType === 3); if (t) t.textContent = fmt(E.cred); });
    T.ph.querySelectorAll("[data-tr-saldo]").forEach((el) => (el.textContent = fmt(E.cred)));
  };
  const MINHAS = new Set(["bau", "missoes", "quiz", "conquistas", "album", "personagem", "jogos", "jogo", "social", "conversa"]);
  X.depois.push((tela) => { if (MINHAS.has(tela)) pintaSaldo(); });
  const rerender = () => { const sc = T.ph.querySelector(".sc,.x-fx"); const y = sc ? sc.scrollTop : 0; T.render(); const n = T.ph.querySelector(".sc,.x-fx"); if (n) n.scrollTop = y; };
  const fxTopo = (titulo, volta) => `<header class="tr-fxhd">${T.stat}<div class="tr-fxhd__in"><a class="tr-fxhd__v"${X.dir(volta)} aria-label="Voltar">${s("back", 20, 2.2)}<span>Sair</span></a><b>${titulo}</b><span class="tr-saldo"><img src="${X.COIN}" alt=""><span data-tr-saldo>${fmt(E.cred)}</span></span></div></header>`;
  const xpTag = (x) => `<em class="tr-xp">${x}</em>`;
  const prog = (p) => `<div class="tr-prog"><i style="width:${Math.max(0, Math.min(100, p))}%"></i></div>`;

  /* =====================================================================
     BAÚ da parada (tela cheia)
     ===================================================================== */
  const comoXp = () => [
    { img: CAPA("chute-a-gol"), t: "Marque 3 gols no Chute a Gol", s: `Missão da trilha · ${Math.min(3, E.gols)}/3 gols`, x: "+30 XP", r: "jogo/chute-a-gol" },
    { ic: "📅", t: "Check-in de hoje", s: "Toque uma vez por dia", x: "+15 XP", r: "!tr_checkin" },
    { ic: "presente", t: "Comprar um pacote extra", s: "Mais números e créditos", x: "+60 XP", r: "chances" },
    { img: CAPA("memoria"), t: "Missões do dia", s: "Memória, Loja e Sinuca", x: "+60 XP", r: "missoes" },
  ];
  X.tela("bau", () => {
    const falta = Math.max(0, XP_BAU - E.xp), pronto = falta === 0;
    return `<div class="x-fx tr-cena tr-bau ${pronto ? "pronto" : ""}">${fxTopo("Baú da parada", "trilha")}
  <section class="tr-bau__palco">
    <div class="tr-bau__raios"></div>
    <small class="tr-k">Parada 1 · Baú comum</small>
    <h2>Regata Marinho</h2>
    <p class="tr-bau__sub">${pronto ? "Seu baú está pronto. Toque nele para abrir." : `Faltam <b>${falta} XP</b> para abrir este baú.`}</p>
    <button type="button" class="tr-bau__cx" data-acao="tr_bau_toque" aria-label="Abrir o baú"><img class="fe" src="${BAU}" alt=""><img class="ab" src="${BAU_ABERTO}" alt=""></button>
    <div class="tr-bau__premio" aria-live="polite"><div class="tr-bau__peca"><img src="${A}character/pecas/43.svg" alt=""></div><small class="tr-k">Você ganhou</small><b>Regata Marinho</b><span>Nova peça para o seu personagem</span></div>
    <div class="tr-bau__xp"><div class="tr-bau__xpl"><span>${E.xp} XP</span><span>de ${XP_BAU}</span></div>${prog((E.xp / XP_BAU) * 100)}</div>
  </section>
  <section class="tr-bau__painel">
    <div class="tr-bau__fazer">
      <h3>Como ganhar os ${falta || XP_BAU} XP</h3>
      <div class="tr-mlista">${comoXp().map((m) => `<a class="tr-mi"${X.dir(m.r)}>${m.img ? `<img src="${m.img}" alt="">` : X.ico(m.ic)}<span class="tr-mi__tx"><b>${m.t}</b><small>${m.s}</small></span>${xpTag(m.x)}</a>`).join("")}</div>
      <div class="tr-bt">${pronto ? "" : X.btn("Ganhar XP agora", "missoes")}${pronto ? "" : X.btn2("Ver como o baú abre", "!tr_bau_demo")}</div>
    </div>
    <div class="tr-bau__fim">
      <div class="tr-bt">${X.btn("Vestir no personagem", "personagem")}${X.btn2("Voltar para a trilha", "trilha")}</div>
    </div>
  </section>
</div>`;
  }, { fx: 1 });
  X.titulo("bau", "Baú");
  X.acoes.tr_checkin = (el) => {
    if (E.checkin) return X.toast("Check-in de hoje já feito. Volte amanhã e ganhe mais!");
    E.checkin = 1; E.xp += 15; X.toast("Check-in feito: +15 XP na trilha."); if (T.tela === "bau") rerender();
  };
  X.acoes.tr_bau_demo = () => {
    const c = T.ph.querySelector(".tr-bau");
    c.classList.add("pronto", "demo");
    c.querySelector(".tr-bau__sub").innerHTML = "Demonstração: toque no baú para ver como ele abre.";
    c.scrollTop = 0;
  };
  X.acoes.tr_bau_toque = (el) => {
    const c = T.ph.querySelector(".tr-bau");
    if (!c.classList.contains("pronto")) { el.classList.remove("treme"); void el.offsetWidth; el.classList.add("treme"); X.toast(`Faltam ${XP_BAU - E.xp} XP para abrir este baú.`); return; }
    if (c.classList.contains("abrindo")) return;
    c.classList.add("abrindo");
    setTimeout(() => { if (T.tela !== "bau") return; c.classList.add("aberto"); c.querySelector(".tr-bau__sub").textContent = "Baú comum aberto!"; if (!c.classList.contains("demo")) { E.bauAberto = true; E.xp -= XP_BAU; } else E.bauDemo = true; }, 900);
  };

  /* =====================================================================
     MISSÕES e QUIZZES
     ===================================================================== */
  const FIG = ["Silvio Santos", "Ratinho", "Celso Portiolli", "Patricia Abravanel", "Danilo Gentili", "Roda a Roda", "Seu Jorge", "Dona Cida", "Correria", "Fitness", "Esotérica", "Churrasqueiro", "Vovó", "Torcedor", "Viajante", "Cozinheira"];
  const figNome = (n) => (n === 48 ? "Silvio Santos" : n === 23 ? "Correria" : n === 42 ? "Esotérica" : FIG[(n - 1) % 16]);
  const QUIZ = {
    "quiz-trilha": { titulo: "Responda o quiz sobre a Trilha", sub: "Teste seus conhecimentos e veja se sabe aproveitar todos os benefícios", emo: "🎙️", ic: "microfone", fig: 48, perguntas: [
      { q: "No plano padrão com 20 créditos, quais benefícios você ganha além de concorrer ao milhão?", o: ["Concorrer a viagens, créditos na Loja, cupons e figurinhas", "Uma aula de yoga", "Show exclusivo com camarote", "Visita à fazenda do artista"], c: 0 },
      { q: "Além dos benefícios do plano padrão, quais são os do plano do SBT?", o: ["Acesso ao +SBT", "20 créditos na Loja", "Um livro de receitas", "Experiência e conteúdos exclusivos"], c: 3 },
      { q: "Quais os benefícios da Trilha de Prêmios + +SBT?", o: ["20 créditos em bônus de celular", "Acesso ao +SBT com 4 telas", "Um livro de receitas", "Visita à fazenda do artista"], c: 1 } ] },
    "quiz-indique": { titulo: "Responda o quiz sobre o Indique e Ganhe", sub: "Saiba como ganhar créditos indicando amigos", emo: "🏃", ic: "cofrinho", fig: 9, perguntas: [
      { q: "Quantos créditos você ganha por indicação concluída?", o: ["5", "10", "20", "50"], c: 1 },
      { q: "Quando a indicação conta?", o: ["Quando o amigo abre o link", "Quando o amigo se cadastra e assina", "Na hora do convite", "Nunca"], c: 1 } ] },
    "quiz-whatsapp": { titulo: "Responda o quiz sobre nosso WhatsApp", sub: "Descubra o que dá para fazer pelo WhatsApp", emo: "🏋️", ic: "ajuda", fig: 10, perguntas: [
      { q: "Como saber se um contato é mesmo da Trilha de Prêmios?", o: ["Pelo selo de verificado", "Pela foto", "Pelo horário", "Não dá"], c: 0 } ] },
  };
  const icA = (n) => `${A}arte/icones/${n}.webp`;
  // missões do dia (as mesmas da Home do app: TRI.MIS) e as já cumpridas hoje
  const missoesDia = () => [
    ...(T.MIS || []).map(([im, t, d, x, p]) => {
      const mem = /Memória/.test(t) && E.memoriaVenceu;
      return { img: `${T.C}${im}.webp`, t, s: mem ? "1/1 vitória · cumprida" : d, x, p: mem ? 100 : p, r: /Memória/.test(t) ? "jogo/memoria" : /Loja/.test(t) ? "lojao" : "jogo/sinuca", feito: mem };
    }),
  ];
  const cumpridasFixas = [
    { img: CAPA("raspadinha"), t: "Raspe a raspadinha do dia", s: "1/1 · cumprida", x: "+30 XP", p: 100, r: "jogo/raspadinha" },
    { img: icA("trevo"), t: "Confira seus números da sorte", s: "1/1 · cumprida", x: "+30 XP", p: 100, r: "meus-numeros" },
  ];
  const miLinha = (m) => `<a class="tr-mi ${m.feito ? "feito" : ""}"${X.dir(m.r)}>${m.img ? `<img src="${m.img}" alt="">` : X.ico(m.ic)}<span class="tr-mi__tx"><b>${m.t}</b><small>${m.s}</small>${m.p != null ? prog(m.p) : ""}</span>${xpTag(m.x)}</a>`;
  const quizLinha = (id) => { const q = QUIZ[id]; return `<a class="tr-mi tr-mi--quiz" data-ir="quiz/${id}"><span class="tr-mi__ic"><img src="${icA(q.ic)}" alt=""></span><span class="tr-mi__tx"><b>${q.titulo}</b><small>${E.quiz[id] ? "Cumprida · figura no pacote" : "Sem prazo"}</small></span>${xpTag("1 figura")}</a>`; };

  X.tela("missoes", () => {
    const gols = Math.min(3, E.gols), golsOk = gols >= 3;
    const dia = missoesDia();
    const pend = dia.filter((m) => !m.feito), feitas = [...cumpridasFixas, ...dia.filter((m) => m.feito)];
    const qPend = Object.keys(QUIZ).filter((k) => !E.quiz[k]), qFeitos = Object.keys(QUIZ).filter((k) => E.quiz[k]);
    const nPend = pend.length + qPend.length + (golsOk ? 0 : 1);
    const semana = 2 + (golsOk ? 1 : 0) + qFeitos.length + (E.memoriaVenceu ? 1 : 0);
    return X.pg("Missões", X.topo({ k: "Missões", t: "Cumpra as missões e ganhe mais", sub: "Cada missão dá XP na trilha ou figuras para o álbum.", dados: [[`${semana}/15`, "baú da semana"], ["05h33", "renova em"], [`${E.xp} XP`, "na trilha"]] })
      + X.abas([`Pendentes ${nPend}`, `Cumpridas ${feitas.length + qFeitos.length + (golsOk ? 1 : 0)}`], 0, "tr-mis")
      + `<div data-painel="tr-mis">
        ${X.sec("Missão da trilha agora", `<a class="tr-mtrilha ${golsOk ? "feito" : ""}" data-ir="jogo/chute-a-gol"><img src="${CAPA("chute-a-gol")}" alt=""><span class="tr-mi__tx"><small>Baú: Regata Marinho</small><b>Marque 3 gols no Chute a Gol</b><em>${gols}/3 gols${golsOk ? " · cumprida" : ""}</em>${prog((gols / 3) * 100)}</span>${xpTag("+30 XP")}</a>`)}
        ${X.sec("Missões do dia", `<div class="tr-mlista">${pend.map(miLinha).join("") || `<p class="tr-vazio">Tudo cumprido hoje.</p>`}</div>`)}
        ${X.sec("Baú da semana", `<a class="tr-semana" data-ir="bau"><img src="${BAU}" alt=""><span class="tr-mi__tx"><span class="tr-semana__r"><b>Baú da semana</b><small>${semana}/15 missões</small></span>${prog((semana / 15) * 100)}<small>renova em 05h33</small></span></a>`)}
        ${qPend.length ? X.sec("Quizzes · ganhe figuras", `<div class="tr-mlista">${qPend.map(quizLinha).join("")}</div>`) : ""}
      </div>
      <div data-painel="tr-mis" hidden>
        ${X.sec("Cumpridas", `<div class="tr-mlista">${(golsOk ? miLinha({ img: CAPA("chute-a-gol"), t: "Marque 3 gols no Chute a Gol", s: "3/3 gols · cumprida", x: "+30 XP", p: 100, r: "jogo/chute-a-gol", feito: 1 }) : "") + feitas.map((m) => miLinha({ ...m, feito: 1 })).join("") + qFeitos.map(quizLinha).join("")}</div>`)}
      </div>`
      + X.sec("", X.btn2("Ver os jogos que dão XP", "jogos")));
  });
  X.titulo("missoes", "Missões");

  // quiz: detalhe da missão → perguntas → validando → cumprida / errou
  let QZ = null; // { id, i, resp: [] }
  X.tela("quiz", (id) => {
    const q = QUIZ[id] || QUIZ["quiz-trilha"]; id = QUIZ[id] ? id : "quiz-trilha";
    const feito = E.quiz[id];
    return X.pg("Missões", `<div id="tr-quiz" data-id="${id}">` + X.topo({ k: "Missão", ic: q.emo, t: q.titulo, sub: q.sub, extra: `<div class="tr-recomp"><span class="tr-recomp__fig">${q.emo}</span><span><small>Recompensa</small><b>1 figura de ${figNome(q.fig)}</b></span></div>` })
      + X.sec("", `<div>${feito ? `<a class="btn x-btn tr-off" aria-disabled="true">Missão cumprida ${s("check", 18, 2.4)}</a>` : X.btn("Fazer a missão", "!tr_quiz_ini")}</div>`)
      + X.sec("Como cumprir esta missão", `<div class="x-card"><ol class="tr-ol"><li>Toque no botão acima pra responder as perguntas.</li><li>Respondeu tudo certo, ganhou 1 figurinha!</li></ol></div>`)
      + X.nota("A figura não chega na hora: passa por “validando” e vem num pacote de boas notícias.")
      + `</div>`);
  });
  X.titulo("quiz", "Quiz");
  const quizPergunta = () => {
    const q = QUIZ[QZ.id], p = q.perguntas[QZ.i], ult = QZ.i === q.perguntas.length - 1, r = QZ.resp[QZ.i];
    return `<div class="tr-qz"><h2 class="tr-qz__t">${q.titulo}</h2>
      <div class="x-card tr-qz__card"><span class="x-tag">Pergunta ${QZ.i + 1} de ${q.perguntas.length}</span>${X.barra(((QZ.i + 1) / q.perguntas.length) * 100)}
      <h3>${p.q}</h3><div class="tr-qz__ops" role="radiogroup">${p.o.map((o, j) => `<button type="button" role="radio" aria-checked="${r === j}" class="${r === j ? "on" : ""}" data-acao="tr_quiz_op" data-i="${j}"><i>${"ABCD"[j]}</i><span>${o}</span></button>`).join("")}</div></div>
      <div class="tr-bt">${r == null ? `<a class="btn x-btn tr-off" aria-disabled="true">${ult ? "Cumprir missão!" : "Próxima pergunta"}</a>` : X.btn(ult ? "Cumprir missão!" : "Próxima pergunta", "!tr_quiz_prox")}${QZ.i ? X.btn2("Voltar à pergunta anterior", "!tr_quiz_ant") : X.btn2("Sair do quiz", "!tr_quiz_sair")}</div></div>`;
  };
  const quizBox = () => T.ph.querySelector("#tr-quiz");
  X.acoes.tr_quiz_ini = () => { QZ = { id: quizBox().dataset.id, i: 0, resp: [] }; quizBox().innerHTML = quizPergunta(); T.ph.querySelector(".sc").scrollTop = 0; };
  X.acoes.tr_quiz_op = (b) => { QZ.resp[QZ.i] = +b.dataset.i; quizBox().innerHTML = quizPergunta(); };
  X.acoes.tr_quiz_ant = () => { QZ.i--; quizBox().innerHTML = quizPergunta(); };
  X.acoes.tr_quiz_sair = () => { QZ = null; rerender(); };
  X.acoes.tr_quiz_prox = () => {
    const q = QUIZ[QZ.id];
    if (QZ.i < q.perguntas.length - 1) { QZ.i++; quizBox().innerHTML = quizPergunta(); return; }
    const certo = q.perguntas.every((p, j) => QZ.resp[j] === p.c);
    const box = quizBox(), id = QZ.id;
    if (!certo) {
      box.innerHTML = `<div class="tr-qz__fim">${X.ico("🤔", "tr-qz__ic")}<h2>Quase!</h2><p>Alguma resposta não está certa. Tente de novo.</p><div class="tr-bt">${X.btn("Tentar de novo", "!tr_quiz_ini")}${X.btn2("Ir para a tela inicial", "home")}</div></div>`;
      return;
    }
    box.innerHTML = `<div class="tr-qz__fim"><span class="tr-qz__gira" aria-hidden="true"></span><small class="tr-k">validando</small><h2>Falta pouco!</h2><p>Estamos validando as respostas. Você pode sair: avisamos quando estiver pronto.</p></div>`;
    setTimeout(() => {
      E.quiz[id] = 1;
      if (T.tela !== "quiz") return X.toast("Missão cumprida! Sua figura chegou num pacote de boas notícias.");
      const b = quizBox(); if (!b) return;
      b.innerHTML = `<div class="tr-qz__fim ok">${X.ico(QUIZ[id].emo, "tr-qz__ic")}<small class="tr-k">1 figura de ${figNome(QUIZ[id].fig)}</small><h2>Missão cumprida!</h2><p>Sua figura chegou num pacote de boas notícias.</p><div class="tr-bt">${X.btn("Abrir pacote", "pacote")}${X.btn2("Ver outras missões", "missoes")}</div><a class="tr-lnk" data-ir="home">Ir para a tela inicial</a></div>`;
    }, 2500);
  };

  /* =====================================================================
     CONQUISTAS
     ===================================================================== */
  const CONQ = [
    ["Pacotes", "Boas notícias", "Abra o seu primeiro pacote", "sticker_first", "bronze", 1, "+20 XP"],
    ["Pacotes", "Colecionador de pacotes", "Abra 5 pacotes", "collection_10", "prata", 5, "+10 créditos"],
    ["Pacotes", "Turbinado", "Compre um pacote extra", "vip_days_30", "prata", 1, "+50 XP"],
    ["Trilha", "Primeiro passo", "Chegue à primeira parada da trilha", "battlepass_1", "bronze", 1, "+20 XP"],
    ["Trilha", "Mundo completo", "Alcance as 5 paradas de um mundo", "battlepass_10", "prata", 5, "+20 créditos"],
    ["Trilha", "Meio caminho", "Alcance 15 paradas", "battlepass_100", "ouro", 15, "+50 créditos"],
    ["Trilha", "Rei da trilha", "Termine a temporada (30 paradas)", "battlepass_1000", "ouro", 30, "+200 créditos"],
    ["Trilha", "Estilo próprio", "Personalize o seu personagem", "avatar_first_change", "bronze", 1, "+30 XP"],
    ["Trilha", "Guarda-roupa novo", "Ganhe 3 roupas nos baús", "collection_25", "prata", 3, "+60 XP"],
    ["Álbum", "Primeira figurinha", "Cole a primeira figura do álbum", "album_page_1", "bronze", 1, "+20 XP"],
    ["Álbum", "Página cheia", "Junte 16 figuras diferentes", "collection_50", "prata", 16, "+20 créditos"],
    ["Álbum", "Álbum completo", "Complete as 48 figuras", "album_full_1", "ouro", 48, "+100 créditos"],
    ["Álbum", "Missão dada", "Cumpra 3 missões", "collection_100", "prata", 3, "+80 XP"],
    ["Jogos", "Entrou na mesa", "Faça a primeira aposta num jogo", "peers_50", "bronze", 1, "+20 XP"],
    ["Jogos", "Levou a mesa", "Ganhe 5 prêmios em jogos", "ranking_weekly_1", "prata", 5, "+25 créditos"],
    ["Jogos", "Frequentador do clube", "Faça 50 apostas", "ranking_monthly_1", "ouro", 50, "+60 créditos"],
    ["Loja", "Primeira troca", "Resgate um produto na Loja", "collection_all", "bronze", 2, "+30 XP"],
    ["Loja", "Caçador de desconto", "Resgate um cupom", "elo_bronze", "bronze", 1, "+30 XP"],
    ["Hábito", "Pegou o ritmo", "Faça 3 check-ins na trilha", "streak_3", "bronze", 3, "+30 XP"],
    ["Hábito", "Uma semana inteira", "Faça 7 check-ins na trilha", "streak_7", "prata", 7, "+15 créditos"],
    ["Hábito", "Mês de presença", "Faça 30 check-ins", "streak_30", "ouro", 30, "+80 créditos"],
    ["Comunidade", "Trouxe a família", "Indique um amigo", "referral_1", "bronze", 1, "+10 créditos"],
    ["Comunidade", "Embaixador", "Indique 5 amigos", "referral_5", "ouro", 5, "+50 créditos"],
  ];
  E.apostas = E.apostas || 0; E.premios = E.premios || 0;
  const progConq = (nome) => ({ "Primeira troca": 1, "Entrou na mesa": Math.min(1, E.apostas), "Frequentador do clube": E.apostas, "Levou a mesa": E.premios, "Pegou o ritmo": E.checkin ? 1 : 0, "Uma semana inteira": E.checkin ? 1 : 0, "Mês de presença": E.checkin ? 1 : 0, "Missão dada": Object.keys(E.quiz).length + (E.memoriaVenceu ? 1 : 0) + (E.gols >= 3 ? 1 : 0), "Estilo próprio": E.salvou ? 1 : 0, "Primeiro passo": E.bauAberto ? 1 : 0, "Guarda-roupa novo": E.bauAberto ? 1 : 0 })[nome] || 0;
  X.tela("conquistas", () => {
    const lista = CONQ.map((c) => { const p = Math.min(c[5], progConq(c[1])); return { c, p, ok: p >= c[5] }; });
    const ganhas = lista.filter((l) => l.ok).length;
    const cats = ["Todas", "Trilha", "Pacotes", "Álbum", "Jogos", "Loja", "Hábito", "Comunidade"];
    const elos = [["bronze", "Bronze"], ["prata", "Prata"], ["ouro", "Ouro"], ["platina", "Platina"], ["diamante", "Diamante"], ["conquistador", "Conquistador"]];
    return X.pg("Conquistas", X.topo({ k: "Seu nível", ic: `${A}icons/achievements/elo_bronze.svg`, t: "Bronze", sub: `${ganhas} / ${CONQ.length} medalhas conquistadas`, extra: `<div class="tr-elos">${elos.map(([k, n], i) => `<span class="${i ? "" : "on"}"><img src="${A}icons/achievements/elo_${k}.svg" alt=""><small>${n}</small></span>`).join("")}</div>`, dados: [[`${ganhas}/${CONQ.length}`, "medalhas"], [`${E.xp} XP`, "na trilha"]] })
      + `<div class="tr-cats" role="tablist">${cats.map((c, i) => `<button type="button" class="${i ? "" : "on"}" data-acao="tr_conq_cat" data-c="${c}">${c}</button>`).join("")}</div>`
      + `<div class="tr-medalhas">${lista.map(({ c: [cat, nome, texto, arte, nivel, meta, rec], p, ok }) => `<div class="tr-med ${ok ? "ok" : ""}" data-cat="${cat}"><span class="tr-med__m n-${nivel}"><img src="${A}icons/achievements/${arte}.svg" alt=""></span><b>${nome}</b><small>${texto}</small><span class="tr-med__p">${prog((p / meta) * 100)}<em>${p} / ${meta}</em></span><span class="tr-med__r">${rec}</span></div>`).join("")}</div>`
      + X.nota("As medalhas de bronze, prata e ouro dão XP na trilha ou créditos na Loja assim que a meta é batida."), { cls: "tr-pg-conq" });
  });
  X.titulo("conquistas", "Conquistas");
  X.acoes.tr_conq_cat = (b) => {
    b.parentElement.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    T.ph.querySelectorAll(".tr-med").forEach((m) => (m.hidden = b.dataset.c !== "Todas" && m.dataset.cat !== b.dataset.c));
  };

  /* =====================================================================
     ÁLBUM
     ===================================================================== */
  X.tela("album", () => {
    const tem = 0;
    const metas = [[16, 20], [32, 40], [48, 80]];
    const slots = Array.from({ length: 48 }, (_, i) => { const n = i + 1, mis = (n >= 9 && n <= 12) || n >= 43; return `<a class="tr-fig ${mis ? "mis" : ""}" data-ir="${mis ? "missoes" : "pacote"}" aria-label="Figura ${n}, ganhe em ${mis ? "missões" : "pacotes"}"><b>${String(n).padStart(2, "0")}</b><span>${mis ? "🎯" : "🎁"}</span><small>Ganhe em<br>${mis ? "missões" : "pacotes"}</small></a>`; }).join("");
    return X.pg("Álbum", X.topo({ k: "Álbum", ic: "estrela", t: "Junte figuras e ganhe créditos", sub: "Figuras vêm nos pacotes de boas notícias e nas missões.", dados: [[`${tem}/48`, "figuras"], ["0", "repetidas"]] })
      + X.sec("Preenchimento do álbum", `<div class="x-card tr-metas"><div class="tr-metas__top"><b>${tem}<small> /48</small></b>${prog((tem / 48) * 100)}</div><div class="tr-metas__l">${metas.map(([f, c]) => `<div><small>${f} figuras</small>${X.moeda("+" + c)}</div>`).join("")}</div></div>`)
      + X.sec("", X.aviso("Quase lá! Junte mais 16 figuras diferentes e ganhe 20 créditos!", "moeda"))
      + X.sec("", `<div class="tr-bt tr-bt--2">${X.btn2("Trocar repetidas", "!tr_repetidas")}${X.btn2("Como funciona", "!tr_comofunciona")}</div>`)
      + X.sec("Figuras", `<div class="tr-album">${slots}</div>`)
      + X.sec("", `<a class="tr-indique" data-ir="indique">${X.ico("moeda")}<span><b>Quer juntar ainda mais créditos?</b><small>Indique e ganhe</small></span>${s("chev", 16, 2.4)}</a>`));
  });
  X.titulo("album", "Álbum");
  X.acoes.tr_repetidas = () => X.toast("Você ainda não tem figuras repetidas para trocar.");
  X.acoes.tr_comofunciona = () => X.toast("As figuras chegam nos pacotes de boas notícias e nas missões. Com 16, 32 e 48 figuras diferentes, você ganha 20, 40 e 80 créditos.");

  /* =====================================================================
     PERSONAGEM (editor simples por categoria)
     ===================================================================== */
  const PV = A + "avatar-previews/";
  const CORES = [["castanho", "#6b3f22"], ["preto", "#1f1a17"], ["loiro", "#d9a948"], ["branco", "#d8d8d8"]];
  const CATS = {
    looks: { n: "Looks", ic: "look", ops: () => Array.from({ length: 10 }, (_, i) => ({ v: i + 1, img: `${PV}masc-outfit-${i + 1}.webp`, l: `Look ${i + 1}`, trava: i > 0 })) },
    camisa: { n: "Camisa", ic: "camisa", ops: () => [...Array.from({ length: 10 }, (_, i) => ({ v: i + 1, img: `${PV}masc-camisa-${i + 1}.webp`, l: `Camisa ${i + 1}` })), { v: "regata", img: `${A}character/pecas/43.svg`, l: "Regata Marinho", trava: !(E.bauAberto || E.bauDemo), dica: "No baú da Parada 1" }] },
    short: { n: "Short", ic: "short", ops: () => Array.from({ length: 10 }, (_, i) => ({ v: i + 1, img: `${PV}masc-short-${i + 1}.webp`, l: `Short ${i + 1}` })) },
    tenis: { n: "Tênis", ic: "tenis", ops: () => Array.from({ length: 10 }, (_, i) => ({ v: i + 1, img: `${PV}masc-tenis-${i + 1}.webp`, l: `Tênis ${i + 1}` })) },
    cabelo: { n: "Cabelo", ic: "cabelo", cor: 1, ops: () => [{ v: 0, l: "Sem cabelo" }, ...Array.from({ length: 10 }, (_, i) => ({ v: i + 1, img: `${PV}masc-hair-${E.look.cor}-${i + 1}.webp`, l: `Opção ${i + 1}` }))] },
    barba: { n: "Barba", ic: "barba", cor: 1, ops: () => [{ v: 0, l: "Sem barba" }, ...Array.from({ length: 10 }, (_, i) => ({ v: i + 1, img: `${PV}masc-beard-${E.look.cor}-${i + 1}.webp`, l: `Opção ${i + 1}` }))] },
    olhos: { n: "Olhos", ic: "olhos", ops: () => [1, 2, 3, 5, 6, 7, 8, 9, 10, 11].map((n, i) => ({ v: n, img: `${PV}masc-eye-${n}.svg`, l: `Olhos ${i + 1}` })) },
    corpo: { n: "Corpo", ic: "corpo", ops: () => [{ v: "masculino", img: `${A}character/masculino.svg`, l: "Masculino" }, { v: "feminino", img: `${A}character/feminino.svg`, l: "Feminino" }] },
  };
  /* igual ao Trilhão: só as 5 abas dele, e o palco mostra sempre o mesmo menino (masculino.svg inteiro, escondendo as peças que não estão em uso) */
  delete CATS.barba; delete CATS.olhos; delete CATS.corpo;
  CORES.splice(CORES.findIndex((c) => c[0] === "branco"), 1);
  if (!CATS[E.look.cat]) E.look.cat = "looks";
  const boneco = () => `<img class="tr-pers__boneco" src="/trilhao-r4q8/trilha-v1/a/personagem-padrao.svg" alt="Seu personagem">`;
  const opAtual = (k) => CATS[k].ops().find((o) => o.v === E.look[k]) || CATS[k].ops()[0];
  X.tela("personagem", () => {
    if (!CATS[E.look.cat]) E.look.cat = "looks";
    const k = E.look.cat, cat = CATS[k], atual = opAtual(k);
    const palco = boneco();
    return X.pg("Meu personagem", `<section class="tr-pers">
      <div class="tr-pers__palco"><div class="tr-pers__luz"></div>${palco}<span class="tr-pers__leg"><small>${cat.n}</small><b>${atual.l}</b></span></div>
      <div class="tr-pers__cats" role="tablist">${Object.entries(CATS).map(([id, c]) => `<button type="button" role="tab" aria-selected="${id === k}" class="${id === k ? "on" : ""}" data-acao="tr_pers_cat" data-c="${id}"><img src="${A}icons/${c.ic}.svg" alt="">${c.n}</button>`).join("")}</div>
      ${cat.cor ? `<div class="tr-pers__cores">${CORES.map(([c, hex]) => `<button type="button" class="${E.look.cor === c ? "on" : ""}" style="--c:${hex}" data-acao="tr_pers_cor" data-c="${c}" aria-label="Cor ${c}"><i></i>${c[0].toUpperCase() + c.slice(1)}</button>`).join("")}</div>` : ""}
      <div class="tr-pers__ops">${cat.ops().map((o) => `<button type="button" class="${o.v === E.look[k] ? "on" : ""} ${o.trava ? "trava" : ""}" data-acao="tr_pers_op" data-v="${o.v}" aria-label="${esc(o.l)}${o.trava ? " (bloqueado)" : ""}">${o.img ? `<img src="${o.img}" alt="">` : `<span class="tr-pers__sem">Ø</span>`}${o.trava ? `<span class="tr-pers__cad" title="${esc(o.dica || "Ganhe nos baús da trilha")}">🔒</span>` : ""}${o.v === E.look[k] ? `<span class="tr-pers__ok">${s("check", 12, 3)}</span>` : ""}<small>${o.l}</small></button>`).join("")}</div>
    </section>`
      + X.sec("", X.aviso("As peças com cadeado saem nos baús da trilha. A próxima é a <b>Regata Marinho</b>, na Parada 1.", "presente"))
      + X.sec("", `<div class="tr-bt">${X.btn("Salvar personagem", "!tr_pers_salvar")}${X.btn2("Ver o baú da Parada 1", "bau")}</div>`));
  });
  X.titulo("personagem", "Meu personagem");
  X.acoes.tr_pers_cat = (b) => { E.look.cat = b.dataset.c; rerender(); const t = T.ph.querySelector(".tr-pers__cats .on"); t && t.scrollIntoView({ inline: "center", block: "nearest" }); };
  X.acoes.tr_pers_cor = (b) => { E.look.cor = b.dataset.c; rerender(); };
  X.acoes.tr_pers_op = (b) => {
    const k = E.look.cat, o = CATS[k].ops().find((x) => String(x.v) === b.dataset.v);
    if (!o) return;
    if (o.trava) return X.toast(o.dica ? `${o.l}: ganhe no baú da Parada 1 da trilha.` : `${o.l}: ganhe essa peça nos baús da trilha.`);
    E.look[k] = o.v; rerender();
  };
  X.acoes.tr_pers_salvar = () => { E.salvou = 1; X.toast("Personagem salvo. Conquista “Estilo próprio”: +30 XP."); };

  /* =====================================================================
     JOGOS (lista)
     ===================================================================== */
  const JOGOS = [
    ["chute-a-gol", "Chute a Gol", "Cada gol sobe o prêmio. Saque antes do goleiro pegar", "Habilidade", "⚽"],
    ["raspadinha", "Raspadinha", "Pegue a moeda e raspe para achar o prêmio", "Mesa", "🪙"],
    ["sinuca", "Sinuca", "Bola 8 contra outro jogador", "Habilidade", "🎱"],
    ["domino", "Dominó", "4 jogadores, duplas ou cada um por si", "Habilidade", "🁫"],
    ["memoria", "Jogo da Memória", "9 pares, vence quem fizer 5", "Habilidade", "🃏"],
    ["poker", "Poker Clube", "Texas Hold'em entre amigos", "Cartas", "♠️"],
    ["blackjack", "Blackjack", "1x1 contra o dealer até 21", "Cartas", "🂡"],
    ["bacara", "Bacará Real", "Punto banco, melhor de 3", "Cartas", "🎴"],
    ["bacbo", "Bac Bo", "Dados ao vivo, sorte em dobro", "Mesa", "🎲"],
    ["roleta", "Roleta", "Vermelho ou preto?", "Mesa", "🎡"],
    ["jockeyclub", "Jockey Club", "Escolha o cavalo e torça", "Mesa", "🏇"],
  ];
  const JG = Object.fromEntries(JOGOS.map((j) => [j[0], j]));
  X.tela("jogos", () => X.pg("Jogos", X.topo({ k: "Jogos", t: "Desafie e leve os créditos", sub: "Use os seus créditos da Loja para desafiar outros jogadores. Quem ganha leva a mesa.", dados: [[`<span data-tr-saldo>${fmt(E.cred)}</span>`, "seus créditos", "chances"], ["11", "jogos"], [`${E.xp} XP`, "na trilha", "bau"]] })
    + `<div class="tr-cats">${["Todos", "Habilidade", "Cartas", "Mesa"].map((c, i) => `<button type="button" class="${i ? "" : "on"}" data-acao="tr_jg_cat" data-c="${c}">${c}</button>`).join("")}</div>`
    + `<div class="tr-jogos">${JOGOS.map(([id, n, d, tipo], i) => `<a class="tr-jg ${i === 0 ? "dest" : ""}" data-tipo="${tipo}" data-ir="jogo/${id}"><span class="tr-jg__im"><img src="${CAPA(id)}" alt=""><em class="x-tag ok">Vale créditos</em></span><span class="tr-jg__tx"><b>${n}</b><small>${d}</small>${i === 0 ? `<span class="tr-jg__cta">Jogar ${n} ${T.arr}</span>` : ""}</span></a>`).join("")}</div>`
    + X.nota("Partidas 1 contra 1 valendo créditos. No protótipo o outro jogador é simulado; no produto ele vem do servidor de partidas.")));
  X.titulo("jogos", "Jogos");
  X.acoes.tr_jg_cat = (b) => {
    b.parentElement.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    T.ph.querySelectorAll(".tr-jg").forEach((g) => (g.hidden = b.dataset.c !== "Todos" && g.dataset.tipo !== b.dataset.c));
  };

  /* =====================================================================
     JOGO / <id> (tela cheia)
     ===================================================================== */
  const casca = (id, corpo, cls = "") => `<div class="x-fx tr-cena tr-jogo tr-jogo--${id} ${cls}">${fxTopo(JG[id][1], "jogos")}${corpo}</div>`;
  const REGRAS_1x1 = ["Partida 1 contra 1 valendo os seus créditos.", "Na vitória você recebe a sua aposta mais 90% da do oponente; a casa fica com 10%.", "Quem sai depois da aposta fechada perde o duelo e a aposta.", "Saldo abaixo da aposta mínima (10). Use a recarga."];
  const MESAS = {
    sinuca: { modos: ["Partida única", "Melhor de 3"], regras: ["A sinuca é jogada com o celular na horizontal.", "Mesa aberta depois da saída. A primeira bola encaçapada sem falta define o seu grupo: lisas (1–7) ou listradas (9–15).", "Encaçapou bola sua, continua jogando.", "Com o seu grupo limpo, encaçape a 8 sem falta para vencer. A 8 antes da hora, ou com falta, perde a partida.", "Falta dá bola na mão para o outro: branca na caçapa, não tocar em bola, tocar primeiro na bola errada ou nenhuma bola ir à tabela.", "Cada tacada tem 30 s. No melhor de 3, a saída alterna.", "Desempate: os dois jogam o bolão até a tabela do fundo; quem parar mais perto da cabeceira sai.", ...REGRAS_1x1] },
    domino: { k: "Vale créditos · 4 jogadores", modos: ["Duplas", "Cada um por si"], regras: ["O dominó é jogado com o celular na horizontal.", "Duplas: você joga com quem senta à sua frente. Cada um por si: os quatro jogam sozinhos.", "Na primeira mão, quem tem o 6-6 abre com ele. Nas outras, abre quem bateu a mão anterior.", "Na sua vez, encaixe uma pedra numa das pontas. Sem pedra que encaixe, você passa.", "Melhor de 3: vence quem ganhar 2 mãos. Cada jogada tem 15 s.", "Mesa fechada: a mão empatou. A próxima mão vale 2 pontos.", "As pedras dos outros nunca aparecem na tela: você só vê o verso e quantas sobram.", "Prêmio com 10% da casa: nas duplas, cada vencedor recebe a aposta mais 90% da aposta de um rival; no cada um por si, o vencedor recebe a dele mais 90% das três.", "Quem sai depois da aposta fechada perde o duelo e a aposta."] },
    poker: { k: "Vale créditos · mesa entre amigos", modos: ["Mesa curta", "Mesa cheia"], regras: ["Texas Hold'em entre amigos.", "Mesa curta: poucas mãos entre as suas, muita mão jogada.", "Mesa cheia: seis lugares, mão após mão.", "Cada mão começa com o que cada um paga antes de ver carta.", "Ninguém entra depois de começar. Você sai quando quiser.", "Levantar com uma mão em andamento corre a mão: o que você já apostou fica no pote."] },
    blackjack: { modos: ["Partida única", "Melhor de 3"], regras: ["1x1 contra o dealer até 21.", "Chegue mais perto de 21 sem passar.", "Empate: aposta devolvida.", ...REGRAS_1x1] },
    bacara: { modos: ["Melhor de 3"], regras: ["Punto banco, melhor de 3.", "No showdown, a mão do rival vira.", ...REGRAS_1x1] },
    bacbo: { modos: ["Partida única", "Melhor de 3"], regras: ["Dados ao vivo, sorte em dobro.", "Empate: aposta devolvida.", ...REGRAS_1x1] },
    roleta: { modos: ["Partida única"], regras: ["Vermelho ou preto?", "A aposta é selada antes da roda girar.", ...REGRAS_1x1] },
    jockeyclub: { k: "Vale créditos · páreo", modos: ["Páreo único"], regras: ["Escolha o cavalo e torça: vence quem cruza primeiro.", "Os cavalos estão no portão: escolha a sua sela antes da largada.", "Fotografia na chegada: se as duas fitas forem cortadas no mesmo quadro, o páreo é corrido de novo.", "A entrada é reservada ao iniciar, e todos pagam."] },
  };
  const APOSTAS = [10, 50, 100];

  X.tela("jogo", (id) => {
    if (!JG[id]) id = "chute-a-gol";
    if (id === "raspadinha") return casca(id, raspaHtml());
    if (id === "chute-a-gol") return casca(id, chuteHtml());
    if (id === "memoria") return casca(id, memHtml());
    const m = MESAS[id], [, nome, tag, , emo] = JG[id];
    return casca(id, `<section class="tr-mesa">
      <div class="tr-mesa__capa"><img src="${CAPA(id)}" alt=""><span class="tr-mesa__emo">${emo}</span></div>
      <div class="tr-mesa__tx"><small class="tr-k">${m.k || "Vale créditos · 1 contra 1"}</small><h2>${nome}</h2><p>${tag}</p></div>
      ${m.modos.length > 1 ? `<div class="tr-seg">${m.modos.map((n, i) => `<button type="button" class="${i ? "" : "on"}" data-acao="tr_seg">${n}</button>`).join("")}</div>` : ""}
      <div class="tr-aposta"><span>Aposta</span><div class="tr-seg tr-seg--ap">${APOSTAS.map((v, i) => `<button type="button" class="${i ? "" : "on"}" data-acao="tr_seg" data-v="${v}"><img src="${X.COIN}" alt="">${v}</button>`).join("")}</div></div>
      <div class="tr-bt">${X.btn("Entrar na mesa", "!tr_mesa_entrar")}<a class="x-btn2 claro tr-off" aria-disabled="true">Jogar online · em breve</a></div>
    </section>
    <section class="tr-regras"><h3>Info e regras</h3><ul>${m.regras.map((r) => `<li>${r}</li>`).join("")}</ul></section>`);
  }, { fx: 1 });
  X.titulo("jogo", "Jogo");
  X.acoes.tr_seg = (b) => b.parentElement.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
  X.acoes.tr_mesa_entrar = () => {
    const v = +(T.ph.querySelector(".tr-seg--ap .on")?.dataset.v || 10);
    if (E.cred < v) return X.toast("Saldo abaixo da aposta. Use a recarga.");
    X.toast(`Demonstração: procurando um jogador para você · aposta de ${v} créditos. No protótipo a mesa não abre.`);
  };

  /* ---------- Raspadinha ---------- */
  const RASPA = { 10: [1000, 200, 50, 20, 10], 25: [2500, 500, 125, 50, 25], 50: [5000, 1000, 250, 100, 50] };
  let RP = { cartela: 10, jogo: null };
  function raspaHtml() {
    const c = RP.cartela, tab = RASPA[c];
    const top = `<section class="tr-rp"><div class="tr-rp__hd"><img src="${CAPA("raspadinha")}" alt=""><div><h2>Raspadinha</h2><p>Ache 3 valores iguais na cartela e ganhe esse valor em créditos.</p></div></div>`;
    if (RP.jogo) {
      const g = RP.jogo;
      return `${top}<div class="tr-rp__cart"><div class="tr-rp__grade">${g.vals.map((v, i) => `<span class="${g.fim && g.ganhou && v === g.ganhou ? "win" : ""}" data-i="${i}"><img src="${X.COIN}" alt="">${fmt(v)}</span>`).join("")}</div>${g.fim ? "" : `<canvas class="tr-rp__tela" aria-label="Raspe aqui com o dedo ou o mouse"></canvas>`}</div>
        <p class="tr-rp__st" aria-live="polite">${g.fim ? (g.ganhou ? `<b>3 iguais!</b> Você ganhou ${X.moeda(g.ganhou)} na hora.` : "Não foi dessa vez. Sem 3 valores iguais.") : `Cartela de ${c} créditos · raspe com o dedo ou o mouse`}</p>
        <div class="tr-bt">${g.fim ? X.btn(`Comprar outra cartela de ${c}`, "!tr_rp_comprar") + X.btn2("Trocar de cartela", "!tr_rp_nova", "claro") : X.btn2("Revelar tudo", "!tr_rp_revelar", "claro")}</div></section>`;
    }
    return `${top}<h3 class="tr-h3">Escolha a cartela</h3>
      <div class="tr-rp__cs">${[10, 25, 50].map((v) => `<button type="button" class="${v === c ? "on" : ""}" data-acao="tr_rp_cartela" data-v="${v}"><b><img src="${X.COIN}" alt="">${v} créditos</b><small>até ${fmt(v * 100)}</small></button>`).join("")}</div>
      <h3 class="tr-h3">Prêmios da cartela de ${c}</h3>
      <div class="tr-rp__tab">${tab.map((p) => `<div><span>${X.moeda(p)}</span><small>3 iguais</small></div>`).join("")}</div>
      <div class="tr-bt">${X.btn(`Comprar cartela de ${c}`, "!tr_rp_comprar")}</div></section>`;
  }
  const sorteia = (arr, pesos) => { let r = Math.random() * pesos.reduce((a, b) => a + b, 0); for (let i = 0; i < arr.length; i++) { r -= pesos[i]; if (r < 0) return arr[i]; } return arr[arr.length - 1]; };
  const embaralha = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  X.acoes.tr_rp_cartela = (b) => { RP.cartela = +b.dataset.v; rerender(); };
  X.acoes.tr_rp_nova = () => { RP.jogo = null; rerender(); };
  X.acoes.tr_rp_comprar = () => {
    const c = RP.cartela, tab = RASPA[c];
    if (E.cred < c) return X.toast("Saldo insuficiente para esta cartela. Use a recarga.");
    credito(-c); E.apostas++;
    const ganha = Math.random() < 0.3 ? sorteia(tab, [1, 4, 15, 30, 50]) : 0;
    const vals = [];
    if (ganha) vals.push(ganha, ganha, ganha);
    const outros = tab.filter((v) => v !== ganha);
    const cont = {};
    while (vals.length < 9) { const v = outros[Math.floor(Math.random() * outros.length)]; if ((cont[v] || 0) < 2) { cont[v] = (cont[v] || 0) + 1; vals.push(v); } }
    RP.jogo = { vals: embaralha(vals), ganhou: ganha, fim: false, pago: false };
    rerender();
  };
  const raspaFim = () => {
    const g = RP.jogo; if (!g || g.fim) return;
    g.fim = true;
    if (g.ganhou && !g.pago) { g.pago = true; credito(g.ganhou); E.premios++; }
    rerender();
    if (g.ganhou) X.toast(`3 iguais! +${fmt(g.ganhou)} créditos no seu saldo.`);
  };
  X.acoes.tr_rp_revelar = raspaFim;
  X.depois.push((tela, arg) => {
    if (tela !== "jogo" || arg !== "raspadinha") return;
    const cv = T.ph.querySelector(".tr-rp__tela"); if (!cv) return;
    const r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
    cv.width = r.width * dpr; cv.height = r.height * dpr;
    const ctx = cv.getContext("2d"); ctx.scale(dpr, dpr);
    const gr = ctx.createLinearGradient(0, 0, r.width, r.height);
    gr.addColorStop(0, "#c9d3de"); gr.addColorStop(0.5, "#eef2f6"); gr.addColorStop(1, "#aebccb");
    ctx.fillStyle = gr; ctx.fillRect(0, 0, r.width, r.height);
    ctx.fillStyle = "rgba(19,48,106,.55)"; ctx.font = "700 18px Inst, system-ui, sans-serif"; ctx.textAlign = "center";
    ctx.fillText("Raspe aqui", r.width / 2, r.height / 2 - 4);
    ctx.font = "600 12px Inst, system-ui, sans-serif"; ctx.fillText("com o dedo ou o mouse", r.width / 2, r.height / 2 + 16);
    ctx.globalCompositeOperation = "destination-out";
    let raspando = false, ult = null, n = 0;
    const pt = (e) => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    const risca = (p) => { ctx.lineWidth = 34; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(...(ult || p)); ctx.lineTo(...p); ctx.stroke(); ctx.beginPath(); ctx.arc(p[0], p[1], 17, 0, 7); ctx.fill(); ult = p; if (++n % 8 === 0) mede(); };
    const mede = () => { const d = ctx.getImageData(0, 0, cv.width, cv.height).data; let lim = 0, tot = 0; for (let i = 3; i < d.length; i += 4 * 24) { tot++; if (d[i] === 0) lim++; } if (lim / tot > 0.6) { raspando = false; raspaFim(); } };
    cv.addEventListener("pointerdown", (e) => { raspando = true; ult = null; try { cv.setPointerCapture(e.pointerId); } catch (_) {} risca(pt(e)); });
    cv.addEventListener("pointermove", (e) => { if (raspando) risca(pt(e)); });
    const solta = () => { if (raspando) { raspando = false; mede(); } };
    cv.addEventListener("pointerup", solta); cv.addEventListener("pointercancel", solta);
  });

  /* ---------- Chute a Gol ---------- */
  const DEF = [0.17, 0.2, 0.24, 0.28, 0.32, 0.36, 0.4, 0.44, 0.48, 0.5]; // chance de o goleiro pegar, a cada cobrança
  const MULT = [1.15, 1.35, 1.7, 2.25, 3.1, 4.6, 7.4, 12.5, 23, 43];
  const ALVOS = [["alto-esquerda", "Chutar no alto à esquerda"], ["alto-centro", "Chutar no alto ao centro"], ["alto-direita", "Chutar no alto à direita"], ["baixo-esquerda", "Chutar embaixo à esquerda"], ["baixo-centro", "Chutar embaixo ao centro"], ["baixo-direita", "Chutar embaixo à direita"]];
  let CG = { aposta: 10, jogo: null };
  const premio = (ap, g) => (g <= 0 ? 0 : Math.floor(ap * MULT[g - 1]));
  function chuteHtml() {
    const g = CG.jogo, ap = g ? g.aposta : CG.aposta;
    const tabela = `<div class="tr-cg__tab">${MULT.map((m, i) => `<div class="${g && g.gols === i + 1 ? "on" : ""} ${g && g.gols > i + 1 ? "ja" : ""}"><small>${i + 1} ${i ? "gols" : "gol"}</small><b>${fmt(premio(ap, i + 1))}</b></div>`).join("")}</div>`;
    const campo = `<div class="tr-cg__campo ${g ? g.res || "" : "parado"}"><div class="tr-cg__trave">${ALVOS.map(([k, l]) => `<button type="button" class="tr-cg__alvo" data-k="${k}" data-acao="tr_cg_chute" aria-label="${l}" ${g && !g.fim && !g.voando ? "" : "disabled"}></button>`).join("")}<span class="tr-cg__gol" data-k="${(g && g.kg) || ""}"><i></i></span></div><span class="tr-cg__bola" data-k="${(g && g.k) || ""}">⚽</span><p class="tr-cg__msg" aria-live="polite">${g ? g.msg : "Aposte e escolha o canto"}</p></div>`;
    if (!g) {
      return `<section class="tr-cg">${campo}
        <div class="tr-cg__ap"><div class="tr-cg__apv"><small>Aposta</small><b>${X.moeda(CG.aposta)}</b></div><div class="tr-cg__mais">${[10, 50, 100].map((v) => `<button type="button" data-acao="tr_cg_mais" data-v="${v}">+${v}</button>`).join("")}<button type="button" data-acao="tr_cg_mais" data-v="0" aria-label="Voltar para a aposta mínima">↺</button></div></div>
        <h3 class="tr-h3">Saque com</h3>${tabela}
        <p class="tr-cg__info">Aposte seus créditos e cobre contra o goleiro. Cada gol aumenta o prêmio. Saque quando quiser: se ele pegar, você perde tudo. O goleiro fica mais esperto a cada gol: começa pegando 1 em 6 e chega a pegar metade. Cada gol vale +4 XP na trilha.</p>
        <div class="tr-bt">${E.cred < CG.aposta ? `<a class="btn x-btn tr-off" aria-disabled="true">Sem créditos</a>` : X.btn(`Cobrar com ${fmt(CG.aposta)}`, "!tr_cg_comecar", "sem")}</div></section>`;
    }
    const pr = premio(g.aposta, g.gols);
    return `<section class="tr-cg">${campo}
      <div class="tr-cg__placar"><div><small>Gols</small><b>${g.gols}/10</b></div><div><small>Prêmio agora</small><b>${X.moeda(pr)}</b></div><div><small>Próximo</small><b>${g.gols < 10 ? fmt(premio(g.aposta, g.gols + 1)) : "—"}</b></div></div>
      ${tabela}
      <div class="tr-bt">${g.fim ? X.btn("Cobrar de novo", "!tr_cg_novo", "sem") + X.btn2("Ver missões", "missoes", "claro") : g.gols ? X.btn(`Sacar ${fmt(pr)}`, "!tr_cg_sacar", "sem tr-ok") : `<a class="btn x-btn tr-off" aria-disabled="true">Escolha um canto do gol</a>`}</div></section>`;
  }
  X.acoes.tr_cg_mais = (b) => { const v = +b.dataset.v; CG.aposta = v ? Math.min(E.cred, CG.aposta + v) : 10; if (CG.aposta < 10) CG.aposta = 10; rerender(); };
  X.acoes.tr_cg_comecar = () => {
    if (E.cred < CG.aposta) return X.toast("Você não tem tudo isso de saldo.");
    credito(-CG.aposta); E.apostas++;
    CG.jogo = { aposta: CG.aposta, gols: 0, fim: false, msg: "Escolha o canto e chute!" };
    rerender();
  };
  X.acoes.tr_cg_novo = () => { CG.jogo = null; rerender(); };
  X.acoes.tr_cg_sacar = () => {
    const g = CG.jogo; if (!g || g.fim || !g.gols) return;
    const pr = premio(g.aposta, g.gols); credito(pr); E.premios++;
    g.fim = true; g.msg = `Sacou ${fmt(pr)} créditos!`; rerender(); X.toast(`+${fmt(pr)} créditos no seu saldo.`);
  };
  X.acoes.tr_cg_chute = (b) => {
    const g = CG.jogo; if (!g || g.fim || g.voando) return;
    g.voando = true;
    const k = b.dataset.k, pega = Math.random() < DEF[g.gols];
    const outros = ALVOS.map((a) => a[0]).filter((a) => a !== k);
    const kg = pega ? k : outros[Math.floor(Math.random() * outros.length)];
    const campo = T.ph.querySelector(".tr-cg__campo");
    campo.querySelectorAll(".tr-cg__alvo").forEach((x) => (x.disabled = true));
    const bola = campo.querySelector(".tr-cg__bola"), gol = campo.querySelector(".tr-cg__gol");
    [bola, gol].forEach((el) => { el.style.transition = "none"; el.dataset.k = ""; void el.offsetWidth; el.style.transition = ""; });
    g.k = k; g.kg = kg; g.res = "";
    requestAnimationFrame(() => { bola.dataset.k = k; gol.dataset.k = kg; });
    setTimeout(() => {
      if (T.tela !== "jogo") return;
      g.voando = false; g.res = pega ? "pegou" : "golo";
      if (pega) { g.fim = true; g.msg = "O goleiro pegou! Você perdeu a aposta."; }
      else {
        g.gols++; E.gols++; E.xp += 4;
        g.msg = g.gols >= 10 ? "10 gols! Prêmio máximo." : `Gol! +4 XP · chute de novo ou saque`;
        if (E.gols === 3) X.toast("Missão da trilha cumprida: 3 gols no Chute a Gol (+30 XP).") , (E.xp += 30);
        if (g.gols >= 10) { const pr = premio(g.aposta, 10); credito(pr); E.premios++; g.fim = true; }
      }
      rerender();

    }, 650);
  };

  /* ---------- Jogo da Memória (1 contra 1, oponente simulado) ---------- */
  const NAIPES = [["♥", "c"], ["♦", "o"], ["♠", "e"], ["♣", "p"]];
  let MM = { aposta: 10, jogo: null };
  function memHtml() {
    const g = MM.jogo;
    if (!g) {
      return `<section class="tr-mm"><div class="tr-rp__hd"><img src="${CAPA("memoria")}" alt=""><div><h2>Jogo da Memória</h2><p>9 pares, vence quem fizer 5.</p></div></div>
        <div class="tr-aposta"><span>Aposta</span><div class="tr-seg tr-seg--ap">${APOSTAS.map((v) => `<button type="button" class="${v === MM.aposta ? "on" : ""}" data-acao="tr_mm_ap" data-v="${v}"><img src="${X.COIN}" alt="">${v}</button>`).join("")}</div></div>
        <div class="tr-bt">${X.btn(`Jogar valendo ${MM.aposta} créditos`, "!tr_mm_comecar")}</div>
        <section class="tr-regras"><h3>Info e regras</h3><ul>${["Na mesa ficam 18 cartas de verso: 9 pares. O par é a mesma carta, com o mesmo valor e o mesmo naipe (7 de copas com 7 de copas).", "Na sua vez, vire duas cartas. Formou par, ele é seu e você joga de novo. Errou, elas desviram e a vez passa.", "Vence quem fizer 5 pares primeiro.", ...REGRAS_1x1, "Ganhar 1 partida cumpre a missão do dia: +20 XP."].map((r) => `<li>${r}</li>`).join("")}</ul></section></section>`;
    }
    return `<section class="tr-mm"><div class="tr-mm__placar"><div class="${g.vez === "eu" && !g.fim ? "on" : ""}"><img src="${FACE}" alt=""><span><small>Você</small><b>${g.eu} ${g.eu === 1 ? "par" : "pares"}</b></span></div><div class="${g.vez === "op" && !g.fim ? "on" : ""}"><span class="tr-av" style="--c:#8a5cf6">O</span><span><small>Oponente</small><b>${g.op} ${g.op === 1 ? "par" : "pares"}</b></span></div></div>
      <p class="tr-mm__msg" aria-live="polite">${g.msg}</p>
      <div class="tr-mm__mesa">${g.cartas.map((c, i) => `<button type="button" class="tr-carta ${c.aberta || c.dono ? "vira" : ""} ${c.dono ? "par " + c.dono : ""}" data-acao="tr_mm_vira" data-i="${i}" aria-label="${c.aberta || c.dono ? c.v + " " + c.n : "Carta virada"}" ${c.dono || g.fim ? "disabled" : ""}><span class="vs"></span><span class="fr n-${c.k}"><b>${c.v}</b><i>${c.n}</i></span></button>`).join("")}</div>
      <div class="tr-bt">${g.fim ? X.btn("Jogar de novo", "!tr_mm_novo") + X.btn2("Ver missões", "missoes", "claro") : X.btn2("Sair da mesa", "!tr_mm_sair", "claro")}</div></section>`;
  }
  X.acoes.tr_mm_ap = (b) => { MM.aposta = +b.dataset.v; rerender(); };
  X.acoes.tr_mm_novo = () => { MM.jogo = null; rerender(); };
  X.acoes.tr_mm_sair = () => { if (MM.jogo && !MM.jogo.fim) X.toast("Você saiu depois da aposta fechada: perdeu o duelo e a aposta."); MM.jogo = null; rerender(); };
  X.acoes.tr_mm_comecar = () => {
    if (E.cred < MM.aposta) return X.toast("Saldo abaixo da aposta. Use a recarga.");
    credito(-MM.aposta); E.apostas++;
    const vals = embaralha(["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"]).slice(0, 9);
    const cartas = embaralha(vals.flatMap((v) => { const [n, k] = NAIPES[Math.floor(Math.random() * 4)]; return [{ v, n, k, id: v + n }, { v, n, k, id: v + n }]; }));
    MM.jogo = { cartas, eu: 0, op: 0, vez: "eu", abertas: [], memo: {}, fim: false, aposta: MM.aposta, msg: "Sua vez: vire duas cartas." };
    rerender();
  };
  const mmFim = (g) => {
    if (g.eu >= 5 || g.op >= 5) {
      g.fim = true;
      if (g.eu >= 5) { const p = g.aposta + Math.floor(g.aposta * 0.9); credito(p); E.premios++; const m = !E.memoriaVenceu; E.memoriaVenceu = true; if (m) E.xp += 20; g.msg = `Você venceu! +${fmt(p)} créditos${m ? " · missão do dia: +20 XP" : ""}.`; }
      else g.msg = "O oponente fez 5 pares. Não foi dessa vez.";
      return true;
    }
    return false;
  };
  const mmLembra = (g, i) => { const c = g.cartas[i]; (g.memo[c.id] = g.memo[c.id] || new Set()).add(i); };
  X.acoes.tr_mm_vira = (b) => {
    const g = MM.jogo; if (!g || g.fim || g.vez !== "eu" || g.trava) return;
    const i = +b.dataset.i, c = g.cartas[i]; if (c.aberta || c.dono) return;
    c.aberta = true; g.abertas.push(i); mmLembra(g, i);
    if (g.abertas.length < 2) { rerender(); return; }
    const [a, z] = g.abertas.map((j) => g.cartas[j]);
    if (a.id === z.id) { a.dono = z.dono = "eu"; a.aberta = z.aberta = false; g.abertas = []; g.eu++; g.msg = "Par! Jogue de novo."; mmFim(g); rerender(); return; }
    g.trava = true; g.msg = "Não formou par. A vez passa."; rerender();
    setTimeout(() => { if (T.tela !== "jogo" || MM.jogo !== g) return; g.abertas.forEach((j) => (g.cartas[j].aberta = false)); g.abertas = []; g.trava = false; g.vez = "op"; g.msg = "Vez do oponente…"; rerender(); setTimeout(() => mmBot(g), 700); }, 1000);
  };
  function mmBot(g) {
    if (T.tela !== "jogo" || MM.jogo !== g || g.fim) return;
    const livres = g.cartas.map((c, i) => i).filter((i) => !g.cartas[i].dono);
    const lembra = (i) => Math.random() < 0.55; // o oponente lembra de parte do que viu
    let par = Object.values(g.memo).map((s) => [...s].filter((i) => !g.cartas[i].dono && lembra(i))).find((s) => s.length === 2);
    let i1 = par ? par[0] : livres[Math.floor(Math.random() * livres.length)];
    let i2;
    if (par) i2 = par[1];
    else {
      const id = g.cartas[i1].id, conhecido = [...(g.memo[id] || [])].find((j) => j !== i1 && !g.cartas[j].dono && lembra(j));
      const resto = livres.filter((j) => j !== i1);
      i2 = conhecido != null ? conhecido : resto[Math.floor(Math.random() * resto.length)];
    }
    [i1, i2].forEach((j) => { g.cartas[j].aberta = true; mmLembra(g, j); });
    rerender();
    setTimeout(() => {
      if (T.tela !== "jogo" || MM.jogo !== g) return;
      const a = g.cartas[i1], z = g.cartas[i2];
      a.aberta = z.aberta = false;
      if (a.id === z.id) { a.dono = z.dono = "op"; g.op++; if (mmFim(g)) return rerender(); g.msg = "O oponente formou par e joga de novo…"; rerender(); setTimeout(() => mmBot(g), 800); return; }
      g.vez = "eu"; g.msg = "Sua vez: vire duas cartas."; rerender();
    }, 1100);
  }

  /* =====================================================================
     SOCIAL e CONVERSA
     ===================================================================== */
  const PESSOAS = {
    carla: ["Carla Souza", "carlinha", "#f26a12", "Jogando Sinuca", 1, 420, "Recife, PE"],
    joao: ["João Pedro", "jpzinho", "#2a52b8", "Online agora", 1, 310, "Campinas, SP"],
    debora: ["Débora Lima", "debs", "#23995a", "Visto há 2 h", 0, 265, "Manaus, AM"],
    rafael: ["Rafael Torres", "rafa.t", "#8a5cf6", "Jogando Chute a Gol", 1, 180, "Goiânia, GO"],
    simone: ["Simone Alves", "si.alves", "#d9530a", "Visto ontem", 0, 95, "Porto Alegre, RS"],
    marcos: ["Marcos Vinícius", "marquinhos", "#1d3f99", "Online agora", 1, 220, "Salvador, BA"],
    patricia: ["Patrícia Rocha", "paty.rocha", "#b7790a", "Visto há 1 h", 0, 140, "Belém, PA"],
  };
  const GRUPOS = { "g-familia": ["Família no milhão", "#f26a12", ["eu", "carla", "joao", "debora"], "eu"], "g-sinuca": ["Sinuca de sexta", "#2a52b8", ["rafael", "joao", "fernanda"], "rafael"] };
  if (!E.conversas) E.conversas = {
    carla: [["carla", "Viu que o baú comum da Praia do Rio sai com 100 XP?", "10:12"], ["eu", "Vi! Tô fazendo a missão do Chute a Gol", "10:14"], ["carla", "Bora uma sinuca depois? Quem perder paga a raspadinha 😂", "10:15"]],
    joao: [["joao", "Peguei 2 pacotes extras pro milhão, tô confiante", "ontem"]],
    rafael: [["rafael", "Te chamei pro grupo da sinuca de sexta", "09:40"]],
    "g-familia": [["debora", "Gente, conferiram os números do mês?", "08:30"], ["joao", "Tenho 6! Se um de nós ganhar, churrasco garantido", "08:41"], ["carla", "Fechado 🎉", "08:42"]],
  };
  const RESPOSTAS = ["Haha boa!", "Bora! 🎱", "Fechado, mais tarde eu entro", "Tô na trilha agora, já já te respondo", "Boa sorte no milhão! 🍀"];
  const av = (id, g) => { const p = PESSOAS[id], gr = GRUPOS[id]; const nome = p ? p[0] : gr ? gr[0] : "?"; const cor = p ? p[2] : gr ? gr[1] : "#13306a"; return `<span class="tr-av ${p && p[4] ? "on" : ""}" style="--c:${cor}">${nome[0]}</span>`; };
  const pessoa = (id, extra = "", r) => { const p = PESSOAS[id]; return `<div class="tr-pe"><a class="tr-pe__q"${X.dir(r)}>${av(id)}<span class="tr-pe__tx"><b>${p[0]}</b><small>${extra || p[3]}</small></span></a>`; };
  X.tela("social", () => {
    const S = E.social;
    const nConv = S.recebidos.length + S.convitesGrupo.length;
    const amigos = `
      ${S.recebidos.length ? X.sec(`Convites <em class="tr-n">${S.recebidos.length}</em>`, `<div class="tr-plista">${S.recebidos.map((id) => pessoa(id, "Enviou um convite de amizade") + `<span class="tr-pe__bt"><button type="button" class="tr-b2" data-acao="tr_amg_recusar" data-id="${id}">Recusar</button><button type="button" class="tr-b1" data-acao="tr_amg_aceitar" data-id="${id}">Aceitar</button></span></div>`).join("")}</div>`) : ""}
      ${S.enviados.length ? X.sec(`Convites enviados <em class="tr-n">${S.enviados.length}</em>`, `<div class="tr-plista">${S.enviados.map((id) => pessoa(id, "Aguardando resposta") + `<span class="tr-pe__bt"><button type="button" class="tr-b2" data-acao="tr_amg_cancelar" data-id="${id}">Cancelar</button></span></div>`).join("")}</div>`) : ""}
      ${X.sec(`Amigos <em class="tr-n">${S.amigos.length}</em>`, `<div class="tr-plista">${S.amigos.map((id) => pessoa(id, "", `conversa/${id}`) + `<span class="tr-pe__bt"><button type="button" class="tr-b2" data-acao="tr_amg_jogar" data-id="${id}" aria-label="Chamar ${PESSOAS[id][0]} para jogar">🎮 Jogar</button><a class="tr-b2 tr-b2--ic" data-ir="conversa/${id}" aria-label="Conversar com ${PESSOAS[id][0]}">💬</a></span></div>`).join("")}</div>`)}`;
    const grupos = `
      ${S.convitesGrupo.length ? X.sec(`Convites de grupo <em class="tr-n">${S.convitesGrupo.length}</em>`, `<div class="tr-plista">${S.convitesGrupo.map((id) => { const g = GRUPOS[id]; return `<div class="tr-pe"><span class="tr-pe__q">${av(id)}<span class="tr-pe__tx"><b>${g[0]}</b><small>Convite de ${PESSOAS[g[3]][0]} · ${g[2].length} membros</small></span></span><span class="tr-pe__bt"><button type="button" class="tr-b2" data-acao="tr_grp_recusar" data-id="${id}">Recusar</button><button type="button" class="tr-b1" data-acao="tr_grp_aceitar" data-id="${id}">Aceitar</button></span></div>`; }).join("")}</div>`) : ""}
      ${X.sec(`Seus grupos <em class="tr-n">${S.grupos.length}</em>`, `<div class="tr-plista">${S.grupos.map((id) => { const g = GRUPOS[id]; return `<div class="tr-pe"><a class="tr-pe__q" data-ir="conversa/${id}">${av(id)}<span class="tr-pe__tx"><b>${g[0]}</b><small>${g[2].length} membros${g[3] === "eu" ? " · você criou" : ""}</small></span></a><span class="tr-pe__bt"><a class="tr-b2 tr-b2--ic" data-ir="conversa/${id}" aria-label="Abrir conversa do grupo">💬</a></span></div>`; }).join("")}</div>`)}
      ${X.sec("", X.btn2("Criar grupo", "!tr_grp_criar"))}`;
    const rk = [...S.amigos.map((id) => [id, PESSOAS[id][0], PESSOAS[id][5]]), ["eu", "Você (Maria)", E.xp]].sort((a, b) => b[2] - a[2]);
    const ranking = X.sec("Ranking dos amigos · XP", `<ol class="tr-rank">${rk.map(([id, n, xp], i) => `<li class="${id === "eu" ? "eu" : ""}"><em>${i + 1}º</em>${id === "eu" ? `<span class="tr-av" style="--c:#0b78b8"><img src="${FACE}" alt=""></span>` : av(id)}<b>${n}</b><span>${fmt(xp)} XP</span></li>`).join("")}</ol>`);
    return X.pg("Social", X.topo({ k: "Social", t: "Chame os amigos, monte seu grupo e jogue junto.", dados: [[S.amigos.length, `amigos · ${S.recebidos.length} convite${S.recebidos.length === 1 ? "" : "s"}`], [S.grupos.length, `grupos · ${S.convitesGrupo.length} convite${S.convitesGrupo.length === 1 ? "" : "s"}`]], cta: ["Adicionar amigo", "!tr_amg_add"], cta2: ["Indique", "indique"] })
      + X.abas([`Amigos${S.recebidos.length ? " · " + S.recebidos.length : ""}`, `Grupos${S.convitesGrupo.length ? " · " + S.convitesGrupo.length : ""}`, "Ranking"], S.aba, "tr-soc")
      + [amigos, grupos, ranking].map((h, i) => `<div data-painel="tr-soc" ${i === S.aba ? "" : "hidden"}>${h}</div>`).join("")
      + (nConv ? "" : X.nota("Sem convites pendentes.")));
  });
  X.titulo("social", "Social");
  const socMuda = (f, msg) => { const ab = T.ph.querySelector('.x-abas[data-grupo="tr-soc"] .on'); E.social.aba = ab ? +ab.dataset.i : 0; f(E.social); rerender(); if (msg) X.toast(msg); };
  const tira = (arr, id) => arr.splice(arr.indexOf(id), 1);
  X.acoes.tr_amg_aceitar = (b) => socMuda((S) => { tira(S.recebidos, b.dataset.id); S.amigos.unshift(b.dataset.id); }, `${PESSOAS[b.dataset.id][0]} agora é seu amigo.`);
  X.acoes.tr_amg_recusar = (b) => socMuda((S) => tira(S.recebidos, b.dataset.id), "Convite recusado.");
  X.acoes.tr_amg_cancelar = (b) => socMuda((S) => tira(S.enviados, b.dataset.id), "Convite cancelado.");
  X.acoes.tr_grp_aceitar = (b) => socMuda((S) => { tira(S.convitesGrupo, b.dataset.id); S.grupos.push(b.dataset.id); }, `Você entrou no grupo ${GRUPOS[b.dataset.id][0]}.`);
  X.acoes.tr_grp_recusar = (b) => socMuda((S) => tira(S.convitesGrupo, b.dataset.id), "Convite de grupo recusado.");
  X.acoes.tr_amg_add = () => X.toast("Demonstração: busque amigos pelo @usuário ou mande o seu link de convite.");
  X.acoes.tr_grp_criar = () => X.toast("Demonstração: escolha o nome do grupo e convide os amigos.");
  X.acoes.tr_amg_jogar = (b) => X.toast(`Convite para jogar enviado para ${PESSOAS[b.dataset.id][0]}. Vocês entram juntos na mesa quando ela aceitar.`);

  X.tela("conversa", (id) => {
    const p = PESSOAS[id], g = GRUPOS[id];
    if (!p && !g) id = "carla";
    const nome = p ? p[0] : GRUPOS[id] ? GRUPOS[id][0] : PESSOAS[id][0];
    const P = PESSOAS[id], G = GRUPOS[id];
    const msgs = E.conversas[id] || [];
    const sub = P ? `@${P[1]} · ${P[3]}` : `${G[2].length} membros: ${G[2].map((m) => (m === "eu" ? "você" : (PESSOAS[m] ? PESSOAS[m][0].split(" ")[0] : "Fernanda"))).join(", ")}`;
    return X.pg("Conversa", `<section class="tr-chat" data-id="${id}">
      <div class="tr-chat__hd">${av(id)}<span class="tr-pe__tx"><b>${nome}</b><small>${sub}</small></span>${P ? `<button type="button" class="tr-b2" data-acao="tr_amg_jogar" data-id="${id}">🎮 Jogar</button>` : ""}</div>
      <div class="tr-chat__msgs" aria-live="polite">${msgs.length ? msgs.map(bolha).join("") : `<p class="tr-chat__vazio">Mande a primeira mensagem 👋</p>`}</div>
      <form class="tr-chat__form" onsubmit="return false"><input type="text" placeholder="Escreva uma mensagem" aria-label="Mensagem" maxlength="300" enterkeyhint="send"><button type="button" data-acao="tr_enviar" aria-label="Enviar">${s("arr", 20, 2.4)}</button></form>
    </section>`);
  });
  X.titulo("conversa", "Conversa");
  function bolha([de, t, h]) {
    const eu = de === "eu", quem = !eu && PESSOAS[de] ? PESSOAS[de][0].split(" ")[0] : "";
    return `<div class="tr-msg ${eu ? "eu" : ""}">${quem && T.arg && GRUPOS[T.arg] ? `<small class="tr-msg__q">${quem}</small>` : ""}<p>${esc(t)}</p><time>${h}</time></div>`;
  }
  const agora = () => new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  const pintaMsgs = (id) => { const box = T.ph.querySelector(".tr-chat__msgs"); if (!box || T.arg !== id) return; box.innerHTML = E.conversas[id].map(bolha).join(""); const sc = T.ph.querySelector(".sc"); sc.scrollTop = sc.scrollHeight; };
  X.acoes.tr_enviar = () => {
    const ch = T.ph.querySelector(".tr-chat"), inp = ch.querySelector("input"), t = inp.value.trim(), id = ch.dataset.id;
    if (!t) { inp.focus(); return; }
    (E.conversas[id] = E.conversas[id] || []).push(["eu", t, agora()]);
    inp.value = ""; pintaMsgs(id);
    const quem = PESSOAS[id] ? id : (GRUPOS[id][2].find((m) => m !== "eu" && PESSOAS[m]) || "carla");
    setTimeout(() => { E.conversas[id].push([quem, RESPOSTAS[Math.floor(Math.random() * RESPOSTAS.length)], agora()]); pintaMsgs(id); }, 1400);
  };
  X.depois.push((tela) => {
    if (tela !== "conversa") return;
    const inp = T.ph.querySelector(".tr-chat__form input");
    inp && inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); X.acoes.tr_enviar(); } });
    const sc = T.ph.querySelector(".sc"); if (sc) setTimeout(() => (sc.scrollTop = sc.scrollHeight));
  });
})();

/* trilha: o cartão de progresso gruda logo abaixo do cabeçalho */
(() => {
  const X = window.X;
  if (!X) return;
  X.depois.push((tela, arg, ph) => {
    if (tela !== "trilha") return;
    const hd = ph.querySelector(".hd");
    if (hd) ph.style.setProperty("--hdh", hd.offsetHeight + "px");
  });
})();
