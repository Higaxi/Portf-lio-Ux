/* Trilha · app completo: roteador, peças comuns e versões.
   O index.html da Trilha desenha a Home de cada versão e as telas antigas (Loja, Sorteios, Trilha, Mais chances, Story);
   aqui entram as rotas por endereço (#/rota/argumento), o voltar, e as peças que as telas novas (telas-*.js) usam.
   Cada versão da tecla L muda o visual de todas as telas: ph[data-v] e ph[data-fam] (c = carrossel, m = mosaico, e = escuro, f = vídeo). */
(() => {
  const T = window.TRI;
  if (!T) return;
  const { s, hdPg, COIN, I, C, fmt } = T;
  const A = "/trilhao-r4q8/app/"; // artes do app do Trilhão (mesmo deploy)
  const FAM = { "7A": "c", "7B": "c", "5A": "m", "5B": "m", "5E": "e", "5F": "f" };
  const NOMES = { "7A": "Carrossel grande", "7B": "Recompensas em carrossel", "5A": "Mosaico + trilha", "5B": "Mosaico + sorteios", "5E": "Mosaico escuro", "5F": "Mosaico sobre vídeo" };
  const ANTIGAS = new Set(["home", "lojao", "sorteios", "trilha", "chances", "story"]);
  const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  const X = (window.X = { A, I, C, COIN, s, fmt, esc, FAM, NOMES });
  X.fam = () => FAM[T.ver] || "c";

  /* ---------- rotas ---------- */
  // X.tela("produto", (arg) => html, { on: "loja", fx: 1 })  · on = aba acesa na barra de baixo · fx = tela cheia sem barra
  X.tela = (id, fn, o = {}) => (T.TELAS[id] = [fn, o.on || "", o.fx ? 1 : 0]);
  const rotaAtual = () => T.tela + (T.arg ? "/" + T.arg : "");
  X.vai = (rota) => {
    const [t, ...r] = String(rota).replace(/^#?\/?/, "").split("/");
    if (t === "home" || !t) { if (T.tela !== "home") T.ir("home"); return; }
    if (!T.TELAS[t]) { X.toast("Essa tela ainda não existe no protótipo."); return; }
    T.ir(t, r.join("/"));
  };
  X.volta = () => (history.length > 1 && profundidade > 0 ? history.back() : X.vai("home"));
  let profundidade = 0;
  let pelaSeta = false;
  addEventListener("popstate", () => {
    pelaSeta = true;
    profundidade = Math.max(0, profundidade - 1);
    X.vai(location.hash.slice(2) || "home");
    pelaSeta = false;
  });

  window.TRI_DEPOIS = (tela, arg) => {
    const ph = T.ph;
    ph.dataset.fam = X.fam();
    const r = rotaAtual();
    if (!pelaSeta && location.hash.slice(2) !== r) {
      history.pushState(null, "", "#/" + r);
      profundidade++;
    }
    menuL();
    // saldo do topo segue o saldo da sessão (as telas mudam X.D.creditos)
    ph.querySelectorAll(".hd .bal").forEach((b) => { const t = [...b.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim()); if (t) t.textContent = fmt(X.D.creditos); });
    setTimeout(() => (document.title = `Trilha · ${T.ver} · ${TITULOS[tela] || (tela === "home" ? "Início" : tela)}`));
    X.depois.forEach((f) => f(tela, arg, ph));
    const sc = ph.querySelector(".sc");
    if (sc) sc.scrollTop = 0;
  };
  X.depois = []; // telas que precisam de JS depois de desenhar (cronômetro, jogo, formulário)
  const TITULOS = { lojao: "Loja", sorteios: "Sorteios", trilha: "Trilha", chances: "Mais chances", story: "Story" };
  X.titulo = (id, t) => (TITULOS[id] = t);

  window.TRI_INICIO = () => {
    const r = location.hash.slice(2);
    if (r && r !== "home") X.vai(r);
    else T.render();
  };

  /* ---------- tecla L: a versão vale para o app inteiro ---------- */
  function menuL() {
    const l = T.lsel;
    if (l.dataset.app) return;
    const sp = l.querySelector("span");
    if (sp) sp.textContent = "Versão";
    const todas = l.querySelector('a[href="versoes.html"]');
    if (todas) todas.insertAdjacentHTML("beforebegin", '<a data-ir="site" class="ini">Do início</a>');
    l.dataset.app = "1";
  }
  T.lsel.addEventListener(
    "click",
    (e) => {
      const ini = e.target.closest("a[data-ir]");
      if (ini) { e.preventDefault(); T.lsel.hidden = true; X.vai(ini.dataset.ir); return; }
      const b = e.target.closest("button[data-v]");
      if (!b) return;
      e.stopImmediatePropagation();
      const volta = rotaAtual();
      T.lsel.dataset.app = "";
      T.escolher(b.dataset.v);
      if (volta !== "home") X.vai(volta);
    },
    true,
  );
  // o render antigo recria o menu a cada tela: a marca é refeita em menuL()
  new MutationObserver(() => { if (!T.lsel.querySelector(".ini")) { T.lsel.dataset.app = ""; menuL(); } }).observe(T.lsel, { childList: true });

  /* ---------- cliques ---------- */
  X.acoes = {}; // data-acao="nome" → X.acoes.nome(el, evento)
  const texto = (el) => (el.textContent || "").replace(/\s+/g, " ").trim();
  window.TRI_CLIQUE = (el, e) => {
    if (el.dataset.ir) { e.preventDefault(); X.vai(el.dataset.ir); return true; }
    if (el.dataset.acao) { e.preventDefault(); const f = X.acoes[el.dataset.acao]; f ? f(el, e) : X.toast("Demonstração: no app real isso funciona."); return true; }
    if (el.closest(".hd")) {
      const ibs = [...el.parentElement.querySelectorAll(".ib")];
      if (el.matches(".ib") && T.tela !== "home" && ibs[0] === el && ibs.length > 1) { X.volta(); return true; }
      if (el.matches(".ib")) { X.vai("notificacoes"); return true; }
      if (el.matches(".av")) { X.vai("perfil"); return true; }
      if (el.matches(".bal")) { X.vai("chances"); return true; }
    }
    const nv = el.closest(".nav");
    if (nv) {
      const i = [...nv.children].indexOf(el);
      if (i === 3) { X.vai("social"); return true; }
      if (i === 4) { X.vai("mais"); return true; }
      return false;
    }
    if (el.matches(".gift")) { X.vai("pacote"); return true; }
    // botão dos parceiros que passa os banners: abre o sorteio do banner que está aparecendo (ou do que foi tocado)
    const bann = el.closest(".psq,.pmq,.pbtn,.tk,.t-par") || (el.querySelector && el.querySelector(':scope .fd img[src*="/sorteios/banner-"]') ? el : null);
    if (bann) {
      const idDe = (img) => img && (img.getAttribute("src").match(/banner-([\w-]+)\.webp/) || [])[1];
      let id = idDe(e.target.closest("span")?.querySelector('img[src*="/sorteios/banner-"]'));
      if (!id || !bann.matches(".pmq,.tk")) {
        let melhor = -1;
        bann.querySelectorAll('img[src*="/sorteios/banner-"]').forEach((img) => {
          const sp = img.closest("span") || img;
          const op = +getComputedStyle(sp).opacity;
          const r = sp.getBoundingClientRect(), b = bann.getBoundingClientRect();
          const dentro = Math.max(0, Math.min(r.right, b.right) - Math.max(r.left, b.left)) * Math.max(0, Math.min(r.bottom, b.bottom) - Math.max(r.top, b.top));
          const nota = op * dentro;
          if (nota > melhor) { melhor = nota; id = idDe(img); }
        });
      }
      if (id && T.PARC.some(([p]) => p === id)) { X.vai("sorteio/" + id); return true; }
      X.vai("sorteios"); return true;
    }
    if (!ANTIGAS.has(T.tela)) return true; // nas telas novas, só data-ir e data-acao valem
    return antigas(el, texto(el));
  };

  // nas telas que já existiam, os cliques que antes não levavam a lugar nenhum agora abrem as telas novas
  const PROD_POR_NOME = () => Object.fromEntries((X.D.PRODUTOS || []).map((p) => [p.nome, p.id]));
  function antigas(el, tx) {
    const t = T.tela;
    const pr = el.closest(".pr");
    if (pr) { const id = PROD_POR_NOME()[texto(pr.querySelector("b"))]; if (id) { X.vai("produto/" + id); return true; } }
    const pb = el.closest(".pb,.c7p");
    if (pb && !/Eu quero/.test(tx)) {
      const n = texto(pb.querySelector("b") || pb);
      const p = T.PARC.find(([, nome]) => n.includes(nome));
      if (p) { X.vai("sorteio/" + p[0]); return true; }
    }
    if (t === "lojao") {
      if (/^extrato$/i.test(tx)) return X.vai("extrato"), true;
      if (/^Pedidos/.test(tx) || el.matches(".od") || (/Ver todos/.test(tx) && el.closest(".sec")?.textContent.includes("Pedidos"))) return X.vai("pedidos"), true;
      if (/Favoritos/.test(tx)) return X.vai("favoritos"), true;
      if (/Ver tudo/.test(tx)) return X.toast("Demonstração: a vitrine completa abre aqui."), true;
    }
    if (t === "sorteios" && /Meus Números/.test(tx)) return X.vai("meus-numeros"), true;
    if (/^Ver sorteio|Sorteio do milhão|R\$ 1 milhão/.test(tx) && !/Eu quero|Quero/.test(tx)) return X.vai("milhao"), true;
    if (t === "chances" && el.matches(".qt .btn")) return X.vai("pagar/recarga"), true;
    if (t === "chances" && el.matches(".qt .st a")) return true;
    if (/Ver extrato|R\$ de volta|já recebeu/.test(tx)) return X.vai("extrato"), true;
    if (/abrir seu pacote|^Abrir$/.test(tx) || el.matches(".pk")) return X.vai("pacote"), true;
    if (/Ver meu nível|Bronze/.test(tx)) return X.vai("conquistas"), true;
    if (/Indique e ganhe/.test(tx)) return X.vai("indique"), true;
    if (/Ficou com dúvida/.test(tx)) return X.vai("ajuda"), true;
    if (/Cupom do mês|Escolha 1 de 4|Cinépolis|Avon|Stanley|Cinemark/.test(tx)) return X.vai("cupons"), true;
    if (/Livro do mês|O Poder do Hábito/.test(tx)) return X.vai("beneficios"), true;
    if (/Fluency|Portiolli/.test(tx)) return X.vai("parceiro"), true;
    if (/Suas missões|Missão|Marque 3 gols|Vença 1|Troque 1 item|Jogue 2|Baú da semana|missões/.test(tx)) return X.vai("missoes"), true;
    const jogo = (T.GAMES || []).find(([, n]) => tx.startsWith(n) || tx.includes(n + " "));
    if (jogo) return X.vai("jogo/" + jogo[0]), true;
    if (/Jogar agora|jogos|Jogue e ganhe/.test(tx)) return X.vai("jogos"), true;
    if (/Dá pra trocar|Ver tudo/.test(tx) && t === "home") return X.vai("lojao"), true;
    if (t === "trilha") {
      if (/Pegar|baú|Baú|Abrir/.test(tx) || el.matches(".bau,.chest")) return X.vai("bau"), true;
      if (/Check-in/.test(tx)) return X.toast("Check-in feito: +15 XP na trilha."), true;
      if (/personagem|Personagem|Roupa/.test(tx)) return X.vai("personagem"), true;
    }
    return false; // segue para as regras antigas do index.html
  }

  /* ---------- peças ---------- */
  const dir = (r) => (r ? (String(r).startsWith("!") ? ` data-acao="${r.slice(1)}"` : ` data-ir="${r}"`) : "");
  X.dir = dir;
  X.moeda = (n, cls = "") => `<span class="x-cr ${cls}"><img src="${COIN}" alt="">${typeof n === "number" ? fmt(n) : n}</span>`;
  X.pg = (titulo, corpo, o = {}) => `${hdPg(titulo, o.bal !== false)}<div class="x-pg ${o.cls || ""}">${corpo}</div>`;
  X.btn = (t, r, cls = "") => `<a class="btn x-btn ${cls}"${dir(r)}>${t}${cls.includes("sem") ? "" : " " + T.arr}</a>`;
  X.btn2 = (t, r, cls = "") => `<a class="x-btn2 ${cls}"${dir(r)}>${t}</a>`;
  X.sec = (t, corpo, link, rota) => `<section class="x-sec">${t ? `<div class="sh"><h3>${t}</h3>${link ? `<a${dir(rota)}>${link}</a>` : ""}</div>` : ""}${corpo}</section>`;
  X.card = (corpo, cls = "", r) => (r ? `<a class="x-card ${cls}"${dir(r)}>${corpo}</a>` : `<div class="x-card ${cls}">${corpo}</div>`);
  X.img = (src) => (!src ? "" : /^(\/|https?:)/.test(src) ? src : src.includes(".") ? A + src : `${I}${src}.webp`);
  X.ico = (v, cls = "") => (!v ? "" : v.startsWith("<") ? `<span class="x-ic ${cls}">${v}</span>` : /^\p{Extended_Pictographic}/u.test(v) ? `<span class="x-ic x-emo ${cls}">${v}</span>` : `<span class="x-ic ${cls}"><img src="${X.img(v)}" alt=""></span>`);

  // topo de cada tela: cada versão desenha diferente (cartão de arte, mosaico, painel escuro, vidro sobre o mapa)
  // { k: etiqueta, t: título, sub, img: arte, ic: ícone, dados: [[valor, rótulo], ...], cta: [texto, rota], cta2: [texto, rota] }
  X.topo = (o) => `<section class="x-topo ${o.img ? "tem-arte" : ""} ${o.cls || ""}">
  ${o.img ? `<div class="x-arte"><img src="${X.img(o.img)}" alt=""></div>` : ""}
  <div class="x-topo__tx">
    ${o.k ? `<small class="x-k">${o.k}</small>` : ""}
    ${o.ic ? X.ico(o.ic, "x-topo__ic") : ""}
    <h2>${o.t}</h2>
    ${o.sub ? `<p>${o.sub}</p>` : ""}
  </div>
  ${o.dados ? `<div class="x-dados">${o.dados.map(([v, l, r]) => `<a${dir(r)}><b>${v}</b><small>${l}</small></a>`).join("")}</div>` : ""}
  ${o.extra || ""}
  ${o.cta || o.cta2 ? `<div class="x-topo__bt">${o.cta ? X.btn(o.cta[0], o.cta[1]) : ""}${o.cta2 ? X.btn2(o.cta2[0], o.cta2[1], "claro") : ""}</div>` : ""}
</section>`;

  // lista de linhas { ic, t, s, d (à direita), tag, r (rota), cls }
  X.lista = (itens, cls = "") => `<div class="x-lista ${cls}">${itens.map((i) => `<a class="x-li ${i.cls || ""}"${dir(i.r)}>${X.ico(i.ic)}<span class="x-li__tx"><b>${i.t}</b>${i.s ? `<small>${i.s}</small>` : ""}</span>${i.tag ? `<em class="x-tag ${i.tagc || ""}">${i.tag}</em>` : ""}${i.d ? `<span class="x-li__d">${i.d}</span>` : i.r ? `<span class="x-li__seta">${s("chev", 16, 2.4)}</span>` : ""}</a>`).join("")}</div>`;
  // blocos { img, ic, t, s, v (valor em destaque), tag, r }: em grade no mosaico, em carrossel no carrossel
  X.blocos = (itens, cls = "") => `<div class="x-blocos ${cls}">${itens.map((i) => `<a class="x-bl ${i.cls || ""}"${dir(i.r)}>${i.img ? `<div class="x-bl__im"><img src="${X.img(i.img)}" alt="">${i.tag ? `<span class="x-tag">${i.tag}</span>` : ""}</div>` : X.ico(i.ic)}<div class="x-bl__tx">${i.k ? `<small class="x-k">${i.k}</small>` : ""}<b>${i.t}</b>${i.s ? `<small>${i.s}</small>` : ""}${i.v ? `<span class="x-bl__v">${i.v}</span>` : ""}</div></a>`).join("")}</div>`;
  X.campo = ({ l, v = "", ph = "", tipo = "text", id = "", dica = "", modo = "" }) => `<label class="x-campo"><span>${l}</span><input type="${tipo}" ${id ? `id="${id}" name="${id}"` : ""} value="${esc(v)}" placeholder="${esc(ph)}" ${modo ? `inputmode="${modo}"` : ""}>${dica ? `<small>${dica}</small>` : ""}</label>`;
  X.marca = (t, on = false, id = "") => `<label class="x-marca"><input type="checkbox" ${on ? "checked" : ""} ${id ? `id="${id}"` : ""}><span>${t}</span></label>`;
  X.passos = (i, nomes) => `<ol class="x-passos">${nomes.map((n, j) => `<li class="${j < i ? "feito" : j === i ? "agora" : ""}"><i>${j < i ? "✓" : j + 1}</i>${n}</li>`).join("")}</ol>`;
  X.abas = (nomes, i = 0, grupo = "abas") => `<div class="x-abas" data-grupo="${grupo}">${nomes.map((n, j) => `<button type="button" class="${j === i ? "on" : ""}" data-acao="aba" data-i="${j}">${n}</button>`).join("")}</div>`;
  X.kv = (pares) => `<dl class="x-kv">${pares.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
  X.barra = (p, t = "") => `<div class="x-barra"><i style="width:${Math.max(0, Math.min(100, p))}%"></i></div>${t ? `<small class="x-barra__t">${t}</small>` : ""}`;
  X.nota = (t, cls = "") => `<p class="x-nota ${cls}">${t}</p>`;
  X.aviso = (t, ic = "estrela") => `<div class="x-aviso">${X.ico(ic)}<span>${t}</span></div>`;
  X.chips = (nomes, on = 0) => `<div class="x-chips">${nomes.map((n, j) => `<button type="button" class="${j === on ? "on" : ""}" data-acao="chip">${n}</button>`).join("")}</div>`;
  // tela de sucesso, em tela cheia: { img|ic, k, t, sub, cta: [texto, rota], cta2 }
  X.ok = (o) => `<div class="x-ok"><div class="x-ok__brilho"></div>${o.img ? `<img class="x-ok__im" src="${X.img(o.img)}" alt="">` : X.ico(o.ic || "trofeu", "x-ok__ic")}${o.k ? `<small class="x-k">${o.k}</small>` : ""}<h2>${o.t}</h2>${o.sub ? `<p>${o.sub}</p>` : ""}${o.extra || ""}<div class="x-ok__bt">${o.cta ? X.btn(o.cta[0], o.cta[1]) : ""}${o.cta2 ? X.btn2(o.cta2[0], o.cta2[1], "claro") : ""}</div></div>`;

  let tToast;
  X.toast = (t) => {
    let el = T.ph.querySelector(".x-toast");
    if (!el) { el = document.createElement("div"); el.className = "x-toast"; el.setAttribute("role", "status"); T.ph.append(el); }
    el.textContent = t;
    el.classList.add("on");
    clearTimeout(tToast);
    tToast = setTimeout(() => el.classList.remove("on"), 3200);
  };

  // abas e chips: liga a aba e mostra o painel de mesmo índice (data-painel="grupo")
  X.acoes.aba = (b) => {
    const g = b.closest(".x-abas");
    g.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    T.ph.querySelectorAll(`[data-painel="${g.dataset.grupo}"]`).forEach((p, j) => (p.hidden = String(j) !== b.dataset.i));
  };
  X.acoes.chip = (b) => b.parentElement.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
  X.acoes.voltar = () => X.volta();
  X.acoes.copiar = (el) => { navigator.clipboard?.writeText(el.dataset.txt || "").catch(() => {}); X.toast("Copiado."); };
  X.acoes.demo = (el) => X.toast(el.dataset.msg || "Demonstração: no app real isso funciona.");

  /* ---------- dados comuns (mesmas informações do app do Trilhão) ---------- */
  X.D = {
    usuaria: { nome: "Maria", completo: "Maria Oliveira", cpf: "***.***.412-08", cel: "(11) 9****-2290", email: "maria.oliveira@email.com" },
    creditos: 1000,
    numerosMilhao: 3,
    sorteioMilhao: "Sábado, 26/12 · 20h · Loteria Federal",
  };
})();

/* ---------- arrastar com o mouse (no PC, como o dedo no celular) ----------
   Rola a tela na vertical e os carrosséis na horizontal. Se a pessoa arrastou, o clique de soltar não vale.
   Fica de fora: campos, canvas (raspadinha) e qualquer coisa com data-sem-arrasto. */
(() => {
  const ph = window.TRI && window.TRI.ph;
  if (!ph) return;
  const rola = (el, eixo) => {
    for (let e = el; e && e !== ph.parentElement; e = e.parentElement) {
      const cs = getComputedStyle(e);
      const ov = eixo === "x" ? cs.overflowX : cs.overflowY;
      if (!/(auto|scroll)/.test(ov)) continue;
      if (eixo === "x" ? e.scrollWidth > e.clientWidth + 1 : e.scrollHeight > e.clientHeight + 1) return e;
    }
    return null;
  };
  let d = null;
  let engole = false;
  ph.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    if (e.target.closest("input,textarea,select,canvas,[data-sem-arrasto],[contenteditable]")) return;
    d = { x: e.clientX, y: e.clientY, alvo: e.target, h: rola(e.target, "x"), v: rola(e.target, "y"), eixo: null, id: e.pointerId };
    if (d.h) d.sl = d.h.scrollLeft;
    if (d.v) d.st = d.v.scrollTop;
    engole = false;
  });
  addEventListener("pointermove", (e) => {
    if (!d || e.pointerId !== d.id) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.eixo) {
      if (Math.hypot(dx, dy) < 6) return;
      d.eixo = Math.abs(dx) > Math.abs(dy) && d.h ? "x" : d.v ? "y" : d.h ? "x" : null;
      if (!d.eixo) { d = null; return; }
      const el = d.eixo === "x" ? d.h : d.v;
      d.el = el;
      d.snap = el.style.scrollSnapType;
      d.beh = el.style.scrollBehavior;
      el.style.scrollSnapType = "none";
      el.style.scrollBehavior = "auto";
      ph.classList.add("x-arrastando");
      engole = true;
      d.ult = [{ t: performance.now(), x: e.clientX, y: e.clientY }];
    }
    if (d.eixo === "x") d.el.scrollLeft = d.sl - dx;
    else d.el.scrollTop = d.st - dy;
    d.ult.push({ t: performance.now(), x: e.clientX, y: e.clientY });
    if (d.ult.length > 5) d.ult.shift();
    e.preventDefault();
  }, { passive: false });
  const solta = () => {
    if (!d) return;
    const { el, eixo, ult, snap, beh } = d;
    d = null;
    ph.classList.remove("x-arrastando");
    if (!el) return;
    // embalo: continua um pouco na direção do arrasto
    const a = ult[0], b = ult[ult.length - 1], dt = Math.max(16, b.t - a.t);
    let vel = (eixo === "x" ? a.x - b.x : a.y - b.y) / dt * 16;
    const passo = () => {
      if (Math.abs(vel) < 0.5) {
        el.style.scrollSnapType = snap; el.style.scrollBehavior = beh;
        // reencaixa o carrossel no cartão mais próximo
        if (eixo === "x" && getComputedStyle(el).scrollSnapType !== "none") { const x = el.scrollLeft; el.scrollLeft = x + 1; el.scrollLeft = x; }
        return;
      }
      if (eixo === "x") el.scrollLeft += vel; else el.scrollTop += vel;
      vel *= 0.92;
      requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  };
  addEventListener("pointerup", solta);
  addEventListener("pointercancel", solta);
  // depois de arrastar, o clique que vem junto com o soltar não abre nada
  ph.addEventListener("click", (e) => { if (engole) { engole = false; e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  ph.addEventListener("dragstart", (e) => e.preventDefault());
  // rodinha do mouse em cima de carrossel também passa para o lado com shift; sem shift rola a tela normalmente
})();

/* ---------- animações: entrada de cada tela, revelar ao rolar, números que pulam ---------- */
(() => {
  const T = window.TRI, X = window.X;
  if (!T || !X) return;
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let io = null;
  const blocos = (ph) => {
    const pg = ph.querySelector(".sc .x-pg") || ph.querySelector(".sc");
    if (!pg) return [];
    let lista = [...pg.children].filter((e) => !e.matches(".hd,script,style,[hidden],.so-barra"));
    // telas antigas com um único invólucro: anima os filhos dele
    if (lista.length === 1 && lista[0].children.length > 1) lista = [...lista[0].children];
    return lista;
  };
  X.depois.push((tela, arg, ph) => {
    if (calmo) return;
    if (io) io.disconnect();
    const sc = ph.querySelector(".sc");
    const alto = (sc || ph).getBoundingClientRect().bottom;
    let n = 0;
    io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("x-vis");
      io.unobserve(e.target);
    }), { root: sc || null, rootMargin: "0px 0px -6% 0px", threshold: 0.08 });
    blocos(ph).forEach((el) => {
      el.classList.add("x-an");
      if (el.getBoundingClientRect().top < alto) { el.style.setProperty("--x-d", Math.min(n++, 7) * 70 + "ms"); requestAnimationFrame(() => el.classList.add("x-vis")); }
      else io.observe(el);
    });
    // cartões dentro de carrosséis entram em cascata
    ph.querySelectorAll(".sc .so-hs, .sc .x-blocos, .sc [data-car]").forEach((c) => [...c.children].slice(0, 8).forEach((k, i) => k.style.setProperty("--x-d2", i * 60 + "ms")));
  });
  // número que muda dá um pulinho (quantidade, saldo, contagem)
  const pula = (el) => { el.classList.remove("x-pulo"); void el.offsetWidth; el.classList.add("x-pulo"); };
  new MutationObserver((ms) => ms.forEach((m) => {
    const el = m.target.nodeType === 3 ? m.target.parentElement : m.target;
    if (el && el.closest && el.closest(".so-n,.bal,[data-so=total],[data-so=saldo],.so-cd div:last-child b,.x-pulsa")) pula(el.closest(".so-n,.bal,[data-so],.so-cd b,.x-pulsa"));
  })).observe(T.ph, { subtree: true, characterData: true, childList: true });
})();

/* ---------- letra mínima de 12px em qualquer tela (público de 20 a 60+) ---------- */
(() => {
  const X = window.X;
  if (!X) return;
  X.depois.push((tela, arg, ph) => {
    for (const el of ph.querySelectorAll(".sc *, .nav *, .gift *")) {
      if (el.closest("svg") || el.matches("svg,img,canvas,br,i:empty")) continue;
      let tem = false;
      for (const n of el.childNodes) if (n.nodeType === 3 && n.textContent.trim()) { tem = true; break; }
      if (!tem) continue;
      const fs = parseFloat(getComputedStyle(el).fontSize);
      if (fs && fs < 12) el.style.fontSize = "12px";
    }
  });
})();

/* ---------- carrosséis: o encaixe respeita o recuo, então o 1º cartão começa alinhado ao título ---------- */
(() => {
  const X = window.X;
  if (!X) return;
  X.depois.push((tela, arg, ph) => {
    {
      for (const el of ph.querySelectorAll(".sc *")) {
        const cs = getComputedStyle(el);
        if (!/(auto|scroll)/.test(cs.overflowX) || cs.scrollSnapType === "none" || el.scrollWidth <= el.clientWidth + 2) continue;
        if (el.matches(".c7[data-car]")) continue; // carrossel em loop cuida de si
        el.style.scrollPaddingLeft = cs.paddingLeft;
        el.style.scrollPaddingRight = cs.paddingRight;
        el.scrollLeft = 0;
      }
    }
  });
})();
