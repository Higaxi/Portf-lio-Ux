/* Trilha de Prêmios · versão SBT · protótipo local */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fmt = n => n.toLocaleString("pt-BR");
const brl = n => "R$ " + n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/* ---------- ícones ---------- */
const I = {
  ranking: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0z"/><path d="M17 6h3v1a4 4 0 01-3 4M7 6H4v1a4 4 0 003 4"/></svg>',
  seta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  volta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  sino: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 1112 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 004 0"/></svg>',
  casa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/></svg>',
  trevo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12c-3-5-8-4-8-1s4 3 8 1zm0 0c5-3 4-8 1-8s-3 4-1 8zm0 0c3 5 8 4 8 1s-4-3-8-1zm0 0c-5 3-4 8-1 8s3-4 1-8zM12 12l3 9"/></svg>',
  sacola: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 016 0v2"/></svg>',
  bilhete: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8a2 2 0 002-2h14a2 2 0 002 2v2a2 2 0 000 4v2a2 2 0 00-2 2H5a2 2 0 00-2-2v-2a2 2 0 000-4z"/><path d="M14 6v12" stroke-dasharray="2 2"/></svg>',
  chev: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg>',
  social: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.6 6.5-5.6s5.9 2 6.5 5.6"/><circle cx="17" cy="9" r="2.8"/><path d="M16.5 14.5c2.7.1 4.5 1.8 5 4.6"/></svg>',
  ok: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>',
};
const seta = (cls = "") => `<span class="ar ${cls}">${I.seta}</span>`;


/* ---------- ícones de linha (estilo único, profissional) ---------- */
const sv = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const G = {
  sacola: sv('<path d="M5 8h14l-1.2 12.2a1 1 0 01-1 .8H7.2a1 1 0 01-1-.8z"/><path d="M9 10V7a3 3 0 016 0v3"/>'),
  bilhete: sv('<path d="M3 7.5A1.5 1.5 0 014.5 6h15A1.5 1.5 0 0121 7.5V10a2 2 0 000 4v2.5a1.5 1.5 0 01-1.5 1.5h-15A1.5 1.5 0 013 16.5V14a2 2 0 000-4z"/><path d="M15 6v12" stroke-dasharray="1.5 2.2"/><path d="M7 10h4M7 13h3"/>'),
  numeros: sv('<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><circle cx="8.5" cy="8.5" r="1.3"/><circle cx="15.5" cy="8.5" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="8.5" cy="15.5" r="1.3"/><circle cx="15.5" cy="15.5" r="1.3"/>'),
  controle: sv('<path d="M7 8h10a4 4 0 014 4v2.5a2.5 2.5 0 01-4.6 1.4L15 14H9l-1.4 1.9A2.5 2.5 0 013 14.5V12a4 4 0 014-4z"/><path d="M8 11v3M6.5 12.5h3"/><circle cx="16" cy="11.5" r=".6" fill="currentColor"/><circle cx="17.6" cy="13.2" r=".6" fill="currentColor"/>'),
  loja: sv('<path d="M4 9.5V20h16V9.5"/><path d="M3 9.5L5 4h14l2 5.5a2.6 2.6 0 01-4.5 1.6 2.7 2.7 0 01-4.5 0 2.7 2.7 0 01-4.5 0A2.6 2.6 0 013 9.5z"/><path d="M10 20v-5h4v5"/>'),
  trofeu: sv('<path d="M8 4h8v5a4 4 0 01-8 0z"/><path d="M8 6H5v1.5A3 3 0 008 10.5M16 6h3v1.5a3 3 0 01-3 3"/><path d="M12 13v4M8.5 20h7M9.5 17h5v3h-5z"/>'),
  estrela: sv('<path d="M12 3.5l2.5 5.2 5.7.8-4.1 4 1 5.6L12 16.4l-5.1 2.7 1-5.6-4.1-4 5.7-.8z"/>'),
  ok: sv('<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.8 2.8L16.5 9.5"/>'),
};
const gi = (k, c = "") => `<span class="gi ${c}">${G[k]}</span>`;
const token = (c = "") => `<svg class="tok ${c}" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE7A3"/><stop offset=".5" stop-color="#F5B83D"/><stop offset="1" stop-color="#C9781F"/></linearGradient></defs><circle cx="20" cy="20" r="19" fill="url(#tg)"/><circle cx="20" cy="20" r="14.5" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.6"/><path d="M20 10.5l2.3 6.6 6.7.4-5.2 4.2 1.8 6.6L20 24.5l-5.6 3.8 1.8-6.6-5.2-4.2 6.7-.4z" fill="#fff"/></svg>`;
function brilhos() { return `<canvas class="luzcv" data-luz="bloco"></canvas>`; }
const z2 = n => String(n).padStart(2, "0");
function bilheteTV() {
  const marc = [3, 8, 11, 17, 21, 24];
  const cel = Array.from({ length: 25 }, (_, i) => `<span class="${marc.includes(i) ? "m" : ""}">${z2((i * 7 + 4) % 60 + 1)}</span>`).join("");
  return `<div class="tkw"><div class="tk">
    <div class="tk-a"><small>Bilhete da assinatura</small><b>R$ 14,99</b><span>vale <strong>1.500</strong> créditos</span><i class="cod"></i></div>
    <div class="tk-b"><small>Seus números</small><div class="tk-g">${cel}</div><em>Nº 471.903</em></div>
    <span class="carimbo"><b>+1</b>número no<br>milhão</span><span class="foil"></span>
  </div></div>`;
}
const tiles = () => `<div class="ben3">
  <div class="b3 rv"><div class="ft"><img src="img/bt-shop.webp" alt=""><span class="sl">${token()}</span></div><b>1.500</b><small>créditos para a loja, os jogos e números nos outros sorteios</small></div>
  <div class="b3 ouro rv" style="--d:1"><div class="ft"><img src="img/ouro.webp" alt=""><span class="sl">${G.bilhete}</span></div><b>+1 número</b><small>no sorteio do milhão</small></div>
  <div class="b3 rv" style="--d:2"><div class="ft"><img src="img/hilux.webp" alt=""><span class="sl">${G.trofeu}</span></div><b>+2 números</b><small>no sorteio da Hilux 0 km</small></div>
</div>`;


/* ---------- prova social: 15 ganhadores por sorteio ---------- */
const PREMIO = { milhao: "R$ 1 milhão", hilux: "Hilux 0 km", cruzeiro: "Cruzeiro", "10mil": "R$ 10 mil", "100dia": "R$ 100" };
const QUANDO = {
  milhao: ["nov/26", "out/26", "set/26", "ago/26", "jul/26", "jun/26", "mai/26", "abr/26", "mar/26", "fev/26", "jan/26", "dez/25", "nov/25", "out/25", "set/25"],
  hilux: ["29/11", "25/10", "27/09", "30/08", "26/07", "28/06", "31/05", "26/04", "29/03", "22/02", "25/01", "28/12", "30/11", "26/10", "28/09"],
  cruzeiro: ["30/11", "31/10", "30/09", "31/08", "31/07", "30/06", "31/05", "30/04", "31/03", "28/02", "31/01", "31/12", "30/11", "31/10", "30/09"],
  "10mil": ["11/12", "04/12", "27/11", "20/11", "13/11", "06/11", "30/10", "23/10", "16/10", "09/10", "02/10", "25/09", "18/09", "11/09", "04/09"],
  "100dia": ["hoje 21h", "hoje 20h", "hoje 19h", "hoje 18h", "hoje 17h", "hoje 16h", "hoje 15h", "hoje 14h", "hoje 13h", "hoje 12h", "ontem 21h", "ontem 20h", "ontem 19h", "ontem 18h", "ontem 17h"],
};
function provas(id) {
  const off = { milhao: 0, hilux: 3, cruzeiro: 6, "10mil": 9, "100dia": 12 }[id] || 0;
  const lista = Array.from({ length: 15 }, (_, i) => GANH[(i + off) % GANH.length]);
  const cards = lista.map(([foto, , n, c], i) => `<div class="pv"><img src="ganhadores/${foto}.jpg" alt="" loading="lazy"><span class="t">${PREMIO[id]}</span><div class="n"><b>${n}</b><small>${c} · ${QUANDO[id][i]}</small></div><span class="sel">${G.ok}Entregue</span></div>`).join("");
  const tit = id === "milhao" ? `Veja os ganhadores <em>do milhão</em>` : `Quem já ganhou <em>${PREMIO[id]}</em>`;
  return `<section class="sec provas"><div class="sh"><h2>${tit}</h2><span class="cnt">15 ganhadores</span></div><div class="hs auto" data-drag data-auto>${cards}</div></section>`;
}
/* carrosséis que passam sozinhos, em laço, e param quando a pessoa mexe */
function autoRolar(tela) {
  $$("[data-auto]", tela).forEach(el => {
    if (el.dataset.ok) return; el.dataset.ok = 1;
    el.innerHTML += el.innerHTML;
    let pausa = 0, x = 0, visto = false;
    new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !visto) { visto = true; requestAnimationFrame(q); } visto = v; }).observe(el);
    const parar = () => { pausa = performance.now() + 3500; };
    ["pointerdown", "touchstart"].forEach(ev => el.addEventListener(ev, parar, { passive: true }));
    function q(now) {
      if (!el.isConnected || !visto) return;
      const meio = el.scrollWidth / 2;
      if (now > pausa) { x = (Math.abs(x - el.scrollLeft) > 2 ? el.scrollLeft : x) + .45; el.scrollLeft = x; }
      else x = el.scrollLeft;
      if (el.scrollLeft >= meio) { el.scrollLeft -= meio; x = el.scrollLeft; }
      if (el.scrollLeft <= 0 && now <= pausa) { el.scrollLeft += meio; x = el.scrollLeft; }
      requestAnimationFrame(q);
    }
  });
}

/* ---------- datas ---------- */
const agora = () => new Date();
function proxSexta() { const d = agora(); const x = new Date(d); x.setHours(20, 0, 0, 0); let add = (5 - d.getDay() + 7) % 7; if (add === 0 && d > x) add = 7; x.setDate(x.getDate() + add); return x; }
function proxHora() { const d = agora(); const x = new Date(d); const h = d.getHours(); if (h < 12) x.setHours(12, 0, 0, 0); else if (h < 21) x.setHours(h + 1, 0, 0, 0); else { x.setDate(x.getDate() + 1); x.setHours(12, 0, 0, 0); } return x; }

/* ---------- dados ---------- */
const SORTEIOS = [
  { id: "milhao", nome: "R$ 1 milhão", sub: "em barras de ouro", img: "img/ouro.webp", quando: "Sábado, 26/12 · 20h", alvo: () => new Date("2026-12-26T20:00:00-03:00"), so: true },
  { id: "hilux", nome: "Hilux 0 km", sub: "cabine dupla, emplacada e com tanque cheio", img: "img/hilux.webp", quando: "Domingo, 27/12 · 20h", alvo: () => new Date("2026-12-27T20:00:00-03:00"), preco: 250, vend: 87, rot: "O mais pedido" },
  { id: "cruzeiro", nome: "Cruzeiro com tudo pago", sub: "você e mais 1, cabine com varanda, comida e bebida liberadas", img: "img/cruzeiro.webp", quando: "Quinta, 31/12 · 20h", alvo: () => new Date("2026-12-31T20:00:00-03:00"), preco: 250, vend: 72, rot: "Virada no mar" },
  { id: "10mil", nome: "R$ 10 mil", sub: "toda semana, direto no seu Pix", img: "img/dez-mil.webp", quando: "Toda sexta · 20h", alvo: proxSexta, preco: 100, vend: 64, rot: "Toda semana" },
  { id: "100dia", nome: "R$ 100", sub: "10 sorteios por dia, de hora em hora", img: "img/notas2.webp", quando: "Todo dia · 12h às 21h", alvo: proxHora, preco: 20, vend: 91, rot: "Hoje" },
];
const S = id => SORTEIOS.find(s => s.id === id);

const PARC = [
  ["sonhos-buq", "Virada de Sonhos"], ["barone-premios", "Barone Prêmios"], ["sortudao", "Sortudão"],
  ["bolada-pix", "Bolada Pix"], ["68-premios", "68 Prêmios"], ["lary-premiacoes", "Lary Premiações"],
];

const GANH = [
  [6805162, "R$ 100 mil", "Equipe do Carlos", "Recife, PE"], [40895118, "Carro 0 km", "Família Andrade", "Campinas, SP"], [7579206, "Casa própria", "Rita e João", "Santo André, SP"],
  [36767059, "R$ 50 mil", "Marcelo T.", "Salvador, BA"], [8348741, "R$ 10 mil", "Diego e amigos", "Campinas, SP"], [6817036, "Carro 0 km", "Paulo e Ana", "Londrina, PR"],
  [8730048, "Casa própria", "Lúcia e Beto", "Contagem, MG"], [6913298, "R$ 20 mil", "Turma da Jéssica", "Joinville, SC"], [6805156, "R$ 100 mil", "Equipe Norte", "Belém, PA"],
  [36730210, "Carro 0 km", "Fernanda e Léo", "Goiânia, GO"], [8293693, "Casa própria", "Dona Cida e Seu Zé", "Feira de Santana, BA"], [6914471, "R$ 5 mil", "Bruno e Lara", "Manaus, AM"],
  [8348628, "R$ 10 mil", "Amigos do Rafa", "Curitiba, PR"], [7654628, "R$ 50 mil", "Equipe da Simone", "Porto Alegre, RS"], [8348737, "R$ 10 mil", "Edson e Marcos", "Fortaleza, CE"],
];

const LOJAS = [
  { id: "mcdonalds", nome: "McDonald's", desc: "Lanches com 30% de volta", cor: "#DA291C", lbg: "#DA291C", ext: "jpg", ct: false,
    it: [["Big Mac", 29.9, 35.9], ["McOferta Média Big Mac", 41.9, 49.9], ["McLanche Feliz", 31.9, 37.9], ["Cheddar McMelt", 29.9, 34.9], ["McFritas Média", 15.9, 18.9], ["McFlurry Ovomaltine", 27.5, 32.9]] },
  { id: "shell", nome: "Posto Shell", desc: "Abastecimento, troca de óleo e Select", cor: "#DD1D21", lbg: "#fff", ext: ["jpg", "jpg", "jpg", "jpg", "jpg", "png"], ct: false,
    it: [["Gasolina comum 20 L", 129.8, 149.8], ["Shell V-Power 20 L", 139.8, 159.8], ["Etanol 20 L", 82.2, 96.2], ["Troca de óleo Helix + filtro", 249.9, 299.9], ["Café expresso Select", 7.9, 9.9], ["Energético 250 ml", 12.9, 15.9]] },
  { id: "assai", nome: "Assaí Atacadista", desc: "Mercado do mês", cor: "#0B4EA2", lbg: "#fff", ext: "jpg", ct: true,
    it: [["Arroz tipo 1 · 5 kg", 22.9, 27.9], ["Feijão carioca · 1 kg", 6.49, 7.99], ["Óleo de soja · 900 ml", 7.49, 8.99], ["Café torrado · 500 g", 27.9, 33.9], ["Leite integral · 12×1 L", 59.88, 71.88], ["Açúcar refinado · 5 kg", 19.9, 23.9]] },
  { id: "drogasil", nome: "Drogasil", desc: "Saúde e cuidado", cor: "#E30613", lbg: "#fff", ext: ["png", "jpg", "jpg", "jpg", "jpg", "jpg"], ct: true,
    it: [["Protetor Anthelios FPS 60", 95.9, 119.9], ["Dipirona 1 g · 10 comp.", 9.99, 12.49], ["Vitamina C Cewin", 19.99, 24.99], ["Fralda Pampers M · 44", 85.9, 104.9], ["Shampoo Elseve", 24.99, 29.99], ["Escova Colgate", 12.99, 15.99]] },
  { id: "cobasi", nome: "Cobasi", desc: "Tudo para o seu pet", cor: "#0070C0", lbg: "#0070C0", ext: ["webp", "webp", "webp", "webp", "png", "png"], ct: true, semLogo: true,
    it: [["Ração Golden Special · 15 kg", 159.99, 194.99], ["Ração Golden Gatos · 3 kg", 77.99, 94.99], ["Areia Pipicat · 12 kg", 38.99, 51.99], ["Petisco Dreamies", 10.34, 11.49], ["Brinquedo Kong Classic PP", 62.9, 69.9], ["Bravecto cães 10–20 kg", 182.5, 280.99]] },
];

const SHOP = [
  ["fone-bud", "Fone sem fio Bluetooth", "Eletrônicos", 6900, "Eletrônicos"],
  ["cafeteira", "Cafeteira elétrica", "Casa", 8900, "Casa"], ["viagem-300", "Vale-viagem R$ 300", "Viagem", 29000, "Viagem"],
  ["panettone", "Panettone de Natal", "Mercado", 2900, "Mercado"], ["jogo-cama", "Jogo de cama casal", "Casa", 7900, "Casa"],
  ["frigideira", "Frigideira antiaderente", "Casa", 5900, "Casa"], ["talheres", "Faqueiro 24 peças", "Casa", 6400, "Casa"],
  ["toalhas", "Kit de toalhas", "Casa", 4900, "Casa"], ["bule", "Chaleira elétrica", "Casa", 5400, "Casa"],
  ["stick", "TV Stick Full HD", "Eletrônicos", 15900, "Eletrônicos"], ["bola-pet", "Brinquedo para pet", "Pet", 1900, "Pet"],
];

const JOGOS = [
  ["raspadinha", "Raspadinha", "Raspe e ganhe na hora", 50], ["chute-a-gol", "Chute a Gol", "Acerte o ângulo", 50], ["roleta", "Roleta", "Gire e multiplique", 50],
  ["memoria", "Jogo da Memória", "Ache os pares", 30], ["sinuca", "Sinuca", "Encaçape e leve", 50], ["domino", "Dominó", "Partida rápida", 30],
  ["poker", "Pôquer", "Mesa de bolso", 100], ["blackjack", "21", "Chegue perto do 21", 100], ["bacbo", "Bac Bo", "Dados da sorte", 50], ["jockeyclub", "Jóquei", "Escolha o cavalo", 50],
];

/* ---------- estado ---------- */
function gerar(n, seed) { const a = []; let x = seed; for (let i = 0; i < n; i++) { x = (x * 9301 + 49297) % 233280; a.push(String(100000 + (x * 7 + i * 3517) % 899999).replace(/(\d{3})(\d{3})/, "$1.$2")); } return a; }
const ST = {
  cred: 560,
  nums: { milhao: gerar(3, 11), hilux: gerar(42, 23), cruzeiro: [], "10mil": gerar(20, 41), "100dia": gerar(10, 53) },
  pilha: [], qtAss: 1,
};
const totalNums = () => Object.values(ST.nums).reduce((a, b) => a + b.length, 0);

/* ---------- partes comuns ---------- */
const bal = () => `<a class="bal" data-go="assinar">${token()}<span data-cred>${fmt(ST.cred)}</span><b>+</b></a>`;
function topo(titulo) {
  const esq = titulo ? `<button class="voltar" data-back aria-label="Voltar">${I.volta}</button>` : `<span class="av" data-go="perfil" role="button" aria-label="Meu perfil"><img src="img/face-1.svg" alt=""><i></i></span>`;
  const meio = titulo ? `<span class="ttl">${titulo}</span>` : `<img class="logo" data-home role="button" src="img/wordmark-gold.svg" alt="Trilha de Prêmios · Início">`;
  return `<header class="hd"><div class="st"><span>9:41</span><i>●●● 5G ▮</i></div>
    <div class="hdr">${esq}${meio}<button class="ib" aria-label="Notificações">${I.sino}${avisosLidos ? "" : "<i></i>"}</button></div></header>`;
}
const urg = () => {
  const it = ["Hoje tem <em>10 sorteios de R$ 100</em>", "Hilux 0 km: <em>87% dos números já saíram</em>", "Sexta tem <em>R$ 10 mil no Pix</em>", "Assinatura R$ 14,99 = <em>1.500 créditos</em>", "Cada assinatura = <em>1 número no milhão</em>"];
  const s = it.map(t => `<span>${t}</span>`).join("");
  return `<div class="urg"><div class="tr">${s}${s}</div></div>`;
};
const cdBox = id => `<div class="cd" data-cd="${id}"><div><b>00</b><small>dias</small></div><div><b>00</b><small>horas</small></div><div><b>00</b><small>min</small></div><div><b>00</b><small>seg</small></div></div>`;
const parcCarrossel = () => `<div class="hs" data-drag>${PARC.map(([id, n]) => `<a class="pb" data-go="parcSorteio" data-id="${id}"><div class="im"><img src="img/parc/banner-${id}.webp" alt="${n}" ${id === "sonhos-buq" ? 'style="transform:scale(1.22)"' : ""}></div><div class="ft"><div><b>${n}</b><small>a partir de <em>250 créditos</em> por número</small></div><span class="pill o s" style="height:40px;padding:0 4px 0 14px;font-size:12.5px">Quero${seta()}</span></div></a>`).join("")}</div>`;
const soList = (ids) => `<div class="so-list">${ids.map(id => { const s = S(id); return `<a class="so rv" data-go="sorteio" data-id="${id}"><div class="im"><img src="${s.img}" alt=""></div><div class="tx"><b>${s.nome}</b><small>${s.quando}</small><span class="bt o">${s.so ? "Assinar e concorrer" : s.preco + " créditos · Participar"}</span></div></a>`; }).join("")}</div>`;

/* ---------- telas ---------- */
const T = {};

T.home = () => `${topo()}${urg()}<div class="sc">
  <section class="palco" id="bh">
    <div class="bg"><video src="video/ouro-lento.mp4" poster="video/ouro-poster.jpg" autoplay muted loop playsinline preload="auto" aria-hidden="true"></video></div><canvas class="luzcv" data-luz="palco"></canvas>
    <span class="ao"><i></i>Sorteio do mês · 26/12 às 20h</span>
    <p class="pre">Concorra a</p>
    <div class="odo" aria-label="R$ 1.000.000"><span class="rs">R$</span>${odo("1.000.000")}</div>
    <p class="pos">em barras de ouro</p>
    <p class="sub">Cada assinatura de <b>R$ 14,99</b> vale <b>1 número</b> no milhão e <b>2 números</b> na Hilux. Resultado pela Loteria Federal.</p>
    <div class="ctas">
      <a class="bt o pulse" data-go="sorteio" data-id="milhao">Quero ganhar!</a>
      <a class="bt w" data-go="numeros">Meus números <span class="pill-n">${totalNums()}</span></a>
    </div>
    <div class="relo"><div class="tt"><span>Faltam para o sorteio</span><b>Sáb 26/12 · 20h</b></div><div class="cdd" data-cd="milhao" data-f="cdd"><div><b>00</b><small>dias</small></div><div><b>00</b><small>horas</small></div><div><b>00</b><small>min</small></div><div><b>00</b><small>seg</small></div></div></div>
  </section>

  <section class="sec">
    <div class="kick">Tudo num toque</div>
    <div class="g4">
      <a class="b4 rv" style="--c1:#FF8A3D;--c2:#DE3500;--c3:#9e2600;--d:0" data-go="shop"><img class="bgf" src="img/bt-shop.webp" alt="" loading="lazy"><span class="tinta"></span><span class="ch tx"><b>Entrega</b><small>grátis</small></span><b>Shop</b><small>Troque créditos por prêmios</small><span class="go">${I.seta}</span></a>
      <a class="b4 rv" style="--c1:#2f6fe0;--c2:#002F6C;--c3:#001A40;--d:1" data-go="numeros"><img class="bgf" src="img/bt-numeros.webp" alt="" loading="lazy"><span class="tinta"></span><span class="ch vivo"><b data-nums>${totalNums()}</b><small>números</small></span><b>Meus Números</b><small>Seus números da sorte</small><span class="go">${I.seta}</span></a>
      <a class="b4 rv" style="--c1:#7a3cff;--c2:#3d0fa8;--c3:#26066b;--d:2" data-go="jogos"><img class="bgf" src="img/bt-jogos.webp" alt="" loading="lazy"><span class="tinta"></span><span class="ch tx"><b>Desafie</b><small>seus amigos</small></span><b>Jogos</b><small>Jogue e ganhe na hora</small><span class="go">${I.seta}</span></a>
      <a class="b4 rv" style="--c1:#13b83a;--c2:#007a14;--c3:#004f0c;--d:3" data-go="parceiros"><img class="bgf" src="img/bt-parceiros.webp" alt="" loading="lazy"><span class="tinta"></span><span class="ch tx verde"><b>Ganhe</b><small>créditos</small></span><b>Parceiros</b><small>Compre e ganhe créditos</small><span class="go">${I.seta}</span></a>
    </div>
  </section>

  ${window.TRILHA ? TRILHA.resumo() : ""}

  <div class="kin" aria-hidden="true"><div data-kin="1"><span>HILUX 0 KM · CRUZEIRO COM TUDO PAGO · R$ 10 MIL POR SEMANA · R$ 100 TODA HORA · </span><span>HILUX 0 KM · CRUZEIRO COM TUDO PAGO · R$ 10 MIL POR SEMANA · R$ 100 TODA HORA · </span></div><div data-kin="-1" class="o"><span>R$ 1 MILHÃO EM BARRAS DE OURO · 26/12 · </span><span>R$ 1 MILHÃO EM BARRAS DE OURO · 26/12 · </span><span>R$ 1 MILHÃO EM BARRAS DE OURO · 26/12 · </span></div></div>

  <section class="sec"><div class="sh"><h2>Os prêmios que <em>mais saem</em></h2></div>
    <div class="cf" id="cf" data-drag>${[0, 1, 2].flatMap(() => ["hilux", "cruzeiro", "10mil", "100dia"]).map(id => { const s = S(id); return `
      <article class="cfc" data-go="sorteio" data-id="${id}">
        <div class="im"><img src="${s.img}" alt=""><span class="rot">${s.rot}</span><span class="cnt-pill" data-cd="${id}" data-f="pill">--</span></div>
        <div class="bd"><h3>${s.nome}</h3><p>${s.sub}</p>
          <div class="barra"><i data-w="${s.vend}"></i></div><div class="barra-tx"><span><b>${s.vend}%</b> dos números já saíram</span></div>
          <span class="bt o s full">Participar · ${s.preco} créditos</span></div>
      </article>`; }).join("")}</div>
    <div class="dots" id="dots"><i class="on"></i><i></i><i></i><i></i></div>
  </section>

  <section class="globo" id="globo"><div class="fx">
    <p class="k1">Sorteio pela Loteria Federal</p>
    <h2>Gira, gira…<br><em>esse é o seu número?</em></h2>
    <div class="bolas">${"471903".split("").map((n, i) => `<span class="bola b${i % 3}" style="--i:${i}"><b>${n}</b></span>`).join("")}</div>
    <div class="fim"><p>Cada assinatura de R$ 14,99 te dá um número como esse no sorteio de <b>R$ 1 milhão</b>.</p><a class="bt o" data-go="assinar">Garantir meu número</a></div>
  </div></section>

  ${blocoAssinatura()}

  <section class="sec"><div class="sh"><h2>Quem já <em>ganhou</em></h2><a data-go="sorteios">Ver todos</a></div>
    <div class="wnw"><div class="wn-row">${wn(GANH.slice(0, 8))}${wn(GANH.slice(0, 8))}</div><div class="wn-row r2">${wn(GANH.slice(7))}${wn(GANH.slice(7))}</div></div>
  </section>

  <section class="sec"><div class="kick">Como funciona</div><h2 class="mega rv" style="font-size:32px">Simples <em>assim.</em></h2>
    <div class="passos" style="margin-top:10px">
      <div class="passo rv"><span class="nm">1</span><div><b>Assine por R$ 14,99</b><p>Leve 1.500 créditos e 1 número no sorteio de R$ 1 milhão.</p></div></div>
      <div class="passo rv" style="--d:1"><span class="nm">2</span><div><b>Use seus créditos</b><p>Mais números na Hilux, no Cruzeiro, nos R$ 10 mil e nos R$ 100 do dia. Ou jogue e troque no Shop.</p></div></div>
      <div class="passo rv" style="--d:2"><span class="nm">3</span><div><b>Confira ao vivo</b><p>Resultado pela Loteria Federal. O prêmio chega na sua casa ou no seu Pix.</p></div></div>
    </div>
  </section>

  
  ${rodape()}
</div>`;

function odo(t) { let k = 0; return t.split("").map(c => /\d/.test(c) ? `<span class="col" style="--k:${k++};--n:${c}"><span>${"01234567890123456789".split("").map(x => `<b>${x}</b>`).join("")}</span></span>` : `<span class="sep">${c}</span>`).join(""); }
function faiscas() { let h = ""; for (let i = 0; i < 18; i++) h += `<i style="left:${(i * 53) % 100}%;--t:${3 + (i % 5)}s;--dl:${(i * .37) % 4}s;--s:${2 + (i % 3)}px"></i>`; return h; }
function letras(t, o = 0) { return t.split("").map((c, i) => c === " " ? " " : `<b style="--i:${i + o}">${c}</b>`).join(""); }
function wn(a) { return a.map(([id, p, n, c]) => `<div class="wn"><img src="ganhadores/${id}.jpg" alt="" loading="lazy"><span class="t">${p}</span><div class="n"><b>${n}</b><small>${c}</small></div></div>`).join(""); }
function blocoAssinatura() {
  return `<section class="assin rv">${brilhos()}<small class="k1">Assinatura Trilha · vale para tudo no app</small>
    ${bilheteTV()}
    <p class="q">A cada R$ 14,99 você leva</p><div class="v">1.500 créditos</div>
    ${tiles()}
    <a class="pill o full" style="margin-top:16px" data-folha-ass>Assinar · R$ 14,99${seta()}</a>
    <p class="nt">Cancele quando quiser.</p></section>`;
}
const rodape = () => `<footer class="rod"><div class="fil"></div><img src="img/horizontal-gold.svg" alt="Trilha de Prêmios"><p><b>Trilha de Prêmios</b> · protótipo de apresentação. Sorteios com resultado pela Loteria Federal. Proibida a participação de menores de 18 anos. Imagens meramente ilustrativas.</p></footer>`;

T.sorteios = () => { const m = S("milhao"); return `${topo("Sorteios")}${urg()}<div class="sc">
  <section class="mil">${brilhos(7)}<div class="k1">Último sábado do mês · 20h</div>
    <div class="r">${gi("trofeu","big")}<div><b>R$ 1 milhão</b><small>em barras de ouro</small></div></div>
    ${cdBox("milhao")}<p class="q">${m.quando} · resultado pela Loteria Federal</p>
    <div class="bts"><a class="pill v" data-go="numeros"><span>Meus Números · <em>${totalNums()} números</em></span>${seta()}</a><a class="pill o" data-go="sorteio" data-id="milhao">Quero Ganhar!${seta()}</a></div>
  </section>
  <section class="sec"><div class="sh"><h2>Mais <em>sorteios</em></h2></div>${soList(["hilux", "cruzeiro", "10mil", "100dia"])}</section>
  
  ${provas("milhao")}${rodape()}</div>`; };

T.assinar = () => `${topo("Assinatura")}<div class="sc">
  <section class="rc">${brilhos()}<div class="k1">Assinatura Trilha · vale para tudo no app</div>
    <div class="am"><i class="am-n" style="--x:4%;--y:8%;--r:-18deg;--d:0s;--s:0.9"><svg viewBox="0 0 120 60" aria-hidden="true"><defs><linearGradient id="nt0" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfe8d2"/><stop offset=".55" stop-color="#6cc39a"/><stop offset="1" stop-color="#2f8f66"/></linearGradient></defs><rect x="1" y="1" width="118" height="58" rx="5" fill="url(#nt0)" stroke="#1f6e4d" stroke-width="1.5"/><rect x="7" y="7" width="106" height="46" rx="3" fill="none" stroke="#1f6e4d" stroke-opacity=".45" stroke-dasharray="2 2"/><circle cx="60" cy="30" r="14" fill="#e9f7ef" stroke="#1f6e4d" stroke-opacity=".5"/><text x="60" y="35" text-anchor="middle" font-family="Kumbh,sans-serif" font-weight="800" font-size="13" fill="#1f6e4d">R$</text><text x="14" y="22" font-family="Kumbh,sans-serif" font-weight="800" font-size="13" fill="#1f6e4d">100</text><text x="106" y="50" text-anchor="end" font-family="Kumbh,sans-serif" font-weight="800" font-size="13" fill="#1f6e4d">100</text></svg></i><i class="am-n" style="--x:70%;--y:4%;--r:14deg;--d:1.2s;--s:0.8"><svg viewBox="0 0 120 60" aria-hidden="true"><defs><linearGradient id="nt1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfe8d2"/><stop offset=".55" stop-color="#6cc39a"/><stop offset="1" stop-color="#2f8f66"/></linearGradient></defs><rect x="1" y="1" width="118" height="58" rx="5" fill="url(#nt1)" stroke="#1f6e4d" stroke-width="1.5"/><rect x="7" y="7" width="106" height="46" rx="3" fill="none" stroke="#1f6e4d" stroke-opacity=".45" stroke-dasharray="2 2"/><circle cx="60" cy="30" r="14" fill="#e9f7ef" stroke="#1f6e4d" stroke-opacity=".5"/><text x="60" y="35" text-anchor="middle" font-family="Kumbh,sans-serif" font-weight="800" font-size="13" fill="#1f6e4d">R$</text><text x="14" y="22" font-family="Kumbh,sans-serif" font-weight="800" font-size="13" fill="#1f6e4d">100</text><text x="106" y="50" text-anchor="end" font-family="Kumbh,sans-serif" font-weight="800" font-size="13" fill="#1f6e4d">100</text></svg></i><i class="am-n" style="--x:82%;--y:46%;--r:-10deg;--d:0.6s;--s:0.95"><svg viewBox="0 0 120 60" aria-hidden="true"><defs><linearGradient id="nt2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfe8d2"/><stop offset=".55" stop-color="#6cc39a"/><stop offset="1" stop-color="#2f8f66"/></linearGradient></defs><rect x="1" y="1" width="118" height="58" rx="5" fill="url(#nt2)" stroke="#1f6e4d" stroke-width="1.5"/><rect x="7" y="7" width="106" height="46" rx="3" fill="none" stroke="#1f6e4d" stroke-opacity=".45" stroke-dasharray="2 2"/><circle cx="60" cy="30" r="14" fill="#e9f7ef" stroke="#1f6e4d" stroke-opacity=".5"/><text x="60" y="35" text-anchor="middle" font-family="Kumbh,sans-serif" font-weight="800" font-size="13" fill="#1f6e4d">R$</text><text x="14" y="22" font-family="Kumbh,sans-serif" font-weight="800" font-size="13" fill="#1f6e4d">100</text><text x="106" y="50" text-anchor="end" font-family="Kumbh,sans-serif" font-weight="800" font-size="13" fill="#1f6e4d">100</text></svg></i><i class="am-n" style="--x:-4%;--y:58%;--r:12deg;--d:1.8s;--s:0.85"><svg viewBox="0 0 120 60" aria-hidden="true"><defs><linearGradient id="nt3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfe8d2"/><stop offset=".55" stop-color="#6cc39a"/><stop offset="1" stop-color="#2f8f66"/></linearGradient></defs><rect x="1" y="1" width="118" height="58" rx="5" fill="url(#nt3)" stroke="#1f6e4d" stroke-width="1.5"/><rect x="7" y="7" width="106" height="46" rx="3" fill="none" stroke="#1f6e4d" stroke-opacity=".45" stroke-dasharray="2 2"/><circle cx="60" cy="30" r="14" fill="#e9f7ef" stroke="#1f6e4d" stroke-opacity=".5"/><text x="60" y="35" text-anchor="middle" font-family="Kumbh,sans-serif" font-weight="800" font-size="13" fill="#1f6e4d">R$</text><text x="14" y="22" font-family="Kumbh,sans-serif" font-weight="800" font-size="13" fill="#1f6e4d">100</text><text x="106" y="50" text-anchor="end" font-family="Kumbh,sans-serif" font-weight="800" font-size="13" fill="#1f6e4d">100</text></svg></i><i class="am-n" style="--x:40%;--y:-6%;--r:6deg;--d:2.4s;--s:0.7"><svg viewBox="0 0 120 60" aria-hidden="true"><defs><linearGradient id="nt4" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfe8d2"/><stop offset=".55" stop-color="#6cc39a"/><stop offset="1" stop-color="#2f8f66"/></linearGradient></defs><rect x="1" y="1" width="118" height="58" rx="5" fill="url(#nt4)" stroke="#1f6e4d" stroke-width="1.5"/><rect x="7" y="7" width="106" height="46" rx="3" fill="none" stroke="#1f6e4d" stroke-opacity=".45" stroke-dasharray="2 2"/><circle cx="60" cy="30" r="14" fill="#e9f7ef" stroke="#1f6e4d" stroke-opacity=".5"/><text x="60" y="35" text-anchor="middle" font-family="Kumbh,sans-serif" font-weight="800" font-size="13" fill="#1f6e4d">R$</text><text x="14" y="22" font-family="Kumbh,sans-serif" font-weight="800" font-size="13" fill="#1f6e4d">100</text><text x="106" y="50" text-anchor="end" font-family="Kumbh,sans-serif" font-weight="800" font-size="13" fill="#1f6e4d">100</text></svg></i><i class="am-n" style="--x:58%;--y:74%;--r:-22deg;--d:0.9s;--s:0.75"><svg viewBox="0 0 120 60" aria-hidden="true"><defs><linearGradient id="nt5" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfe8d2"/><stop offset=".55" stop-color="#6cc39a"/><stop offset="1" stop-color="#2f8f66"/></linearGradient></defs><rect x="1" y="1" width="118" height="58" rx="5" fill="url(#nt5)" stroke="#1f6e4d" stroke-width="1.5"/><rect x="7" y="7" width="106" height="46" rx="3" fill="none" stroke="#1f6e4d" stroke-opacity=".45" stroke-dasharray="2 2"/><circle cx="60" cy="30" r="14" fill="#e9f7ef" stroke="#1f6e4d" stroke-opacity=".5"/><text x="60" y="35" text-anchor="middle" font-family="Kumbh,sans-serif" font-weight="800" font-size="13" fill="#1f6e4d">R$</text><text x="14" y="22" font-family="Kumbh,sans-serif" font-weight="800" font-size="13" fill="#1f6e4d">100</text><text x="106" y="50" text-anchor="end" font-family="Kumbh,sans-serif" font-weight="800" font-size="13" fill="#1f6e4d">100</text></svg></i><div class="am-tx"><small>Concorra a</small><b><span>R$</span>1 milhão</b><em>em barras de ouro</em></div><svg class="am-barra" viewBox="0 0 220 130" aria-hidden="true"><defs>
<linearGradient id="bTop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF4C2"/><stop offset=".45" stop-color="#FFD866"/><stop offset="1" stop-color="#E9A520"/></linearGradient>
<linearGradient id="bFr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7C04A"/><stop offset=".5" stop-color="#D98A12"/><stop offset="1" stop-color="#9A5A06"/></linearGradient>
<linearGradient id="bLd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B56E0B"/><stop offset="1" stop-color="#7A4405"/></linearGradient>
<linearGradient id="bBr" x1="0" y1="0" x2="1" y2="0"><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/></linearGradient>
<clipPath id="bClip"><path d="M46 30 L174 30 L200 92 L20 92 Z"/></clipPath></defs>
<ellipse cx="110" cy="118" rx="98" ry="9" fill="#000" opacity=".35"/>
<path d="M20 92 L200 92 L194 112 L26 112 Z" fill="url(#bFr)"/>
<path d="M200 92 L174 30 L178 30 L206 92 L194 112 Z" fill="url(#bLd)" opacity=".9"/>
<path d="M46 30 L174 30 L200 92 L20 92 Z" fill="url(#bTop)" stroke="#C9871A" stroke-width="1.2"/>
<path d="M62 40 L158 40 L178 82 L42 82 Z" fill="none" stroke="#B9770E" stroke-opacity=".55" stroke-width="1.3"/>
<text x="110" y="58" text-anchor="middle" font-family="Kumbh,sans-serif" font-weight="800" font-size="13" fill="#8A5205" letter-spacing="2">OURO 999,9</text>
<text x="110" y="74" text-anchor="middle" font-family="Kumbh,sans-serif" font-weight="700" font-size="10" fill="#8A5205" letter-spacing="3">1 KG · TRILHA</text>
<g clip-path="url(#bClip)"><rect class="am-brilho" x="-80" y="20" width="80" height="80" fill="url(#bBr)"/></g></svg><span class="am-sel">Sorteio · 26/12 às 20h</span></div>
    <p>A cada R$ 14,99 você leva</p><h3>1.500 créditos</h3>
    ${tiles()}
  </section>
  <div class="assbt rv"><a class="pill o full" data-folha-ass><span>Quero assinar · R$ 14,99</span>${seta()}</a>
    <p>Escolha quantas assinaturas quiser e veja na hora o que você leva.</p></div>
  <section class="sec"><div class="sh"><h2>Sorteios</h2><span class="cred">${token()}Seus créditos: <span data-cred>${fmt(ST.cred)}</span></span></div>
    <div class="usar">Use seus créditos para concorrer</div>${soList(["hilux", "cruzeiro", "10mil", "100dia"])}
  </section>
  
  <div class="vazio-sh"></div></div>`;

T.sorteio = p => {
  const s = S(p.id);
  if (s.so) { const n = ST.nums.milhao.length; return `${topo(s.nome)}<div class="sc mlh" style="padding-bottom:150px">
    <section class="palco mlhero" id="bh">
      <div class="bg"><video src="video/ouro-lento.mp4" poster="video/ouro-poster.jpg" autoplay muted loop playsinline preload="auto" aria-hidden="true"></video></div><canvas class="luzcv" data-luz="palco"></canvas>
      <span class="ao"><i></i>Sorteio do mês · ${s.quando}</span>
      <p class="pre">Você pode levar</p>
      <div class="odo" aria-label="R$ 1.000.000"><span class="rs">R$</span>${odo("1.000.000")}</div>
      <p class="pos">em barras de ouro</p>
      <div class="relo"><div class="tt"><span>Faltam para o sorteio</span><b>Sáb 26/12 · 20h</b></div><div class="cdd" data-cd="milhao" data-f="cdd"><div><b>00</b><small>dias</small></div><div><b>00</b><small>horas</small></div><div><b>00</b><small>min</small></div><div><b>00</b><small>seg</small></div></div></div>
      <div class="seus"><span class="tok2">${G.bilhete}</span><div><b data-conta="${n}">${n}</b><small>${n > 1 ? "números seus já estão concorrendo" : "número seu já está concorrendo"}</small></div></div>
    </section>

    <div class="kin" aria-hidden="true"><div data-kin="1"><span>R$ 1 MILHÃO · BARRAS DE OURO · 26/12 · LOTERIA FEDERAL · </span><span>R$ 1 MILHÃO · BARRAS DE OURO · 26/12 · LOTERIA FEDERAL · </span></div></div>

    <section class="sec"><div class="kick">Como entrar no sorteio</div><h2 class="mega">3 passos e <em>pronto.</em></h2>
      <div class="pilha">
        <div class="pc" style="--i:0"><span class="nm">1</span><div><b>Assine por R$ 14,99</b><p>Pague no Pix em segundos</p></div><span class="pi">${G.bilhete}</span></div>
        <div class="pc" style="--i:1"><span class="nm">2</span><div><b>Receba seus números</b><p>1 no milhão + 2 na Hilux, na hora</p></div><span class="pi">${G.numeros}</span></div>
        <div class="pc" style="--i:2"><span class="nm">3</span><div><b>Confira dia 26/12</b><p>Resultado pela Loteria Federal</p></div><span class="pi">${G.trofeu}</span></div>
      </div>
    </section>


    <section class="sec"><div class="sh"><h2>Seus números <em>no milhão</em></h2><span class="cnt">${n}</span></div>
      <div class="mtk">${ST.nums.milhao.map((x, k) => `<span class="mt" style="--k:${k}"><small>Nº</small>${fmt(x)}</span>`).join("")}<a class="mt add" data-folha-ass><small>+</small>Novo número</a></div>
    </section>

    <section class="sec"><div class="conf">
      <div>${G.trofeu}<b>Loteria Federal</b><small>resultado oficial</small></div>
      <div>${G.ok}<b>Prêmio entregue</b><small>em barras ou no Pix</small></div>
      <div>${G.estrela}<b>Pix seguro</b><small>cancele quando quiser</small></div>
    </div></section>

    ${provas("milhao")}

    <section class="sec faq"><div class="sh"><h2>Dúvidas <em>rápidas</em></h2></div>
      <details><summary>Como recebo o prêmio?</summary><p>Você escolhe: as barras de ouro entregues com segurança ou o valor em dinheiro no seu Pix.</p></details>
      <details><summary>Quantos números posso ter?</summary><p>Um número por assinatura. Quanto mais assinaturas, mais números no sorteio.</p></details>
      <details><summary>Os créditos expiram?</summary><p>Não. Os 1.500 créditos ficam na sua conta para usar no Shop, nos jogos e nos outros sorteios.</p></details>
    </section>
    </div><div class="fixa"><a class="pill o full" data-folha-ass><span>Quero mais números</span>${seta()}</a></div>`; }
  const op = [1, 3, 5, 10];
  return `${topo(s.nome)}<div class="sc" style="padding-bottom:160px">
    <div class="ckh"><img src="${s.img}" alt=""><div class="ckt"><span class="rot">${s.rot}</span><h2>${s.nome}</h2><p>${s.sub} · ${s.quando}</p></div></div>
    <div class="ck">${cdBox(s.id)}
      <div class="barra" style="background:var(--linha)"><i data-w="${s.vend}"></i></div><div class="barra-tx" style="color:var(--cinza)"><span><b style="color:var(--noite)">${s.vend}%</b> dos números já saíram</span><span>corre que tá acabando</span></div>
      <h3 style="margin-top:20px;font:800 18px Kumbh">Quantos números você quer?</h3>
      <div class="qq">${op.map((q, i) => `<button data-n="${q}" class="${i === 1 ? "on" : ""}">${i === 2 ? "<em>mais chance</em>" : ""}${q}<small>${fmt(q * s.preco)} cr</small></button>`).join("")}</div>
      <div class="resumo"><div><span>Seus créditos</span><b data-cred>${fmt(ST.cred)}</b></div><div><span>Custo</span><b data-custo>${fmt(3 * s.preco)}</b></div><div><span>Depois</span><b data-dep style="${ST.cred < 3 * s.preco ? "color:var(--lar2)" : ""}">${ST.cred < 3 * s.preco ? "faltam " + fmt(3 * s.preco - ST.cred) : fmt(ST.cred - 3 * s.preco)}</b></div></div>
    </div>
    <section class="sec lojasec"><div class="sh"><h2>Compre e <em>ganhe créditos</em></h2></div><p class="lsub">Compre nas lojas parceiras, receba <b>30% de volta</b> em créditos e pegue mais números neste sorteio.</p>${lojaParc()}</section>
    ${provas(s.id)}</div>
    <div class="fixa"><a class="pill o full" data-pegar="${s.id}"><span><span data-pv>${ST.cred < 3 * s.preco ? "Ganhar créditos e pegar" : "Pegar"}</span> <span data-qn2>3</span> números</span>${seta()}</a></div>`;
};

T.parcSorteio = p => { const [id, n] = PARC.find(x => x[0] === p.id); return `${topo(n)}<div class="sc" style="padding-bottom:150px">
  <div class="ckh" style="aspect-ratio:2/1"><img src="img/parc/banner-${id}.webp" alt=""></div>
  <div class="ck"><h2>${n}</h2><p class="sub">Sorteio parceiro · 250 créditos por número</p>
  <div class="resumo"><div><span>Seus créditos</span><b data-cred>${fmt(ST.cred)}</b></div><div><span>1 número</span><b>250 créditos</b></div></div></div></div>
  <div class="fixa"><a class="pill o full" data-pegarp="${id}">Pegar 1 número · 250 créditos${seta()}</a></div>`; };

T.ok = p => `${topo("Tudo certo")}<div class="sc"><div class="ok-top"><span class="okic">${G[p.ic || "trofeu"]}</span><h2>${p.t}</h2><p>${p.d}</p></div>
  ${p.nums ? `<div class="bils" style="padding:18px 16px 0">${p.nums.map(n => `<div class="bil">${G.estrela}<span><small>${p.s}</small><b>${n}</b></span></div>`).join("")}</div>` : ""}
  <div style="padding:22px 16px;display:grid;gap:12px"><a class="pill o" data-go="numeros">Ver meus números${seta()}</a><a class="pill w" data-home>Voltar ao início${seta()}</a></div></div>`;

T.numeros = () => `${topo("Meus Números")}<div class="sc">
  <section class="sec" style="padding-top:18px">${SORTEIOS.map((s, i) => `<div class="mn ${i === 0 ? "open" : ""} ${s.so ? "mlx" : ""}">${s.so ? `<span class="mlx-luz" aria-hidden="true"></span>` : ""}<button data-acc class="mnb"><span class="ban"><img src="${s.img}" alt="" loading="lazy"><span class="sh"></span>${s.so ? `<em class="mlx-tag">${G.trofeu}Prêmio principal</em>` : `<em class="rot">${s.rot || ""}</em>`}<span class="ct">${ST.nums[s.id].length} ${ST.nums[s.id].length === 1 ? "número" : "números"}</span><span class="bt"><b>${s.nome}</b><small>${s.quando}</small></span></span><span class="mncd"><i>Faltam</i><span class="mcdd" data-cd="${s.id}">${["dias", "horas", "min", "seg"].map(u => `<span><b>00</b><small>${u}</small></span>`).join("")}</span><span class="cv">${I.chev}</span></span></button>
    <div class="body"><div>${ST.nums[s.id].length ? `<div class="bils">${ST.nums[s.id].slice(0, 12).map(n => `<div class="bil ${s.so ? "ouro" : ""}">${G.estrela}<span><small>${s.nome}</small><b>${n}</b></span></div>`).join("")}</div>${ST.nums[s.id].length > 12 ? `<p class="vazio">+ ${ST.nums[s.id].length - 12} ${ST.nums[s.id].length - 12 > 1 ? "números" : "número"}</p>` : ""}` : `<p class="vazio">Você ainda não tem números aqui.</p>`}
    <div class="mnbt"><a class="pill o full" ${s.so ? "data-folha-ass" : `data-go="sorteio" data-id="${s.id}"`}>${s.so ? "Assinar e ganhar +1 número" : "Pegar mais números"}${seta()}</a></div><div class="mnprov">${provas(s.id)}</div></div></div></div>`).join("")}</section>
  <div class="vazio-sh"></div></div>`;

T.shop = () => { const cats = ["Tudo", "Casa", "Eletrônicos", "Mercado", "Viagem", "Pet"]; return `${topo("Shop")}<div class="sc">
  <div class="shopban">${gi("sacola","big w")}<div><b>Troque seus créditos por prêmios</b><small>Entrega grátis na sua casa</small></div></div>
  <section class="sec" style="padding-top:16px"><div class="chips" data-chips>${cats.map((c, i) => `<button class="${i ? "" : "on"}" data-cat="${c}">${c}<i>${i ? SHOP.filter(x => x[4] === c).length : SHOP.length}</i></button>`).join("")}</div>
  <div data-grid>${cats.slice(1).map(cat => { const itens = SHOP.map((x, i) => [x, i]).filter(([x]) => x[4] === cat); return `<div class="shcat" data-cat="${cat}"><div class="shh"><h3>${cat}</h3><small>${itens.length} ${itens.length > 1 ? "itens" : "item"}</small></div><div class="grid2">${itens.map(([[img, n, m, pr], i]) => `<a class="pr rv" style="--d:${i % 2}" data-cat="${cat}" data-prod="${i}"><div class="im"><img src="${img === "dinheiro-100" ? "img/notas2.webp" : "img/shop/" + img + ".webp"}" alt=""></div><div class="tx"><small class="mr">${m}</small><b class="nm">${n}</b><div class="pz"><strong>${token()}${fmt(pr)}</strong></div><span class="bt o s">Trocar</span></div></a>`).join("")}</div></div>`; }).join("")}</div></section>
  <div class="vazio-sh"></div></div>`; };

T.jogos = () => `${topo("Jogos")}<div class="sc">
  <a class="desafio" data-go="social"><span class="dsf-av"><span style="--c:#f26a12">C</span><span style="--c:#2a52b8">J</span><span style="--c:#8a5cf6">R</span></span><div><b>Desafie seus amigos</b><small>3 amigos online agora · jogue 1 contra 1</small></div><span class="dsf-bt">Chamar</span></a>
  <a class="desafio mis" data-go="missoes"><img src="trilha/bau-fechado.svg" alt=""><div><b>Missões que dão XP</b><small>Marque 3 gols no Chute a Gol · +30 XP</small></div><span class="dsf-bt">Ver</span></a>
  <div class="jdest"><img src="img/jogos/raspadinha.webp" alt=""><div class="tx"><b>Raspadinha premiada</b><small>Raspe e veja na hora se ganhou</small><a class="pill o s" data-jogo="Raspadinha">Jogar · 50 cr${seta()}</a></div></div>
  <section class="sec"><div class="sh"><h2>Todos os <em>jogos</em></h2></div><div class="grid2">${JOGOS.slice(1).map(([img, n, d, c], i) => `<a class="jg rv" style="--d:${i % 2}" data-jogo="${n}"><img src="img/jogos/${img}.webp" alt=""><span class="t">${c} créditos</span><div class="n"><b>${n}</b><small>${d}</small><br><span>Jogar</span></div></a>`).join("")}</div></section>
  <div class="vazio-sh"></div></div>`;

const lojaParc = () => `<div class="chips logos"><button class="on" data-loja="">Todas</button>${LOJAS.map(l => `<button data-loja="${l.id}" aria-label="${l.nome}" style="--lbg:${l.lbg}">${l.semLogo ? `<b>cobasi</b>` : `<img src="lojas/${l.id}-logo.png" alt="${l.nome}">`}</button>`).join("")}</div>
  ${LOJAS.map(l => `<div class="lj rv" id="lj-${l.id}"><div class="hd2"><span class="lg" style="--lbg:${l.lbg}">${l.semLogo ? `<b style="color:#fff;font:800 13px Kumbh">cobasi</b>` : `<img src="lojas/${l.id}-logo.png" alt="${l.nome}">`}</span><div><b>${l.nome}</b><small>${l.desc}</small></div><span class="vl">30% de volta</span></div>
    <div class="hs auto" data-drag data-auto>${l.it.map(([n, por, de], k) => { const ext = Array.isArray(l.ext) ? l.ext[k] : l.ext; const cr = Math.round(100 * por * 0.3); return `<a class="it" data-loja-it="${l.id}:${k}"><div class="im ${l.ct ? "ct" : ""}"><img src="lojas/${l.id}-p${k}.${ext}" alt="" loading="lazy"><i>-${Math.round(100 - por / de * 100)}%</i></div><div class="tx"><b class="nm">${n}</b><s>${brl(de)}</s><span class="por">${brl(por)}</span><span class="cr">Ganhe<b>${fmt(cr)} créditos</b></span><span class="ir">Ver na loja</span></div></a>`; }).join("")}</div></div>`).join("")}`;

T.parceiros = (p = {}) => `${topo("Parceiros")}<div class="sc">${p.falta ? `<div class="faltacr">${gi("sacola","big")}<div><b>Faltam ${fmt(p.falta)} créditos</b><small>Compre em qualquer loja abaixo e receba <em>30% de volta</em> em créditos para pegar seus números${p.s ? " em " + S(p.s).nome : ""}.</small></div></div>` : ""}
  <section class="sec" style="padding-top:16px">${lojaParc()}
  </section><div class="vazio-sh"></div></div>`;

/* ---------- navegação ---------- */
const NAV = [["home", "Início", I.casa], ["ranking", "Ranking", I.ranking], ["assinar", "", ""], ["shop", "Shop", I.sacola], ["social", "Social", I.social]];
function navHTML(atual) {
  return NAV.map(([id, n, ic]) => id === "assinar"
    ? `<a class="mid" data-go="assinar" aria-label="Assinar"><span>${token("nv")}</span></a>`
    : `<a data-go="${id}" class="${atual === id ? "on" : ""}">${ic}${n}</a>`).join("");
}
let atual = null;
function abrir(nome, p = {}, modo = "in") {
  const box = $("#telas");
  const velha = box.firstElementChild;
  const nova = document.createElement("div");
  nova.className = "tela " + (modo === "none" ? "" : modo);
  nova.innerHTML = T[nome](p);
  box.appendChild(nova);
  if (velha) { velha.classList.add("out"); setTimeout(() => velha.remove(), 360); }
  atual = { nome, p };
  const raiz = NAV.find(n => n[0] === nome) ? nome : (ST.pilha[0]?.nome || "home");
  $("#nav").innerHTML = navHTML(raiz);
  $("#nav").style.display = ["sorteio", "parcSorteio", "conversa", "chatg", "jogo"].includes(nome) ? "none" : "";
  ligar(nova);
  window.TRILHA && TRILHA.depois(nome, nova);
}
function ir(nome, p = {}) {
  if (NAV.find(n => n[0] === nome)) { ST.pilha = []; }
  else ST.pilha.push(atual);
  abrir(nome, p, "in");
}
function voltar() { const a = ST.pilha.pop() || { nome: "home", p: {} }; abrir(a.nome, a.p, "back"); }

/* ---------- comportamento por tela ---------- */
let sc = null, alvoY = 0, rodando = false;
function ligar(tela) {
  sc = $(".sc", tela); alvoY = 0;
  const vh = sc.clientHeight; tela.style.setProperty("--vh", vh + "px");
  // revelar com a rolagem
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("on"); if (e.target.matches(".barra i")) e.target.style.width = e.target.dataset.w + "%"; io.unobserve(e.target); } }), { root: sc, threshold: .18 });
  $$(".rv,.desfoca,.mega,.barra i", tela).forEach(el => io.observe(el));
  const bh = $("#bh", tela); if (bh) requestAnimationFrame(() => setTimeout(() => bh.classList.add("on"), 60));
  // arrastar carrosséis
  autoRolar(tela);
  $$(".palco video", tela).forEach(v => { v.playbackRate = .75; v.addEventListener("play", () => v.playbackRate = .75); });
  if (window.rolagemPremium) requestAnimationFrame(() => rolagemPremium(tela));
  $$("[data-drag]", tela).forEach(arrasto);
  if (window.acenderLuzes) requestAnimationFrame(() => acenderLuzes(tela));
  const cf = $("#cf", tela);
  if (cf) {
    const n = 4; let auto;
    const passo = () => { const c = $$(".cfc", cf); return c[1].offsetLeft - c[0].offsetLeft; };
    const meio = () => { cf.style.scrollSnapType = "none"; cf.scrollLeft += 0; };
    requestAnimationFrame(() => { cf.scrollLeft = passo() * n; centro(cf); });
    let fim;
    cf.addEventListener("scroll", () => {
      centro(cf);
      clearTimeout(fim);
      fim = setTimeout(() => { // ao parar, volta para o bloco do meio sem mudar o cartão visível
        const w = passo(), bloco = w * n;
        if (cf.scrollLeft < bloco * .5 || cf.scrollLeft > bloco * 1.5) {
          const snap = cf.style.scrollSnapType; cf.style.scrollSnapType = "none"; cf.style.scrollBehavior = "auto";
          cf.scrollLeft += cf.scrollLeft < bloco * .5 ? bloco : -bloco;
          requestAnimationFrame(() => { cf.style.scrollSnapType = snap; centro(cf); });
        }
      }, 140);
    }, { passive: true });
    const tocar = () => { clearInterval(auto); auto = setInterval(() => { if (!document.body.contains(cf)) return clearInterval(auto); cf.scrollBy({ left: passo(), behavior: "smooth" }); }, 3800); };
    tocar();
    cf.addEventListener("pointerdown", () => clearInterval(auto));
    cf.addEventListener("pointerup", () => setTimeout(tocar, 4000));
    cf.addEventListener("wheel", e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { clearInterval(auto); setTimeout(tocar, 4000); } }, { passive: true });
  }

  let pq = false; sc.addEventListener("scroll", () => { if (!pq) { pq = true; requestAnimationFrame(() => { pq = false; efeitos(); }); } }, { passive: true });
  efeitos(); tick();
  // bilhetes holográficos
  $$(".bil", tela).forEach(b => b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width; const y = (e.clientY - r.top) / r.height; b.style.setProperty("--hx", x * 100 + "%"); b.style.transform = `perspective(500px) rotateY(${(x - .5) * 14}deg) rotateX(${(.5 - y) * 14}deg)`; }));
  $$(".bil", tela).forEach(b => b.addEventListener("pointerleave", () => b.style.transform = ""));
  // quantidade da compra de números
  const qq = $(".qq", tela);
  if (qq) qq.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; $$("button", qq).forEach(x => x.classList.toggle("on", x === b)); const s = S(atual.p.id); const n = +b.dataset.n; $("[data-custo]", tela).textContent = fmt(n * s.preco); $("[data-dep]", tela).textContent = fmt(ST.cred - n * s.preco); $("[data-qn2]", tela).textContent = n; $("[data-pv]", tela).textContent = ST.cred - n * s.preco < 0 ? "Ganhar créditos e pegar" : "Pegar"; const dp = $("[data-dep]", tela); const r = ST.cred - n * s.preco; dp.textContent = r < 0 ? "faltam " + fmt(-r) : fmt(r); dp.style.color = r < 0 ? "var(--lar2)" : ""; });
}
function suave() {
  const d = alvoY - sc.scrollTop;
  if (Math.abs(d) < .5) { sc.scrollTop = alvoY; rodando = false; return; }
  sc.scrollTop += d * .14; requestAnimationFrame(suave);
}
function efeitos() {
  if (!sc) return;
  const y = sc.scrollTop, h = sc.clientHeight;
  const bh = $("#bh", sc); if (bh) bh.style.setProperty("--p", Math.min(1, y / bh.offsetHeight).toFixed(3));
  const g = $("#globo", sc);
  if (g) { const top = g.offsetTop - y; const q = Math.min(1, Math.max(0, -top / (g.offsetHeight - h))); g.style.setProperty("--q", q.toFixed(3)); g.classList.toggle("fim-on", q > .82);
    $$(".bola", g).forEach((b, i) => { const qi = Math.min(1, Math.max(0, (q - .12 - i * .09) / .3)); const e = 1 - Math.pow(1 - qi, 3); const ang = i * 1.047 + q * 9; const r = 70; const x0 = Math.cos(ang) * r, y0 = Math.sin(ang) * r * .8; const x1 = (i - 2.5) * 50, y1 = 0; b.style.transform = `translate(${x0 + (x1 - x0) * e}px,${y0 + (y1 - y0) * e}px) rotate(${(1 - e) * 540}deg) scale(${.8 + e * .2})`; b.classList.toggle("ok", qi >= 1); }); }
}
function centro(cf) {
  const c = cf.scrollLeft + cf.clientWidth / 2; let melhor = 0, md = 1e9;
  $$(".cfc", cf).forEach((el, i) => { const m = el.offsetLeft + el.offsetWidth / 2; const d = Math.abs(m - c); const k = Math.min(1, d / el.offsetWidth); el.style.setProperty("--k", k.toFixed(3)); if (d < md) { md = d; melhor = i; } });
  $$("#dots i").forEach((d, i) => d.classList.toggle("on", i === melhor % 4));
}
function arrasto(el) {
  let x0, s0, mov = false, down = false;
  el.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; down = true; mov = false; x0 = e.clientX; s0 = el.scrollLeft; });
  window.addEventListener("pointermove", e => { if (!down) return; const dx = e.clientX - x0; if (Math.abs(dx) > 5) { mov = true; el.classList.add("drag"); } el.scrollLeft = s0 - dx; });
  window.addEventListener("pointerup", () => { if (!down) return; down = false; setTimeout(() => el.classList.remove("drag"), 0); });
  el.addEventListener("click", e => { if (mov) { e.preventDefault(); e.stopPropagation(); mov = false; } }, true);
}

/* ---------- contagem regressiva ---------- */
const z = n => String(n).padStart(2, "0");
function tick() {
  $$("[data-cd]").forEach(el => {
    const s = S(el.dataset.cd); if (!s) return;
    let ms = Math.max(0, s.alvo() - agora()); const d = Math.floor(ms / 864e5); ms -= d * 864e5; const h = Math.floor(ms / 36e5); ms -= h * 36e5; const m = Math.floor(ms / 6e4); const se = Math.floor((ms - m * 6e4) / 1e3);
    if (el.dataset.f === "pill") { el.textContent = (d ? d + "d " : "") + z(h) + ":" + z(m) + ":" + z(se); return; }
    const v = [d, h, m, se].map(z); $$("b", el).forEach((b, i) => { if (b.textContent !== v[i]) { b.textContent = v[i]; b.classList.remove("flip"); void b.offsetWidth; b.classList.add("flip"); } });
  });
}
setInterval(tick, 1000);

/* ---------- cliques ---------- */
document.addEventListener("click", e => {
  const bt = e.target.closest(".pill,.bt,.b4"); if (bt) ripple(bt, e);
  const t = e.target;
  const go = t.closest("[data-go]");
  if (t.closest("[data-back]")) return voltar();
  if (t.closest("[data-home]")) { ST.pilha = []; return abrir("home", {}, "back"); }
  if (t.closest("[data-acc]")) return t.closest(".mn").classList.toggle("open");
  if (t.closest(".hd .ib")) return folhaAvisos();
  if (t.closest("[data-lidos]")) { avisosLidos = true; semPonto(); return folhaAvisos(); }
  const av = t.closest("[data-aviso]"); if (av) { const a = AVISOS[+av.dataset.aviso]; fechaFolha(); avisosLidos = true; semPonto(); return abrir(a.go, a.id ? { id: a.id } : {}); }
  if (t.closest("[data-folha-ass]")) return folhaAss();
  const pk = t.closest("[data-pk]"); if (pk) { ST.qtAss = +pk.dataset.pk; return attFolha(); }
  const sq = t.closest("[data-sq]"); if (sq) { ST.qtAss = Math.max(1, Math.min(20, ST.qtAss + +sq.dataset.sq)); return attFolha(); }
  const q = t.closest("[data-q]"); if (q) { ST.qtAss = Math.max(1, Math.min(10, ST.qtAss + +q.dataset.q)); const tl = q.closest(".tela"); $("[data-qv]", tl).textContent = ST.qtAss + "×"; const q2 = $("[data-qv2]", tl); if (q2) q2.textContent = ST.qtAss + "×"; const md = $("[data-med]", tl); if (md) md.style.setProperty("--m", ST.qtAss / 10); $("[data-qp]", tl).textContent = brl(14.99 * ST.qtAss); $("[data-qc]", tl).textContent = fmt(1500 * ST.qtAss) + " créditos"; $("[data-qn]", tl).textContent = ST.qtAss + (ST.qtAss > 1 ? " números" : " número") + " no milhão"; return; }
  if (t.closest("[data-assinar]")) { fechaFolha(); const n = ST.qtAss; ST.cred += 1500 * n; const novos = gerar(n, Date.now() % 997); ST.nums.milhao.push(...novos); if (ST.nums.hilux) ST.nums.hilux.push(...gerar(2 * n, (Date.now() + 7) % 991)); ST.qtAss = 1; confete(); return ir("ok", { t: "Assinatura feita!", d: `Você ganhou ${fmt(1500 * n)} créditos, ${n} ${n > 1 ? "números" : "número"} no sorteio de R$ 1 milhão e ${2 * n} números na Hilux.`, nums: novos, s: "R$ 1 milhão", ic: "bilhete" }); }
  const pg = t.closest("[data-pegar]"); if (pg) { const s = S(pg.dataset.pegar); const n = +($(".qq button.on")?.dataset.n || 3); const custo = n * s.preco; if (custo > ST.cred) { aviso(`Faltam ${fmt(custo - ST.cred)} créditos · compre nos parceiros e ganhe 30% de volta`); return ir("parceiros", { falta: custo - ST.cred, s: s.id }); } ST.cred -= custo; const novos = gerar(n, Date.now() % 991); ST.nums[s.id].push(...novos); confete(); return ir("ok", { t: "Números garantidos!", d: `Você está concorrendo a ${s.nome}. Boa sorte!`, nums: novos, s: s.nome }); }
  const pp = t.closest("[data-pegarp]"); if (pp) { if (ST.cred < 250) { aviso(`Faltam ${fmt(250 - ST.cred)} créditos · compre nos parceiros e ganhe 30% de volta`); return ir("parceiros", { falta: 250 - ST.cred }); } ST.cred -= 250; confete(); return ir("ok", { t: "Número garantido!", d: "Você já está no sorteio do parceiro.", nums: gerar(1, Date.now() % 983), s: "Parceiro" }); }
  const jg = t.closest("[data-jogo]"); if (jg) { fechaFolha(); return ir("jogo", { id: jg.dataset.jogo }); }
  const pr = t.closest("[data-prod]"); if (pr) return folha(SHOP[+pr.dataset.prod]);
  const li = t.closest("[data-loja-it]"); if (li) { const [lid, k] = li.dataset.lojaIt.split(":"); return folhaLoja(LOJAS.find(l => l.id === lid), +k); }
  const ch = t.closest("[data-chips] button"); if (ch) { $$("button", ch.parentNode).forEach(b => b.classList.toggle("on", b === ch)); const c = ch.dataset.cat; $$("[data-grid] .shcat").forEach(p => p.style.display = c === "Tudo" || p.dataset.cat === c ? "" : "none"); return; }
  const lj = t.closest("[data-loja]"); if (lj) { $$("button", lj.parentNode).forEach(b => b.classList.toggle("on", b === lj)); $$(".lj", lj.closest("section")).forEach(x => x.style.display = !lj.dataset.loja || x.id === "lj-" + lj.dataset.loja ? "" : "none"); return; }
  if (t.closest("#sheetbg") || t.closest("[data-fecha]")) return fechaFolha();
  if (go) { e.preventDefault(); const nome = go.dataset.go; if (atual && atual.nome === nome && !go.dataset.id) { sc && sc.scrollTo({ top: 0, behavior: "smooth" }); return; } return ir(nome, { id: go.dataset.id }); }
});
function ripple(el, e) { const r = el.getBoundingClientRect(); const s = Math.max(r.width, r.height); const c = document.createElement("span"); c.className = "ripple"; c.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`; el.appendChild(c); setTimeout(() => c.remove(), 650); }
function aviso(t) { const a = $("#aviso"); a.textContent = t; a.classList.add("on"); clearTimeout(a._t); a._t = setTimeout(() => a.classList.remove("on"), 2200); }

/* ---------- folhas (detalhe de produto) ---------- */
function folha([img, n, m, pr]) {
  const ok = ST.cred >= pr;
  $("#sheet").innerHTML = `<div class="grab"></div><div class="pim"><img src="img/shop/${img}.webp" alt=""></div><h3>${n}</h3><p>${m} · troque por <b>${fmt(pr)} créditos</b>. Você tem ${fmt(ST.cred)}.</p>
    <a class="pill ${ok ? "o" : "a"} full" style="margin-top:16px" data-fecha ${ok ? "" : 'data-go="assinar"'}>${ok ? "Trocar agora" : "Assinar e ganhar 1.500 créditos"}${seta()}</a>`;
  abreFolha();
}
function folhaLoja(l, k) {
  const [n, por, de] = l.it[k]; const ext = Array.isArray(l.ext) ? l.ext[k] : l.ext; const cr = Math.round(100 * por * .3);
  $("#sheet").innerHTML = `<div class="grab"></div><div class="pim"><img src="lojas/${l.id}-p${k}.${ext}" alt=""></div><h3>${n}</h3><p>${l.nome} · de <s>${brl(de)}</s> por <b>${brl(por)}</b>. Comprando na loja você ganha <b style="color:#00701a">${fmt(cr)} créditos</b> de volta no app.</p>
    <a class="pill o full" style="margin-top:16px" data-fecha>Ir para a loja ${l.nome}${seta()}</a>`;
  abreFolha();
}

/* ---------- notificações ---------- */
const AVISOS = [
  { img: "img/hilux.webp", t: "Hilux 0 km: últimos números", d: "87% dos números já saíram. Garanta os seus antes do sorteio de domingo.", h: "agora", go: "sorteio", id: "hilux", novo: 1 },
  { img: "img/notas2.webp", t: "Sorteio de R$ 100 às 20h", d: "Faltam poucos minutos. Você tem 10 números concorrendo.", h: "há 12 min", go: "sorteio", id: "100dia", novo: 1 },
  { foto: "ganhadores/" + GANH[2][0] + ".jpg", t: "Temos ganhador!", d: `${GANH[2][2]}, de ${GANH[2][3]}, levou R$ 10 mil no Pix.`, h: "há 1 h", go: "sorteios", novo: 1 },
  { img: "img/ouro.webp", t: "R$ 1 milhão em 8 dias", d: "Cada assinatura vale 1 número no milhão e 2 na Hilux.", h: "hoje, 9h", go: "sorteio", id: "milhao" },
  { tok: 1, t: "Você recebeu 1.500 créditos", d: "Sua assinatura foi renovada. Use na loja, nos jogos e nos sorteios.", h: "ontem", go: "shop" },
  { img: "img/bt-parceiros.webp", t: "30% de volta no Assaí", d: "Compre nas lojas parceiras e ganhe créditos para pegar mais números.", h: "ontem", go: "parceiros" },
];
let avisosLidos = false;
function semPonto() { $$(".hd .ib i").forEach(i => i.parentNode.removeChild(i)); }
function folhaAvisos() {
  const n = avisosLidos ? 0 : AVISOS.filter(a => a.novo).length;
  $("#sheet").innerHTML = `<div class="grab"></div><div class="av2">
    <div class="avh"><h3>Notificações</h3>${n ? `<button data-lidos>Marcar como lidas</button>` : `<span class="ok2">${G.ok} Tudo lido</span>`}</div>
    <div class="avl">${AVISOS.map((a, k) => `<a class="avi ${a.novo && !avisosLidos ? "novo" : ""}" style="--k:${k}" data-aviso="${k}">
      <span class="avf">${a.tok ? token() : `<img src="${a.foto || a.img}" alt="">`}</span>
      <div><b>${a.t}</b><p>${a.d}</p><small>${a.h}</small></div></a>`).join("")}</div></div>`;
  abreFolha();
}

/* ---------- janela de compra da assinatura ---------- */
const PACOTES = [1, 3, 5, 10];
function folhaAss() {
  $("#sheet").innerHTML = `<div class="grab"></div><div class="fa">
    <h3>Quantas assinaturas?</h3><p class="fs">Cada assinatura de <b>R$ 14,99</b> vale <b>1 número</b> no milhão, <b>2 números</b> na Hilux e <b>1.500 créditos</b>.</p>
    <div class="cart"><div class="ct"><span>Você leva</span><em data-cq></em></div>
      <div class="ci"><img src="img/ouro.webp" alt=""><div><b>Números no milhão</b><small>R$ 1 milhão em barras de ouro</small></div><strong data-cv="mil"></strong></div>
      <div class="ci"><img src="img/hilux.webp" alt=""><div><b>Números na Hilux</b><small>Hilux 0 km cabine dupla</small></div><strong data-cv="hx"></strong></div>
      <div class="ci"><span class="tk2">${token()}</span><div><b>Créditos</b><small>Loja, jogos e outros sorteios</small></div><strong data-cv="cr"></strong></div>
    </div>
    <div class="pks">${PACOTES.map(q => `<button data-pk="${q}">${q === 3 ? "<em>mais escolhido</em>" : ""}<b>${q}×</b><strong>${brl(14.99 * q)}</strong></button>`).join("")}</div>
    <div class="fq"><span>Ou escolha</span><div class="st2"><button data-sq="-1" aria-label="Menos">−</button><b data-fv></b><button data-sq="1" aria-label="Mais">+</button></div></div>
    
    <a class="pill o full" data-assinar><span>Pagar <span data-fp></span> no Pix</span>${seta()}</a>
    <p class="fsg">${G.ok} Pagamento seguro · cancele quando quiser</p></div>`;
  attFolha(); abreFolha();
}
function attFolha() {
  const q = ST.qtAss, f = $("#sheet");
  $$("[data-pk]", f).forEach(b => b.classList.toggle("on", +b.dataset.pk === q));
  $("[data-fv]", f).textContent = q + "×";
  $("[data-cq]", f).textContent = q + (q > 1 ? " assinaturas" : " assinatura");
  const alvo = { mil: q, hx: 2 * q, cr: 1500 * q };
  Object.entries(alvo).forEach(([k, v]) => {
    const el = $(`[data-cv="${k}"]`, f); const de = +(el.dataset.v || 0); el.dataset.v = v;
    const pre = k === "cr" ? "" : "×";
    if (de === v) { el.textContent = (k === "cr" ? "" : "+") + fmt(v) + (k === "cr" ? "" : ""); return; }
    const ci = el.closest(".ci"); ci.classList.remove("bump"); void ci.offsetWidth; ci.classList.add("bump");
    const t0 = performance.now();
    (function an(now) { const p = Math.min(1, (now - t0) / 450), x = Math.round(de + (v - de) * (1 - Math.pow(1 - p, 3))); el.textContent = "+" + fmt(x); if (p < 1) requestAnimationFrame(an); })(t0);
  });
  $("[data-fp]", f).textContent = brl(14.99 * q);
}

function abreFolha() { $("#sheet").classList.add("on"); $("#sheetbg").classList.add("on"); }
function fechaFolha() { $("#sheet").classList.remove("on"); $("#sheetbg").classList.remove("on"); }

/* ---------- prova social ---------- */
const PROVA = [["M", "Marcos, de Recife (PE)", "pegou 5 números na Hilux"], ["A", "Ana, de Campinas (SP)", "assinou e ganhou 1 número no milhão"], ["J", "Josi, de Belém (PA)", "ganhou R$ 100 no sorteio das 15h"], ["R", "Rafael, de Curitiba (PR)", "pegou 10 números no Cruzeiro"], ["D", "Dona Cida, de Feira de Santana (BA)", "trocou créditos por uma cafeteira"], ["L", "Léo, de Goiânia (GO)", "ganhou 1.200 créditos no McDonald's"]];
let pi = 0;
function prova() {
  const [l, n, a] = PROVA[pi++ % PROVA.length]; const t = $("#toast");
  t.innerHTML = `<span class="av">${l}</span><div><b>${n}</b><small><i></i>${a} · há ${2 + (pi * 3) % 9} min</small></div><button class="x" aria-label="Fechar">×</button>`;
  t.classList.add("on"); setTimeout(() => t.classList.remove("on"), 4800);
}
$("#toast").addEventListener("click", e => { if (e.target.closest(".x")) $("#toast").classList.remove("on"); });


/* ---------- confete ---------- */
function confete() {
  const ph = $("#ph"); const c = document.createElement("canvas"); c.className = "conf"; c.width = ph.clientWidth * 2; c.height = ph.clientHeight * 2; ph.appendChild(c);
  const g = c.getContext("2d"); const cores = ["#FF6400", "#F1AD00", "#FFE08A", "#003D98", "#00A21B", "#DB322D", "#ffffff"];
  const ps = Array.from({ length: 160 }, () => ({ x: c.width / 2, y: c.height * .35, vx: (Math.random() - .5) * 34, vy: -Math.random() * 34 - 8, r: Math.random() * 6.28, vr: (Math.random() - .5) * .4, w: 10 + Math.random() * 10, h: 6 + Math.random() * 8, c: cores[(Math.random() * cores.length) | 0] }));
  let f = 0; (function q() { g.clearRect(0, 0, c.width, c.height); ps.forEach(p => { p.vy += 1.1; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); g.restore(); }); if (++f < 140) requestAnimationFrame(q); else c.remove(); })();
}

window.TRILHA && TRILHA.instalar({ T, ST, JOGOS, topo, ir, abrir, ligar, aviso, abreFolha, fechaFolha, confete, token, folhaAss, atual: () => atual });
abrir("home", {}, "none");
})();
