/* telas-entrada: o começo da jornada.
   site (página de vendas) · entrar · cadastro (dados, plano, pagamento) · pagar/<motivo> (Pix) · pago/<motivo>
   boas-vindas (slides) · pacote (lista) · pacote/abrir (revelação do pacote do mês).
   Mesmas informações do app do Trilhão; visual da Trilha de Prêmios. */
(() => {
  const X = window.X, T = window.TRI;
  if (!X || !T) return;
  const { s, fmt, esc } = X;
  const A = X.A; // artes do app antigo
  const TA = "/trilhao-r4q8/trilha-v1/a/";
  const LOGO = TA + "brand/horizontal-gold.svg";
  const reais = (n) => "R$ " + fmt(n);
  const seta = s("arr", 16, 2.4);

  /* ---------- dados (do app do Trilhão) ---------- */
  const BASE = { titulo: "Trilha de Prêmios", resumo: "Números da sorte, créditos, cupom, figurinhas, livro do mês e a trilha", preco: 20 };
  const EXTRAS = [
    { id: "creditos", titulo: "20 créditos", resumo: "para trocar por produtos e serviços na Loja", selo: "Loja", ic: "moeda",
      itens: ["20 créditos para resgatar produtos e serviços na Loja", "1 número da sorte para concorrer a R$ 1 milhão", "1 número da sorte para concorrer a viagens toda semana", "1 número da sorte do R$ 1 milhão de Ano Novo", "1 número da sorte de R$ 1.000 por dia", "1 número da sorte de R$ 10.000 toda semana", "2 números da sorte para os 2 BYD", "Desconto de até 50% em grandes marcas", "2 figuras colecionáveis", "Livro digital do mês"] },
    { id: "globoplay", titulo: "Trilha com +SBT", resumo: "streaming +SBT com novelas, programas e ao vivo", selo: "Streaming", ic: "📺",
      itens: ["Assinatura +SBT por 30 dias", "1 número da sorte para concorrer a R$ 1 milhão", "1 número da sorte para concorrer a viagens", "2 números da sorte para os 2 BYD", "2 figuras colecionáveis"] },
    { id: "bianca", titulo: "Participe do Programa do Ratinho", resumo: "lugar na plateia e bastidores do programa", selo: "SBT", ic: "💄",
      itens: ["Conteúdos e experiências exclusivas", "1 número da sorte para concorrer a R$ 1 milhão", "Concurso para participar do Programa do Ratinho", "2 figuras colecionáveis"] },
    { id: "giovanna", titulo: "Bastidores do Domingo Legal", resumo: "um domingo no estúdio com o Celso Portiolli", selo: "SBT", ic: "🎬",
      itens: ["Conteúdos e experiências exclusivas", "1 número da sorte para concorrer a R$ 1 milhão", "2 figuras colecionáveis"] },
    { id: "anamaria", titulo: "Plateia do Programa Silvio Santos", resumo: "um programa ao vivo com a Patricia Abravanel", selo: "SBT", ic: "🍳",
      itens: ["Conteúdos e experiências exclusivas", "1 número da sorte para concorrer a R$ 1 milhão", "2 figuras colecionáveis"] },
    { id: "angelica", titulo: "Jogue no Roda a Roda Jequiti", resumo: "concorra a uma vaga para rodar a roda", selo: "SBT", ic: "⭐",
      itens: ["Conteúdos e experiências exclusivas", "1 número da sorte para concorrer a R$ 1 milhão", "2 figuras colecionáveis"] },
    { id: "thiaguinho", titulo: "Visita aos estúdios do SBT", resumo: "tour pelos cenários das novelas e programas", selo: "SBT", ic: "🎤",
      itens: ["Conteúdos e experiências exclusivas", "1 número da sorte para concorrer a R$ 1 milhão", "2 figuras colecionáveis"] },
  ];
  const extra = (id) => EXTRAS.find((e) => e.id === id);

  const JOGOS = [
    ["chute-a-gol", "Chute a Gol", "Cada gol sobe o prêmio. Saque antes do goleiro pegar"],
    ["raspadinha", "Raspadinha", "Pegue a moeda e raspe para achar o prêmio"],
    ["sinuca", "Sinuca", "Bola 8 contra outro jogador"],
    ["domino", "Dominó", "4 jogadores, duplas ou cada um por si"],
    ["memoria", "Jogo da Memória", "9 pares, vence quem fizer 5"],
    ["poker", "Poker Clube", "Texas Hold'em entre amigos"],
    ["blackjack", "Blackjack", "1x1 contra o dealer até 21"],
    ["bacara", "Bacará Real", "Punto banco, melhor de 3"],
  ];
  const LOJA = [
    ["fone-bud", "Fone Bluetooth Bud 5.4 ANC 34 h", 80],
    ["cafeteira", "Cafeteira Elétrica Arno Classic", 100],
    ["stick", "Stick BR22 Amarelado Quente", 20],
    ["stick", "Stick BR10 Oliva Quente", 20],
    ["talheres", "Conjunto de Talheres Tramontina Leme", 54],
    ["panettone", "Panettone Kopenhagen Chocolate", 130],
    ["jogo-cama", "Jogo de Cama Solteiro Buettner", 100],
    ["bola-pet", "Brinquedo Mini Crazy Ball Brazuca", 40],
    ["repelente", "Repelente Eletrônico Zen", 45],
    ["viagem-100", "Desconto de R$ 100 na sua próxima viagem", 100],
  ];
  const GANHADORES = [
    ["Marta *****", "Santo André - SP", "06 OUT", "189022853", 2],
    ["Gilvano *****", "Tucuruí - PA", "31 AGO", "170331904", 3],
    ["Antônio *****", "Recife - PE", "27 JUL", "166728112", 4],
    ["Wilderson *****", "Cuiabá - MT", "29 JUN", "158100437", 5],
  ];
  const FAQ = [
    ["Como funciona a Trilha de Prêmios?", "É uma assinatura mensal de R$ 20 que entrega um pacote de benefícios todo mês: números da sorte para os sorteios, créditos na Loja, cupons de desconto e figuras do álbum."],
    ["Quando acontecem os sorteios?", "O milhão é sorteado todo mês e as viagens toda semana, com resultado pela Loteria Federal. As datas de cada sorteio ficam no card dele, em Números da sorte."],
    ["Como pago com Pix?", "A cada mês geramos um código Pix novo, que vale por 24 horas. Se ele vencer, você fica sem as chances daquele mês."],
    ["Os créditos expiram?", "Os créditos do álbum expiram em 60 dias. Os de pacote valem enquanto a assinatura estiver ativa."],
    ["O que são os Social Games?", "Jogos 1 contra 1 do clube (Chute a Gol, Raspadinha, sinuca, dominó, memória, poker, blackjack, bacará, Bac Bo, roleta e Jockey Club) valendo os seus créditos da Loja: você aposta, joga contra outro assinante e quem ganha leva a mesa."],
  ];
  // o que vem no pacote do mês (pacote "p-mes" do app antigo + bônus de boas-vindas e livro do mês)
  const PACOTE = [
    { ic: "trevo", t: "+3 números da sorte", s: "Barra de ouro de R$ 1 milhão · sábado, 26/12", r: "meus-numeros", l: "Ver meus números" },
    { ic: "moeda", t: "+1.000 créditos", s: "Bônus de boas-vindas para a Loja, sorteios e jogos", r: "lojao", l: "Ir à Loja" },
    { ic: "moeda", t: "+20 créditos", s: "Para trocar na Loja", r: "lojao", l: "Ir à Loja" },
    { ic: "cupom", t: "+1 cupom de desconto", s: "Escolha entre as marcas parceiras", r: "cupons", l: "Escolher cupom" },
    { ic: "estrela", t: "+1 figura · Correria", s: "Para completar o álbum", r: "album", l: "Ver no álbum" },
    { ic: "estrela", t: "+1 figura · Esotérica", s: "Para completar o álbum", r: "album", l: "Ver no álbum" },
    { ic: "capelo", t: "Livro do mês", s: "O Poder do Hábito · e-book e audiolivro liberados", r: "beneficios", l: "Ver o livro" },
  ];

  // estado da jornada (vale enquanto a página estiver aberta)
  const st = (window.EN_ESTADO = window.EN_ESTADO || { nome: "", cpf: "", cel: "", nasc: "", email: "", termos: true, extras: [], metodo: "pix", aberto: false, entrarPor: 0, entrarValor: "" });
  const primeiroNome = () => (st.nome.trim().split(/\s+/)[0] || X.D.usuaria.nome);
  const totalAssinatura = () => BASE.preco + 20 * st.extras.length;

  /* ---------- peças locais ---------- */
  const gplay = (cls = "") => `<a class="en-gplay ${cls}" data-acao="en_gplay"><svg width="22" height="24" viewBox="0 0 22 24" aria-hidden="true"><path d="M1 1.2 12.6 12 1 22.8c-.4-.2-.6-.7-.6-1.2V2.4c0-.5.2-1 .6-1.2z" fill="#00d7fe"/><path d="m16.5 8.3-3.9 3.7L1 1.2c.2-.1.5-.1.8 0z" fill="#00f076"/><path d="M16.5 15.7 1.8 22.8c-.3.1-.6.1-.8 0L12.6 12z" fill="#ff3a44"/><path d="M20.6 10.3c.9.5.9 2.9 0 3.4l-4.1 2-3.9-3.7 3.9-3.7z" fill="#ffd500"/></svg><span><small>Disponível no</small><b>Google Play</b></span></a>`;
  // QR desenhado em grade (deterministico pela semente)
  const qr = (semente = "trilha", n = 25) => {
    let h = 0;
    for (const c of semente) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    const rnd = () => ((h = (h * 1103515245 + 12345) >>> 0) >>> 16) & 1;
    const olho = (x, y, ox, oy) => {
      const dx = x - ox, dy = y - oy;
      if (dx < 0 || dy < 0 || dx > 6 || dy > 6) return null;
      return dx === 0 || dy === 0 || dx === 6 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4);
    };
    let c = "";
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        let v = olho(x, y, 0, 0);
        if (v === null) v = olho(x, y, n - 7, 0);
        if (v === null) v = olho(x, y, 0, n - 7);
        const perto = (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
        if (v === null) v = perto ? false : !!rnd();
        c += `<i${v ? ' class="on"' : ""}></i>`;
      }
    return `<div class="en-qr" style="--n:${n}" role="img" aria-label="QR Code de exemplo">${c}</div>`;
  };
  const campo = ({ l, id, ph = "", modo = "", tipo = "text", v = "", ac = "off", dica = "", max = "" }) =>
    `<label class="x-campo en-campo"><span>${l}</span><input type="${tipo}" id="en-${id}" name="${id}" value="${esc(v)}" placeholder="${esc(ph)}" autocomplete="${ac}" ${modo ? `inputmode="${modo}"` : ""} ${max ? `maxlength="${max}"` : ""} aria-describedby="en-${id}-m"><small id="en-${id}-m" data-dica="${esc(dica)}">${dica}</small></label>`;
  const topoFx = (titulo, volta = "!voltar", extra = "") => `<header class="en-bar">${volta ? `<a class="en-bar__v" aria-label="Voltar"${X.dir(volta)}>${s("back", 22, 2.2)}</a>` : `<span class="en-bar__v"></span>`}${titulo ? `<b>${titulo}</b>` : `<img class="en-bar__logo" src="${LOGO}" alt="Trilha de Prêmios">`}${extra || '<span class="en-bar__v"></span>'}</header>`;
  const btnCta = (t, r, cls = "") => `<a class="btn x-btn en-cta ${cls}"${X.dir(r)}>${t} ${seta}</a>`;
  const btnAzul = (t, r, cls = "") => `<a class="en-azul ${cls}"${X.dir(r)}>${t}</a>`;

  /* =====================================================================
     SITE · página de vendas
     ===================================================================== */
  const secSite = (id, k, t, sub, corpo, cls = "") => `<section class="en-s ${cls}" id="en-${id}">${k ? `<small class="x-k">${k}</small>` : ""}<h2>${t}</h2>${sub ? `<p class="en-s__sub">${sub}</p>` : ""}${corpo}</section>`;

  X.tela("site", () => {
    const menu = [["como", "Como funciona"], ["premios", "Prêmios"], ["trilha", "Trilha"], ["jogos", "Jogos"], ["lojao", "Loja"], ["duvidas", "Dúvidas"]];
    const faixa = `<div class="en-faixa"><img src="${X.I}trevo-nav.webp" alt=""><span><b>Trilha de Prêmios no app</b><small>Grátis na Google Play</small></span><a class="en-faixa__b" data-acao="en_rolar" data-alvo="app">Baixar</a></div>`;
    const topo = `<header class="en-tp"><img class="en-tp__logo" src="${LOGO}" alt="Trilha de Prêmios"><span class="sp"></span><a class="en-tp__in" data-ir="entrar">Entrar</a><a class="en-tp__as" data-ir="cadastro">Assinar</a></header>
<nav class="en-menu" aria-label="Seções">${menu.map(([a, t]) => `<a data-acao="en_rolar" data-alvo="${a}">${t}</a>`).join("")}</nav>`;

    const hero = `<section class="en-hero">
  <div class="en-hero__arte"><img src="${TA}arte/banners/hero-1.webp" alt=""></div>
  <div class="en-hero__tx">
    <small class="x-k">Todo mês tem sorteio</small>
    <h1>Concorra a <em>R$ 1 milhão</em> em barras de ouro</h1>
    <p>Assine a Trilha de Prêmios por R$ 20 por mês, pague em dia e concorra sempre. Viagens toda semana e prêmios na hora.</p>
  </div>
  <div class="en-hero__dados"><span><b>R$ 1 mi</b><small>todo mês</small></span><span><b>Viagens</b><small>toda semana</small></span><span><b>Na hora</b><small>raspadinha</small></span></div>
  <div class="en-hero__bt">${btnCta("Assinar por R$ 20/mês", "cadastro", "en-hero__cta")}${X.btn2("Já sou assinante", "entrar", "en-hero__b2")}</div>
</section>`;

    const passos = [
      ["Assine por R$ 20 por mês", "Cadastro com CPF e celular em menos de 2 minutos. Pague no Pix ou no cartão.", "trevo"],
      ["Receba seu pacote todo mês", "Números da sorte, créditos da Loja, cupom de desconto, figurinhas e o livro do mês.", "presente"],
      ["Concorra, jogue e ande na trilha", "Sorteios todo mês e toda semana, jogos que valem créditos e baús com prêmios.", "trofeu"],
    ];
    const como = secSite("como", "Como funciona", "Três passos e você já está concorrendo.", "", `<ol class="en-passos">${passos.map(([t, d, ic], i) => `<li><i>${i + 1}</i><div><b>${t}</b><small>${d}</small></div>${X.ico(ic)}</li>`).join("")}</ol>`);

    const premios = secSite("premios", "Sorteios", "Pagando em dia, você concorre sempre", "Os sorteios usam a Loteria Federal e os ganhadores aparecem no app.",
      X.blocos([
        { img: TA + "arte/capas/sorte.webp", tag: "Mensal", t: "R$ 1 milhão todo mês", s: "em barras de ouro", r: "cadastro" },
        { img: A + "covers/loja/viagem-500.webp", tag: "Semanal", t: "Viagens em família", s: "resorts e cruzeiros toda semana", r: "cadastro" },
        { img: A + "covers/games/raspadinha.webp", tag: "Na hora", t: "Prêmios na hora", s: "raspadinha com créditos da Loja", r: "cadastro" },
        { img: A + "covers/games/chute-a-gol.webp", tag: "Novo", t: "Chute a Gol", s: "cada gol sobe o prêmio; saque quando quiser", r: "cadastro" },
      ], "en-premios"), "en-s--larga");

    const trilha = secSite("trilha", "Só na Trilha de Prêmios", "Sua trilha de prêmios, com o seu personagem",
      "Tudo o que você faz no app vira XP: abrir o pacote do mês, cumprir missões, resgatar cupons, trocar na Loja e jogar. O XP leva o seu personagem pelas paradas de 6 mundos e cada parada abre um baú.",
      `<div class="en-mapa"><img class="en-mapa__fundo" src="${TA}maps/capa/praia.webp" alt=""><img class="en-mapa__bau" src="${TA}maps/bau-fechado.svg" alt=""><span class="en-mapa__eu"><img src="${TA}avatar-faces/face-1.svg" alt=""></span><span class="en-mapa__xp">+15 XP</span></div>
       <ul class="en-ganhos">${[["moeda", "Créditos na Loja"], ["trevo", "Números da sorte extras"], ["estrela", "Figurinhas do álbum"], ["👕", "Roupas novas para o personagem"]].map(([ic, t]) => `<li>${X.ico(ic)}<span>${t}</span></li>`).join("")}</ul>`);

    const jogos = secSite("jogos", "Social Games", "Jogos que valem créditos", "Use os seus créditos para desafiar outros jogadores: quem ganha leva os créditos da mesa.",
      `<div class="en-rail">${JOGOS.map(([id, n, d]) => `<div class="en-jogo"><img src="${A}covers/games/${id}.webp" alt=""><span class="x-tag ou">Vale créditos</span><b>${n}</b><small>${d}</small></div>`).join("")}</div>`, "en-s--larga");

    const lojao = secSite("lojao", "Loja", "Seu dinheiro volta em créditos", "Cada pacote traz créditos para trocar por produtos e serviços na Loja.",
      `<div class="en-rail">${LOJA.map(([im, n, c]) => `<div class="en-prod"><div class="en-prod__im"><img src="${A}covers/loja/${im}.webp" alt=""></div><b>${n}</b>${X.moeda(c + " créditos")}</div>`).join("")}</div>`, "en-s--larga");

    const planos = secSite("planos", "Planos", "Escolha o seu plano", "O plano base mais pacotes extras de R$ 20 com parceiros e programas do SBT.",
      `<div class="en-plano"><span class="x-tag la">Mais escolhido</span><div class="en-plano__l"><div><b>${BASE.titulo}</b><small>Tudo do clube, todo mês</small></div><strong>R$ 20<small>/mês</small></strong></div>${btnAzul("Assinar", "cadastro")}</div>
       <div class="en-extras">${EXTRAS.slice(0, 3).map((e) => `<a class="en-extra" data-ir="cadastro"><span class="x-tag">${e.selo}</span>${X.ico(e.ic)}<b>${e.id === "creditos" ? "Loja" : e.titulo}</b><small>${e.id === "creditos" ? "20 créditos para trocar por produtos e serviços na Loja" : e.resumo}</small><strong>+ R$ 20</strong></a>`).join("")}</div>`, "en-s--larga");

    const ganh = secSite("ganhadores", "Ganhadores", "Você pode ser o próximo milionário", "Ganhadores do R$ 1 milhão (nomes e documentos cortados).",
      X.lista(GANHADORES.map(([n, c, d, num, f]) => ({ ic: `<img src="${A}avatar-faces/face-${f}.svg" alt="">`, t: n, s: `${c} · nº ${num}`, d: `<span class="en-ganh">R$ 1 mi<small>${d}</small></span>` })), "en-ganhl"));

    const tudo = secSite("tudo", "", "É tudo isso por R$ 20 por mês", "",
      `<div class="en-tudo"><ul>${[["trevo", "Números da sorte", "para o milhão e as viagens"], ["moeda", "Créditos na Loja", "produtos, viagens e livros"], ["cupom", "Cupom de desconto", "até 70% em grandes marcas"], ["estrela", "Álbum de figurinhas", "metas que dão créditos"], ["bola8", "Jogos do clube", "Chute a Gol, Raspadinha e mais"], ["capelo", "Aulas com o Celso Portiolli", "30 dias no plano com o SBT"]].map(([ic, t, d]) => `<li>${X.ico(ic)}<span><b>${t}</b><small>${d}</small></span></li>`).join("")}</ul>
       <div class="en-preco"><small>Tudo isso por apenas</small><strong>R$ 20<small>/mês</small></strong><p>Pix ou cartão de crédito · Cancele quando quiser</p>${btnAzul("Quero assinar", "cadastro", "en-azul--claro")}</div>
       <p class="en-tudo__n">Também nas lotéricas, farmácias e mercados parceiros.</p></div>`);

    const app = secSite("app", "App", "Baixe o app da Trilha de Prêmios", "Aviso na hora dos sorteios e dos baús, jogos mais rápidos e o seu personagem sempre com você.",
      `<div class="en-app">${gplay()}
        <div class="en-app__mandar"><b>Mande o app para o seu celular</b>${X.btn2("Mandar para o meu celular", "!en_mandar")}
          <ol><li>A Google Play abre numa guia nova</li><li>Clique em Instalar e escolha o seu celular</li><li>O download começa no celular</li></ol></div>
        <div class="en-app__qr">${qr("google-play-trilha", 21)}<small>Prefere a câmera? Aponte o celular para o código.</small></div></div>`);

    const faq = secSite("duvidas", "Dúvidas", "Dúvidas frequentes", "",
      `<div class="en-faq">${FAQ.map(([p, r], i) => `<div class="en-faq__i"><button type="button" class="en-faq__p" data-acao="en_faq" aria-expanded="false" aria-controls="en-faq-${i}">${p}<span>${s("chev", 18, 2.4)}</span></button><div class="en-faq__r" id="en-faq-${i}" hidden><p>${r}</p></div></div>`).join("")}</div>`);

    const rodape = `<footer class="en-rod"><img src="${LOGO}" alt="Trilha de Prêmios">
      <p>Protótipo de estudo. A Trilha de Prêmios seria um título de capitalização de pagamento mensal, com sorteios pela Loteria Federal (textos legais de exemplo).</p>
      <nav><a data-ir="entrar">Entrar</a><a data-ir="cadastro">Assinar</a><a data-ir="regulamentos">Regulamentos</a><a data-ir="ajuda">Central de ajuda</a><a data-acao="en_rolar" data-alvo="app">Baixe o app</a></nav>
      ${gplay("en-gplay--p")}</footer>`;

    const fixa = `<div class="en-fixa" aria-hidden="true">${btnCta("Assinar agora <small>R$ 20/mês</small>", "cadastro")}</div>`;
    return `<div class="x-fx en-site">${faixa}${topo}${hero}${como}${premios}${trilha}${jogos}${lojao}${planos}${ganh}${tudo}${app}${faq}${rodape}${fixa}</div>`;
  }, { fx: 1 });
  X.titulo("site", "Assine a Trilha de Prêmios");

  X.acoes.en_rolar = (el) => {
    const alvo = T.ph.querySelector("#en-" + el.dataset.alvo);
    const fx = T.ph.querySelector(".x-fx");
    if (!alvo || !fx) return;
    const topo = fx.querySelector(".en-tp");
    const y = alvo.getBoundingClientRect().top - fx.getBoundingClientRect().top + fx.scrollTop - (topo ? topo.offsetHeight + 46 : 0);
    fx.scrollTo({ top: Math.max(0, y), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  X.acoes.en_faq = (b) => {
    const r = T.ph.querySelector("#" + b.getAttribute("aria-controls"));
    const abre = b.getAttribute("aria-expanded") !== "true";
    b.setAttribute("aria-expanded", abre);
    if (r) r.hidden = !abre;
  };
  X.acoes.en_gplay = () => X.toast("Demonstração: a Google Play abriria numa guia nova.");
  X.acoes.en_mandar = () => X.toast("Demonstração: o link do app iria para o seu celular.");

  // a barra fixa só aparece quando o botão laranja do topo sai da tela (um laranja por vez)
  X.depois.push((tela) => {
    if (tela !== "site") return;
    const fx = T.ph.querySelector(".en-site"), cta = fx && fx.querySelector(".en-hero__cta"), fixa = fx && fx.querySelector(".en-fixa");
    if (!cta || !fixa) return;
    const io = new IntersectionObserver(([e]) => {
      if (!T.ph.contains(fixa)) return io.disconnect();
      const mostra = !e.isIntersecting && e.boundingClientRect.top < 0;
      fixa.classList.toggle("on", mostra);
      fixa.setAttribute("aria-hidden", String(!mostra));
    }, { root: fx });
    io.observe(cta);
  });

  /* =====================================================================
     ENTRAR · celular ou CPF, sem senha: código por SMS
     ===================================================================== */
  X.tela("entrar", (arg) => {
    if (arg === "codigo") {
      const para = st.entrarValor || X.D.usuaria.cel;
      return `<div class="x-fx en-form">${topoFx("", "entrar")}
  <div class="en-form__c">
    <div class="en-form__ic">${X.ico("💬")}</div>
    <h1>Digite o código que enviamos</h1>
    <p>Mandamos um SMS com 6 números para <b>${esc(para)}</b>.</p>
    <label class="x-campo en-campo en-cod"><span>Código de 6 números</span><input id="en-cod" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000" aria-describedby="en-cod-m"><small id="en-cod-m" data-dica="No protótipo, use o código 123456.">No protótipo, use o código 123456.</small></label>
    ${X.btn2("Receber por WhatsApp", "!en_whats")}
  </div>
  <div class="en-form__pe">${btnCta("Continuar", "!en_codigo")}<a class="en-link" data-ir="entrar">Trocar o número</a></div></div>`;
    }
    const por = st.entrarPor;
    return `<div class="x-fx en-form">${topoFx("", "site")}
  <div class="en-form__c">
    <h1>Olá! Bem-vindo de volta.</h1>
    <p>Entre com o celular ou o CPF do cadastro. Sem senha: a gente manda um código.</p>
    ${X.abas(["Celular", "CPF"], por, "en-entrar")}
    <div data-painel="en-entrar" ${por ? "hidden" : ""}>${campo({ l: "Celular com DDD", id: "ecel", ph: "(11) 91234-5678", modo: "tel", ac: "tel", max: 15, v: por ? "" : st.entrarValor })}</div>
    <div data-painel="en-entrar" ${por ? "" : "hidden"}>${campo({ l: "CPF", id: "ecpf", ph: "000.000.000-00", modo: "numeric", max: 14, v: por ? st.entrarValor : "" })}</div>
    <a class="en-ajuda" data-ir="ajuda"><span class="en-ajuda__q">?</span><span><b>Precisa de ajuda?</b><small>Trocou de celular ou não recebe o código</small></span>${s("chev", 16, 2.4)}</a>
  </div>
  <div class="en-form__pe">${btnCta("Continuar", "!en_entrar")}<p class="en-link__p">Ainda não é assinante? <a class="en-link" data-ir="site">Assine a Trilha de Prêmios</a></p></div></div>`;
  }, { fx: 1 });
  X.titulo("entrar", "Entrar");

  const erro = (inp, msg) => {
    if (!inp) return false;
    const m = T.ph.querySelector("#" + inp.getAttribute("aria-describedby"));
    inp.setAttribute("aria-invalid", msg ? "true" : "false");
    if (m) { m.textContent = msg || m.dataset.dica || ""; m.classList.toggle("en-erro", !!msg); }
    return !msg;
  };
  const dig = (v) => String(v || "").replace(/\D/g, "");
  X.acoes.en_entrar = () => {
    const cpfAberto = T.ph.querySelector('[data-grupo="en-entrar"] button.on')?.dataset.i === "1";
    const inp = T.ph.querySelector(cpfAberto ? "#en-ecpf" : "#en-ecel");
    const ok = erro(inp, dig(inp.value).length === 11 ? "" : cpfAberto ? "Confira o CPF: são 11 números." : "Confira o celular: DDD + 9 números.");
    if (!ok) return inp.focus();
    st.entrarPor = cpfAberto ? 1 : 0;
    st.entrarValor = inp.value;
    X.vai("entrar/codigo");
  };
  X.acoes.en_codigo = () => {
    const inp = T.ph.querySelector("#en-cod");
    const v = dig(inp.value);
    if (v !== "123456") { erro(inp, v.length < 6 ? "Digite os 6 números do código." : "Código errado. Confira o SMS e tente de novo."); return inp.focus(); }
    erro(inp, "");
    X.vai("home");
  };
  X.acoes.en_whats = () => X.toast("Demonstração: o código iria pelo WhatsApp. Use 123456.");

  /* ---------- máscaras ---------- */
  const MASC = {
    cpf: (v) => dig(v).slice(0, 11).replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d{1,2})$/, "$1-$2"),
    cel: (v) => { const d = dig(v).slice(0, 11); return d.length <= 2 ? (d ? `(${d}` : "") : d.length <= 7 ? `(${d.slice(0, 2)}) ${d.slice(2)}` : `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`; },
    data: (v) => dig(v).slice(0, 8).replace(/(\d{2})(\d)/, "$1/$2").replace(/(\d{2})(\d)/, "$1/$2"),
    cod: (v) => dig(v).slice(0, 6),
  };
  const mascara = (sel, f) => T.ph.querySelectorAll(sel).forEach((i) => i.addEventListener("input", () => { i.value = MASC[f](i.value); if (i.getAttribute("aria-invalid") === "true") erro(i, ""); }));
  const enterFaz = (acao) => T.ph.querySelectorAll(".en-form input").forEach((i) => i.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); X.acoes[acao](); } }));

  X.depois.push((tela, arg) => {
    if (tela === "entrar") {
      mascara("#en-ecel", "cel"); mascara("#en-ecpf", "cpf"); mascara("#en-cod", "cod");
      enterFaz(arg === "codigo" ? "en_codigo" : "en_entrar");
    }
    if (tela === "cadastro" && !arg) {
      mascara("#en-cpf", "cpf"); mascara("#en-cel", "cel"); mascara("#en-nasc", "data");
      enterFaz("en_dados");
    }
  });

  /* =====================================================================
     CADASTRO · 3 passos
     ===================================================================== */
  const PASSOS = ["Seus dados", "Plano", "Pagamento"];
  const resumoTotal = () => `<div class="en-total"><span>Total por mês</span><strong id="en-total">${reais(totalAssinatura())}</strong></div>`;

  X.tela("cadastro", (arg) => {
    if (arg === "plano") {
      return `<div class="x-fx en-form en-cad">${topoFx("Escolha o plano", "cadastro")}${X.passos(1, PASSOS)}
  <div class="en-form__c">
    <h1>Escolha o seu plano</h1>
    <p>O plano base já vem com tudo. Os extras somam chances e benefícios.</p>
    <div class="en-pbase">${X.ico("presente")}<div><b>${BASE.titulo}</b><small>${BASE.resumo}</small></div><strong>R$ 20</strong><span class="en-pbase__ok">${s("check", 16, 2.6)}</span></div>
    <h3 class="en-h3">Quer somar? (opcional)</h3>
    <div class="en-opc">${EXTRAS.slice(0, 4).map((e) => { const on = st.extras.includes(e.id); return `<button type="button" class="en-op ${on ? "on" : ""}" data-acao="en_extra" data-id="${e.id}" aria-pressed="${on}"><span class="en-op__ck">${s("check", 14, 3)}</span>${X.ico(e.ic)}<span class="en-op__tx"><small>${e.selo}</small><b>${e.titulo}</b><small>${e.resumo}</small></span><em>+R$ 20</em></button>`; }).join("")}</div>
  </div>
  <div class="en-form__pe">${resumoTotal()}${btnCta("Continuar", "cadastro/pagamento")}</div></div>`;
    }
    if (arg === "pagamento") {
      const pix = st.metodo !== "cartao";
      const itens = [[BASE.titulo, 20], ...st.extras.map((id) => [extra(id).titulo, 20])];
      return `<div class="x-fx en-form en-cad">${topoFx("Pagamento", "cadastro/plano")}${X.passos(2, PASSOS)}
  <div class="en-form__c">
    <h1>Pagamento</h1>
    <div class="x-card en-resumo">${X.kv(itens.map(([t, v]) => [t, reais(v)]))}<div class="en-resumo__t"><span>Total por mês</span><strong>${reais(totalAssinatura())}</strong></div><a class="en-link" data-ir="cadastro/plano">Mudar o plano</a></div>
    <div class="en-metodos" role="radiogroup" aria-label="Forma de pagamento">
      <button type="button" role="radio" class="${pix ? "on" : ""}" aria-checked="${pix}" data-acao="en_metodo" data-m="pix"><b>Pix</b><small>na hora</small></button>
      <button type="button" role="radio" class="${pix ? "" : "on"}" aria-checked="${!pix}" data-acao="en_metodo" data-m="cartao"><b>Cartão de crédito</b><small>cobrança automática</small></button>
    </div>
    <div class="en-met" data-m="pix" ${pix ? "" : "hidden"}>${X.aviso("Abra o app do seu banco e pague com o QR ou o copia-e-cola. O código vale por 24 horas.", "trevo")}</div>
    <div class="en-met" data-m="cartao" ${pix ? "hidden" : ""}>
      ${X.aviso("Demonstração: no protótipo não pedimos dados de cartão. Os campos abaixo são só de exemplo.", "cupom")}
      <div class="en-cartao" aria-disabled="true">
        <label class="x-campo"><span>Número do cartão</span><input disabled placeholder="0000 0000 0000 0000"></label>
        <div class="en-2"><label class="x-campo"><span>Validade</span><input disabled placeholder="mm/aa"></label><label class="x-campo"><span>CVV</span><input disabled placeholder="000"></label></div>
        <label class="x-campo"><span>Nome no cartão</span><input disabled placeholder="Como está no cartão"></label>
      </div>
    </div>
  </div>
  <div class="en-form__pe">${pix ? btnCta(`Gerar Pix · ${reais(totalAssinatura())}`, "pagar/assinatura") : btnCta(`Assinar · ${reais(totalAssinatura())}/mês`, "!en_cartao")}<p class="en-link__p">Cancele quando quiser.</p></div></div>`;
    }
    // passo 1: dados
    return `<div class="x-fx en-form en-cad">${topoFx("Seus dados", "site")}${X.passos(0, PASSOS)}
  <div class="en-form__c">
    <h1>Olá! É bom ter você aqui.</h1>
    <p>Comece com o seu CPF e o celular. É por ele que você entra no app, sem senha. Os prêmios saem no nome e no CPF de quem assina.</p>
    <div class="x-form">
      ${campo({ l: "CPF", id: "cpf", ph: "000.000.000-00", modo: "numeric", max: 14, v: st.cpf })}
      ${campo({ l: "Celular com DDD", id: "cel", ph: "(11) 91234-5678", modo: "tel", ac: "tel", max: 15, v: st.cel, dica: "Vamos mandar um código por SMS para confirmar." })}
      ${campo({ l: "Nome completo", id: "nome", ph: "Como no documento", ac: "name", v: st.nome })}
      ${campo({ l: "Data de nascimento", id: "nasc", ph: "dd/mm/aaaa", modo: "numeric", max: 10, v: st.nasc })}
      ${campo({ l: "E-mail (opcional)", id: "email", ph: "voce@email.com", tipo: "email", ac: "email", v: st.email, dica: "Para receber os cupons e o comprovante." })}
      <label class="x-marca en-termos"><input type="checkbox" id="en-termos" ${st.termos ? "checked" : ""} aria-describedby="en-termos-m"><span>Li e aceito os <a data-ir="regulamentos">Termos e regulamentos</a> e concordo em receber comunicações da Trilha de Prêmios por SMS, WhatsApp e e-mail.</span></label>
      <small class="en-erro" id="en-termos-m" hidden>Para continuar, aceite os termos.</small>
    </div>
  </div>
  <div class="en-form__pe">${btnCta("Continuar", "!en_dados")}<p class="en-link__p">Já é assinante? <a class="en-link" data-ir="entrar">Entrar</a></p></div></div>`;
  }, { fx: 1 });
  X.titulo("cadastro", "Assinar");

  const idade = (v) => {
    const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(v);
    if (!m) return null;
    const [d, me, a] = [+m[1], +m[2], +m[3]];
    const dt = new Date(a, me - 1, d);
    if (a < 1900 || dt.getMonth() !== me - 1 || dt.getDate() !== d) return null;
    const hoje = new Date(2026, 11, 16);
    let i = hoje.getFullYear() - a;
    if (hoje.getMonth() + 1 < me || (hoje.getMonth() + 1 === me && hoje.getDate() < d)) i--;
    return i;
  };
  X.acoes.en_dados = () => {
    const $ = (id) => T.ph.querySelector("#en-" + id);
    const v = (id) => $(id).value.trim();
    const anos = idade(v("nasc"));
    const res = [
      erro($("cpf"), dig(v("cpf")).length === 11 ? "" : "Confira o CPF: são 11 números."),
      erro($("cel"), dig(v("cel")).length === 11 ? "" : "Confira o celular: DDD + 9 números."),
      erro($("nome"), v("nome").split(/\s+/).length >= 2 ? "" : "Escreva o nome completo, como no documento."),
      erro($("nasc"), anos === null ? "Confira a data: dd/mm/aaaa." : anos < 16 ? "Para assinar, é preciso ter 16 anos ou mais." : ""),
      erro($("email"), !v("email") || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email")) ? "" : "Confira o e-mail."),
    ];
    const termos = $("termos").checked;
    $("termos").setAttribute("aria-invalid", String(!termos));
    T.ph.querySelector("#en-termos-m").hidden = termos;
    if (res.includes(false) || !termos) {
      const prim = T.ph.querySelector('.en-form [aria-invalid="true"]');
      if (prim) { prim.focus(); prim.scrollIntoView({ block: "center" }); }
      return;
    }
    Object.assign(st, { cpf: v("cpf"), cel: v("cel"), nome: v("nome"), nasc: v("nasc"), email: v("email"), termos });
    X.vai("cadastro/plano");
  };
  X.acoes.en_extra = (b) => {
    const id = b.dataset.id;
    st.extras = st.extras.includes(id) ? st.extras.filter((x) => x !== id) : [...st.extras, id];
    const on = st.extras.includes(id);
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on);
    const t = T.ph.querySelector("#en-total");
    if (t) { t.textContent = reais(totalAssinatura()); t.classList.remove("pula"); void t.offsetWidth; t.classList.add("pula"); }
  };
  X.acoes.en_metodo = (b) => {
    st.metodo = b.dataset.m;
    T.ph.querySelectorAll(".en-metodos button").forEach((x) => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-checked", on); });
    T.ph.querySelectorAll(".en-met").forEach((p) => (p.hidden = p.dataset.m !== st.metodo));
    const pe = T.ph.querySelector(".en-form__pe .en-cta");
    if (pe) {
      const pix = st.metodo === "pix";
      pe.outerHTML = pix ? btnCta(`Gerar Pix · ${reais(totalAssinatura())}`, "pagar/assinatura") : btnCta(`Assinar · ${reais(totalAssinatura())}/mês`, "!en_cartao");
    }
  };
  X.acoes.en_cartao = () => { X.toast("Demonstração: nenhum cartão foi cobrado."); X.vai("pago/assinatura"); };

  /* =====================================================================
     PAGAR · Pix  ·  pagar/assinatura | pagar/recarga | pagar/pacote-<id>
     ===================================================================== */
  const motivo = (m) => {
    if (m === "recarga")
      return { k: "Recarga Trilha", t: "Recarga de créditos", valor: 20, ic: "moeda",
        itens: [["2.000 créditos", "para Loja, sorteios e jogos"], ["+3 números", "no sorteio da Hilux 0 km"], ["+2 números", "no sorteio de R$ 1 milhão"]], volta: "chances" };
    if (m && m.startsWith("pacote-")) {
      const anual = m.endsWith("-anual");
      const e = extra(m.slice(7).replace(/-anual$/, "")) || EXTRAS[0];
      return { k: (anual ? "Assinatura anual · " : "Assinatura mensal · ") + e.selo, t: e.titulo, valor: anual ? PRECO_ANO : 20, ic: e.ic, itens: e.itens.slice(0, 4).map((i) => [i, ""]), volta: "chances", e };
    }
    const itens = [[BASE.titulo, "plano base · R$ 20"], ...st.extras.map((id) => [extra(id).titulo, "pacote extra · R$ 20"])];
    return { k: "Assinatura mensal", t: "Assinatura Trilha de Prêmios", valor: totalAssinatura(), ic: "presente", itens, volta: "cadastro/pagamento" };
  };
  /* =====================================================================
     EU QUERO GANHAR · todas as assinaturas, mensal ou anual (substitui a recarga de créditos)
     ===================================================================== */
  const PRECO_ANO = 200; // 12 meses pelo preço de 10
  let modo = "mensal";
  X.tela("chances", () => {
    const anual = modo === "anual";
    const preco = anual ? `<b>R$ 200</b><small>/ano · sai R$ 16,67/mês</small>` : `<b>R$ 20</b><small>/mês</small>`;
    const card = (e, i) => `<article class="eq-c ${i === 0 ? "eq-c--top" : ""}" style="--k:${i}">
  ${i === 0 ? `<span class="eq-c__fita">Mais escolhido</span>` : ""}
  <div class="eq-c__hd">${X.ico(e.ic)}<span><small>${e.selo}</small><b>${e.titulo}</b><em>${e.resumo}</em></span></div>
  <ul class="eq-c__l">${e.itens.slice(0, 3).map((x) => `<li>${s("check", 14, 3)}<span>${x}</span></li>`).join("")}</ul>
  <div class="eq-c__pe"><span class="eq-c__pr">${preco}</span><a class="eq-c__bt" data-ir="pagar/pacote-${e.id}${anual ? "-anual" : ""}">Assinar ${T.arr}</a></div>
</article>`;
    return X.pg("Eu quero ganhar", `
<section class="eq-hero"><small>Eu quero ganhar</small><h2>Escolha sua assinatura e concorra todo mês</h2><p>Cada assinatura soma números da sorte no sorteio de R$ 1 milhão, créditos e experiências do SBT.</p>
  <div class="eq-modo" role="tablist"><button type="button" role="tab" class="${anual ? "" : "on"}" aria-selected="${!anual}" data-acao="eq_modo" data-m="mensal">Mensal</button><button type="button" role="tab" class="${anual ? "on" : ""}" aria-selected="${anual}" data-acao="eq_modo" data-m="anual">Anual <em>2 meses grátis</em></button></div>
</section>
<div class="eq-live"><i></i><span>João, de Campinas, assinou o +SBT · <b>2.341 assinaturas hoje</b></span></div>
<div class="eq-lista">${EXTRAS.map(card).join("")}</div>
${X.nota(anual ? "Anual: 12 meses pelo preço de 10, cobrado uma vez por Pix ou cartão. Cancele quando quiser." : "Mensal: cobrado todo mês por Pix ou cartão. Cancele quando quiser.")}`);
  });
  X.titulo("chances", "Eu quero ganhar");
  X.acoes.eq_modo = (b) => { modo = b.dataset.m; const sc = T.ph.querySelector(".sc"); const y = sc ? sc.scrollTop : 0; T.render(); const n = T.ph.querySelector(".sc"); if (n) n.scrollTop = y; };

  const pixCodigo = (m, v) => `00020126580014br.gov.bcb.pix0136trilhadepremios-demo-${(m || "assinatura").slice(0, 12)}520400005303986540${String(v.toFixed(2)).length}${v.toFixed(2)}5802BR5917TRILHA DE PREMIOS6009SAO PAULO62070503***6304DEM0`;

  X.tela("pagar", (arg) => {
    const m = arg || "assinatura", o = motivo(m), cod = pixCodigo(m, o.valor);
    return `<div class="x-fx en-form en-pix">${topoFx("Pagar com Pix", o.volta)}
  <div class="en-form__c">
    <div class="en-pix__val"><small class="x-k">${o.k}</small><b>${o.t}</b><strong>${reais(o.valor)}<small>,00</small></strong></div>
    <div class="en-pix__qr">${qr(cod, 29)}<span class="en-pix__selo"><img src="${X.I}trevo.webp" alt=""></span></div>
    <div class="en-prazo" role="timer" aria-live="off"><span>${s("cal", 16, 2.2)} O código vence em</span><b id="en-prazo">23:59:59</b></div>
    <div class="en-copia"><small>Pix copia e cola</small><code>${cod}</code>${X.btn2("Copiar código Pix", "!copiar", "en-copia__b").replace("data-acao", `data-txt="${cod}" data-acao`)}</div>
    <ol class="en-como"><li>Abra o app do seu banco e escolha <b>Pix</b>.</li><li>Leia o QR Code ou cole o código.</li><li>Confira o valor de <b>${reais(o.valor)}</b> e confirme.</li></ol>
    <div class="x-card en-leva"><small class="x-k">O que você leva</small>${X.lista(o.itens.map(([t, d]) => ({ ic: `<b class="en-ck">✓</b>`, t, s: d })), "en-leva__l")}</div>
    ${X.nota("Demonstração: este Pix é de exemplo e nada é cobrado.")}
  </div>
  <div class="en-form__pe">${btnCta("Já paguei", "pago/" + m)}</div></div>`;
  }, { fx: 1 });
  X.titulo("pagar", "Pagar com Pix");

  X.depois.push((tela) => {
    if (tela !== "pagar") return;
    const el = T.ph.querySelector("#en-prazo");
    let resta = 24 * 3600 - 1;
    const id = setInterval(() => {
      if (T.tela !== "pagar" || !T.ph.contains(el)) return clearInterval(id);
      resta = Math.max(0, resta - 1);
      const h = Math.floor(resta / 3600), mi = Math.floor((resta % 3600) / 60), se = resta % 60;
      el.textContent = [h, mi, se].map((n) => String(n).padStart(2, "0")).join(":");
    }, 1000);
  });

  /* =====================================================================
     PAGO · sucesso
     ===================================================================== */
  X.tela("pago", (arg) => {
    const m = arg || "assinatura";
    if (m === "recarga")
      return `<div class="x-fx">${X.ok({ ic: "moeda", k: "Pagamento confirmado!", t: "Recarga feita!", sub: "Entraram 2.000 créditos para Loja, sorteios e jogos, +3 números no sorteio da Hilux 0 km e +2 números no sorteio de R$ 1 milhão.",
        extra: `<div class="en-ok__dados"><span><b>2.000</b><small>créditos</small></span><span><b>+3</b><small>Hilux 0 km</small></span><span><b>+2</b><small>R$ 1 milhão</small></span></div>`,
        cta: ["Ver meus números", "meus-numeros"], cta2: ["Ir para o início", "home"] })}</div>`;
    if (m.startsWith("pacote-")) {
      const e = extra(m.slice(7)) || EXTRAS[0];
      return `<div class="x-fx">${X.ok({ ic: "presente", k: "Pagamento confirmado!", t: "Pacote extra ativo", sub: `${e.titulo}: ${e.itens.slice(0, 2).join(" · ")}. As novidades chegam no seu próximo pacote.`, cta: ["Ver meus pacotes", "pacote"], cta2: ["Ir para o início", "home"] })}</div>`;
    }
    return `<div class="x-fx">${X.ok({ ic: "trofeu", k: "Pagamento confirmado!", t: "Bem-vindo à Trilha de Prêmios!", sub: "Sua assinatura está ativa e o pacote deste mês já está esperando por você no app.", cta: ["Continuar", "boas-vindas"] })}</div>`;
  }, { fx: 1 });
  X.titulo("pago", "Pagamento confirmado");

  /* =====================================================================
     BOAS-VINDAS · slides
     ===================================================================== */
  X.tela("boas-vindas", () => {
    const sl = [
      { t: `${esc(primeiroNome())}, seu pacote chegou!`, p: "Todo mês, quando a assinatura é paga, chega um pacote de boas notícias. O primeiro já está na Home esperando você abrir.",
        arte: `<div class="en-bv__caixa"><img src="${X.I}presente.webp" alt=""></div>` },
      { t: "Tudo vira XP na sua trilha", p: "Abrir pacotes, cumprir missões, resgatar cupons, trocar na Loja e jogar dão XP. A cada parada, um baú com créditos, números da sorte ou roupa nova.",
        arte: `<img class="en-bv__img" src="${TA}arte/banners/hero-2.webp" alt="">` },
      { t: "Monte o seu personagem", p: "Corpo, pele, olhos, cabelo e roupa. É ele que anda no mapa da trilha, e dá para mudar a qualquer hora pelo rosto no topo do app.",
        arte: `<div class="en-bv__pers">${[1, 2, 3, 4, 5, 6].map((f) => `<img src="${A}avatar-faces/face-${f}.svg" alt="">`).join("")}</div>` },
      { t: "Agora leve a Trilha de Prêmios no celular", p: "No app você recebe o aviso dos sorteios e dos baús na hora, e os jogos ficam mais rápidos.",
        arte: `<div class="en-bv__app"><img class="en-bv__img" src="${A}arte/banners/hero-3.webp" alt="">${gplay()}</div>` },
    ];
    return `<div class="x-fx en-bv" data-i="0">
  <header class="en-bv__top"><img src="${LOGO}" alt="Trilha de Prêmios"></header>
  <div class="en-bv__slides">${sl.map((x, i) => `<section class="en-bv__s" ${i ? "hidden" : ""} aria-label="${i + 1} de ${sl.length}"><div class="en-bv__arte">${x.arte}</div><h1>${x.t}</h1><p>${x.p}</p></section>`).join("")}</div>
  <footer class="en-bv__pe"><div class="en-bv__dots">${sl.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>
    <a class="en-bv__pular" data-ir="pacote/abrir">Pular</a>
    <a class="btn x-btn en-bv__prox" data-acao="en_bv">Próximo ${seta}</a></footer></div>`;
  }, { fx: 1 });
  X.titulo("boas-vindas", "Boas-vindas");
  X.acoes.en_bv = () => {
    const bv = T.ph.querySelector(".en-bv");
    const ss = [...bv.querySelectorAll(".en-bv__s")];
    const i = +bv.dataset.i + 1;
    if (i >= ss.length) return X.vai("pacote/abrir");
    bv.dataset.i = i;
    ss.forEach((x, j) => (x.hidden = j !== i));
    bv.querySelectorAll(".en-bv__dots i").forEach((d, j) => d.classList.toggle("on", j === i));
    const ult = i === ss.length - 1;
    bv.querySelector(".en-bv__pular").hidden = ult;
    bv.querySelector(".en-bv__prox").innerHTML = (ult ? "Começar" : "Próximo") + " " + seta;
  };

  /* =====================================================================
     PACOTE · lista  e  PACOTE/ABRIR · revelação
     ===================================================================== */
  X.tela("pacote", (arg) => {
    if (arg === "abrir") return abrir();
    const fechado = !st.aberto;
    const lista = fechado
      ? X.lista([{ ic: "presente", t: "Pacote de novembro", s: "Mensalidade · 26/11/2026", tag: "Abrir", tagc: "la", r: "pacote/abrir", cls: "en-pk" }])
      : X.nota("Nenhum pacote fechado agora.", "en-vazio");
    const abertos = st.aberto ? X.sec("Abertos", X.lista([{ ic: "presente", t: "Pacote de novembro", s: "Aberto em 16/12/2026 · Mensalidade", tag: "Aberto", tagc: "ok", r: "pacote/abrir" }])) : "";
    return X.pg("Pacotes de boas notícias",
      X.topo({ k: "Pacotes", ic: "presente", t: "A cada pacote, novas boas notícias", sub: "Pacotes chegam com a mensalidade, os pacotes extras e as missões.",
        dados: [[fechado ? "1" : "0", "para abrir"], [String(X.D.numerosMilhao), "números no milhão", "meus-numeros"], [fmt(X.D.creditos), "créditos", "extrato"]] }) +
      X.sec(fechado ? "Para abrir" : "Para abrir", lista) +
      abertos +
      X.sec("Comprar pacotes extras", X.lista(EXTRAS.map((e) => ({ ic: e.ic, t: e.titulo, s: e.resumo, d: "+R$ 20", r: "pagar/pacote-" + e.id })))) +
      X.nota("Cada pacote extra custa R$ 20 por mês e soma números da sorte e figuras. Pague com Pix.") +
      X.sec("", X.card(`<div class="en-ind">${X.ico("moeda")}<span><b>Quer mais créditos?</b><small>Indique amigos e ganhe créditos na Loja.</small></span>${X.btn2("Indique e ganhe", "indique")}</div>`)),
    );
  }, { on: "home" });
  X.titulo("pacote", "Pacotes");

  // a tela pacote/abrir cobre a barra de baixo (a rota "pacote" não é fx; a revelação fica por cima)
  function abrir() {
    return `<div class="x-fx en-abrir" data-fase="0">
  ${topoFx("", "pacote", `<a class="en-bar__v" data-ir="home" aria-label="Fechar">×</a>`)}
  <div class="en-abrir__brilho" aria-hidden="true"></div>
  <div class="en-abrir__palco">
    <small class="x-k">Pacote de novembro · Mensalidade</small>
    <h1 class="en-abrir__t">Seu pacote de boas notícias</h1>
    <button type="button" class="en-caixa" data-acao="en_abrir" aria-label="Toque para abrir o pacote"><img src="${X.I}presente.webp" alt=""><span class="en-confete" aria-hidden="true">${Array.from({ length: 14 }, (_, i) => `<i style="--a:${i * 26}deg;--d:${(i % 4) * 0.04}s"></i>`).join("")}</span></button>
    <p class="en-abrir__dica">Toque para abrir</p>
  </div>
  <div class="en-abrir__itens" hidden>
    <ul>${PACOTE.map((p, i) => `<li style="--i:${i}"><a${X.dir(p.r)}>${X.ico(p.ic)}<span><b>${p.t}</b><small>${p.s}</small></span>${s("chev", 16, 2.4)}</a></li>`).join("")}</ul>
    <div class="en-abrir__bt">${btnCta("Ir para o início", "home")}${X.btn2("Ver meus números", "meus-numeros", "claro")}<a class="en-link en-link--cl" data-ir="indique">Quer mais créditos? Indique e ganhe</a></div>
  </div></div>`;
  }
  X.acoes.en_abrir = (b) => {
    const ab = b.closest(".en-abrir");
    if (ab.dataset.fase !== "0") return;
    ab.dataset.fase = "1";
    const lento = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => {
      if (!T.ph.contains(ab)) return;
      ab.dataset.fase = "2";
      st.aberto = true;
      ab.querySelector(".en-abrir__itens").hidden = false;
      ab.querySelector(".en-abrir__t").textContent = "Olha o que chegou!";
    }, lento ? 0 : 900);
  };
})();
