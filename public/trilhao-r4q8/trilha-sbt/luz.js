/* Luz de estúdio em canvas: feixes com borda suave, brilho na fonte,
   poeira que só acende dentro do feixe e bokeh fora de foco. */
(() => {
  const PRESETS = {
    palco: { beams: [
      { x: -0.08, a: 0.55, sw: 0.16, sp: 0.21, ab: 0.30, c: [255, 236, 200], i: 1 },
      { x: 1.08, a: -0.55, sw: 0.16, sp: 0.17, ab: 0.30, c: [255, 236, 200], i: 1, ph: 2 },
      { x: 0.5, a: 0, sw: 0.05, sp: 0.11, ab: 0.20, c: [255, 196, 120], i: 0.55, ph: 1 },
    ], dust: 90, bokeh: 9 },
    bloco: { beams: [
      { x: 0.5, a: 0, sw: 0.07, sp: 0.13, ab: 0.34, c: [255, 240, 214], i: 0.9 },
    ], dust: 55, bokeh: 7 },
  };
  const R = (a, b) => a + Math.random() * (b - a);

  function criar(cv) {
    const cfg = PRESETS[cv.dataset.luz] || PRESETS.bloco;
    const ctx = cv.getContext("2d");
    let W = 0, H = 0, dpr = Math.min(1.25, window.devicePixelRatio || 1), ult = 0, vis = true, t0 = performance.now();
    const dust = [], bok = [];
    function medir() {
      const r = cv.parentElement.getBoundingClientRect();
      W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + "px"; cv.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dust.length = 0; bok.length = 0;
      for (let i = 0; i < cfg.dust; i++) dust.push({ x: R(0, W), y: R(0, H), r: R(.4, 1.6), vx: R(-.08, .08), vy: R(-.12, .02), f: R(0, 6.28), z: Math.random() });
      for (let i = 0; i < cfg.bokeh; i++) bok.push({ x: R(0, W), y: R(H * .05, H * .9), r: R(8, 26), f: R(0, 6.28), s: R(.15, .4), c: Math.random() < .6 ? [255, 214, 140] : [120, 170, 255], vx: R(-.05, .05) });
    }
    function feixes(t) {
      return cfg.beams.map(b => {
        const ang = b.a + Math.sin(t * b.sp + (b.ph || 0)) * b.sw; // ângulo a partir da vertical
        const onda = Math.sin(t * 0.45 + (b.ph || 0) * 2.1) * .5 + .5;          // acende e apaga devagar
        const fade = 0.15 + 0.85 * onda * onda * (3 - 2 * onda);
        const entra = Math.min(1, t / 2.5);
        return { ox: b.x * W, oy: -12, ang, ab: b.ab, c: b.c, i: b.i * fade * entra };
      });
    }
    const off = document.createElement("canvas"), octx = off.getContext("2d");
    function feixe(f, L) {
      if (off.width !== cv.width || off.height !== cv.height) { off.width = cv.width; off.height = cv.height; }
      octx.setTransform(dpr, 0, 0, dpr, 0, 0);
      octx.globalCompositeOperation = "source-over"; octx.clearRect(0, 0, W, H);
      const dir = Math.PI / 2 - f.ang; const [r, g, b] = f.c;
      const cg = octx.createConicGradient(dir - Math.PI, f.ox, f.oy);
      const N = 24, lim = f.ab * 2.2;
      cg.addColorStop(0, `rgba(${r},${g},${b},0)`);
      for (let k = 0; k <= N; k++) {
        const a = -lim + (2 * lim * k) / N;
        const v = Math.exp(-Math.pow(a / (f.ab * .62), 2)) * .55 + Math.exp(-Math.pow(a / (f.ab * .16), 2)) * .45; // halo + miolo
        cg.addColorStop(.5 + a / (2 * Math.PI), `rgba(${r},${g},${b},${v.toFixed(3)})`);
      }
      cg.addColorStop(1, `rgba(${r},${g},${b},0)`);
      octx.fillStyle = cg; octx.fillRect(0, 0, W, H);
      octx.globalCompositeOperation = "destination-in";
      const rg = octx.createRadialGradient(f.ox, f.oy, 0, f.ox, f.oy, L);
      rg.addColorStop(0, "rgba(0,0,0,1)"); rg.addColorStop(.18, "rgba(0,0,0,.85)"); rg.addColorStop(.45, "rgba(0,0,0,.4)"); rg.addColorStop(.75, "rgba(0,0,0,.1)"); rg.addColorStop(1, "rgba(0,0,0,0)");
      octx.fillStyle = rg; octx.fillRect(0, 0, W, H);
      ctx.save(); ctx.globalAlpha = Math.min(1, .5 * f.i);
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(off, 0, 0); ctx.restore();
    }
    function luzEm(x, y, fs) { // quanto de luz há num ponto (para a poeira)
      let s = 0;
      for (const f of fs) {
        const vx = x - f.ox, vy = y - f.oy; const d = Math.hypot(vx, vy); if (d < 1) continue;
        const a = Math.atan2(vx, vy); const diff = Math.abs(a - f.ang);
        const k = Math.max(0, 1 - diff / f.ab); s += k * k * f.i * Math.max(0, 1 - d / (H * 1.3));
      }
      return Math.min(1, s);
    }
    function quadro(now) {
      if (!vis || !cv.isConnected) return;
      if (now - ult < 32) { requestAnimationFrame(quadro); return; } ult = now;
      const t = (now - t0) / 1000;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      const fs = feixes(t); const L = H * 1.1;
      // bokeh ao fundo (fora de foco)
      for (const b of bok) {
        b.x += b.vx; if (b.x < -30) b.x = W + 30; if (b.x > W + 30) b.x = -30;
        const a = (Math.sin(t * b.s + b.f) * .5 + .5) * .16;
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        const [r, gg, bb] = b.c;
        g.addColorStop(0, `rgba(${r},${gg},${bb},${a * .55})`); g.addColorStop(.82, `rgba(${r},${gg},${bb},${a * .8})`); g.addColorStop(1, `rgba(${r},${gg},${bb},0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 6.283); ctx.fill();
      }
      // feixes: camadas de cones cada vez mais estreitos = borda suave e miolo mais forte
      for (const f of fs) {
        feixe(f, L);
      }
      // poeira: só aparece onde a luz bate
      for (const p of dust) {
        p.f += .02; p.x += p.vx + Math.sin(p.f) * .05; p.y += p.vy + Math.cos(p.f * .7) * .04;
        if (p.y < -5) { p.y = H + 5; p.x = R(0, W); } if (p.x < -5) p.x = W + 5; if (p.x > W + 5) p.x = -5;
        const l = luzEm(p.x, p.y, fs); if (l < .03) continue;
        const a = l * (.35 + p.z * .65);
        const rr = p.r * (p.z < .25 ? 2.4 : 1);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rr * 2.2);
        g.addColorStop(0, `rgba(255,248,230,${a})`); g.addColorStop(1, "rgba(255,240,210,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, rr * 2.2, 0, 6.283); ctx.fill();
      }
      // brilho da lâmpada + reflexo horizontal (anamórfico)
      for (const f of fs) {
        const gx = f.ox + Math.sin(f.ang) * 18, gy = Math.max(0, f.oy + Math.cos(f.ang) * 18);
        const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 60);
        g.addColorStop(0, `rgba(255,252,240,${.55 * f.i})`); g.addColorStop(.25, `rgba(255,226,170,${.22 * f.i})`); g.addColorStop(1, "rgba(255,210,150,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(gx, gy, 60, 0, 6.283); ctx.fill();
        ctx.save(); ctx.translate(gx, gy); ctx.scale(5, .35);
        const s = ctx.createRadialGradient(0, 0, 0, 0, 0, 22);
        s.addColorStop(0, `rgba(255,236,200,${.32 * f.i})`); s.addColorStop(1, "rgba(255,236,200,0)");
        ctx.fillStyle = s; ctx.beginPath(); ctx.arc(0, 0, 22, 0, 6.283); ctx.fill(); ctx.restore();
      }
      ctx.globalCompositeOperation = "source-over";
      requestAnimationFrame(quadro);
    }
    medir();
    new ResizeObserver(medir).observe(cv.parentElement);
    new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !vis) { vis = true; requestAnimationFrame(quadro); } vis = v; }).observe(cv);
    requestAnimationFrame(quadro);
  }
  window.acenderLuzes = raiz => raiz.querySelectorAll("canvas[data-luz]:not([data-on])").forEach(cv => { cv.dataset.on = 1; criar(cv); });
})();
