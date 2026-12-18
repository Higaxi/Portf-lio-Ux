/* Efeitos de rolagem em todas as telas: entrada dos blocos, títulos que se revelam,
   fotos com profundidade, cartões que acompanham o dedo e topo que fica de vidro. */
(() => {
  const ALVOS = ".sec > .sh, .ck > *, .ben .bn, .b4, .pv, .pr, .lj, .shcat .shh, .resumo, .qq, .cd, .mil, .bil, .passo, .jg, .jdest, .card, .so, .sorteio-item, .it, .ganh, .mn";
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function preparar(tela) {
    if (reduz) return;
    const sc = tela.querySelector(".sc"); if (!sc) return;
    // entrada: sobe, cresce e tira o desfoque, em cascata
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("sx-on"); io.unobserve(e.target);
    }), { root: sc, rootMargin: "0px 0px -8% 0px", threshold: .08 });
    const vistos = new Map();
    sc.querySelectorAll(ALVOS).forEach(el => {
      if (el.closest(".palco") || el.classList.contains("rv") || el.closest(".rv") || el.closest(".hs.auto")) return;
      const pai = el.parentElement; const n = vistos.get(pai) || 0; vistos.set(pai, n + 1);
      el.classList.add("sx"); el.style.setProperty("--sx", Math.min(n, 6));
      io.observe(el);
    });
    // títulos: palavra por palavra
    sc.querySelectorAll(".sec .sh h2, .shh h3").forEach(h => {
      if (h.dataset.sx) return; h.dataset.sx = 1;
      let k = 0;
      const quebra = no => [...no.childNodes].forEach(c => {
        if (c.nodeType === 3) {
          const f = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) { f.append(p); return; } const s = document.createElement("span"); s.className = "pl"; s.style.setProperty("--k", k++); s.textContent = p; f.append(s); });
          c.replaceWith(f);
        } else if (c.nodeType === 1 && !c.matches("svg")) quebra(c);
      });
      quebra(h);
      h.classList.add("tt");
      const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { h.classList.add("tt-on"); o.disconnect(); } }), { root: sc, threshold: .4 });
      o.observe(h);
    });
    // fotos com profundidade e topo de vidro
    const fotos = [...sc.querySelectorAll(".ckh img, .bn .ft img, .jdest img, .b4 .bgf, .cfc .im img")];
    const kins = [...sc.querySelectorAll("[data-kin]")];
    const pcs = [...sc.querySelectorAll(".pilha .pc")];
    let prog = tela.querySelector(".prog"); if (!prog) { prog = document.createElement("div"); prog.className = "prog"; prog.innerHTML = "<i></i>"; sc.before(prog); }
    // números que contam ao aparecer
    const ioc = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; ioc.unobserve(e.target);
      const el = e.target, fim = +el.dataset.conta, suf = el.dataset.suf || "", t0 = performance.now(), dur = 1100;
      (function q(now) { const k = Math.min(1, (now - t0) / dur), v = Math.round(fim * (1 - Math.pow(1 - k, 3))); el.textContent = v.toLocaleString("pt-BR") + suf; if (k < 1) requestAnimationFrame(q); })(t0);
    }), { root: sc, threshold: .6 });
    sc.querySelectorAll("[data-conta]").forEach(el => ioc.observe(el));
    const hd = tela.querySelector(".hd");
    let pend = false;
    // posições guardadas uma vez (e de novo quando o tamanho muda): rolar não força o navegador a medir tudo
    let posF = [], posK = [], topo = null;
    const mede = () => {
      const base = sc.getBoundingClientRect().top - sc.scrollTop;
      posF = fotos.map(f => { const b = f.parentElement.getBoundingClientRect(); return [f, b.top - base, b.height]; });
      posK = kins.map(k => { const b = k.parentElement.getBoundingClientRect(); return [k, b.top - base]; });
      topo = sc.querySelector(".ckh");
    };
    const quadro = () => {
      pend = false;
      const y = sc.scrollTop, h = sc.clientHeight, max = sc.scrollHeight - h;
      // leituras primeiro
      const rp = pcs.length ? pcs.map(pc => pc.getBoundingClientRect()) : null;
      // depois as escritas
      if (hd) hd.classList.toggle("vidro", y > 12);
      prog.style.setProperty("--pr", max > 0 ? (y / max).toFixed(4) : 0);
      for (const [k, t] of posK) { const top = t - y; if (top < -160 || top > h + 160) continue; const c = top / h, d = +k.dataset.kin > 0; k.style.transform = `translate3d(${((d ? -1 : 1) * c * 260 - (d ? 260 : 520)).toFixed(1)}px,0,0)`; }
      if (rp) pcs.forEach((pc, i) => { if (!rp[i + 1]) { pc.style.setProperty("--sc", 1); pc.style.setProperty("--br", 1); return; }
        const a = rp[i], b = rp[i + 1], cobre = Math.min(1, Math.max(0, 1 - (b.top - a.top - 12) / (a.height + 14)));
        pc.style.setProperty("--sc", (1 - cobre * .06).toFixed(3)); pc.style.setProperty("--br", (1 - cobre * .35).toFixed(3)); });
      for (const [f, t, hh] of posF) {
        const top = t - y; if (top + hh < -50 || top > h + 50) continue;
        const c = (top + hh / 2) / h - .5;
        f.style.transform = `translate3d(0,${(c * -38).toFixed(1)}px,0) scale(${(1.12 + Math.max(0, -c) * .08).toFixed(3)})`;
      }
      if (topo) topo.style.setProperty("--k", Math.min(1, y / topo.offsetHeight).toFixed(3));
    };
    mede();
    new ResizeObserver(() => { mede(); if (!pend) { pend = true; requestAnimationFrame(quadro); } }).observe(sc.firstElementChild || sc);
    sc.addEventListener("scroll", () => { if (!pend) { pend = true; requestAnimationFrame(quadro); } }, { passive: true });
    quadro();
    // carrosséis horizontais: o cartão do centro fica maior, os das pontas inclinam
    sc.querySelectorAll(".hs").forEach(hs => {
      if (hs.closest(".palco") || hs.id === "cf" || hs.classList.contains("auto")) return;
      let p2 = false;
      const f = () => { p2 = false; const r = hs.getBoundingClientRect(); const m = r.left + r.width / 2;
        [...hs.children].forEach(c => { const b = c.getBoundingClientRect(); const d = (b.left + b.width / 2 - m) / r.width; if (Math.abs(d) > 1.2) return;
          c.style.transform = `perspective(700px) rotateY(${(d * -10).toFixed(1)}deg) scale(${(1 - Math.min(.06, Math.abs(d) * .07)).toFixed(3)})`; }); };
      hs.addEventListener("scroll", () => { if (!p2) { p2 = true; requestAnimationFrame(f); } }, { passive: true });
      requestAnimationFrame(f);
    });
  }
  window.rolagemPremium = preparar;
})();
