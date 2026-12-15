// Checkout do Barone com a loja de parceiros logo abaixo (mesma estrutura em todas as versões; o visual vem do CSS de cada uma).
// Primeira dobra: sorteio, pacote, total e botão, com o começo da loja aparecendo embaixo.
// Os dados (os mesmos campos do checkout do Thiago) e o Pix abrem numa janela.
// Abre por checkout.html?s=<sorteio>&p=<pacote>. Demonstração: nada é enviado nem cobrado.
import { SORTEIOS, PACOTES, PARCEIROS, PRECO_TITULO, REAIS_POR_NUMERO } from "./checkout-dados.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const num = (n) => n.toLocaleString("pt-BR");
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const numerosDe = (preco) => Math.floor(preco / REAIS_POR_NUMERO);
const seta = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;

const qs = new URLSearchParams(location.search);
const idSorteio = SORTEIOS[qs.get("s")] ? qs.get("s") : "ram";
const sorteio = SORTEIOS[idSorteio];
let pacote = PACOTES.find((p) => p.id === qs.get("p")) || PACOTES[2];
const voltar = `index.html#/sorteio/${idSorteio}`;
const totalProdutos = PARCEIROS.reduce((n, p) => n + p.produtos.length, 0);
document.title = `Checkout · ${sorteio.nome} · Barone Prêmios`;

const foto = sorteio.foto
  ? `<img src="${sorteio.foto}" alt="${esc(sorteio.premio)}" width="960" height="640" fetchpriority="high">`
  : `<div class="ck-sorteio__pix" aria-hidden="true"><small>R$</small><b>500</b><small>mil no Pix</small></div>`;

document.body.innerHTML = `
<div class="ck-aviso">Site de demonstração · não é o site oficial · nada é vendido</div>
<header class="ck-topo">
  <a class="ck-topo__voltar" href="${voltar}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Voltar ao sorteio</span></a>
  <a class="ck-topo__logo" href="index.html#/"><img src="../img/logo.webp" alt="Barone Prêmios, início" width="120" height="48"></a>
  <span class="ck-topo__seguro"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg><span>Checkout seguro</span></span>
</header>

<main class="ck" id="conteudo">
  <section class="ck-sorteio" aria-label="Sorteio escolhido">
    <div class="ck-sorteio__foto">${foto}</div>
    <div class="ck-sorteio__info">
      <span class="ck-selo">Você está concorrendo</span>
      <p class="ck-sorteio__nome">${esc(sorteio.premio)} <em>${esc(sorteio.alternativa)}</em></p>
      <p class="ck-relogio"><span class="ck-relogio__rot">Encerra em</span>
        <span class="ck-relogio__num"><b data-r="d">--</b><small>dias</small></span>
        <span class="ck-relogio__num"><b data-r="h">--</b><small>h</small></span>
        <span class="ck-relogio__num"><b data-r="m">--</b><small>min</small></span>
        <span class="ck-relogio__num"><b data-r="s">--</b><small>s</small></span></p>
    </div>
  </section>

  <section class="ck-caixa" aria-labelledby="ck-titulo">
    <ol class="ck-passos" aria-label="Etapas"><li aria-current="step">Pacote</li><li>Seus dados</li><li>Pix</li></ol>
    <h1 id="ck-titulo" class="ck-titulo">Finalize sua <mark>participação</mark></h1>
    <fieldset class="ck-pacotes">
      <legend>Quantos títulos?</legend>
      <div class="ck-pacotes__lista">
        ${PACOTES.map((p) => `
        <label class="ck-pacote" data-tom="${p.id}">
          <input type="radio" name="pacote" value="${p.id}" ${p.id === pacote.id ? "checked" : ""}>
          <span class="ck-pacote__qtd">${num(p.qtd)}</span>
          <span class="ck-pacote__nome">${p.nome}</span>
          <span class="ck-pacote__preco">${brl(p.qtd * PRECO_TITULO)}</span>
        </label>`).join("")}
      </div>
    </fieldset>
    <p class="ck-inclui" id="ck-inclui"></p>
    <div class="ck-pagar">
      <p class="ck-total"><span>Total</span><b id="ck-total"></b></p>
      <button class="ck-botao" type="button" id="ck-continuar"></button>
    </div>
    <p class="ck-garantia"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg>Pix confirmado na hora · Resultado pela Loteria da Caixa</p>
  </section>
</main>

<section class="ck-loja" id="loja" aria-labelledby="ck-loja-titulo">
  <div class="ck-loja__cab">
    <div class="ck-loja__intro">
      <span class="ck-selo">Compre e ganhe números</span>
      <h2 id="ck-loja-titulo" class="ck-titulo">Loja de <mark>parceiros</mark></h2>
      <p class="ck-loja__texto">${PARCEIROS.length} lojas · ${totalProdutos} ofertas. Comprou no parceiro, ganhou números da sorte para este sorteio: <b>1 número a cada R$ ${REAIS_POR_NUMERO}</b> em compras.</p>
    </div>
    <div class="ck-filtros" role="group" aria-label="Filtrar por parceiro">
      <button type="button" aria-pressed="true" data-p="todos"><span>Todas</span></button>
      ${PARCEIROS.map((p) => `<button type="button" aria-pressed="false" data-p="${p.id}">${p.logo ? `<img src="${p.logo}" alt="" loading="lazy">` : ""}<span>${esc(p.nome)}</span></button>`).join("")}
    </div>
  </div>
  <div class="ck-vitrines">
    ${PARCEIROS.map((p) => `
    <article class="ck-vitrine" data-p="${p.id}" style="--marca:${p.cor}" aria-labelledby="ck-v-${p.id}">
      <header class="ck-vitrine__cab">
        <span class="ck-vitrine__logo">${p.logo ? `<img src="${p.logo}" alt="" loading="lazy">` : `<b>${esc(p.nome)}</b>`}</span>
        <div class="ck-vitrine__nome"><h3 id="ck-v-${p.id}">${esc(p.nome)}</h3><p>${esc(p.sub)}</p></div>
        <div class="ck-setas">
          <button type="button" data-dir="-1" aria-label="Ofertas anteriores de ${esc(p.nome)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
          <button type="button" data-dir="1" aria-label="Próximas ofertas de ${esc(p.nome)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
        </div>
      </header>
      <ul class="ck-carrossel" tabindex="0" aria-label="Ofertas de ${esc(p.nome)}">
        ${p.produtos.map(([nome, de, por, img]) => `
        <li class="ck-produto">
          <div class="ck-produto__foto"><img src="${img}" alt="" loading="lazy" referrerpolicy="no-referrer"><span class="ck-produto__desc">-${Math.round((1 - por / de) * 100)}%</span></div>
          <div class="ck-produto__corpo">
            <h4>${esc(nome)}</h4>
            <p class="ck-produto__preco"><s>${brl(de)}</s> <b>${brl(por)}</b></p>
            <p class="ck-produto__ganhe">Ganhe <b>+${num(numerosDe(por))}</b> números</p>
            <button type="button" class="ck-produto__comprar" data-parceiro="${esc(p.nome)}">Comprar na loja <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg></button>
          </div>
        </li>`).join("")}
      </ul>
    </article>`).join("")}
  </div>
</section>

<div class="ck-janela" id="ck-janela" hidden>
  <div class="ck-janela__caixa" role="dialog" aria-modal="true" aria-labelledby="ck-j-titulo" tabindex="-1">
    <button type="button" class="ck-janela__fechar" aria-label="Fechar">×</button>
    <ol class="ck-passos" aria-label="Etapas"><li>Pacote</li><li data-e="dados">Seus dados</li><li data-e="pix">Pix</li></ol>
    <p class="ck-janela__resumo" id="ck-j-resumo"></p>

    <form class="ck-etapa ck-form" id="ck-form" data-etapa="dados" novalidate>
      <h2 class="ck-titulo" id="ck-j-titulo">Onde falar <mark>com você</mark></h2>
      <div class="ck-campo ck-campo--largo"><label for="ck-nome">Nome completo</label><input id="ck-nome" name="nome" autocomplete="name" required></div>
      <div class="ck-campo ck-campo--largo"><label for="ck-email">E-mail</label><input id="ck-email" name="email" type="email" autocomplete="email" inputmode="email" required></div>
      <div class="ck-campo"><label for="ck-fone">Celular com DDD</label><input id="ck-fone" name="fone" type="tel" autocomplete="tel" inputmode="tel" placeholder="(00) 00000-0000" required></div>
      <div class="ck-campo"><label for="ck-cpf">CPF</label><input id="ck-cpf" name="cpf" inputmode="numeric" placeholder="000.000.000-00" required></div>
      <label class="ck-aceite"><input type="checkbox" name="aceite" required> <span>Li e aceito o <a href="index.html#/termos">regulamento</a>.</span></label>
      <p class="ck-erro" id="ck-erro" role="alert"></p>
      <button class="ck-botao" type="submit">Gerar Pix ${seta}</button>
    </form>

    <div class="ck-etapa ck-pix" data-etapa="pix" hidden>
      <h2 class="ck-titulo" tabindex="-1" id="ck-pix-titulo">Pague com <mark>Pix</mark></h2>
      <div class="ck-qr" role="img" aria-label="QR Code de demonstração"></div>
      <label class="ck-copia"><span>Pix copia e cola</span><input readonly id="ck-pix-codigo"></label>
      <div class="ck-pix__botoes">
        <button type="button" class="ck-botao ck-botao--claro" id="ck-copiar">Copiar código</button>
        <button type="button" class="ck-botao" id="ck-paguei">Já paguei</button>
      </div>
    </div>
    <p class="ck-demo">Demonstração: nada é enviado, nenhum Pix é gerado e nada é cobrado.</p>
  </div>
</div>
<div class="ck-toast" id="ck-toast" role="status" aria-live="polite"></div>
`;

/* ---------- pacote, total e botão ---------- */
function atualiza() {
  const total = pacote.qtd * PRECO_TITULO;
  $("#ck-inclui").innerHTML = `<b>${num(pacote.qtd)} números da sorte</b> · ${pacote.acesso} de clube de ofertas · vale para este sorteio`;
  $("#ck-total").textContent = brl(total);
  $("#ck-continuar").innerHTML = `Continuar ${seta}`;
  const u = new URL(location.href);
  u.searchParams.set("s", idSorteio);
  u.searchParams.set("p", pacote.id);
  history.replaceState(null, "", u);
}
$$('input[name="pacote"]').forEach((r) =>
  r.addEventListener("change", () => {
    pacote = PACOTES.find((p) => p.id === r.value);
    atualiza();
  }),
);
atualiza();

/* ---------- relógio ---------- */
const fim = new Date(sorteio.encerra).getTime();
function relogio() {
  const s = Math.max(0, Math.floor((fim - Date.now()) / 1000));
  const v = { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
  for (const k in v) $(`[data-r="${k}"]`).textContent = String(v[k]).padStart(2, "0");
}
relogio();
setInterval(relogio, 1000);

/* ---------- janela: dados e Pix ---------- */
const janela = $("#ck-janela");
const caixa = $(".ck-janela__caixa");
let foco;
function etapa(nome) {
  $$(".ck-etapa").forEach((e) => (e.hidden = e.dataset.etapa !== nome));
  $$(".ck-janela .ck-passos li").forEach((li) => (li.dataset.e === nome ? li.setAttribute("aria-current", "step") : li.removeAttribute("aria-current")));
  caixa.setAttribute("aria-labelledby", nome === "pix" ? "ck-pix-titulo" : "ck-j-titulo");
}
function abre() {
  $("#ck-j-resumo").innerHTML = `${esc(sorteio.nome)} · ${pacote.nome}, ${num(pacote.qtd)} títulos · <b>${brl(pacote.qtd * PRECO_TITULO)}</b>`;
  etapa("dados");
  foco = document.activeElement;
  janela.hidden = false;
  document.documentElement.classList.add("ck-travado");
  requestAnimationFrame(() => $("#ck-nome").focus());
}
function fecha() {
  janela.hidden = true;
  document.documentElement.classList.remove("ck-travado");
  foco && foco.focus();
}
$("#ck-continuar").addEventListener("click", abre);
janela.addEventListener("click", (e) => {
  if (e.target === janela || e.target.closest(".ck-janela__fechar")) fecha();
});
document.addEventListener("keydown", (e) => {
  if (janela.hidden) return;
  if (e.key === "Escape") fecha();
  if (e.key === "Tab") {
    const f = $$("button, input, a[href]", caixa).filter((x) => x.offsetParent);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) (e.preventDefault(), f.at(-1).focus());
    else if (!e.shiftKey && document.activeElement === f.at(-1)) (e.preventDefault(), f[0].focus());
  }
});

const mascara = (el, fn) => el.addEventListener("input", () => (el.value = fn(el.value.replace(/\D/g, ""))));
mascara($("#ck-fone"), (d) => d.slice(0, 11).replace(/^(\d{2})(\d)/, "($1) $2").replace(/(\d{5})(\d{1,4})$/, "$1-$2"));
mascara($("#ck-cpf"), (d) => d.slice(0, 11).replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d{1,2})$/, "$1-$2"));

const form = $("#ck-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  $$("[aria-invalid]", form).forEach((c) => c.removeAttribute("aria-invalid"));
  const ruim = $$("[required]", form).find((c) =>
    c.type === "checkbox" ? !c.checked : c.type === "email" ? !/^\S+@\S+\.\S+$/.test(c.value) : !c.value.trim(),
  );
  if (ruim) {
    ruim.setAttribute("aria-invalid", "true");
    $("#ck-erro").textContent = ruim.type === "checkbox" ? "Para continuar, aceite o regulamento." : "Confira o campo destacado para continuar.";
    ruim.focus();
    return;
  }
  $("#ck-erro").textContent = "";
  $("#ck-pix-codigo").value = "00020126BARONE.DEMONSTRACAO.SEM.COBRANCA5303986540" + (pacote.qtd * PRECO_TITULO).toFixed(2);
  desenhaQr();
  etapa("pix");
  $("#ck-pix-titulo").focus();
});
$("#ck-copiar").addEventListener("click", () => {
  navigator.clipboard?.writeText($("#ck-pix-codigo").value).catch(() => {});
  aviso("Código copiado. É só um código de demonstração.");
});
$("#ck-paguei").addEventListener("click", () => {
  fecha();
  aviso(`Demonstração: no site real, seus ${num(pacote.qtd)} números aparecem em Minha conta assim que o Pix cai.`);
});

function desenhaQr() {
  const qr = $(".ck-qr");
  if (qr.childElementCount) return;
  const n = 25;
  const cantos = [[0, 0], [0, n - 7], [n - 7, 0]];
  let x = 20261215;
  let html = "";
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++) {
      const k = cantos.find(([or, oc]) => r >= or && r < or + 7 && c >= oc && c < oc + 7);
      let on;
      if (k) on = Math.max(Math.abs(r - k[0] - 3), Math.abs(c - k[1] - 3)) !== 2;
      else if (cantos.some(([or, oc]) => r >= or - 1 && r <= or + 7 && c >= oc - 1 && c <= oc + 7)) on = false;
      else {
        x = (x * 1103515245 + 12345) & 0x7fffffff;
        on = (x >> 8) % 5 < 2;
      }
      html += on ? '<i class="on"></i>' : "<i></i>";
    }
  qr.innerHTML = html;
}

/* ---------- loja ---------- */
const filtros = $$(".ck-filtros button");
filtros.forEach((b) =>
  b.addEventListener("click", () => {
    filtros.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    $$(".ck-vitrine").forEach((v) => (v.hidden = b.dataset.p !== "todos" && v.dataset.p !== b.dataset.p));
  }),
);
const suave = () => (matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");
$$(".ck-setas button").forEach((b) =>
  b.addEventListener("click", () => {
    const lista = b.closest(".ck-vitrine").querySelector(".ck-carrossel");
    lista.scrollBy({ left: Number(b.dataset.dir) * lista.clientWidth * 0.8, behavior: suave() });
  }),
);
$$(".ck-carrossel").forEach((lista) => {
  const setas = lista.closest(".ck-vitrine").querySelectorAll(".ck-setas button");
  const marca = () => {
    setas[0].disabled = lista.scrollLeft < 4;
    setas[1].disabled = lista.scrollLeft + lista.clientWidth > lista.scrollWidth - 4;
  };
  lista.addEventListener("scroll", marca, { passive: true });
  addEventListener("resize", marca);
  marca();
});
$$(".ck-produto__comprar").forEach((b) =>
  b.addEventListener("click", () => {
    const n = b.closest(".ck-produto").querySelector(".ck-produto__ganhe b").textContent;
    aviso(`Demonstração: no site real, você compra na ${b.dataset.parceiro} e ganha ${n} números neste sorteio.`);
  }),
);
$$(".ck-produto__foto img, .ck-filtros img, .ck-vitrine__logo img").forEach((img) =>
  img.addEventListener("error", () => img.parentElement.classList.add("sem-foto"), { once: true }),
);

let tAviso;
function aviso(t) {
  const el = $("#ck-toast");
  el.textContent = t;
  el.classList.add("on");
  clearTimeout(tAviso);
  tAviso = setTimeout(() => el.classList.remove("on"), 4500);
}

/* ---------- carrossel passando sozinho ---------- */
// avança um card a cada 3,2 s, volta ao começo no fim; para com mouse, toque ou foco, fora da tela e com "reduzir movimento"
const semMovimento = matchMedia("(prefers-reduced-motion: reduce)");
$$(".ck-carrossel").forEach((lista, i) => {
  let parado = false;
  let visivel = false;
  let retomar;
  const pausa = () => { parado = true; clearTimeout(retomar); };
  const solta = (ms = 2500) => { clearTimeout(retomar); retomar = setTimeout(() => (parado = false), ms); };
  lista.addEventListener("pointerenter", pausa);
  lista.addEventListener("pointerleave", () => solta(800));
  lista.addEventListener("touchstart", pausa, { passive: true });
  lista.addEventListener("touchend", () => solta(4000), { passive: true });
  lista.addEventListener("focusin", pausa);
  lista.addEventListener("focusout", () => solta(1500));
  lista.closest(".ck-vitrine").querySelectorAll(".ck-setas button").forEach((b) => b.addEventListener("click", () => (pausa(), solta(5000))));
  new IntersectionObserver(([e]) => (visivel = e.isIntersecting), { threshold: 0.4 }).observe(lista);
  setTimeout(() => {
    setInterval(() => {
      if (parado || !visivel || semMovimento.matches || document.hidden || lista.closest("[hidden]")) return;
      const card = lista.querySelector(".ck-produto");
      const passo = card.getBoundingClientRect().width + parseFloat(getComputedStyle(lista).columnGap || 0);
      const noFim = lista.scrollLeft + lista.clientWidth >= lista.scrollWidth - 4;
      lista.scrollTo({ left: noFim ? 0 : lista.scrollLeft + passo, behavior: "smooth" });
    }, 3200);
  }, i * 450);
});
