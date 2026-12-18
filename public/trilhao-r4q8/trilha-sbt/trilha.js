/* Trilha de Prêmios · versão SBT · trilha, baús, missões, personagem e social
   Igual à trilha atual do app (mundos, 5 paradas por mundo, baús, XP), no visual SBT.
   Carrega antes do app.js; o app.js chama TRILHA.instalar(APP) e usa TRILHA.resumo() na Home. */
(() => {
let A = null; // funções do app.js (ir, abrir, topo, token...)
const R = "trilha/";
const fmt = n => n.toLocaleString("pt-BR");

/* ---------- mundos (posições iguais às do app atual, em % da arte) ---------- */
const ALTO = "1086 / 1931";
const MUNDOS = [
  { id: "praia", nome: "Praia do Rio", mes: "Dezembro", ar: ALTO, nodes: [[26.11, 21.68], [44.81, 34.89], [61.8, 47.64], [72.97, 62.85], [40.93, 81.52]], chests: [[25.69, 18.69], [44.48, 31.6], [62.53, 45.36], [72.77, 59.63], [40.18, 78.01]], cw: 13.9, dw: 10.5, num: 1 },
  { id: "cidade", nome: "Cidade Grande", mes: "Janeiro", ar: ALTO, nodes: [[29.42, 16.68], [55.78, 27.97], [67.41, 43.71], [57.78, 60.54], [59.26, 82.72]], chests: [[29.79, 13.56], [56.58, 24.97], [64.43, 41.44], [58.05, 58.26], [57.88, 80.43]], cw: 13.9, dw: 10.5, num: 1 },
  { id: "futebol", nome: "Estádio dos Campeões", mes: "Fevereiro", ar: ALTO, nodes: [[48.83, 26.29], [50.28, 37.94], [47.23, 48.59], [55.55, 58.12], [51.68, 68.4]], chests: [[33.74, 30.48], [64.92, 41.4], [33.39, 51.5], [69.44, 61], [38.39, 71.3]], cw: 13.9, dw: 10.5, num: 1 },
  { id: "floresta", nome: "Floresta Encantada", mes: "Março", ar: "168.67 / 299.99", nodes: [[14.43, 17.46], [44.96, 30.07], [66.04, 43.29], [57.71, 58.83], [17.62, 79.32]], chests: [[24.97, 18.27], [29.63, 33.2], [67.02, 38.45], [33.31, 57.12], [34.54, 86.38]], cw: 16.55, dw: 12.93, num: 0 },
  { id: "halloween", nome: "Noite das Bruxas", mes: "Abril", ar: ALTO, nodes: [[51.06, 24.12], [36.92, 31.93], [55.54, 41.56], [39.33, 73.13], [33.43, 90.92]], chests: [[51.47, 21], [36.56, 28.94], [55.34, 38.34], [39.68, 69.79], [33.14, 87.6]], cw: 13.9, dw: 10.5, num: 1 },
  { id: "lava", nome: "Terras de Lava", mes: "Maio", ar: "168.67 / 299.99", nodes: [[40.93, 23.19], [54.4, 33.29], [56.14, 46.49], [32.46, 70.6], [47.34, 81.4]], chests: [[26.48, 25.49], [67.22, 40.49], [69.93, 50.49], [19.96, 75.5], [62.33, 88.5]], cw: 13.58, dw: 11.46, num: 0 },
];
const ro = (nome, pv) => ({ tipo: "roupa", nome, pv });
const PREMIOS = [
  [[ro("Regata Marinho", "camisa-3")], [{ tipo: "creditos", qtd: 10 }], [ro("Camisa Havaiana", "camisa-6")], [{ tipo: "figura" }], [ro("Bermuda Cargo Marinho", "short-4"), { tipo: "numeros", qtd: 2 }]],
  [[ro("Jaqueta Jeans", "camisa-8")], [{ tipo: "numeros", qtd: 1 }], [ro("Calça Jeans", "short-7")], [{ tipo: "creditos", qtd: 15 }], [ro("Moletom com Capuz Azul", "camisa-9"), { tipo: "pacote" }]],
  [[ro("Camisa Canarinho", "camisa-2")], [ro("Camisa Colorada", "camisa-4")], [{ tipo: "figura" }], [ro("Camisa Rubro-Negra", "camisa-5")], [ro("Camisa Alvinegra Listrada", "camisa-7"), { tipo: "creditos", qtd: 30 }]],
  [[ro("Suéter Verde", "camisa-10")], [ro("Camisa Alviverde Listrada", "camisa-1")], [{ tipo: "numeros", qtd: 2 }], [ro("Camisa Branca com Faixa Verde", "camisa-3")], [ro("Camisa Alviverde com Faixa", "camisa-6"), { tipo: "pacote" }]],
  [[ro("Camiseta Alien", "camisa-8")], [{ tipo: "creditos", qtd: 20 }], [ro("Camisa Preta Riscada", "camisa-9")], [ro("Camisa Tricolor Grená", "camisa-4")], [ro("Moletom Vermelho", "camisa-5"), { tipo: "figura" }]],
  [[ro("Camiseta Raglan Vinho", "camisa-2")], [ro("Camisa Tricolor Azul", "camisa-7")], [ro("Camisa Celeste Estrelada", "camisa-1")], [{ tipo: "creditos", qtd: 25 }], [ro("Tênis de Lava", "tenis-6"), { tipo: "numeros", qtd: 3 }]],
];
const RARIDADE = ["Baú comum", "Baú raro", "Baú raro", "Baú épico", "Baú lendário"];
const PARADAS = (() => { const o = []; let acc = 0; MUNDOS.forEach((_, m) => PREMIOS[m].forEach((pr, p) => { const g = o.length; acc += 100 + g * 20; o.push({ m, p, g, xp: acc, pr }); })); return o; })();

/* ---------- estado ---------- */
const E = {
  xp: 900, abertos: [0, 1, 2, 3, 4, 5], checkin: false, mundo: null,
  log: [["Missão: Vença 1 partida de Memória", 80, "ontem, 21:14"], ["Abrir um pacote de boas notícias", 40, "ontem, 9:02"], ["Fazer o check-in do dia", 15, "ontem, 9:01"], ["Jogar uma partida de Sinuca", 20, "16/12, 20:40"]],
  look: { cat: "looks", looks: 1, camisa: 1, short: 1, tenis: 1, cabelo: 1, cor: "castanho" },
  soc: { aba: 0, amigos: ["carla", "joao", "debora", "rafael", "simone"], recebidos: ["marcos"], enviados: ["patricia"], grupos: ["g-familia"], convitesGrupo: ["g-sinuca"] },
};
const prog = () => {
  const alc = PARADAS.filter(p => p.xp <= E.xp).length, prox = PARADAS[alc] || null, ant = alc ? PARADAS[alc - 1].xp : 0;
  return { alc, prox, noT: E.xp - ant, doT: prox ? prox.xp - ant : 1, mundo: Math.min(MUNDOS.length - 1, prox ? prox.m : MUNDOS.length - 1) };
};
const prontos = () => PARADAS.filter(p => p.xp <= E.xp && !E.abertos.includes(p.g));

/* ---------- ícones ---------- */
const ic = {
  chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
  chevE: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
  cad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>',
  ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="16" rx="2.5"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>',
  ajuda: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.6 2.6 0 115 1c-.8.9-2.5 1.4-2.5 3"/><circle cx="12" cy="17.2" r=".6" fill="currentColor"/></svg>',
  camisa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4l-5 3 2 4 2-1v10h10V10l2 1 2-4-5-3a4 4 0 01-8 0z"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/></svg>',
  jogo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12a4 4 0 014 4v1a3 3 0 01-5.4 1.8L15 13H9l-1.6 1.8A3 3 0 012 13v-1a4 4 0 014-4z"/><path d="M7 10.5v3M5.5 12h3"/><circle cx="16" cy="11" r=".7" fill="currentColor"/><circle cx="18" cy="13" r=".7" fill="currentColor"/></svg>',
  mais: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="10" cy="8" r="4"/><path d="M3 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5M19 8v6M16 11h6"/></svg>',
  env: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l16-8-6 16-2.5-6.5z"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/></svg>',
  trevo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12c-3-5-8-4-8-1s4 3 8 1zm0 0c5-3 4-8 1-8s-3 4-1 8zm0 0c3 5 8 4 8 1s-4-3-8-1zm0 0c-5 3-4 8-1 8s3-4 1-8z"/></svg>',
  estrela: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/></svg>',
  pacote: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M12 8c-2-4-6-4-6-1.5S10 8 12 8zm0 0c2-4 6-4 6-1.5S14 8 12 8z"/></svg>',
};
const nomePremio = p => p.tipo === "roupa" ? p.nome : p.tipo === "creditos" ? `+${p.qtd} créditos` : p.tipo === "figura" ? "+1 figurinha do álbum" : p.tipo === "numeros" ? `+${p.qtd} número${p.qtd > 1 ? "s" : ""} da sorte` : "1 pacote de boas notícias";
const icPremio = p => p.tipo === "roupa" ? `<img src="${R}pv/masc-${p.pv}.webp" alt="">` : p.tipo === "creditos" ? A.token() : `<i class="pi-${p.tipo}">${p.tipo === "numeros" ? ic.trevo : p.tipo === "figura" ? ic.estrela : ic.pacote}</i>`;

/* ---------- missões (iguais às da Home atual) ---------- */
const MISSAO = { t: "Marque 3 gols no Chute a Gol", feito: 0, meta: 3, un: "gols", xp: 30, img: "chute-a-gol", jogo: "Chute a Gol" };
const MIS = [
  { t: "Vença 1 partida de Memória", feito: 0, meta: 1, un: "vitória", d: "1 contra 1", xp: 20, img: "memoria", jogo: "Memória" },
  { t: "Troque 1 item no Shop", feito: 0, meta: 1, un: "troca", d: "a partir de 200 créditos", xp: 25, img: "viagem-300", go: "shop" },
  { t: "Jogue 2 partidas de Sinuca", feito: 1, meta: 2, un: "partidas", d: "renova em 05h33", xp: 15, img: "sinuca", jogo: "Sinuca" },
];
const FEITAS = [
  { t: "Raspe a raspadinha do dia", feito: 1, meta: 1, un: "", d: "cumprida", xp: 30, img: "raspadinha" },
  { t: "Confira seus números da sorte", feito: 1, meta: 1, un: "", d: "cumprida", xp: 30, img: "", go: "numeros" },
];
const XP_ACOES = [["Fazer o check-in do dia", 15, "!checkin"], ["Abrir um pacote de boas notícias", 40, "numeros"], ["Cumprir uma missão", 80, "missoes"], ["Assinar mais uma vez", 60, "!assinar"], ["Trocar um produto no Shop", 30, "shop"], ["Jogar uma partida nos jogos", 20, "jogos"], ["Comprar nas lojas parceiras", 50, "parceiros"], ["Chamar um amigo para jogar", 25, "social"]];
const missaoLinha = (m, trilha) => `<a class="tml ${trilha ? "tr" : ""} ${m.d === "cumprida" ? "feita" : ""}" ${m.jogo ? `data-jogo="${m.jogo}"` : `data-go="${m.go || "missoes"}"`}>
  ${m.img ? `<img src="${R}jogos/${m.img}.webp" alt="">` : `<span class="tmi">${ic.trevo}</span>`}
  <span class="tmt">${trilha ? `<em>Missão da trilha agora</em>` : ""}<b>${m.t}</b><small>${m.d === "cumprida" ? `${m.meta}/${m.meta} · cumprida` : `${m.feito}/${m.meta} ${m.un}`}${trilha ? ` · Baú: ${trilha}` : m.d && m.d !== "cumprida" ? ` · ${m.d}` : ""}</small>
  ${trilha || m.feito ? `<span class="tbar"><i style="width:${Math.max(8, m.feito / m.meta * 100)}%"></i></span>` : ""}</span>
  <span class="txp">${m.d === "cumprida" ? ic.ok : `+${m.xp} XP`}</span></a>`;

/* ---------- 1. cartão da Home: Suas missões ---------- */
const POS = [10, 30, 50, 70, 90];
function resumo() {
  const pg = prog(), mi = pg.mundo, w = MUNDOS[mi];
  const ps = PARADAS.filter(p => p.m === mi), alc = ps.filter(p => p.xp <= E.xp).length;
  const prox = pg.prox && pg.prox.m === mi ? pg.prox : null, falta = prox ? prox.xp - E.xp : 0;
  const frac = pg.doT ? pg.noT / pg.doT : 1, de = alc ? POS[alc - 1] : 0, ate = prox ? POS[prox.p] : 100, eu = de + (ate - de) * Math.min(1, frac);
  const pr = ps.filter(p => p.xp <= E.xp && !E.abertos.includes(p.g));
  const premio = prox ? prox.pr.map(nomePremio).join(" · ") : "";
  return `<section class="sec trm" id="trm"><div class="sh"><h2>Suas <em>missões</em></h2></div>
  <div class="trc rv">
    <span class="trc-luz" aria-hidden="true"></span>
    <div class="trc-t"><img src="${R}capa/${w.id}.webp" alt=""><div><span>Trilha de ${w.mes.toLowerCase()}</span><b>${w.nome}</b></div><a class="trc-v" data-go="trilha">Ver trilha${ic.chev}</a></div>
    <div class="trc-f" style="--eu:${eu}%">
      <span class="trc-l"></span><span class="trc-lf"></span>
      ${ps.map((p, i) => {
        const feita = i < alc, fech = feita && !E.abertos.includes(p.g), ehP = prox && prox.g === p.g;
        if (fech) return `<button class="trc-p pronto" style="left:${POS[i]}%" data-tr="bau" data-g="${p.g}"><span class="trc-bx"><i></i><img src="${R}bau-fechado.svg" alt=""></span><small class="abr">Abrir!</small></button>`;
        if (ehP) return `<button class="trc-p prox" style="left:${POS[i]}%" data-tr="bau" data-g="${p.g}"><span class="trc-bx"><img src="${R}bau-fechado.svg" alt=""></span><small>${RARIDADE[i]}</small></button>`;
        return `<button class="trc-p ${feita ? "feita" : ""}" style="left:${POS[i]}%" data-tr="bau" data-g="${p.g}"><span class="trc-d">${feita ? ic.ok : ic.cad}</span><small>Parada ${i + 1}</small></button>`;
      }).join("")}
      <div class="trc-eu ${eu < 12 ? "esq" : ""}"><span class="trc-tag"><img src="img/face-1.svg" alt="">Você</span><span class="trc-haste"></span><span class="trc-pt"></span></div>
    </div>
    ${pr.length || prox ? `<button class="trc-pg" data-tr="bau" data-g="${(pr[0] || prox).g}"><img src="${R}bau-fechado.svg" alt=""><span><b>Pegar recompensa</b><small>${pr.length ? (pr.length === 1 ? "1 baú pronto para abrir" : `${pr.length} baús prontos para abrir`) : `${RARIDADE[prox.p]} · faltam ${falta} XP`}</small></span></button>` : ""}
    <div class="trc-ml">${prox ? missaoLinha(MISSAO, premio) : ""}${MIS.map(m => missaoLinha(m)).join("")}</div>
  </div>
  ${amigosHome()}
</section>`;
}

/* ---------- social (dados iguais aos da trilha atual) ---------- */
const PESSOAS = {
  carla: ["Carla Souza", "carlinha", "#f26a12", "Jogando Sinuca", 1, 1240, "Recife, PE"],
  joao: ["João Pedro", "jpzinho", "#2a52b8", "Online agora", 1, 980, "Campinas, SP"],
  debora: ["Débora Lima", "debs", "#23995a", "Visto há 2 h", 0, 760, "Manaus, AM"],
  rafael: ["Rafael Torres", "rafa.t", "#8a5cf6", "Jogando Chute a Gol", 1, 540, "Goiânia, GO"],
  simone: ["Simone Alves", "si.alves", "#d9530a", "Visto ontem", 0, 310, "Porto Alegre, RS"],
  marcos: ["Marcos Vinícius", "marquinhos", "#1d3f99", "Online agora", 1, 220, "Salvador, BA"],
  patricia: ["Patrícia Rocha", "paty.rocha", "#b7790a", "Visto há 1 h", 0, 140, "Belém, PA"],
  fernanda: ["Fernanda Reis", "fe.reis", "#c2185b", "Visto há 3 h", 0, 200, "Fortaleza, CE"],
};
const SUGESTOES = [["lucas", "Lucas Martins", "lucas.m", "#00897b", "3 amigos em comum"], ["bia", "Bia Fernandes", "biaf", "#6d4cff", "Joga Memória"], ["tiago", "Tiago Ramos", "tiagor", "#e65100", "Do seu bairro"]];
const GRUPOS = { "g-familia": ["Família no milhão", "#f26a12", ["eu", "carla", "joao", "debora"], "eu"], "g-sinuca": ["Sinuca de sexta", "#2a52b8", ["rafael", "joao", "fernanda"], "rafael"] };
const CONV = {
  carla: [["carla", "Viu que o baú raro da Cidade Grande dá 1 número no milhão?", "10:12"], ["eu", "Vi! Tô fazendo a missão do Chute a Gol", "10:14"], ["carla", "Bora uma sinuca depois? Quem perder paga a raspadinha 😂", "10:15"]],
  joao: [["joao", "Fiz 3 assinaturas, já tenho 3 números no milhão 🍀", "ontem"]],
  rafael: [["rafael", "Te chamei pro grupo da sinuca de sexta", "09:40"]],
  "g-familia": [["debora", "Gente, conferiram os números do mês?", "08:30"], ["joao", "Tenho 6! Se um de nós ganhar a Hilux, churrasco garantido", "08:41"], ["carla", "Fechado 🎉", "08:42"]],
};
const RESP = ["Haha boa!", "Bora! 🎱", "Fechado, mais tarde eu entro", "Tô na trilha agora, já já te respondo", "Boa sorte no milhão! 🍀", "Me chama pro Chute a Gol 😄"];
const nomeDe = id => PESSOAS[id] ? PESSOAS[id][0] : GRUPOS[id] ? GRUPOS[id][0] : "?";
const av = (id, cls = "") => { const p = PESSOAS[id], g = GRUPOS[id]; const cor = p ? p[2] : g ? g[1] : "#003D98"; return `<span class="sav ${p && p[4] ? "on" : ""} ${g ? "grp" : ""} ${cls}" style="--c:${cor}">${nomeDe(id)[0]}</span>`; };

function amigosHome() {
  const S = E.soc, on = S.amigos.filter(id => PESSOAS[id][4]);
  return `<a class="amh rv" data-go="social">
    <div class="amh-av">${S.amigos.slice(0, 4).map(id => av(id)).join("")}<span class="sav mais">+${Math.max(0, S.amigos.length - 4)}</span></div>
    <div class="amh-tx"><b>${on.length} amigos online agora</b><small>${on.slice(0, 2).map(id => PESSOAS[id][0].split(" ")[0]).join(" e ")} estão jogando · ${S.recebidos.length} convite novo</small></div>
    <span class="amh-bt">${ic.jogo}Desafiar</span></a>`;
}

/* ---------- 2. tela da trilha ---------- */
function statusTrilha() {
  const pg = prog();
  return `<div class="tw-st">
    <a class="tw-av" data-go="personagem" aria-label="Vestir meu personagem"><img src="img/face-1.svg" alt=""><i>${ic.camisa}</i></a>
    <div class="tw-pr"><div class="tw-l1"><b>Parada ${pg.alc} de ${PARADAS.length}</b><em>${fmt(E.xp)} XP</em></div>
      <div class="tw-bar"><i style="width:${Math.max(4, pg.noT / pg.doT * 100)}%"></i></div>
      <small>${pg.prox ? `Faltam <b>${pg.prox.xp - E.xp} XP</b> para a próxima parada` : "Temporada completa!"}</small></div>
    <button class="tw-q" data-tr="xp" aria-label="Como ganhar XP">${ic.ajuda}</button></div>`;
}
function seletor(m) {
  const pg = prog(), w = MUNDOS[m];
  return `<div class="tw-mundo">
    <button class="tw-seta" data-tr="mundo" data-d="-1" ${m ? "" : "disabled"} aria-label="Mundo anterior">${ic.chevE}</button>
    <div class="tw-nm"><b>${w.nome}${m > pg.mundo ? ic.cad : ""}</b><span class="tw-dots">${MUNDOS.map((x, i) => `<button class="${i === m ? "on" : i <= pg.mundo ? "ja" : ""}" data-tr="mundo" data-i="${i}" aria-label="${x.nome}, ${x.mes}"></button>`).join("")}<small>${w.mes}</small></span></div>
    <button class="tw-seta" data-tr="mundo" data-d="1" ${m < MUNDOS.length - 1 ? "" : "disabled"} aria-label="Próximo mundo">${ic.chev}</button></div>`;
}
function mapa(m) {
  const w = MUNDOS[m], pg = prog(), ps = PARADAS.filter(p => p.m === m);
  const alc = ps.filter(p => p.xp <= E.xp), aqui = alc.length ? alc[alc.length - 1].p : 0, no = w.nodes[aqui];
  const futuro = m > pg.mundo;
  return `<div class="tw-mapa ${futuro ? "futuro" : ""}" style="aspect-ratio:${w.ar}" data-y="${no[1]}">
    <img class="tw-fundo" src="${R}${w.id}.svg" alt="${w.nome}" draggable="false">
    ${ps.map((p, i) => {
      const n = w.nodes[i], c = w.chests[i], chegou = p.xp <= E.xp, aberto = E.abertos.includes(p.g);
      const disco = w.num ? `<span class="tw-disco" style="left:${n[0]}%;top:${n[1]}%;width:${w.dw * 1.04}%"><img src="${R}disco-${chegou ? "verde" : "marrom"}.svg" alt="" draggable="false">${!futuro && i === aqui ? "" : `<b>${i + 1}</b>`}</span>` : "";
      return `${disco}<button class="tw-bau ${chegou ? (aberto ? "aberto" : "pronto") : "longe"}" data-tr="bau" data-g="${p.g}" style="left:${c[0] + (w.num ? 9 : 0)}%;top:${c[1]}%;width:${w.cw * (i === 4 ? 1.3 : 1)}%" aria-label="Baú da parada ${i + 1}"><img src="${R}bau-${aberto ? "aberto" : "fechado"}.svg" alt="" draggable="false">${chegou && !aberto ? "<i></i>" : ""}</button>`;
    }).join("")}
    ${futuro ? `<div class="tw-lock"><span>${ic.cad}</span><b>${w.nome}</b><small>Termine o mundo anterior para entrar.</small></div>`
      : `<img class="tw-eu" src="${R}personagem-padrao.svg" alt="Seu personagem" style="left:${no[0]}%;top:${no[1]}%;width:${w.dw * 1.55}%">`}
  </div>`;
}
function flutuantes() {
  const pr = prontos();
  return `${pr.length ? `<button class="tw-f tw-pronto" data-tr="bau" data-g="${pr[0].g}"><img src="${R}bau-fechado.svg" alt="">${pr.length === 1 ? "1 baú pronto" : pr.length + " baús"}<i></i></button>` : ""}
    <button class="tw-f tw-ck ${E.checkin ? "feito" : ""}" data-tr="checkin" ${E.checkin ? "disabled" : ""}>${E.checkin ? ic.ok + "Check-in feito" : ic.cal + "Check-in +15 XP"}</button>`;
}
function telaTrilha() {
  if (E.mundo === null) E.mundo = prog().mundo;
  const m = E.mundo;
  return `${A.topo("Sua trilha")}<div class="sc trs">
    <div class="tw-cab" id="twcab">${statusTrilha()}${seletor(m)}</div>
    <div class="tw-box" id="twbox"><div class="tw-rol" id="twrol">${mapa(m)}</div><div class="tw-fl" id="twfl">${flutuantes()}</div></div>
  </div>`;
}
function centraMapa(suave) {
  const rol = document.getElementById("twrol"); if (!rol) return;
  const mp = rol.querySelector(".tw-mapa"), y = +mp.dataset.y;
  const alvo = Math.max(0, y / 100 * mp.offsetHeight - rol.clientHeight * .55);
  rol.scrollTo({ top: alvo, behavior: suave ? "smooth" : "auto" });
}
function trocaMundo(i, dir) {
  if (i < 0 || i >= MUNDOS.length || i === E.mundo) return;
  dir = dir || (i > E.mundo ? 1 : -1); E.mundo = i;
  const rol = document.getElementById("twrol"); if (!rol) return;
  const velho = rol.querySelector(".tw-mapa"); velho.classList.add(dir > 0 ? "sai-e" : "sai-d");
  setTimeout(() => {
    rol.innerHTML = mapa(i); const nv = rol.querySelector(".tw-mapa"); nv.classList.add(dir > 0 ? "entra-d" : "entra-e");
    document.getElementById("twcab").innerHTML = statusTrilha() + seletor(i);
    const img = nv.querySelector(".tw-fundo");
    const vai = () => { centraMapa(false); requestAnimationFrame(() => nv.classList.remove("entra-d", "entra-e")); };
    img.complete ? vai() : img.addEventListener("load", vai, { once: true });
  }, 200);
}
function ligarTrilha(tela) {
  const rol = tela.querySelector("#twrol"); if (!rol) return;
  const img = rol.querySelector(".tw-fundo");
  img.complete ? centraMapa(false) : img.addEventListener("load", () => centraMapa(false), { once: true });
  // arrastar o mapa para o lado troca de mundo; no mouse, arrastar para cima e para baixo rola
  let ini = null;
  rol.addEventListener("pointerdown", e => { ini = { x: e.clientX, y: e.clientY, top: rol.scrollTop, rolou: false }; });
  rol.addEventListener("pointermove", e => {
    if (!ini || e.pointerType !== "mouse" || !(e.buttons & 1)) return;
    const dy = e.clientY - ini.y; if (!ini.rolou && (Math.abs(dy) < 6 || Math.abs(dy) < Math.abs(e.clientX - ini.x))) return;
    ini.rolou = true; rol.scrollTop = ini.top - dy;
  });
  rol.addEventListener("pointerup", e => {
    const i = ini; ini = null; if (!i) return;
    if (i.rolou) { rol._rolou = true; setTimeout(() => rol._rolou = false, 0); return; }
    const dx = e.clientX - i.x; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(e.clientY - i.y) * 1.5) trocaMundo(E.mundo + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  });
  rol.addEventListener("click", e => { if (rol._rolou) { e.stopPropagation(); e.preventDefault(); } }, true);
}

/* ---------- folhas: baú, XP ---------- */
function folhaBau(g) {
  const p = PARADAS[g], w = MUNDOS[p.m], chegou = p.xp <= E.xp, aberto = E.abertos.includes(g);
  const ant = PARADAS[g - 1] ? PARADAS[g - 1].xp : 0, falta = p.xp - E.xp;
  const lista = `<div class="fb-lista">${p.pr.map(x => `<div class="fb-it"><span class="fb-ic">${icPremio(x)}</span><div><b>${nomePremio(x)}</b><small>${x.tipo === "roupa" ? "Peça de roupa para o seu personagem" : "Vai direto para a sua conta"}</small></div></div>`).join("")}</div>`;
  let corpo;
  if (!chegou) corpo = `<div class="fb-bau longe"><img src="${R}bau-fechado.svg" alt=""></div><p class="fb-r">${RARIDADE[p.p]}</p><p class="fb-dentro">Dentro do baú</p>${lista}
    <div class="fb-pr"><div class="fb-bar"><i style="width:${Math.max(4, Math.min(100, (1 - falta / (p.xp - ant)) * 100))}%"></i></div><p>Faltam <b>${falta} XP</b> para pegar esta recompensa</p></div>
    <a class="pill o full" data-jogo="${MISSAO.jogo}" data-fecha>${MISSAO.t} · +${MISSAO.xp} XP</a>
    <button class="fb-sec" data-tr="demo" data-g="${g}">Ver como o baú abre</button>`;
  else if (!aberto) corpo = `<div class="fb-bau pula"><img src="${R}bau-fechado.svg" alt=""></div><p class="fb-r">${RARIDADE[p.p]}</p><p class="fb-dentro">Dentro do baú</p>${lista}
    <button class="pill o full" data-tr="abrir" data-g="${g}">Abrir baú</button>`;
  else corpo = `<div class="fb-bau"><img src="${R}bau-aberto.svg" alt=""></div><p class="fb-r">${RARIDADE[p.p]} · aberto</p><p class="fb-dentro">Você ganhou</p>${lista}
    ${p.pr.some(x => x.tipo === "roupa") ? `<a class="pill o full" data-go="personagem" data-fecha>Vestir no personagem</a>` : ""}`;
  document.getElementById("sheet").innerHTML = `<div class="grab"></div><div class="fbau"><h3>${w.nome} · parada ${p.p + 1}</h3>${corpo}<p class="fb-nota">Cada missão da trilha soma XP e aproxima o baú.</p></div>`;
  A.abreFolha();
}
function abrirBau(g, demo) {
  const p = PARADAS[g];
  A.fechaFolha();
  if (!demo && !E.abertos.includes(g)) E.abertos.push(g);
  const ph = document.getElementById("ph");
  const ov = document.createElement("div"); ov.className = "bauab";
  ov.innerHTML = `<div class="ba-raios"></div><div class="ba-cx"><img class="fe" src="${R}bau-fechado.svg" alt=""><img class="ab" src="${R}bau-aberto.svg" alt=""><span class="ba-flash"></span></div>
    <div class="ba-tx"><small>${RARIDADE[p.p]}</small><h2>${RARIDADE[p.p]} aberto!</h2>
    <div class="ba-pr">${p.pr.map((x, k) => `<div class="ba-it" style="--k:${k}"><span class="fb-ic">${icPremio(x)}</span><b>${nomePremio(x)}</b><small>${x.tipo === "roupa" ? "Peça nova para o seu personagem" : "Já está na sua conta"}</small></div>`).join("")}</div>
    <button class="pill o full" data-tr="fimbau">${demo ? "Fechar demonstração" : "Continuar"}</button></div>`;
  ph.appendChild(ov);
  requestAnimationFrame(() => ov.classList.add("on"));
  setTimeout(() => ov.classList.add("treme"), 450);
  setTimeout(() => { ov.classList.add("aberto"); A.confete(); }, 1500);
}
function folhaXp(aba = "como") {
  document.getElementById("sheet").innerHTML = `<div class="grab"></div><div class="fxp"><h3>Ganhar XP</h3>
    <div class="fx-ab"><button class="${aba === "como" ? "on" : ""}" data-tr="xpaba" data-a="como">Como ganhar</button><button class="${aba === "hist" ? "on" : ""}" data-tr="xpaba" data-a="hist">Seu histórico</button></div>
    ${aba === "como" ? `<div class="fx-l">${XP_ACOES.map(([t, x, go]) => `<a class="fx-i" ${go[0] === "!" ? `data-tr="${go.slice(1)}"` : `data-go="${go}" data-fecha`}><span>${t}</span><b>+${x} XP</b>${ic.chev}</a>`).join("")}</div>`
      : `<div class="fx-l">${E.log.map(([t, x, d]) => `<div class="fx-i h"><span>${t}<small>${d}</small></span><b>+${x}</b></div>`).join("")}</div>`}</div>`;
  A.abreFolha();
}
function checkin() {
  if (E.checkin) return A.aviso("Check-in de hoje já feito. Volte amanhã!");
  E.checkin = true; E.fogo += 1; E.xp += 15; E.log.unshift(["Fazer o check-in do dia", 15, "agora"]);
  A.aviso("Check-in feito: +15 XP na trilha"); pintaFlut(A.atual().nome);
  const fl = document.getElementById("twfl"); if (fl) fl.innerHTML = flutuantes();
  const cab = document.getElementById("twcab"); if (cab) cab.innerHTML = statusTrilha() + seletor(E.mundo);
  if (document.getElementById("sheet").classList.contains("on")) folhaXp("hist");
}

/* ---------- 3. missões ---------- */
function telaMissoes(p = {}) {
  const aba = p.aba || 0;
  return `${A.topo("Missões")}<div class="sc">
    <section class="mis-hero">
      <small>Missões</small><h2>Cumpra as missões e ande na trilha</h2><p>Cada missão dá XP e aproxima o próximo baú.</p>
      <div class="mis-d"><div><b>2/15</b><small>baú da semana</small></div><div><b>05h33</b><small>renova em</small></div><div><b>${fmt(E.xp)}</b><small>XP na trilha</small></div></div>
    </section>
    <div class="mis-ab"><button class="${aba ? "" : "on"}" data-tr="misaba" data-a="0">Pendentes <em>${MIS.length + 1}</em></button><button class="${aba ? "on" : ""}" data-tr="misaba" data-a="1">Cumpridas <em>${FEITAS.length}</em></button></div>
    ${aba ? `<section class="sec mis-s"><div class="trc-ml claro">${FEITAS.map(m => missaoLinha(m)).join("")}</div></section>`
      : `<section class="sec mis-s"><h3 class="mis-h">Missão da trilha agora</h3><div class="trc-ml claro">${missaoLinha(MISSAO, PARADAS[prog().alc] ? PARADAS[prog().alc].pr.map(nomePremio).join(" · ") : "")}</div></section>
      <section class="sec mis-s"><h3 class="mis-h">Missões do dia</h3><div class="trc-ml claro">${MIS.map(m => missaoLinha(m)).join("")}</div></section>
      <section class="sec mis-s"><h3 class="mis-h">Baú da semana</h3><a class="mis-sem" data-tr="bau" data-g="${prog().alc}"><img src="${R}bau-fechado.svg" alt=""><span><span class="r"><b>Baú da semana</b><small>2/15 missões</small></span><span class="tbar"><i style="width:13%"></i></span><small>renova em 05h33</small></span></a></section>`}
    <section class="sec"><a class="pill a full" data-go="jogos">Ver os jogos que dão XP</a></section>
    <div class="vazio-sh"></div></div>`;
}

/* ---------- 4. personagem ---------- */
const CORES = [["castanho", "#6b3f22"], ["preto", "#1f1a17"], ["loiro", "#d9a948"]];
const CATS = {
  looks: { n: "Looks", ops: () => Array.from({ length: 10 }, (_, i) => ({ v: i + 1, img: `masc-outfit-${i + 1}`, l: `Look ${i + 1}`, trava: i > 2 ? "Ganhe nos baús da trilha" : "" })) },
  camisa: { n: "Camisa", ops: () => Array.from({ length: 10 }, (_, i) => ({ v: i + 1, img: `masc-camisa-${i + 1}`, l: `Camisa ${i + 1}`, trava: i === 7 ? "Jaqueta Jeans · Cidade Grande, parada 1" : i === 8 ? "Moletom Azul · Cidade Grande, parada 5" : "" })) },
  short: { n: "Short", ops: () => Array.from({ length: 10 }, (_, i) => ({ v: i + 1, img: `masc-short-${i + 1}`, l: `Short ${i + 1}`, trava: i === 6 ? "Calça Jeans · Cidade Grande, parada 3" : "" })) },
  tenis: { n: "Tênis", ops: () => Array.from({ length: 10 }, (_, i) => ({ v: i + 1, img: `masc-tenis-${i + 1}`, l: `Tênis ${i + 1}`, trava: i === 5 ? "Tênis de Lava · Terras de Lava, parada 5" : "" })) },
  cabelo: { n: "Cabelo", cor: 1, ops: () => [{ v: 0, l: "Sem cabelo" }, ...Array.from({ length: 10 }, (_, i) => ({ v: i + 1, img: `masc-hair-${E.look.cor}-${i + 1}`, l: `Opção ${i + 1}` }))] },
};
function telaPersonagem() {
  const k = E.look.cat, cat = CATS[k], ops = cat.ops(), at = ops.find(o => o.v === E.look[k]) || ops[0];
  const ganhou = E.abertos.includes(5);
  return `${A.topo("Meu personagem")}<div class="sc">
    <section class="pe-palco"><div class="pe-luz"></div><img class="pe-boneco" src="${R}personagem-padrao.svg" alt="Seu personagem"><span class="pe-leg"><small>${cat.n}</small><b>${at.l}</b></span>
      <span class="pe-xp"><b>${fmt(E.xp)} XP</b><small>Parada ${prog().alc} de 30</small></span></section>
    <div class="pe-cats">${Object.entries(CATS).map(([id, c]) => `<button class="${id === k ? "on" : ""}" data-tr="pcat" data-c="${id}"><img src="${R}ic/${id === "looks" ? "look" : id}.svg" alt="">${c.n}</button>`).join("")}</div>
    ${cat.cor ? `<div class="pe-cores">${CORES.map(([c, hex]) => `<button class="${E.look.cor === c ? "on" : ""}" style="--c:${hex}" data-tr="pcor" data-c="${c}"><i></i>${c[0].toUpperCase() + c.slice(1)}</button>`).join("")}</div>` : ""}
    <div class="pe-ops">${ops.map(o => { const tr = o.trava && !(ganhou && /Jaqueta/.test(o.trava)); return `<button class="${o.v === E.look[k] ? "on" : ""} ${tr ? "trava" : ""}" data-tr="pop" data-v="${o.v}" data-t="${tr ? o.trava : ""}">${o.img ? `<img src="${R}pv/${o.img}.webp" alt="" loading="lazy">` : `<span class="pe-sem">Ø</span>`}${tr ? `<span class="pe-cad">${ic.cad}</span>` : ""}${o.v === E.look[k] ? `<span class="pe-ok">${ic.ok}</span>` : ""}<small>${o.l}</small></button>`; }).join("")}</div>
    <section class="sec"><div class="pe-aviso"><img src="${R}bau-fechado.svg" alt=""><p>As peças com cadeado saem nos <b>baús da trilha</b>. A próxima é a <b>${PARADAS[prog().alc].pr.map(nomePremio).join(" · ")}</b>.</p></div>
      <a class="pill o full" data-tr="psalvar" style="margin-top:14px">Salvar personagem</a>
      <a class="pill a full" data-go="trilha" style="margin-top:10px">Ver a trilha</a></section>
    <div class="vazio-sh"></div></div>`;
}

/* ---------- 5. social e conversa ---------- */
function pessoa(id, extra, bts) {
  const p = PESSOAS[id];
  return `<div class="spe">${av(id)}<a class="spe-tx" ${bts && bts.chat ? `data-go="conversa" data-id="${id}"` : ""}><b>${p[0]}</b><small>${extra || p[3]}</small></a><span class="spe-bt">${bts ? bts.html : ""}</span></div>`;
}
function telaSocial() {
  const S = E.soc, aba = S.aba;
  const amigos = `
    ${S.recebidos.length ? `<h3 class="mis-h">Convites <em class="sn">${S.recebidos.length}</em></h3><div class="slista">${S.recebidos.map(id => pessoa(id, "Quer ser seu amigo", { html: `<button class="sb2" data-tr="recusar" data-id="${id}">Recusar</button><button class="sb1" data-tr="aceitar" data-id="${id}">Aceitar</button>` })).join("")}</div>` : ""}
    ${S.enviados.length ? `<h3 class="mis-h">Convites enviados <em class="sn">${S.enviados.length}</em></h3><div class="slista">${S.enviados.map(id => pessoa(id, "Aguardando resposta", { html: `<button class="sb2" data-tr="cancelar" data-id="${id}">Cancelar</button>` })).join("")}</div>` : ""}
    <h3 class="mis-h">Amigos <em class="sn">${S.amigos.length}</em></h3><div class="slista">${S.amigos.map(id => pessoa(id, "", { chat: 1, html: `<button class="sb2" data-tr="jogar" data-id="${id}">${ic.jogo}Jogar</button><a class="sb2 ic" data-go="conversa" data-id="${id}" aria-label="Conversar">${ic.chat}</a>` })).join("")}</div>
    <h3 class="mis-h">Pessoas que você pode conhecer</h3><div class="slista">${SUGESTOES.map(([id, n, u, c, d]) => `<div class="spe"><span class="sav" style="--c:${c}">${n[0]}</span><span class="spe-tx"><b>${n}</b><small>@${u} · ${d}</small></span><span class="spe-bt"><button class="sb1" data-tr="sug" data-n="${n}">${ic.mais}Adicionar</button></span></div>`).join("")}</div>`;
  const grupos = `
    ${S.convitesGrupo.length ? `<h3 class="mis-h">Convites de grupo <em class="sn">${S.convitesGrupo.length}</em></h3><div class="slista">${S.convitesGrupo.map(id => { const g = GRUPOS[id]; return `<div class="spe">${av(id)}<span class="spe-tx"><b>${g[0]}</b><small>Convite de ${PESSOAS[g[3]][0]} · ${g[2].length} membros</small></span><span class="spe-bt"><button class="sb2" data-tr="grecusar" data-id="${id}">Recusar</button><button class="sb1" data-tr="gaceitar" data-id="${id}">Entrar</button></span></div>`; }).join("")}</div>` : ""}
    <h3 class="mis-h">Seus grupos <em class="sn">${S.grupos.length}</em></h3><div class="slista">${S.grupos.map(id => { const g = GRUPOS[id]; return `<div class="spe">${av(id)}<a class="spe-tx" data-go="conversa" data-id="${id}"><b>${g[0]}</b><small>${g[2].length} membros${g[3] === "eu" ? " · você criou" : ""}</small></a><span class="spe-bt"><a class="sb2 ic" data-go="conversa" data-id="${id}" aria-label="Abrir conversa">${ic.chat}</a></span></div>`; }).join("")}</div>
    <button class="pill a full" data-tr="gcriar" style="margin-top:16px">Criar grupo</button>`;
  const rk = [...S.amigos.map(id => [id, PESSOAS[id][0], PESSOAS[id][5]]), ["eu", "Você", E.xp]].sort((a, b) => b[2] - a[2]);
  const ranking = `<h3 class="mis-h">Ranking dos amigos · XP da trilha</h3><ol class="srank">${rk.map(([id, n, xp], i) => `<li class="${id === "eu" ? "eu" : ""} ${i < 3 ? "top" : ""}"><em>${i + 1}º</em>${id === "eu" ? `<span class="sav eu"><img src="img/face-1.svg" alt=""></span>` : av(id)}<b>${n}</b><span>${fmt(xp)} XP</span></li>`).join("")}</ol>`;
  return `${A.topo("Social")}<div class="sc">
    <section class="cvx">
      <div class="cvx-foto"><img src="ganhadores/6913298.jpg" alt="Amigos comemorando"><span class="cvx-sh"></span>
        <span class="cvx-tag">Indique e ganhe</span>
        <div class="cvx-tt"><h2>Convide um amigo</h2><p>Ganhe <b>500 créditos</b> para cada amigo que entrar e assinar</p></div>
        <span class="cvx-moeda">${A.token()}<b>+500</b></span></div>
      <div class="cvx-corpo">
        <div class="cvx-linha"><div class="cvx-link"><span>${ic.link}trilhadepremios.com.br/c/maria</span><button data-tr="convite" aria-label="Copiar link"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 011-1h10"/></svg></button></div>
          <button class="pill o cvx-bt" data-tr="convite"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7M16 6l-4-4-4 4M12 2v13"/></svg>Convidar</button></div>
        <ol class="cvx-passos"><li><i>1</i><span>Envie o link</span></li><li><i>2</i><span>Amigo assina</span></li><li><i>3</i><span>Você ganha 500</span></li></ol>
        <div class="cvx-st"><span><b>2</b> assinaram</span><span><b>1.000</b> créditos ganhos</span><button data-tr="addamigo">${ic.mais}Adicionar</button></div>
      </div>
    </section>
    <div class="mis-ab tres"><button class="${aba === 0 ? "on" : ""}" data-tr="saba" data-a="0">Amigos${S.recebidos.length ? ` <em>${S.recebidos.length}</em>` : ""}</button><button class="${aba === 1 ? "on" : ""}" data-tr="saba" data-a="1">Grupos${S.convitesGrupo.length ? ` <em>${S.convitesGrupo.length}</em>` : ""}</button><button class="${aba === 2 ? "on" : ""}" data-tr="saba" data-a="2">Ranking</button></div>
    <section class="sec mis-s">${[amigos, grupos, ranking][aba]}</section>
    <div class="vazio-sh"></div></div>`;
}
function bolha([de, t, h], grupo) {
  const eu = de === "eu", q = !eu && grupo && PESSOAS[de] ? PESSOAS[de][0].split(" ")[0] : "";
  return `<div class="smsg ${eu ? "eu" : ""}">${q ? `<small>${q}</small>` : ""}<p>${String(t).replace(/</g, "&lt;")}</p><time>${h}</time></div>`;
}
function telaConversa(p = {}) {
  const id = PESSOAS[p.id] || GRUPOS[p.id] ? p.id : "carla", P = PESSOAS[id], G = GRUPOS[id];
  const sub = P ? `@${P[1]} · ${P[3]}` : `${G[2].length} membros: ${G[2].map(m => m === "eu" ? "você" : nomeDe(m).split(" ")[0]).join(", ")}`;
  const msgs = CONV[id] || [];
  return `${A.topo(nomeDe(id).split(" ")[0])}<div class="sc schat" data-id="${id}">
    <div class="sch-hd">${av(id)}<span class="spe-tx"><b>${nomeDe(id)}</b><small>${sub}</small></span>${P ? `<button class="sb1" data-tr="jogar" data-id="${id}">${ic.jogo}Jogar</button>` : ""}</div>
    <div class="sch-msgs" id="schm"><p class="sch-dia">Hoje</p>${msgs.length ? msgs.map(m => bolha(m, G)).join("") : `<p class="sch-vazio">Mande a primeira mensagem 👋</p>`}</div>
    <div class="sch-rap">${["Bora jogar? 🎮", "Já pegou seus números?", "Boa sorte! 🍀"].map(t => `<button data-tr="rapida" data-t="${t}">${t}</button>`).join("")}</div>
    <form class="sch-f" onsubmit="return false"><input type="text" placeholder="Escreva uma mensagem" aria-label="Mensagem" maxlength="300" enterkeyhint="send"><button type="button" data-tr="enviar" aria-label="Enviar">${ic.env}</button></form>
  </div>`;
}
const agora = () => new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
function pintaMsgs(id) {
  const box = document.getElementById("schm"); if (!box || box.closest(".schat").dataset.id !== id) return;
  box.innerHTML = `<p class="sch-dia">Hoje</p>` + CONV[id].map(m => bolha(m, GRUPOS[id])).join("");
  const sc = box.closest(".sc"); sc.scrollTo({ top: sc.scrollHeight, behavior: "smooth" });
}
function enviar(texto) {
  const ch = document.querySelector(".tela:last-child .schat"); if (!ch) return;
  const inp = ch.querySelector("input"), t = (texto || inp.value).trim(), id = ch.dataset.id;
  if (!t) return inp.focus();
  (CONV[id] = CONV[id] || []).push(["eu", t, agora()]); inp.value = ""; pintaMsgs(id);
  const quem = PESSOAS[id] ? id : (GRUPOS[id][2].find(m => m !== "eu" && PESSOAS[m]) || "carla");
  const box = document.getElementById("schm");
  setTimeout(() => { if (box && box.isConnected) { box.insertAdjacentHTML("beforeend", `<div class="smsg dig"><span></span><span></span><span></span></div>`); box.closest(".sc").scrollTop = 1e6; } }, 500);
  setTimeout(() => { CONV[id].push([quem, RESP[Math.floor(Math.random() * RESP.length)], agora()]); pintaMsgs(id); }, 1700);
}
function folhaAddAmigo() {
  document.getElementById("sheet").innerHTML = `<div class="grab"></div><div class="fadd"><h3>Adicionar amigo</h3><p class="fs">Busque pelo @usuário ou mande o seu link pelo WhatsApp.</p>
    <label class="fadd-b"><span>@</span><input type="text" placeholder="usuário do amigo" data-busca></label>
    <div class="slista" data-res>${SUGESTOES.map(([id, n, u, c, d]) => `<div class="spe"><span class="sav" style="--c:${c}">${n[0]}</span><span class="spe-tx"><b>${n}</b><small>@${u} · ${d}</small></span><span class="spe-bt"><button class="sb1" data-tr="sug" data-n="${n}">${ic.mais}Adicionar</button></span></div>`).join("")}</div>
    <a class="pill o full" data-tr="link" style="margin-top:16px">${ic.link}Mandar meu link no WhatsApp</a>
    <p class="fsg">Quando o amigo assinar pelo seu link, vocês dois ganham <b>500 créditos</b>.</p></div>`;
  A.abreFolha();
}

/* ---------- 6. perfil com o Elo (igual ao app atual) ---------- */
const ELOS = [
  { id: "bronze", nome: "Bronze", meses: 0, ben: ["Check-in diário que vale +15 XP", "Missões de hoje com +30 XP cada", "1 raspadinha grátis por semana"], metal: ["#f3c293", "#c77b43", "#7a4220"], pedra: ["#ffb07a", "#b4552a"], texto: "#ffffff" },
  { id: "prata", nome: "Prata", meses: 3, ben: ["+1 raspadinha grátis por dia", "5% de volta em créditos no que trocar no Shop", "Moldura Prata no personagem"], metal: ["#ffffff", "#b9c2d0", "#6b7486"], pedra: ["#bfe3ff", "#4d8fd6"], texto: "#1d2433" },
  { id: "gold", nome: "Gold", meses: 6, ben: ["+1 número da sorte no sorteio do milhão todo mês", "Frete grátis no Shop", "Baú da semana com prêmio em dobro"], metal: ["#fff1b3", "#f2b521", "#9a6200"], pedra: ["#ff8a7a", "#c42b2b"], texto: "#3a2300" },
  { id: "platina", nome: "Platina", meses: 12, ben: ["10% de volta em créditos no Shop", "1 assinatura extra grátis a cada 3 meses", "Ofertas do Shop 24 h antes de todo mundo"], metal: ["#f2fbfb", "#9fd3d6", "#3f7f84"], pedra: ["#d6c6ff", "#7a4fe0"], texto: "#0c2b2d" },
  { id: "esmeralda", nome: "Esmeralda", meses: 18, ben: ["+2 números da sorte por mês", "Look Esmeralda exclusivo para o personagem", "Torneios exclusivos nos jogos"], metal: ["#d9ffe9", "#2fc27a", "#0d6b3f"], pedra: ["#8affc4", "#08a35a"], texto: "#ffffff" },
  { id: "diamante", nome: "Diamante", meses: 24, ben: ["Baú lendário todo mês", "15% de volta em créditos no Shop", "Atendimento VIP no WhatsApp", "Convite para o sorteio do milhão ao vivo no SBT"], metal: ["#ffffff", "#a9c8ff", "#3a5fd6"], pedra: ["#e8f6ff", "#59b8ff"], texto: "#ffffff" },
];
const MESES = 2, NOME = "Maria Oliveira";
const eloDe = () => { const i = ELOS.reduce((a, e, k) => MESES >= e.meses ? k : a, 0); return { atual: ELOS[i], prox: ELOS[i + 1] || null, i, faltam: ELOS[i + 1] ? ELOS[i + 1].meses - MESES : 0 }; };
const corElo = e => `linear-gradient(135deg,${e.metal[0]},${e.metal[1]} 55%,${e.metal[2]})`;
let gid = 0;
function eloIcone(e, size = 40) {
  const g = "elo" + (++gid), n = ELOS.indexOf(e), metal = `url(#${g}m)`;
  const ESC = "M50 14 L80 25 V50 C80 69 67 82 50 90 C33 82 20 69 20 50 V25 Z";
  const ASA = n >= 4 ? "M21 34 C7 28 -2 38 1 50 C7 45 12 45 17 47 C6 52 3 60 6 68 C11 61 16 58 20 58 C13 63 12 70 16 77 C19 70 22 66 24 64 Z" : "M21 40 C11 37 5 44 6 53 C11 49 15 49 19 52 C12 56 10 61 13 67 C17 62 20 60 22 60 Z";
  const f = `url(#${g}p)`, br = `<circle cx="45.5" cy="45" r="2.4" fill="#fff" opacity=".85"/>`, sk = `stroke="${e.metal[2]}" stroke-width="1.5"`;
  const pedra = {
    bronze: `<circle cx="50" cy="51" r="10" fill="${f}" ${sk}/>`,
    prata: `<path d="M50 38 L62 51 L50 64 L38 51 Z" fill="${f}" ${sk}/><path d="M50 38 L50 64 M38 51 L62 51" stroke="#fff" stroke-opacity=".35"/>`,
    gold: `<path d="M50 37 L61 43.5 V58.5 L50 65 L39 58.5 V43.5 Z" fill="${f}" ${sk}/><path d="M50 37 V65 M39 43.5 L61 58.5 M61 43.5 L39 58.5" stroke="#fff" stroke-opacity=".25"/>`,
    platina: `<path d="M50 36 L56 46 L64 51 L56 56 L50 66 L44 56 L36 51 L44 46 Z" fill="${f}" ${sk}/>`,
    esmeralda: `<path d="M44 38 H56 L62 44 V58 L56 64 H44 L38 58 V44 Z" fill="${f}" ${sk}/><path d="M46 42 H54 L58 46 V56 L54 60 H46 L42 56 V46 Z" fill="none" stroke="#fff" stroke-opacity=".45"/>`,
    diamante: `<path d="M38 46 L44 39 H56 L62 46 L50 65 Z" fill="${f}" ${sk}/><path d="M38 46 H62 M44 39 L47 46 L50 65 L53 46 L56 39 M47 46 L50 39 L53 46" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width=".9"/>`,
  }[e.id];
  return `<svg class="eloic" viewBox="-4 -2 108 104" width="${size}" height="${size}" role="img" aria-label="Elo ${e.nome}"><defs>
    <linearGradient id="${g}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${e.metal[0]}"/><stop offset=".55" stop-color="${e.metal[1]}"/><stop offset="1" stop-color="${e.metal[2]}"/></linearGradient>
    <linearGradient id="${g}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${e.metal[2]}"/><stop offset="1" stop-color="#10131c"/></linearGradient>
    <radialGradient id="${g}p" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="${e.pedra[0]}"/><stop offset="1" stop-color="${e.pedra[1]}"/></radialGradient></defs>
    ${n >= 2 ? `<g fill="${metal}" stroke="${e.metal[2]}" stroke-width="1.2" stroke-linejoin="round"><path d="${ASA}"/><path d="${ASA}" transform="matrix(-1 0 0 1 100 0)"/></g>` : ""}
    ${n === 1 ? `<path d="M43 18 L50 6 L57 18 Z" fill="${metal}" stroke="${e.metal[2]}" stroke-width="1.2"/>` : ""}
    ${n >= 3 ? `<path d="${n === 5 ? "M36 16 L38 4 L44 11 L50 1 L56 11 L62 4 L64 16 Z" : "M40 15 L43 6 L50 12 L57 6 L60 15 Z"}" fill="${metal}" stroke="${e.metal[2]}" stroke-width="1.2" stroke-linejoin="round"/>` : ""}
    <path d="${ESC}" fill="${metal}" ${sk}/>
    <path d="${ESC}" transform="translate(50 52) scale(.78) translate(-50 -52)" fill="url(#${g}f)"/>
    <path d="${ESC}" transform="translate(50 52) scale(.78) translate(-50 -52)" fill="none" stroke="${e.metal[0]}" stroke-opacity=".5" stroke-width="1.2"/>
    ${pedra}${br}
    ${n === 5 ? `<g fill="#fff"><path d="M86 18 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6 Z"/><path d="M12 82 l1.2 3 3 1.2 -3 1.2 -1.2 3 -1.2 -3 -3 -1.2 3 -1.2 Z"/></g>` : ""}</svg>`;
}
function eloDetalhe(k) {
  const el = eloDe(), s = ELOS[k];
  const tag = k === el.i ? `<span class="pf-tag meu">Seu nível</span>` : k < el.i ? `<span class="pf-tag ok">Conquistado</span>` : `<span class="pf-tag">em ${s.meses - MESES} ${s.meses - MESES > 1 ? "meses" : "mês"}</span>`;
  return `<div class="pf-det-h">${eloIcone(s, 56)}<div><b>Elo ${s.nome}</b><small>${s.meses === 0 ? "Todo assinante começa aqui" : `${s.meses} meses seguidos com a assinatura em dia`}</small></div>${tag}</div>
    <ul>${s.ben.map((b, j) => `<li style="--j:${j}"><span style="background:${corElo(s)}">${ic.ok}</span>${b}</li>`).join("")}${k ? `<li class="mais">E tudo dos níveis anteriores.</li>` : ""}</ul>`;
}
function telaPerfil() {
  const el = eloDe(), ver = el.prox ? el.i + 1 : el.i, a = el.atual;
  const pecas = 4 + E.abertos.filter(g => PARADAS[g].pr.some(x => x.tipo === "roupa")).length;
  return `${A.topo("Meu perfil")}<div class="sc">
    <section class="pf-top">
      <span class="pf-luz" aria-hidden="true"></span>
      <div class="pf-av"><span class="pf-aro" style="background:${corElo(a)}"><img src="img/face-1.svg" alt=""></span>
        <a class="pf-cam" data-go="personagem" aria-label="Customizar personagem">${ic.camisa}</a>
        <span class="pf-selo" style="background:${corElo(a)};color:${a.texto}">${eloIcone(a, 22)}${a.nome}</span></div>
      <h1>${NOME}</h1><p>Assinante desde setembro de 2026</p>
      <div class="pf-n"><div><b>${fmt(E.xp)}</b><small>XP no total</small></div><div><b class="q">${E.fogo}</b><small>dias seguidos</small></div><div><b>3</b><small>medalhas</small></div></div>
      ${el.prox ? `<div class="pf-rumo">${eloIcone(el.prox, 30)}<div class="pf-rt"><div><b>Rumo ao nível ${el.prox.nome}</b><small>mês ${MESES} de ${el.prox.meses}</small></div>
        <span class="pf-rb"><i style="width:${MESES / el.prox.meses * 100}%;background:${corElo(el.prox)}"></i></span>
        <p>No nível ${el.prox.nome} você ganha ${el.prox.ben[0].toLowerCase()}. Falta ${el.faltam} ${el.faltam > 1 ? "meses" : "mês"} com a assinatura em dia.</p></div></div>` : ""}
      <div class="pf-bts"><a class="pill o" data-go="personagem">${ic.camisa}Customizar personagem</a></div>
      <div class="pf-at">
        <a data-go="personagem"><span>${ic.camisa}</span>Roupas</a>
        <a data-go="trilha"><span><img src="${R}bau-fechado.svg" alt=""></span>Trilha</a>
        <a data-go="missoes"><span>${ic.estrela}</span>Missões</a>
        <a data-go="social"><span>${ic.mais}</span>Amigos</a>
      </div>
    </section>
    <section class="sec"><div class="sh"><h2>Seu <em>Elo</em></h2></div>
      <div class="pf-elo rv">
        <div class="pf-ni">${ELOS.map((e, k) => `<button class="${k === ver ? "on" : ""} ${k > el.i ? "fut" : ""}" data-tr="elo" data-k="${k}" aria-pressed="${k === ver}"><span>${eloIcone(e, 46)}${k === el.i ? "<em>você</em>" : ""}</span><small>${e.nome}</small></button>`).join("")}</div>
        <div class="pf-det" id="pfdet">${eloDetalhe(ver)}</div>
        <p class="pf-nota">O Elo sobe a cada mês seguido com a assinatura em dia. Se atrasar, volta um nível, sem perder o que já ganhou.</p>
      </div></section>
    <section class="sec"><div class="sh"><h2>Minha <em>coleção</em></h2></div>
      <div class="pf-col rv">
        <a data-go="personagem"><img src="${R}pv/masc-camisa-3.webp" alt=""><b>${pecas}</b><small>peças do personagem</small></a>
        <a data-tr="emb" data-t="Medalhas"><span class="pf-med">${ic.estrela}</span><b>3/23</b><small>medalhas</small></a>
        <a data-tr="emb" data-t="Álbum de figurinhas"><span class="pf-med fig">${ic.pacote}</span><b>7/48</b><small>figurinhas</small></a>
      </div></section>
    <section class="sec"><div class="pf-lis rv">
      <a data-go="numeros"><span>${ic.trevo}</span>Meus números<b>${ic.chev}</b></a>
      <a data-go="assinar"><span>${A.token()}</span>Minha assinatura<b>${ic.chev}</b></a>
      <a data-tr="link"><span>${ic.link}</span>Indique e ganhe<b>${ic.chev}</b></a>
      <a data-tr="emb" data-t="Ajuda"><span>${ic.ajuda}</span>Ajuda e regulamentos<b>${ic.chev}</b></a>
    </div></section>
    <div class="vazio-sh"></div></div>`;
}

/* ---------- 7. check-in diário (foguinho) e chat global: botões sobre o rodapé ---------- */
E.fogo = 6;
const FOGO = `<svg class="fogo" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="fg1" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#DE3500"/><stop offset=".55" stop-color="#FF6400"/><stop offset="1" stop-color="#FFB347"/></linearGradient><linearGradient id="fg2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FFB000"/><stop offset="1" stop-color="#FFF3B0"/></linearGradient></defs><path class="f1" fill="url(#fg1)" d="M12 2.5c.6 3.2 3.2 4.7 4.6 7.3 1.6 3 1 6.8-1.6 8.9-2.9 2.3-7.4 1.8-9.6-1.2-1.9-2.6-1.6-6 .2-8.4.3 1.4 1 2.4 2.1 2.9-.4-3.8 1.4-7.2 4.3-9.5z"/><path class="f2" fill="url(#fg2)" d="M12.3 11.2c.3 1.6 1.6 2.4 2.1 3.7.7 1.8-.3 3.9-2.3 4.3-2.1.4-3.9-1.2-3.7-3.2.1-1 .6-1.8 1.3-2.4.1.8.5 1.3 1.1 1.6-.1-1.6.4-3 1.5-4z"/></svg>`;
const PREMIOS_DIA = [["+15 XP", "xp"], ["+50 créditos", "cr"], ["+15 XP", "xp"], ["1 raspadinha", "rasp"], ["+15 XP", "xp"], ["+100 créditos", "cr"], ["+1 número no milhão", "num"]];
const DIAS = ["Sex", "Sáb", "Dom", "Seg", "Ter", "Qua", "Qui"];
const TROFEU = `<svg class="fl-tr" viewBox="0 0 24 24" fill="none" aria-hidden="true"><defs><linearGradient id="trf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1B8"/><stop offset=".5" stop-color="#FFC93C"/><stop offset="1" stop-color="#D98A12"/></linearGradient></defs><path d="M7 3h10v6a5 5 0 01-10 0z" fill="url(#trf)"/><path d="M17 5h3v1.5A4 4 0 0117 10.4M7 5H4v1.5A4 4 0 007 10.4" stroke="#FFC93C" stroke-width="1.8" stroke-linecap="round"/><path d="M10 15h4l.6 3h-5.2z" fill="#E9A520"/><rect x="7.5" y="18" width="9" height="3" rx="1" fill="#C9781F"/></svg>`;
function flutHTML(nome) {
  const ck = `<button class="fl-ck ${E.checkin ? "feito" : ""}" data-tr="ckdia" aria-label="Check-in diário">${FOGO}<span><b>${E.fogo}</b><small>${E.checkin ? "dias" : "Check-in"}</small></span>${E.checkin ? "" : "<i></i>"}</button>`;
  if (nome === "trilha") return ck + "<span></span>";
  return `<button class="fl-ck fl-rk" data-go="ranking" aria-label="Ranking semanal">${TROFEU}<span><b>${RK.ass.eu[1]}º</b><small>Ranking</small></span></button>
    <button class="fl-chat" data-go="chatg" aria-label="Chat global"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/><path d="M8.5 10.5h7M8.5 13.5h4.5"/></svg><em>${CHATG_NOVAS > 99 ? "99+" : CHATG_NOVAS}</em><span class="fl-on"><i></i>12,4 mil</span></button>`;
}
function pintaFlut(nome) {
  const ph = document.getElementById("ph"); let f = document.getElementById("flut");
  if (!f) { f = document.createElement("div"); f.id = "flut"; ph.appendChild(f); }
  const nav = document.getElementById("nav");
  const esconde = nome !== "home" && nome !== "trilha";
  f.classList.toggle("off", esconde);
  f.classList.toggle("so-ck", nome === "trilha");
  f.innerHTML = flutHTML(nome);
}
function folhaCheckin() {
  const hoje = 6, feito = E.checkin;
  document.getElementById("sheet").innerHTML = `<div class="grab"></div><div class="fck">
    <div class="fck-top">${FOGO}<div><b>${feito ? E.fogo : E.fogo} dias seguidos</b><small>${feito ? "Check-in de hoje feito. Volte amanhã!" : "Faça o check-in de hoje e não perca a sequência"}</small></div></div>
    <div class="fck-d">${PREMIOS_DIA.map(([p, t], k) => { const passou = k < hoje || (k === hoje && feito), eh = k === hoje; return `<div class="fck-i ${passou ? "ok" : ""} ${eh ? "hoje" : ""} ${t}" style="--k:${k}"><small>${eh ? "Hoje" : DIAS[k]}</small><span class="fck-ic">${passou ? ic.ok : t === "cr" ? A.token() : t === "num" ? ic.trevo : t === "rasp" ? ic.estrela : `<b>XP</b>`}</span><em>${p}</em></div>`; }).join("")}</div>
    ${feito ? `<a class="pill a full" data-fecha>Fechar</a>` : `<button class="pill o full" data-tr="ckfazer">${FOGO}Fazer check-in e ganhar ${PREMIOS_DIA[hoje][0]}</button>`}
    <p class="fck-n">Cada check-in vale <b>+15 XP</b> na trilha. No 7º dia seguido você ganha <b>1 número no sorteio do milhão</b>.</p></div>`;
  A.abreFolha();
}
function fazerCheckin() {
  if (E.checkin) return;
  E.checkin = true; E.fogo += 1; E.xp += 15; E.log.unshift(["Fazer o check-in do dia", 15, "agora"]);
  folhaCheckin(); A.confete();
  const el = document.querySelector(".fck-i.hoje"); if (el) el.classList.add("pop");
  A.aviso("Check-in feito! +15 XP e +1 número no milhão");
  pintaFlut(A.atual().nome);
  const fl = document.getElementById("twfl"); if (fl) fl.innerHTML = flutuantes();
}

/* chat global */
let CHATG_NOVAS = 128;
const GENTE = [["Josi", "Belém, PA", "#c2185b"], ["Marcos", "Recife, PE", "#1d3f99"], ["Dona Cida", "Osasco, SP", "#8a5cf6"], ["Rafael", "Curitiba, PR", "#00897b"], ["Ana", "Campinas, SP", "#e65100"], ["Seu Jorge", "Salvador, BA", "#2a52b8"], ["Bia", "Manaus, AM", "#23995a"], ["Tiago", "Goiânia, GO", "#d9530a"], ["Lu", "Fortaleza, CE", "#b7790a"]];
const FALAS = ["Boa noite, família! 🍀", "Alguém mais no sorteio de R$ 100 das 20h?", "Acabei de abrir o baú raro, veio 1 número no milhão 😍", "Hilux tá quase esgotando, corre!", "Quem topa um Chute a Gol 1 contra 1?", "Fiz 3 assinaturas, tô com fé no milhão", "Bom dia! Check-in feito, 12 dias seguidos 🔥", "Ganhei 50 créditos na raspadinha", "Esse Cruzeiro com tudo pago é meu sonho", "Parabéns pra Josi que ganhou os R$ 100!", "Alguém sabe que horas sai o resultado da Hilux?", "Domingo, 11h", "Tô na Cidade Grande já, parada 3", "Comprei no Assaí e ganhei créditos de volta 👏"];
const CHATG = [
  ["s", "🎉 Josi, de Belém, ganhou R$ 100 no sorteio das 15h"],
  ["Marcos", "Recife, PE", "#1d3f99", "Boa tarde, família! Quem vai no sorteio das 20h?", "19:41"],
  ["Dona Cida", "Osasco, SP", "#8a5cf6", "Eu! Peguei 10 números 🍀", "19:42"],
  ["Rafael", "Curitiba, PR", "#00897b", "A Hilux tá com 87% vendido, corre que acaba", "19:44"],
  ["s", "🔥 2.341 pessoas fizeram check-in hoje"],
  ["Ana", "Campinas, SP", "#e65100", "Acabei de abrir o baú raro e veio 1 número no milhão 😍", "19:46"],
  ["Seu Jorge", "Salvador, BA", "#2a52b8", "Alguém topa Chute a Gol 1 contra 1?", "19:47"],
];
const bolhaG = m => m[0] === "s" ? `<p class="cg-sis">${m[1]}</p>` : m[0] === "eu"
  ? `<div class="smsg eu"><p>${String(m[1]).replace(/</g, "&lt;")}</p><time>${m[2]}</time></div>`
  : `<div class="cg-l"><span class="sav" style="--c:${m[2]}">${m[0][0]}</span><div class="smsg"><small>${m[0]} <i>· ${m[1]}</i></small><p>${m[3]}</p><time>${m[4]}</time></div></div>`;
function telaChatG() {
  CHATG_NOVAS = 0;
  return `${A.topo("Chat da Trilha")}<div class="sc schat cg" data-id="global">
    <div class="sch-hd cg-hd"><span class="cg-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/></svg></span><span class="spe-tx"><b>Chat global</b><small><i class="cg-pt"></i>12.483 pessoas online agora</small></span></div>
    <div class="cg-regra">Seja gentil. Nunca peça nem passe senha, Pix ou dados pessoais aqui.</div>
    <div class="sch-msgs" id="cgm">${CHATG.map(bolhaG).join("")}</div>
    <div class="sch-rap">${["Boa sorte, família! 🍀", "Quem topa Chute a Gol?", "Check-in feito 🔥"].map(t => `<button data-tr="cgr" data-t="${t}">${t}</button>`).join("")}</div>
    <form class="sch-f" onsubmit="return false"><input type="text" placeholder="Fale com todo mundo" aria-label="Mensagem" maxlength="200" enterkeyhint="send" data-cg><button type="button" data-tr="cgenv" aria-label="Enviar">${ic.env}</button></form>
  </div>`;
}
function cgAdd(m) {
  CHATG.push(m); if (CHATG.length > 60) CHATG.shift();
  const box = document.getElementById("cgm"); if (!box) { CHATG_NOVAS++; return; }
  box.insertAdjacentHTML("beforeend", bolhaG(m));
  const sc = box.closest(".sc"); if (sc.scrollHeight - sc.scrollTop - sc.clientHeight < 220) sc.scrollTo({ top: sc.scrollHeight, behavior: "smooth" });
}
function cgEnviar(t) {
  const inp = document.querySelector("[data-cg]"); t = (t || (inp && inp.value) || "").trim(); if (!t) return inp && inp.focus();
  if (inp) inp.value = ""; cgAdd(["eu", t, agora()]);
}
setInterval(() => {
  const g = GENTE[Math.floor(Math.random() * GENTE.length)];
  if (Math.random() < .15) cgAdd(["s", ["🎉 " + g[0] + ", de " + g[1] + ", ganhou R$ 100 agora", "🚙 " + g[0] + " pegou 5 números na Hilux", "🔥 " + g[0] + " chegou a 30 dias de check-in"][Math.floor(Math.random() * 3)]]);
  else cgAdd([g[0], g[1], g[2], FALAS[Math.floor(Math.random() * FALAS.length)], agora()]);
  const em = document.querySelector(".fl-chat em"); if (em && CHATG_NOVAS) { em.textContent = CHATG_NOVAS > 99 ? "99+" : CHATG_NOVAS; em.classList.remove("bate"); void em.offsetWidth; em.classList.add("bate"); }
}, 3200);
document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.matches && e.target.matches("[data-cg]")) { e.preventDefault(); e.stopPropagation(); cgEnviar(); } }, true);

/* ---------- 8. jogos de verdade (os mesmos do app) e raspadinha ---------- */
const BASE_JOGOS = location.pathname.includes("/trilhao-r4q8/") ? "/trilhao-r4q8/app/games/" : "/games/";
const achaJogo = n => { const k = String(n || "").toLowerCase(); return A.JOGOS.find(j => j[0] === k || j[1].toLowerCase() === k) || A.JOGOS.find(j => j[1].toLowerCase().includes(k)) || A.JOGOS[0]; };
function telaJogo(p = {}) {
  const [id, nome, , custo] = achaJogo(p.id);
  const hd = `<header class="jg-hd"><button class="voltar" data-back aria-label="Voltar">${ic.chevE}</button><b>${nome}</b><span class="jg-cr">${A.token()}<span data-cred>${fmt(A.ST.cred)}</span></span></header>`;
  if (id === "raspadinha") return `<div class="sc jg-sc rasp-sc">${hd}
    <div class="rp-top"><small>Raspadinha premiada</small><h2>Ache 3 iguais e ganhe na hora</h2><p>Cada raspadinha custa <b>${custo} créditos</b>.</p></div>
    <div class="rp-card"><div class="rp-grade" id="rpg"></div><canvas id="rpc" aria-label="Raspe aqui"></canvas><span class="rp-dica" id="rpd">Raspe com o dedo</span></div>
    <div class="rp-res" id="rpr"></div>
    <div class="rp-bts"><button class="pill o full" data-tr="rpnova">Nova raspadinha · ${custo} créditos</button><button class="pill a full" data-tr="rptudo">Revelar tudo</button></div>
    <p class="rp-tab">${[["💰", "500 créditos"], ["🍀", "1 número no milhão"], ["🎁", "200 créditos"], ["⭐", "+30 XP"]].map(([e, t]) => `<span>${e}${e}${e} = <b>${t}</b></span>`).join("")}</p>
  </div>`;
  return `<div class="sc jg-sc">${hd}<div class="jg-load" id="jgl"><img src="img/jogos/${id}.webp" alt=""><span></span><b>Abrindo ${nome}…</b></div><iframe class="jg-fr" src="${BASE_JOGOS}${id}/index.html" title="${nome}" allow="autoplay; fullscreen" loading="eager"></iframe></div>`;
}
const SIMB = ["💰", "🍀", "🎁", "⭐", "🎲", "🚙"];
let RP = null;
function novaRaspa(cobrar) {
  const tela = document.querySelector(".tela:last-child .rasp-sc"); if (!tela) return;
  if (cobrar) { if (A.ST.cred < 50) { A.aviso("Créditos insuficientes · assine e leve 1.500"); return A.folhaAss(); } A.ST.cred -= 50; document.querySelectorAll("[data-cred]").forEach(e => e.textContent = fmt(A.ST.cred)); }
  // 1 em 3 ganha
  const ganha = Math.random() < .34, alvo = SIMB[Math.floor(Math.random() * 4)];
  let g = [];
  if (ganha) { g = [alvo, alvo, alvo]; while (g.length < 9) { const x = SIMB[Math.floor(Math.random() * SIMB.length)]; if (x !== alvo && g.filter(y => y === x).length < 2) g.push(x); } }
  else { while (g.length < 9) { const x = SIMB[Math.floor(Math.random() * SIMB.length)]; if (g.filter(y => y === x).length < 2) g.push(x); } }
  g.sort(() => Math.random() - .5);
  RP = { g, ganha, alvo, fim: false };
  tela.querySelector("#rpg").innerHTML = g.map(x => `<span class="${ganha && x === alvo ? "w" : ""}">${x}</span>`).join("");
  tela.querySelector("#rpr").innerHTML = ""; tela.querySelector("#rpd").style.opacity = 1;
  const cv = tela.querySelector("#rpc"), box = cv.parentElement, r = box.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
  cv.width = r.width * dpr; cv.height = r.height * dpr; cv.style.opacity = 1;
  const c = cv.getContext("2d"); c.globalCompositeOperation = "source-over"; c.setTransform(dpr, 0, 0, dpr, 0, 0);
  const gr = c.createLinearGradient(0, 0, r.width, r.height); gr.addColorStop(0, "#d9dde5"); gr.addColorStop(.5, "#f4f6fa"); gr.addColorStop(1, "#aeb6c4");
  c.fillStyle = gr; c.fillRect(0, 0, r.width, r.height);
  c.fillStyle = "rgba(0,47,108,.12)"; for (let y = 10; y < r.height; y += 22) for (let x = (y / 22 % 2) * 16; x < r.width; x += 32) { c.beginPath(); c.arc(x, y, 3, 0, 6.3); c.fill(); }
  c.fillStyle = "#003D98"; c.font = "800 22px Kumbh, sans-serif"; c.textAlign = "center"; c.fillText("RASPE AQUI", r.width / 2, r.height / 2 + 2);
  c.font = "600 12px Public, sans-serif"; c.fillStyle = "#5C6C86"; c.fillText("Trilha de Prêmios", r.width / 2, r.height / 2 + 22);
  c.globalCompositeOperation = "destination-out";
  let down = false, cont = 0;
  const raspa = e => { if (!down || RP.fim) return; const b = cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; c.beginPath(); c.arc(x, y, 20, 0, 6.3); c.fill(); tela.querySelector("#rpd").style.opacity = 0; if (++cont % 8 === 0) confere(); };
  const confere = () => { const d = c.getImageData(0, 0, cv.width, cv.height).data; let v = 0; for (let k = 3; k < d.length; k += 64) if (d[k] < 10) v++; if (v / (d.length / 64) > .55) revela(); };
  cv.onpointerdown = e => { down = true; cv.setPointerCapture(e.pointerId); raspa(e); };
  cv.onpointermove = raspa;
  cv.onpointerup = cv.onpointercancel = () => { down = false; confere(); };
}
function revela() {
  if (!RP || RP.fim) return; RP.fim = true;
  const tela = document.querySelector(".tela:last-child .rasp-sc"); if (!tela) return;
  tela.querySelector("#rpc").style.opacity = 0;
  const PR = { "💰": ["500 créditos", 500], "🍀": ["1 número no sorteio do milhão", 0], "🎁": ["200 créditos", 200], "⭐": ["+30 XP na trilha", 0] };
  const res = tela.querySelector("#rpr");
  if (RP.ganha) {
    const [t, cr] = PR[RP.alvo]; if (cr) { A.ST.cred += cr; document.querySelectorAll("[data-cred]").forEach(e => e.textContent = fmt(A.ST.cred)); }
    if (RP.alvo === "🍀") A.ST.nums.milhao.push(String(100000 + Math.floor(Math.random() * 899999)).replace(/\B(?=(\d{3})+(?!\d))/g, "."));
    if (RP.alvo === "⭐") E.xp += 30;
    tela.querySelector("#rpg").classList.add("ganhou"); A.confete();
    res.innerHTML = `<div class="rp-ok"><b>Você ganhou!</b><span>${t}</span></div>`;
  } else res.innerHTML = `<div class="rp-no"><b>Não foi dessa vez</b><span>Tente de novo: 1 em cada 3 raspadinhas tem prêmio.</span></div>`;
}


/* ---------- 9. Ranking semanal (assinaturas e jogos) com prêmios ---------- */
const RK_NOMES = ["Ana Paula S.", "Carlos E.", "Juliana M.", "Roberto F.", "Patrícia L.", "Marcos V.", "Fernanda R.", "Diego A.", "Luciana T.", "Rafael O.", "Camila B.", "André P.", "Sueli N.", "Thiago C.", "Bruna K."];
const RK_CORES = ["#f26a12", "#2a52b8", "#8a5cf6", "#0f9d58", "#d6336c", "#0b7285", "#e67700", "#5f3dc4"];
const RK = {
  ass: { t: "assinaturas", u: n => `${n} ${n > 1 ? "assinaturas" : "assinatura"}`, top: [42, 37, 31, 26, 22, 19, 17, 15, 13, 12, 11, 10, 9, 8, 7], eu: [5, 38] },
  jog: { t: "créditos ganhos nos jogos", u: n => `${fmt(n)} cr`, top: [48200, 41750, 36900, 30120, 27480, 23300, 21050, 18760, 16400, 14900, 13350, 12100, 10800, 9900, 8700], eu: [2150, 61] },
};
const RK_PREMIOS = {
  ass: [["1º lugar", "R$ 1.000 no Pix", "img/notas2.webp"], ["2º lugar", "R$ 500 no Pix", "img/dez-mil.webp"], ["3º ao 10º", "5.000 créditos", "img/bt-shop.webp"]],
  jog: [["1º lugar", "Fone sem fio + 10.000 créditos", "img/shop/fone-bud.webp"], ["2º lugar", "8.000 créditos", "img/shop/cafeteira.webp"], ["3º ao 10º", "2.000 créditos", "img/jogos/raspadinha.webp"]],
};
const RK_FOTOS = ["36730210", "36767059", "40895118", "6805156", "6805162", "6817036", "6913298", "6914471", "7579206", "7654628", "8293693", "8348628", "8348737", "8348741", "8730048"].map(f => `ganhadores/${f}.jpg`);
let rkAba = "ass";
function fimSemana() { const d = new Date(), x = new Date(d); x.setDate(d.getDate() + ((7 - d.getDay()) % 7 || 7)); x.setHours(20, 0, 0, 0); return x; }
function telaRanking(p = {}) {
  if (p.aba) rkAba = p.aba;
  const R = RK[rkAba], pr = RK_PREMIOS[rkAba];
  const av = (n, i) => i < 0 ? `<span class="rk-av eu"><img src="trilha/personagem-padrao.svg" alt=""></span>` : `<span class="rk-av"><img src="${RK_FOTOS[i % RK_FOTOS.length]}" alt="" loading="lazy"></span>`;
  const pod = [1, 0, 2].map(i => `<div class="rk-p p${i + 1}">${i === 0 ? `<span class="rk-coroa">👑</span>` : ""}${av(RK_NOMES[i], i)}<b>${RK_NOMES[i]}</b><small>${R.u(R.top[i])}</small><div class="rk-deg"><i>${i + 1}º</i><span>${pr[i][1]}</span></div></div>`).join("");
  const lista = R.top.slice(3, 10).map((v, k) => { const i = k + 3; return `<li><i>${i + 1}º</i>${av(RK_NOMES[i], i)}<div><b>${RK_NOMES[i]}</b><small>${R.u(v)}</small></div><em>${pr[2][1]}</em></li>`; }).join("");
  const [euV, euPos] = R.eu;
  const eu = euPos > 10 ? `<li class="rk-eu-li"><i>${euPos}º</i>${av("Maria", -1)}<div><b>Você</b><small>${R.u(euV)} · faltam ${rkAba === "ass" ? `${R.top[9] - euV + 1} assinaturas` : `${fmt(R.top[9] - euV + 1)} cr`} para o top 10</small></div>${rkAba === "ass" ? `<a class="pill o s" data-folha-ass>Assinar</a>` : `<a class="pill o s" data-go="jogos">Jogar</a>`}</li>` : "";
  return `${A.topo("Ranking")}<div class="sc rk-sc">
    <div class="mis-ab rk-ab rk-topo"><button class="${rkAba === "ass" ? "on" : ""}" data-tr="rkaba" data-a="ass">Mais ativos</button><button class="${rkAba === "jog" ? "on" : ""}" data-tr="rkaba" data-a="jog">Melhores jogadores</button></div>
    <section class="sec rk-top"><div class="rk-podio">${pod}</div><ol class="rk-lista">${lista}${eu ? `<li class="rk-gap" aria-hidden="true"><span></span><span></span><span></span></li>${eu}` : ""}</ol></section>
    <section class="sec rk-pr"><h3 class="mis-h">Prêmios desta semana</h3><div class="rk-prs">${pr.map(([pos, t, img], k) => `<div class="${k < 3 ? "top" : ""}"><span class="rk-fi"><img src="${img}" alt="" loading="lazy"><i>${pos}</i></span><b>${t}</b></div>`).join("")}</div></section>
    <section class="rk-hero"><small>Ranking semanal</small><h2>Suba no ranking e <em>ganhe prêmios</em> toda semana</h2>
      <div class="rk-cd"><span>Fecha em</span><b data-rkcd></b><span>· domingo às 20h</span></div></section>
    <p class="rk-reg">Ranking zera toda segunda às 0h. Prêmios em créditos caem na hora; Pix em até 2 dias úteis.</p>
  </div>`;
}
function rkRelogio() {
  const el = document.querySelector(".tela:last-child [data-rkcd]"); if (!el) return;
  let d = Math.max(0, fimSemana() - new Date()) / 1000 | 0; const z = n => String(n).padStart(2, "0");
  el.textContent = `${Math.floor(d / 86400)}d ${z(Math.floor(d % 86400 / 3600))}:${z(Math.floor(d % 3600 / 60))}:${z(d % 60)}`;
}
setInterval(rkRelogio, 1000);

/* ---------- refazer a tela atual sem animação ---------- */
function refaz(nome, p = {}) {
  const tela = document.querySelector("#telas .tela:last-child"); if (!tela) return;
  const y = tela.querySelector(".sc")?.scrollTop || 0;
  tela.innerHTML = A.T[nome](p); A.ligar(tela);
  tela.querySelectorAll(".rv").forEach(el => el.classList.add("on"));
  const sc = tela.querySelector(".sc"); if (sc) sc.scrollTop = y;
}

/* ---------- cliques ---------- */
document.addEventListener("click", e => {
  const b = e.target.closest("[data-tr]"); if (!b || !A) return;
  e.preventDefault(); e.stopPropagation();
  const k = b.dataset.tr, S = E.soc;
  if (k === "bau") return folhaBau(+b.dataset.g);
  if (k === "abrir") return abrirBau(+b.dataset.g, false);
  if (k === "demo") return abrirBau(+b.dataset.g, true);
  if (k === "fimbau") { const ov = document.querySelector(".bauab"); ov.classList.remove("on"); setTimeout(() => ov.parentNode.removeChild(ov), 300); const nome = A.atual().nome; if (["home", "trilha", "missoes"].includes(nome)) refaz(nome, A.atual().p); if (nome === "trilha") setTimeout(() => centraMapa(false), 30); return; }
  if (k === "xp") return folhaXp("como");
  if (k === "xpaba") return folhaXp(b.dataset.a);
  if (k === "checkin") return checkin();
  if (k === "assinar") { A.fechaFolha(); return setTimeout(() => A.folhaAss(), 250); }
  if (k === "mundo") return trocaMundo(b.dataset.i != null ? +b.dataset.i : E.mundo + +b.dataset.d);
  if (k === "misaba") return refaz("missoes", { aba: +b.dataset.a });
  if (k === "pcat") { E.look.cat = b.dataset.c; refaz("personagem"); return; }
  if (k === "pcor") { E.look.cor = b.dataset.c; return refaz("personagem"); }
  if (k === "pop") { if (b.dataset.t) { b.classList.remove("treme"); void b.offsetWidth; b.classList.add("treme"); return A.aviso("Ganhe no baú: " + b.dataset.t); } E.look[E.look.cat] = isNaN(+b.dataset.v) ? b.dataset.v : +b.dataset.v; return refaz("personagem"); }
  if (k === "psalvar") { A.confete(); return A.aviso("Personagem salvo! Conquista “Estilo próprio”: +30 XP"); }
  if (k === "elo") { const d = document.getElementById("pfdet"); b.parentNode.querySelectorAll("button").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); }); d.classList.remove("troca"); void d.offsetWidth; d.innerHTML = eloDetalhe(+b.dataset.k); d.classList.add("troca"); return; }
  if (k === "rkaba") { rkAba = b.dataset.a; return refaz("ranking"); }
  if (k === "rpnova") return novaRaspa(true);
  if (k === "rptudo") return revela();
  if (k === "convite") { if (navigator.share) navigator.share({ title: "Trilha de Prêmios", text: "Assina a Trilha de Prêmios pelo meu link e a gente ganha créditos!", url: "https://trilhadepremios.com.br/c/maria" }).catch(() => {}); return A.aviso("Link copiado: trilhadepremios.com.br/c/maria"); }
  if (k === "ckdia") return folhaCheckin();
  if (k === "ckfazer") return fazerCheckin();
  if (k === "cgenv") return cgEnviar();
  if (k === "cgr") return cgEnviar(b.dataset.t);
  if (k === "emb") return A.aviso(b.dataset.t + " · em breve no protótipo");
  if (k === "saba") { S.aba = +b.dataset.a; return refaz("social"); }
  const id = b.dataset.id, tira = (arr) => arr.splice(arr.indexOf(id), 1);
  if (k === "aceitar") { tira(S.recebidos); S.amigos.unshift(id); refaz("social"); return A.aviso(`${PESSOAS[id][0]} agora é seu amigo`); }
  if (k === "recusar") { tira(S.recebidos); refaz("social"); return A.aviso("Convite recusado"); }
  if (k === "cancelar") { tira(S.enviados); refaz("social"); return A.aviso("Convite cancelado"); }
  if (k === "gaceitar") { tira(S.convitesGrupo); S.grupos.push(id); refaz("social"); return A.aviso(`Você entrou no grupo ${GRUPOS[id][0]}`); }
  if (k === "grecusar") { tira(S.convitesGrupo); refaz("social"); return A.aviso("Convite de grupo recusado"); }
  if (k === "gcriar") return A.aviso("Escolha o nome do grupo e convide os amigos");
  if (k === "jogar") return A.aviso(`Convite enviado para ${PESSOAS[id][0].split(" ")[0]} · vocês entram juntos na mesa`);
  if (k === "addamigo") return folhaAddAmigo();
  if (k === "link") { A.fechaFolha(); return A.aviso("Link copiado: trilhadepremios.com.br/c/voce"); }
  if (k === "sug") { b.outerHTML = `<span class="sb-ok">${ic.ok}Enviado</span>`; return A.aviso(`Convite de amizade enviado para ${b.dataset.n.split(" ")[0]}`); }
  if (k === "enviar") return enviar();
  if (k === "rapida") return enviar(b.dataset.t);
}, true);
document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.closest && e.target.closest(".sch-f")) { e.preventDefault(); enviar(); } });
document.addEventListener("input", e => {
  if (!e.target.matches || !e.target.matches("[data-busca]")) return;
  const q = e.target.value.trim().toLowerCase(), box = document.querySelector("[data-res]");
  const todos = [...SUGESTOES, ...Object.entries(PESSOAS).filter(([id]) => !E.soc.amigos.includes(id)).map(([id, p]) => [id, p[0], p[1], p[2], p[6]])];
  const r = todos.filter(([, n, u]) => !q || n.toLowerCase().includes(q) || u.includes(q));
  box.innerHTML = r.length ? r.map(([id, n, u, c, d]) => `<div class="spe"><span class="sav" style="--c:${c}">${n[0]}</span><span class="spe-tx"><b>${n}</b><small>@${u} · ${d}</small></span><span class="spe-bt"><button class="sb1" data-tr="sug" data-n="${n}">${ic.mais}Adicionar</button></span></div>`).join("") : `<p class="sch-vazio">Ninguém com “${q.replace(/</g, "")}”. Mande o seu link.</p>`;
});

/* ---------- instalar no app ---------- */
window.TRILHA = {
  resumo: () => A ? resumo() : "",
  instalar(app) {
    A = app;
    Object.assign(A.T, { trilha: telaTrilha, missoes: telaMissoes, personagem: telaPersonagem, social: telaSocial, conversa: telaConversa, perfil: telaPerfil, chatg: telaChatG, jogo: telaJogo, ranking: telaRanking });
  },
  depois(nome, tela) {
    pintaFlut(nome);
    if (nome === "ranking") rkRelogio();
    if (nome === "jogo") { const fr = tela.querySelector(".jg-fr"); if (fr) fr.addEventListener("load", () => { const l = tela.querySelector("#jgl"); if (l) l.classList.add("some"); }, { once: true }); if (tela.querySelector(".rasp-sc")) requestAnimationFrame(() => novaRaspa(false)); }
    if (nome === "chatg") { const sc = tela.querySelector(".sc"); setTimeout(() => sc.scrollTop = sc.scrollHeight, 40); }
    if (nome === "trilha") ligarTrilha(tela);
    if (nome === "conversa") { const sc = tela.querySelector(".sc"); setTimeout(() => sc.scrollTop = sc.scrollHeight, 40); }
  },
};
})();
