/* Trilha de Prêmios · kit de propostas da home
   Tecla L abre o menu de combinações (cor do app, ordem do topo, estilo dos 4 botões e personagem).
   Fica fora do build do Next: é injetado nos index.html do app. Se o app for exportado de novo,
   rodar de novo a injeção (ver comentário no fim do arquivo). */
(() => {
  if (window.__pkKit) return; window.__pkKit = 1;
  const A = '/trilhao-r4q8/propostas/assets/';
  // v2 (08/12): escolhas salvas antes do bordô virar padrão (ex.: marinho) deixam de valer
  const CHAVE = 'trilha:propostas-v2';
  const FORMATOS = { n1: '1', v1b: '1B', v1c: '1C', v1d: '1D', v1e: '1E', v1f: '1F' };
  const TEMAS = {
    marinho: ['Marinho', '#13306a', '#0c1f4a', '#07122f', '7,18,47', '#e3e9f8', '#2a5bd7'],
    royal: ['Royal', '#2f62dc', '#1b42ad', '#0f2a77', '12,32,96', '#e1e9ff', '#4a7dff'],
    oceano: ['Oceano', '#0b78b8', '#08568a', '#05375c', '4,38,66', '#dbeefa', '#1a9be0'],
    petroleo: ['Petróleo', '#12707e', '#0b4d58', '#06323a', '5,40,46', '#d9eef1', '#1b98aa'],
    esmeralda: ['Esmeralda', '#167c5a', '#0c5541', '#06352a', '6,42,32', '#dcf1e8', '#22a374'],
    bordo: ['Bordô', '#8e2340', '#5e1229', '#3a0818', '52,8,22', '#f8e1e6', '#c2365a'],
    cafe: ['Café', '#6b3d22', '#4a2814', '#2c170b', '40,20,8', '#f4e4d6', '#9a5a32'],
    uva: ['Uva', '#5c2fa8', '#3f1d7f', '#271050', '32,12,64', '#ece4fa', '#7c4ad6'],
    grafite: ['Grafite', '#3a4252', '#262c38', '#161a22', '20,24,32', '#e6e8ee', '#5a6478'],
    noite: ['Noite', '#1d1f2b', '#12131b', '#08090d', '8,9,13', '#f3ead6', '#3b3f58'],
  };
  const PERS = { nivel: 'Nível (hoje)', retrato: 'Retrato', corpo: 'Corpo inteiro', vitrine: 'Destaque escuro' };
  const MENUS = { atual: 'Atual', ref: 'Referência' };
  const PRONTAS = [
    ['Padrão aprovado', 'tudo em bordô, menos o dourado, personagem em destaque', 'atual.refesc.bordo.vitrine.atual'],
    ['Padrão em marinho', 'o mesmo, no marinho de antes', 'atual.refesc.marinho.vitrine.atual'],
    ['Versão anterior', 'os 4 botões brancos, para comparar', 'atual.n1.marinho.nivel.atual'],
    ['Proposta 1 · Marinho', 'banner no topo, botões da referência, personagem em retrato', 'topo.ref.marinho.retrato.ref'],
    ['Proposta 2 · Royal', 'banner no topo, app em azul royal, personagem de corpo inteiro', 'topo.ref.royal.corpo.ref'],
    ['Proposta 3 · Bordô', 'ordem atual, app em bordô, personagem em destaque escuro', 'atual.ref.bordo.vitrine.ref'],
    ['Proposta 4 · Tudo na cor do personagem', 'como a 3, com todos os botões em bordô, menos o dourado', 'atual.refesc.bordo.vitrine.ref'],
  ];
  // padrão aprovado em 06/12 (botões da referência, personagem em destaque escuro); em 07/12 a cor base virou o bordô
  const PADRAO = { ordem: 'atual', estilo: 'refesc', cor: 'bordo', pers: 'vitrine', menu: 'atual' };

  const valido = (e) => ({
    ordem: e.ordem === 'topo' ? 'topo' : 'atual',
    estilo: e.estilo === 'ref' || e.estilo === 'refesc' || FORMATOS[e.estilo] ? e.estilo : 'n1',
    cor: TEMAS[e.cor] ? e.cor : 'marinho',
    pers: PERS[e.pers] ? e.pers : 'nivel',
    menu: e.menu === 'ref' ? 'ref' : 'atual',
  });
  const deTexto = (t) => { const [ordem, estilo, cor, pers, menu] = String(t || '').split('.'); return valido({ ordem, estilo, cor, pers, menu }); };
  const emTexto = (e) => [e.ordem, e.estilo, e.cor, e.pers, e.menu].join('.');

  // cartão "R$ de volta" da Home: tirado em 06/12, fica guardado aqui no L
  const CHAVE_VOLTA = 'trilha:cartao-volta';
  let volta = 'off';
  try { if (localStorage.getItem(CHAVE_VOLTA) === 'on') volta = 'on'; } catch {}
  let est = { ...PADRAO };
  try { const s = localStorage.getItem(CHAVE); if (s) est = deTexto(s); } catch {}
  const url = new URL(location.href);
  if (url.searchParams.has('combo')) { est = deTexto(url.searchParams.get('combo')); }
  let abrirNoInicio = url.searchParams.has('propostas');
  if (abrirNoInicio) { try { sessionStorage.setItem('pk-pilula', '1'); } catch {} }
  if (url.searchParams.has('combo') || url.searchParams.has('propostas')) {
    const limpar = () => { const u = new URL(location.href); if (!u.searchParams.has('combo') && !u.searchParams.has('propostas')) return; u.searchParams.delete('combo'); u.searchParams.delete('propostas'); history.replaceState(history.state, '', u); }; limpar(); setTimeout(limpar, 1200);
  }

  /* ---------- estilos ---------- */
  const temasCss = Object.entries(TEMAS).map(([k, [, c1, c2, c3, ov, tint, viva]]) =>
    `html.pk-tema-${k}{--topo:${c1}!important;--barra-grad:linear-gradient(165deg,${c1} 0%,${c2} 55%,${c3} 100%)!important;--pk-1:${c1};--pk-2:${c2};--pk-3:${c3};--pk-ov:${ov};--pk-tint:${tint};--pk-viva:${viva}}`).join('\n');
  // blocos azuis do app (banners, cartões, pop-ups, jogos) e o tema escuro: refeitos na cor escolhida
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(' ');
  const BLOCO = ['.azul', '.bg-panel-gradient', '.bg-panel-deep', '.bg-panel-light'];
  const blocosCss = Object.entries(TEMAS).map(([k, [, h1, h2, h3, , htint]]) => {
    const c1 = rgb(h1), c2 = rgb(h2), c3 = rgb(h3), tint = rgb(htint), preto = [0, 0, 0], branco = [255, 255, 255];
    const vars = `--color-bg-base:${mix(c3, preto, .25)};--color-elev:${mix(c3, c2, .35)};--color-surface:${mix(c3, c2, .55)};--color-line:${mix(c2, branco, .14)};` +
      `--color-panel:${mix(c2, c3, 0)};--color-panel-light:${mix(c1, c1, 0)};--color-panel-deep:${mix(c3, c2, .2)};--color-bar:${mix(c3, preto, .45)};` +
      `--color-tile-top:${mix(c2, c3, .3)};--color-tile-bottom:${mix(c3, preto, .1)};--color-tile-lit:${mix(c2, c1, .5)};--color-popover:${mix(c3, c2, .3)};--color-sheet:${mix(c3, preto, .1)};` +
      `--color-tip:${mix(c3, c2, .6)};--color-overlay-mid:${mix(c3, preto, .05)};--color-tile-mid:${mix(c3, c2, .45)};--color-tile-end:${mix(c3, preto, .15)};--color-tile-lit-mid:${mix(c2, c3, .2)};--color-tile-lit-end:${mix(c3, preto, .1)};` +
      `--color-ambient-top:${mix(c2, c1, .3)};--color-ambient-mid:${mix(c3, c2, .5)};--color-ambient-glow:${mix(c1, c1, 0)};--color-ambient-glow-deep:${mix(c2, c3, .3)};--color-vignette:${mix(c3, preto, .6)};` +
      `--color-stage-glow:${mix(c2, c1, .3)};--color-stage-mid:${mix(c3, c2, .3)};--color-muted:${mix(tint, c2, .3)};--color-placeholder:${mix(tint, c2, .5)};--color-volume-muted:${mix(tint, c2, .35)}`;
    const t = `html.pk-tema-${k}`;
    // só os blocos (banners, cartões, pop-ups): o fundo da página e os textos ficam como no padrão aprovado
    // detalhes em azul (miniaturas, linhas de destaque) também seguem a cor, sem mexer no fundo
    return `${t}{--color-panel-light:${mix(c1, c1, 0)};--color-panel-deep:${mix(c2, c2, 0)}}\n` +
      `${BLOCO.map((b) => `${t} ${b}`).join(',')}{${vars};--color-cream:${mix(branco, tint, .25)}}\n` +
      `@media (min-width:1024px){${BLOCO.map((b) => `${t} .pc\\:${b.slice(1)}`).join(',')}{${vars};--color-cream:${mix(branco, tint, .25)}}}`;
  }).join('\n');
  const css = `
${temasCss}
${blocosCss}
html.pk-on span[class*="7,18,47"]{background:linear-gradient(90deg,rgba(var(--pk-ov),.88) 0%,rgba(var(--pk-ov),.35) 70%,transparent)!important}
html[data-tema=escuro].pk-on{--pk-tint:rgba(255,255,255,.08)}

/* ordem: banner logo abaixo dos stories */
html.pk-topo [data-pk-pai]{display:flex;flex-direction:column}
html.pk-topo [data-pk-o]{order:9}
html.pk-topo [data-pk-o="0"]{order:0}html.pk-topo [data-pk-o="1"]{order:1}html.pk-topo [data-pk-o="2"]{order:2}
html.pk-topo [data-pk-o="3"]{order:3}html.pk-topo [data-pk-o="4"]{order:4}html.pk-topo [data-pk-o="5"]{order:5}
html.pk-topo [data-pk-o="1"]{margin-top:16px}

/* estilo referência: número grande, ícone 3D, trevo dourado */
html.pk-ref .rb-grade{display:none!important}
.pk-grade{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
@media (min-width:1024px){.pk-grade{grid-template-columns:repeat(4,minmax(0,1fr))}}
.pk-b{position:relative;display:flex;flex-direction:column;min-height:142px;padding:16px;border-radius:18px;cursor:pointer;
  background:rgb(var(--color-surface));color:rgb(var(--color-cream));border:1px solid rgba(74,48,12,.09);
  box-shadow:0 1px 0 rgba(74,48,12,.04),0 10px 24px -14px rgba(74,48,12,.35);transition:transform .12s ease;-webkit-tap-highlight-color:transparent;overflow:hidden;isolation:isolate}
.pk-b:active{transform:scale(.97)}
.pk-ic{position:absolute;top:12px;right:12px;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:var(--pk-tint)}
.pk-ic img{width:32px;height:32px;object-fit:contain}
.pk-val{margin-top:auto;font-family:var(--font-display),var(--font-sans),sans-serif;font-weight:800;font-size:38px;line-height:1.05;letter-spacing:-.02em;font-variant-numeric:tabular-nums;white-space:nowrap}
.pk-rot{margin-top:4px;font-size:13px;line-height:1.25;color:rgb(var(--color-muted));max-width:90%}
.pk-b.pk-ouro{background:linear-gradient(155deg,#ffd866,#efa21a);color:#2b1d00;border-color:transparent;overflow:visible}
.pk-b.pk-ouro .pk-ic{background:none;width:auto;height:auto;top:-14px;right:-6px}
.pk-b.pk-ouro .pk-ic img{width:82px;height:82px;filter:drop-shadow(0 8px 10px rgba(0,0,0,.25))}
.pk-b.pk-ouro .pk-val{font-size:44px}
.pk-b.pk-ouro .pk-rot{color:rgba(43,29,0,.72)}

/* referência escura: todos os botões na cor do cartão do personagem (a cor do app), menos o dourado */
html.pk-refesc .pk-b:not(.pk-ouro){background:radial-gradient(120% 90% at 100% 0%,rgba(255,255,255,.10),transparent 55%),var(--barra-grad);color:#fff;border-color:transparent;box-shadow:0 10px 24px -12px rgba(var(--pk-ov),.75)}
/* ícones 3D (bordô e dourado) sobre um disco creme, para não sumirem no fundo escuro */
html.pk-refesc .pk-b:not(.pk-ouro) .pk-ic{background:radial-gradient(circle at 50% 35%,#fffaf2 0%,#fbe9d2 100%);box-shadow:0 0 0 3px rgba(255,255,255,.14),0 6px 14px rgba(0,0,0,.28)}
html.pk-refesc .pk-b:not(.pk-ouro) .pk-rot{color:rgba(255,255,255,.72)}
html.pk-refesc .pk-b:not(.pk-ouro) .pk-seta{color:#ffb27a}
html.pk-refesc .pk-av.retrato .pk-palco{background:radial-gradient(90% 120% at 50% 110%,rgba(255,255,255,.22),transparent 60%),rgba(255,255,255,.08)}
html.pk-refesc .pk-av.corpo .pk-chao{background:rgba(255,255,255,.14)}

/* personagem · comum */
.pk-av img.pk-boneco{position:absolute;max-width:none;transform-origin:50% 100%;animation:pk-respira 3.4s ease-in-out infinite;pointer-events:none}
.pk-av .pk-brilho{position:absolute;width:18px;pointer-events:none;animation:pk-pisca 2.6s ease-in-out infinite}
.pk-av .pk-brilho.b2{animation-delay:1.3s;width:13px}
.pk-pula{animation:pk-pula .7s cubic-bezier(.3,.7,.4,1) 1!important}
.pk-seta{display:inline-flex;align-items:center;gap:4px;font-weight:700;font-size:13px;color:rgb(var(--color-marca-deep))}
.pk-seta svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}

/* 1 · retrato: busto num palco na cor do tema, texto embaixo */
.pk-av.retrato{padding:0}
.retrato .pk-palco{position:relative;height:96px;margin:8px 8px 0;border-radius:12px;overflow:hidden;
  background:radial-gradient(90% 120% at 50% 110%,rgba(255,255,255,.22),transparent 60%),var(--barra-grad)}
.retrato .pk-palco::after{content:"";position:absolute;left:50%;bottom:5px;width:64px;height:14px;margin-left:-32px;border-radius:50%;background:rgba(0,0,0,.28);filter:blur(1px)}
.retrato img.pk-boneco{height:84px;left:50%;margin-left:-23px;bottom:9px;z-index:1}
.retrato .pk-brilho{left:14px;top:12px}.retrato .pk-brilho.b2{left:auto;right:16px;top:44px}
.retrato .pk-txt{padding:9px 14px 12px}
.retrato b{display:block;font-size:15px;line-height:1.2}

/* 2 · corpo inteiro: boneco de pé com sombra no chão, "+3 looks" à esquerda */
.pk-av.corpo .pk-chao{position:absolute;right:14px;bottom:10px;width:70px;height:14px;border-radius:50%;background:var(--pk-tint)}
.corpo img.pk-boneco{height:126px;right:17px;bottom:13px;z-index:1}
.corpo .pk-novo{align-self:flex-start;font-size:10.5px;font-weight:800;letter-spacing:.06em;color:#fff;background:rgb(var(--color-marca));padding:3px 7px;border-radius:6px}
.corpo .pk-val{font-size:34px}
.corpo .pk-rot{max-width:54%}
.corpo .pk-brilho{right:12px;top:12px}

/* 3 · destaque escuro: cartão na cor do tema, busto saindo de baixo com aro dourado */
.pk-av.vitrine{background:var(--barra-grad);color:#fff;border-color:transparent}
.vitrine .pk-aro{position:absolute;right:-14px;top:30px;width:110px;height:110px;border-radius:50%;
  background:radial-gradient(circle,rgba(247,183,51,.38) 0%,rgba(247,183,51,.12) 55%,transparent 70%)}
.vitrine img.pk-boneco{width:94px;right:-10px;top:38px;z-index:1}
.vitrine .pk-eye{font-size:10.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#f7b733;position:relative;z-index:2}
.vitrine b{display:block;font-family:var(--font-display),var(--font-sans),sans-serif;font-size:18px;line-height:1.1;margin-top:4px;max-width:50%;position:relative;z-index:2}
.vitrine .pk-btn{margin-top:auto;align-self:flex-start;position:relative;z-index:2;display:inline-flex;align-items:center;gap:5px;background:#fff;color:var(--pk-1);font-weight:800;font-size:13px;padding:7px 12px;border-radius:999px;box-shadow:0 4px 10px rgba(0,0,0,.25)}
.vitrine .pk-btn svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.vitrine .pk-brilho{right:86px;top:14px;z-index:2}.vitrine .pk-brilho.b2{right:10px;top:12px}

/* menu de baixo no modelo da referência */
html.pk-menuref nav[data-pk-nav-orig]{display:none!important}
.pk-nav{position:relative;display:grid;grid-template-columns:repeat(5,1fr);align-items:end;padding:10px 6px calc(14px + env(safe-area-inset-bottom));
  border-radius:24px 24px 0 0;background:linear-gradient(180deg,var(--pk-2),var(--pk-3));box-shadow:0 -8px 22px -8px rgba(var(--pk-ov),.55)}
.pk-nav a{display:flex;flex-direction:column;align-items:center;gap:5px;color:rgba(255,255,255,.78);font:600 12px var(--font-sans),sans-serif;text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
.pk-nav a i{position:relative;width:52px;height:32px;border-radius:12px;display:grid;place-items:center;transition:background .2s}
.pk-nav svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.pk-nav a.on{color:#fff;font-weight:800}
.pk-nav a.on i{background:var(--pk-viva);box-shadow:0 4px 12px -4px rgba(0,0,0,.45)}
.pk-nav a i b{position:absolute;top:-6px;right:2px;min-width:18px;height:18px;border-radius:9px;background:#22b35e;color:#fff;font:800 11px/18px var(--font-sans),sans-serif;text-align:center;box-shadow:0 0 0 2px var(--pk-2)}
.pk-nav .pk-centro{position:relative;top:-2px;gap:4px;color:#f7c34a;font:800 12px ui-monospace,Menlo,Consolas,monospace;letter-spacing:-.02em}
.pk-nav .pk-centro span{width:70px;height:70px;margin-top:-40px;border-radius:50%;display:grid;place-items:center;
  background:radial-gradient(circle at 50% 35%,color-mix(in srgb,var(--pk-viva),#fff 12%),var(--pk-viva) 60%,color-mix(in srgb,var(--pk-viva),#000 25%));
  border:3.5px solid #f2b93b;box-shadow:0 0 0 4px var(--pk-2),0 10px 18px rgba(0,0,0,.4)}
.pk-nav .pk-centro img{width:44px;height:44px;filter:drop-shadow(0 -1px 0 rgba(255,255,255,.5)) drop-shadow(0 3px 3px rgba(0,0,0,.45));animation:pk-flutua 3.2s ease-in-out infinite}
@keyframes pk-flutua{0%,100%{transform:translateY(1px) rotate(-3deg)}50%{transform:translateY(-4px) rotate(3deg)}}
@media (prefers-reduced-motion:reduce){.pk-nav *{animation:none!important}}
/* créditos no centro do header do Lojão */
.pk-saldo{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;align-items:center;gap:6px;padding:6px 12px 6px 7px;border-radius:999px;
  background:rgba(255,255,255,.14);box-shadow:inset 0 0 0 1px rgba(255,255,255,.18);color:#fff;cursor:pointer;white-space:nowrap;z-index:2}
.pk-saldo img{width:24px;height:24px}
.pk-saldo b{font:800 16px var(--font-display),var(--font-sans),sans-serif;letter-spacing:-.01em;font-variant-numeric:tabular-nums}
.pk-saldo small{font:600 11.5px var(--font-sans),sans-serif;color:rgba(255,255,255,.72)}

/* mini loja do personagem */
main .grid > button[data-pk-preco]::before{content:"";position:absolute;z-index:3;left:5px;top:5px;width:20px;height:20px;border-radius:50%;
  background:rgba(23,32,61,.82) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2.6' stroke-linecap='round'%3E%3Crect x='5' y='11' width='14' height='10' rx='2'/%3E%3Cpath d='M8 11V8a4 4 0 0 1 8 0v3'/%3E%3C/svg%3E") center/11px no-repeat}
main .grid > button[data-pk-preco][aria-pressed="true"]::after{content:attr(data-pk-preco);position:absolute;z-index:3;left:50%;bottom:5px;transform:translateX(-50%);
  padding:2px 7px 2px 21px;border-radius:999px;background:#fff url("/trilhao-r4q8/app/arte/icones/moeda.webp") 4px center/14px no-repeat;color:#17203d;
  font:800 11px/1.4 var(--font-sans),sans-serif;box-shadow:0 2px 6px rgba(0,0,0,.18)}
main .grid > button[data-pk-preco] img{opacity:1!important;filter:none!important}
body:has(.pk-saldo) main a[aria-label="Extrato de créditos"]{display:none!important}
html[class*="pk-tema-"] .bg-arco-gradient{background-image:linear-gradient(90deg,var(--pk-2),var(--pk-viva))!important}
[data-pk-cabe="sim"]{order:0}[data-pk-cabe="outro"]{order:-1}[data-pk-cabe="nao"]{order:2}[data-pk-cabe="esgotado"]{order:3}[data-pk-cabe="fim"]{order:4}
main .grid > button[data-pk-preco] > span.absolute.right-1.top-1{display:none}
.pk-lojinha{display:flex;align-items:center;gap:10px;margin-bottom:8px;padding:10px 10px 10px 12px;border-radius:16px;background:#17203d;color:#fff;box-shadow:0 10px 24px -10px rgba(0,0,0,.5)}
.pk-lojinha.solta{position:fixed;left:12px;right:12px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:40;max-width:420px;margin:0 auto}
.pk-lj-fotos{display:flex;flex:none}
.pk-lj-fotos img{width:34px;height:34px;border-radius:50%;object-fit:contain;background:#f3e3c8;border:2px solid #17203d;margin-left:-10px}
.pk-lj-fotos img:first-child{margin-left:0}
.pk-lj-txt{flex:1;min-width:0;line-height:1.25}
.pk-lj-txt b{display:block;font-size:13.5px}
.pk-lj-txt span{display:flex;align-items:center;gap:4px;font-size:12px;color:rgba(255,255,255,.75);white-space:nowrap}.pk-lj-txt span b{display:inline;font-size:12.5px;color:#fff}
.pk-lj-txt span img{width:14px;height:14px}
.pk-lojinha button{flex:none;border:0;cursor:pointer;border-radius:12px;padding:10px 13px;font:800 13.5px var(--font-sans),sans-serif;color:#fff;background:linear-gradient(180deg,#f26a12,#e04d00);box-shadow:0 6px 14px -6px rgba(224,77,0,.8)}
.pk-pop{position:fixed;inset:0;z-index:9990;background:rgba(10,14,30,0);display:flex;align-items:flex-end;justify-content:center;transition:background .2s}
.pk-pop.on{background:rgba(10,14,30,.55)}
.pk-pop-folha{position:relative;width:100%;max-width:440px;max-height:86dvh;overflow:auto;background:#fffaf3;color:#17203d;border-radius:24px 24px 0 0;padding:20px 18px calc(18px + env(safe-area-inset-bottom));transform:translateY(100%);transition:transform .22s ease}
.pk-pop.on .pk-pop-folha{transform:none}
@media (min-width:1024px){.pk-pop{align-items:center}.pk-pop-folha{border-radius:24px}}
.pk-pop-x{position:absolute;top:12px;right:12px;width:34px;height:34px;border-radius:50%;border:0;background:#f1ece2;font-size:19px;cursor:pointer;color:#17203d}
.pk-pop h3{font:800 20px var(--font-display),var(--font-sans),sans-serif;margin:2px 40px 4px 0}
.pk-pop-saldo{display:flex;align-items:center;gap:5px;font-size:13.5px;color:#5d6278;margin:0 0 12px}
.pk-pop-saldo img{width:18px;height:18px}.pk-pop-saldo b{color:#17203d}
.pk-pop-ok{margin:0 0 10px;padding:9px 12px;border-radius:12px;background:#e3f6ea;color:#137a3e;font-weight:700;font-size:13.5px}
.pk-pop ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.pk-pop li{display:flex;align-items:center;gap:12px;padding:8px 8px 8px 8px;border-radius:16px;background:#fff;border:1px solid rgba(74,48,12,.09)}
.pk-pop-foto{flex:none;width:56px;height:56px;border-radius:12px;background:radial-gradient(120% 100% at 50% 20%,#f6e2c8 0%,#eccfa9 62%,#dfb98b 100%);display:grid;place-items:center}
.pk-pop-foto img{width:50px;height:50px;object-fit:contain}
.pk-pop li div{flex:1;min-width:0}.pk-pop li b{display:block;font-size:14.5px}.pk-pop li small{font-size:12.5px;color:#5d6278}
.pk-pop li button{flex:none;display:flex;align-items:center;gap:5px;border:0;cursor:pointer;border-radius:999px;padding:8px 12px;background:#17203d;color:#fff;font:800 13.5px var(--font-sans),sans-serif}
.pk-pop li button img{width:16px;height:16px}
.pk-pop button:disabled{opacity:.45;cursor:not-allowed}
.pk-pop-tudo{margin-top:14px;width:100%;display:flex;align-items:center;justify-content:center;gap:6px;border:0;cursor:pointer;border-radius:14px;padding:15px;font:800 15px var(--font-sans),sans-serif;color:#fff;background:linear-gradient(180deg,#f26a12,#e04d00);box-shadow:0 10px 22px -10px rgba(224,77,0,.8)}
.pk-pop-tudo img{width:18px;height:18px}
.pk-pop-nota{margin:10px 0 0;text-align:center;font-size:12px;color:#8b8f9f}

/* trilha: baús sempre coloridos; o disponível balança; personagem em cima da parada */
img[src*="/maps/bau-"]{filter:drop-shadow(0 6px 6px rgba(0,0,0,.45))!important}
button[data-pk-bau]{z-index:2}
button[data-pk-bau=disponivel]{animation:none!important}
button[data-pk-bau=disponivel] img{transform-origin:50% 95%;animation:pk-balanca 1.4s ease-in-out infinite}
button[data-pk-bau=bloqueado]::after{content:"";position:absolute;right:-2px;bottom:2px;width:18px;height:18px;border-radius:50%;
  background:rgba(23,32,61,.85) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2.6' stroke-linecap='round'%3E%3Crect x='5' y='11' width='14' height='10' rx='2'/%3E%3Cpath d='M8 11V8a4 4 0 0 1 8 0v3'/%3E%3C/svg%3E") center/10px no-repeat;box-shadow:0 0 0 2px rgba(255,255,255,.7)}
div[class*="-translate-y-[92%]"][class*="pointer-events-none"]{translate:-50% -97%;z-index:3}
@keyframes pk-balanca{0%,100%{transform:rotate(0)}15%{transform:rotate(-9deg)}30%{transform:rotate(8deg)}45%{transform:rotate(-6deg)}60%{transform:rotate(4deg)}75%{transform:rotate(0)}}
@media (prefers-reduced-motion:reduce){button[data-pk-bau] img{animation:none!important}}
@keyframes pk-respira{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-2px) rotate(-1deg)}}
@keyframes pk-pula{0%{transform:translateY(0)}30%{transform:translateY(-14px) rotate(-3deg)}55%{transform:translateY(0)}72%{transform:translateY(-5px)}100%{transform:translateY(0)}}
@keyframes pk-pisca{0%,100%{opacity:.15;transform:scale(.6) rotate(0)}50%{opacity:1;transform:scale(1) rotate(25deg)}}
@media (prefers-reduced-motion:reduce){.pk-av *{animation:none!important}}

/* cartão R$ de volta: escondido, a não ser que ligue no L */
html:not(.pk-volta) [data-pk-volta]{display:none!important}
/* ---------- menu do L ---------- */
.pk-menu{position:fixed;z-index:9999;top:16px;right:16px;bottom:16px;width:340px;overflow:auto;background:#fff;color:#17203d;border-radius:20px;
  box-shadow:0 24px 60px -12px rgba(0,0,0,.45);padding:18px 18px 20px;font:500 14px/1.4 var(--font-sans),system-ui,sans-serif;
  transform:translateX(calc(100% + 24px));transition:transform .25s ease;scrollbar-width:thin}
.pk-menu.on{transform:none}
.pk-menu h2{font:800 19px/1.15 var(--font-display),var(--font-sans),sans-serif;margin:0 30px 4px 0}
.pk-menu .pk-lead{color:#5d6278;font-size:12.5px;margin:0 0 14px}
.pk-menu h3{font:700 11.5px var(--font-sans),sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#5d6278;margin:16px 0 8px}
.pk-menu .pk-x{position:absolute;top:12px;right:12px;width:32px;height:32px;border-radius:50%;background:#f1ece2;font-size:18px;line-height:32px;text-align:center;cursor:pointer;border:0;color:#17203d}
.pk-seg{display:flex;flex-wrap:wrap;gap:6px}
.pk-seg button,.pk-prontas button{font:inherit;cursor:pointer;border:1px solid rgba(74,48,12,.12);background:#fff;color:#17203d;border-radius:999px;padding:8px 12px;font-weight:600;font-size:13px}
.pk-seg button[aria-pressed=true]{background:#17203d;color:#fff;border-color:#17203d}
.pk-seg button:disabled{opacity:.4;cursor:not-allowed}
.pk-prontas{display:grid;gap:6px}
.pk-prontas button{text-align:left;border-radius:12px;padding:9px 12px}
.pk-prontas button b{display:block;font-size:13.5px}.pk-prontas button span{color:#5d6278;font-weight:500;font-size:12.5px}
.pk-prontas button[aria-pressed=true]{border-color:#17203d;box-shadow:inset 0 0 0 1px #17203d}
.pk-cores{display:grid;grid-template-columns:repeat(5,1fr);gap:10px 4px}
.pk-cores button{display:flex;flex-direction:column;align-items:center;gap:5px;font:600 11.5px var(--font-sans),sans-serif;color:#5d6278;background:none;border:0;cursor:pointer;padding:0}
.pk-cores i{width:36px;height:36px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}
.pk-cores button[aria-pressed=true]{color:#17203d}.pk-cores button[aria-pressed=true] i{box-shadow:0 0 0 2px #fff,0 0 0 4px #17203d}
.pk-nota{font-size:12px;color:#8a6a2a;margin:6px 0 0}
.pk-copiar{margin-top:16px;width:100%;padding:11px;border-radius:12px;background:#17203d;color:#fff;font:700 14px var(--font-sans),sans-serif;border:0;cursor:pointer}
.pk-copiar.ok{background:#1b8a64}
.pk-dica{margin-top:10px;text-align:center;font-size:12px;color:#8b8f9f}
.pk-dica kbd{font:700 11px var(--font-sans),sans-serif;background:#f1ece2;border-radius:5px;padding:2px 6px}
.pk-pilula{position:fixed;z-index:9998;right:14px;bottom:calc(112px + env(safe-area-inset-bottom));background:#17203d;color:#fff;border:0;border-radius:999px;padding:10px 14px;font:800 13px var(--font-sans),sans-serif;box-shadow:0 10px 20px -6px rgba(0,0,0,.45);cursor:pointer}
@media (min-width:1024px){.pk-pilula{bottom:24px}}
body:has(.pk-pop) .pk-pilula,body:has([role="dialog"]) .pk-pilula{display:none}
/* Meus números: cada número vira um bilhete (só visual) */
[data-pk-numeros]{gap:8px!important;filter:drop-shadow(0 3px 4px rgba(70,20,20,.16))}
[data-pk-numeros] > span{position:relative;overflow:hidden;padding:17px 4px 9px!important;border:0!important;border-radius:12px!important;
  background:radial-gradient(120% 90% at 50% 0%,#fffef9,#fbf0d8)!important;color:var(--pk-1,#5e1229)!important;font-size:16px!important;letter-spacing:.04em!important;
  box-shadow:inset 0 0 0 1.5px #e6bf6a,inset 0 -10px 14px -12px rgba(184,134,40,.45);
  -webkit-mask:radial-gradient(circle 5px at 0 58%,#0000 96%,#000) left/51% 100% no-repeat,radial-gradient(circle 5px at 100% 58%,#0000 96%,#000) right/51% 100% no-repeat;
          mask:radial-gradient(circle 5px at 0 58%,#0000 96%,#000) left/51% 100% no-repeat,radial-gradient(circle 5px at 100% 58%,#0000 96%,#000) right/51% 100% no-repeat;
  animation:pk-bilhete .5s cubic-bezier(.2,.8,.3,1.25) both;animation-delay:calc(var(--pk-i,0) * 40ms)}
[data-pk-numeros] > span::before{content:"";position:absolute;left:50%;top:4px;width:11px;height:11px;margin-left:-5.5px;
  background:url("/trilhao-r4q8/app/arte/icones/trevo.webp") center/contain no-repeat}
[data-pk-numeros] > span::after{content:"";position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(105deg,transparent 30%,rgba(255,255,255,.9) 50%,transparent 70%);transform:translateX(-130%);
  animation:pk-brilho 1.1s ease-in-out both;animation-delay:calc(.45s + var(--pk-i,0) * 40ms)}
@keyframes pk-bilhete{from{opacity:0;transform:translateY(10px) scale(.9)}to{opacity:1;transform:none}}
@keyframes pk-brilho{to{transform:translateX(130%)}}
@media (prefers-reduced-motion:reduce){[data-pk-numeros] > span,[data-pk-numeros] > span::after{animation:none}}
/* Meus números: os 6 sorteios parceiros (banner + contagem + botão) no lugar da lista do app */
main:has(> .pk-sorteios) > [data-pk-sorteios-orig],main:has(> .pk-sorteios) > p:first-child{display:none!important}
.pk-sorteios{display:flex;flex-direction:column;gap:16px;margin-top:2px}
@media (min-width:1024px){.pk-sorteios{display:grid;grid-template-columns:1fr 1fr;align-items:start;gap:20px}.pk-sort-banner[data-id="bolada-pix"]{aspect-ratio:2790/1610}}
.pk-sort{border-radius:22px;overflow:hidden;background:linear-gradient(165deg,var(--pk-1,#8e2340),var(--pk-3,#3a0818));box-shadow:0 14px 30px -18px rgba(0,0,0,.65)}
.pk-sort-banner{position:relative;aspect-ratio:2/1;background:linear-gradient(135deg,var(--pk-2,#5e1229),var(--pk-3,#3a0818))}
.pk-sort-banner img{display:block;width:100%;height:100%;object-fit:cover}
.pk-sort-banner[data-id="sonhos-buq"]{aspect-ratio:2790/1610;overflow:hidden;background:#fff}.pk-sort-banner[data-id="sonhos-buq"] img{position:absolute;width:122.08%;height:105.78%;left:-11.18%;top:-3.11%;max-width:none;object-fit:fill}
.pk-sort-ph{display:none;position:absolute;inset:0;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:#fff;text-align:center}
.pk-sort-ph b{font-size:22px;font-weight:800}.pk-sort-ph i{font-style:normal;font-weight:800;font-size:28px;color:#ffcf5a}
.pk-sort-banner.sem img{display:none}.pk-sort-banner.sem .pk-sort-ph{display:flex}
.pk-sort-corpo{padding:12px 12px 13px}
.pk-sort-tempo{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.pk-sort-tempo > div{border-radius:12px;background:rgba(255,255,255,.11);padding:7px 0 5px;text-align:center;color:#fff}
.pk-sort-tempo b{display:block;font-size:21px;font-weight:800;line-height:1;font-variant-numeric:tabular-nums}
.pk-sort-tempo small{font-size:10px;font-weight:600;opacity:.72}
.pk-sort-btn{position:relative;overflow:hidden;margin-top:10px;width:100%;height:56px;border:0;border-radius:16px;display:flex;align-items:center;gap:10px;padding:0 12px 0 14px;cursor:pointer;
  color:#fff;font:800 16.5px/1 var(--font-sans),sans-serif;background:linear-gradient(180deg,#ff8f24,#f0600c);
  box-shadow:0 10px 20px -8px rgba(240,96,12,.85),inset 0 1px 0 rgba(255,255,255,.4),inset 0 -3px 0 rgba(0,0,0,.12)}
.pk-sort-btn .pk-sort-tit,.pk-sort-btn em{white-space:nowrap}
.pk-sort-btn:active{transform:translateY(1px) scale(.99)}
.pk-sort-btn .pk-sort-ic{display:flex;width:32px;height:32px;border-radius:10px;align-items:center;justify-content:center;background:rgba(255,255,255,.2)}
.pk-sort-btn em{margin-left:auto;font-style:normal;font-size:13px;font-weight:800;background:#fff;color:#c2410c;border-radius:999px;padding:6px 10px}
.pk-sort-btn .pk-sort-seta{display:flex;width:30px;height:30px;border-radius:50%;align-items:center;justify-content:center;background:rgba(0,0,0,.16);transition:transform .25s}
.pk-sort-btn[aria-expanded="true"] .pk-sort-seta{transform:rotate(180deg)}
.pk-sort-lista{margin-top:10px;border-radius:16px;background:#fffaf0;padding:10px}
.pk-sort-lista[hidden]{display:none}
.pk-sort-prova{margin:16px 2px 8px;font-size:14px;font-weight:800;color:var(--pk-1,#5e1229)}
.pk-sort-lista .pk-nums{display:grid;grid-template-columns:repeat(3,1fr)}
.pk-sort-copiar{display:flex;margin:10px auto 2px;align-items:center;gap:6px;border:0;border-radius:999px;background:#fff;box-shadow:inset 0 0 0 1.5px #e6bf6a;color:var(--pk-1,#5e1229);font:700 13px var(--font-sans),sans-serif;padding:8px 14px;cursor:pointer}
@media (max-width:760px){
  .pk-menu{top:auto;left:0;right:0;bottom:0;width:auto;max-height:80dvh;border-radius:22px 22px 0 0;padding-bottom:calc(20px + env(safe-area-inset-bottom));transform:translateY(105%)}
}
`;
  const st = document.createElement('style'); st.id = 'pk-estilo'; st.textContent = css;

  /* ---------- aplica no app ---------- */
  // Referência e Referência escura usam a mesma grade; a escura pinta tudo na cor do personagem, menos o dourado
  const ehRef = () => est.estilo === 'ref' || est.estilo === 'refesc';
  function classes() {
    const h = document.documentElement;
    [...h.classList].filter((c) => c.startsWith('pk-')).forEach((c) => h.classList.remove(c));
    h.classList.add('pk-on', 'pk-tema-' + est.cor, 'pk-pers-' + est.pers);
    if (est.ordem === 'topo') h.classList.add('pk-topo');
    if (ehRef()) h.classList.add('pk-ref');
    if (est.estilo === 'refesc') h.classList.add('pk-refesc');
    if (est.menu === 'ref') h.classList.add('pk-menuref');
    if (volta === 'on') h.classList.add('pk-volta');
  }
  function salvar() { try { localStorage.setItem(CHAVE, emTexto(est)); localStorage.setItem(CHAVE_VOLTA, volta); } catch {} }
  function formatoDoApp() {
    if (!FORMATOS[est.estilo]) return;
    try { if (localStorage.getItem('trilha:formato-botoes') === est.estilo) return; localStorage.setItem('trilha:formato-botoes', est.estilo); } catch {}
    dispatchEvent(new Event('trilha:formato-botoes'));
  }

  const num = (a, d) => { const m = (a?.querySelector('strong')?.textContent || '').match(/[\d.]+/); return m ? m[0] : d; };
  const seta = '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const lapis = '<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/></svg>';
  const brilhos = `<img class="pk-brilho" src="${A}brilho.webp" alt=""><img class="pk-brilho b2" src="${A}brilho.webp" alt="">`;
  // usa o personagem que a pessoa montou no app (o app guarda um PNG dele); sem isso, o padrão
  function fotoAvatar() {
    try { const l = JSON.parse(localStorage.getItem('tdp:avatar-png:v1') || '[]'); const u = l.filter((x) => x && x.png).sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0))[0]; if (u) return { src: u.png, id: String(u.savedAt || u.key.length) }; } catch {}
    return { src: A + 'personagem.webp', id: 'padrao' };
  }
  const boneco = () => `<img class="pk-boneco" src="${fotoAvatar().src}" alt="Seu personagem">`;

  function cartaoPersonagem() {
    if (est.pers === 'retrato') return `<a class="pk-b pk-av retrato" data-pk-ir="personagem"><div class="pk-palco">${brilhos}${boneco()}</div><div class="pk-txt"><b>Meu personagem</b><span class="pk-seta">Editar look ${seta}</span></div></a>`;
    if (est.pers === 'corpo') return `<a class="pk-b pk-av corpo" data-pk-ir="personagem"><span class="pk-novo">NOVO</span><span class="pk-chao"></span>${brilhos}${boneco()}<span class="pk-val">+3</span><span class="pk-rot">looks novos no provador</span></a>`;
    return `<a class="pk-b pk-av vitrine" data-pk-ir="personagem"><span class="pk-aro"></span>${brilhos}${boneco()}<span class="pk-eye">Seu personagem</span><b>Troque o look</b><span class="pk-btn">${lapis}Editar</span></a>`;
  }
  function htmlGrade(orig) {
    const a = [...orig.querySelectorAll(':scope > a')];
    const card = (i, cls, ic, val, rot) => `<a class="pk-b ${cls}" data-pk-i="${i}"><span class="pk-ic"><img src="${A}${ic}" alt=""></span><span class="pk-val">${val}</span><span class="pk-rot">${rot}</span></a>`;
    const nivel = est.pers === 'nivel'
      ? card(2, '', 'trofeu.webp', (a[2]?.querySelector('strong')?.textContent || 'Bronze').trim(), 'seu nível no app')
      : cartaoPersonagem();
    return card(0, 'pk-ouro', 'trevo.webp', num(a[0], '3'), 'números no sorteio do milhão')
      + card(1, '', 'moeda.webp', num(a[1], '1.000'), 'créditos no Lojão')
      + nivel
      + card(3, '', 'bola8.webp', num(a[3], '11'), 'jogos');
  }
  function irPersonagem() {
    const l = document.querySelector('a[href$="/personagem"]');
    if (l) l.click(); else location.href = '/trilhao-r4q8/app/personagem';
  }

  const ICONES = {
    inicio: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    trilha: '<circle cx="6" cy="5.5" r="2"/><circle cx="18" cy="18.5" r="2"/><path d="M6 8v1.5a4 4 0 0 0 4 4h4a4 4 0 0 1 4 4v-1"/><path d="M15.5 4.5l2 2 2-2"/>',
    lojao: '<path d="M6 7h12l1 13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>',
    mais: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8"/>',
  };
  const B = '/trilhao-r4q8/app';
  function montarMenuDeBaixo() {
    const orig = document.querySelector('nav.grid-cols-5');
    if (!orig) return;
    orig.setAttribute('data-pk-nav-orig', '');
    let n = orig.parentElement.querySelector(':scope > .pk-nav');
    if (est.menu !== 'ref') { if (n) n.remove(); return; }
    const rel = (orig.querySelector('.font-mono') || {}).textContent || '';
    // só o estilo é da referência: os itens (e a ordem) vêm do menu original do app
    const caminho = location.pathname.endsWith('/') ? location.pathname : location.pathname + '/';
    const selo = (el) => [...el.querySelectorAll('span, b, i')].map((x) => x.textContent.trim()).find((t) => /^[0-9]+[+]?$/.test(t)) || '';
    const itens = [...orig.children].map((c) => {
      const href = c.getAttribute('href');
      if (c.querySelector('img[src*="trevo"]')) return { centro: true, href, aria: c.getAttribute('aria-label') || '' };
      const t = [...c.querySelectorAll('span')].map((s) => s.textContent.trim()).find((x) => x && !/^[0-9]+[+]?$/.test(x)) || c.textContent.trim();
      return { href: href || 'mais', t, svg: c.querySelector('svg')?.innerHTML || '', selo: selo(c), on: !!href && caminho.startsWith(href) };
    });
    const chave = caminho + '|' + rel + '|' + itens.map((x) => x.t + x.selo).join(',');
    if (n && n.dataset.chave === chave) return;
    const html = itens.map((x) => x.centro
      ? `<a class="pk-centro${caminho.startsWith(x.href) ? ' on' : ''}" data-pk-href="${x.href}" aria-label="${x.aria}"><span><img src="${B}/arte/icones/trevo-nav.webp" alt=""></span>${rel}</a>`
      : `<a data-pk-href="${x.href}" class="${x.on ? 'on' : ''}"${x.on ? ' aria-current="page"' : ''}><i><svg viewBox="0 0 24 24">${x.svg}</svg>${x.selo ? `<b>${x.selo}</b>` : ''}</i>${x.t}</a>`).join('');
    if (!n) {
      n = document.createElement('nav'); n.className = 'pk-nav'; n.setAttribute('aria-label', 'Menu');
      n.addEventListener('click', (e) => {
        const a = e.target.closest('[data-pk-href]'); if (!a) return; e.preventDefault();
        const o = document.querySelector('nav[data-pk-nav-orig]');
        if (a.dataset.pkHref === 'mais') { o?.querySelector('button[aria-haspopup]')?.click(); return; }
        const l = [...document.querySelectorAll('a[href]')].find((x) => !x.closest('.pk-nav') && x.getAttribute('href') === a.dataset.pkHref);
        if (l) l.click(); else location.href = a.dataset.pkHref;
      });
      orig.after(n);
    }
    n.innerHTML = html; n.dataset.chave = chave;
  }

  /* ---------- estado do app (créditos e ações) ---------- */
  function estadoApp() { try { return JSON.parse(localStorage.getItem('familhao-trilha:estado:v3') || '{}'); } catch { return {}; } }
  function acoesApp() {
    for (const el of [document.querySelector('main'), document.querySelector('header'), document.body.firstElementChild]) {
      if (!el) continue;
      const k = Object.keys(el).find((x) => x.startsWith('__reactFiber$')); let f = k && el[k];
      while (f) { const v = f.memoizedProps && f.memoizedProps.value; if (v && v.acoes && v.acoes.mexerCreditos) return v.acoes; f = f.return; }
    }
    return null;
  }
  // muda o estado do app pelo useState do provedor (usado só para a prova de roupas)
  function mudarEstado(fn) {
    for (const el of [document.querySelector('main'), document.querySelector('header'), document.body.firstElementChild]) {
      if (!el) continue;
      const k = Object.keys(el).find((x) => x.startsWith('__reactFiber$')); let f = k && el[k];
      while (f) {
        const v = f.memoizedProps && f.memoizedProps.value;
        if (v && v.acoes && v.acoes.mexerCreditos) { const q = f.return && f.return.memoizedState && f.return.memoizedState.queue; if (q && q.dispatch) { q.dispatch(fn); return true; } return false; }
        f = f.return;
      }
    }
    return false;
  }
  const fmt = (n) => Number(n || 0).toLocaleString('pt-BR');
  const rota = () => location.pathname.replace(B, '').replace(/\/$/, '') || '/';
  const MOEDA = B + '/arte/icones/moeda.webp';

  /* ---------- créditos no centro do header do Lojão ---------- */
  function creditosNoHeader() {
    const h = document.querySelector('header.sticky');
    let c = h && h.querySelector(':scope > .pk-saldo');
    if (!h || !rota().startsWith('/lojao')) { if (c) c.remove(); return; }
    const txt = fmt(estadoApp().creditos);
    if (!c) {
      c = document.createElement('a'); c.className = 'pk-saldo'; c.setAttribute('aria-label', 'Seus créditos');
      c.addEventListener('click', () => { const l = document.querySelector('a[href$="/lojao/extrato/"]'); if (l) l.click(); else location.href = B + '/lojao/extrato/'; });
      h.appendChild(c);
    }
    if (c.dataset.v !== txt) { c.innerHTML = `<img src="${MOEDA}" alt=""><b>${txt}</b><small>créditos</small>`; c.dataset.v = txt; }
  }

  // Lojão: primeiro o que o saldo do usuário já compra, depois o resto, esgotados no fim
  function ordenarLojao() {
    if (!rota().startsWith('/lojao')) return;
    const saldo = estadoApp().creditos || 0;
    const caixas = new Set();
    document.querySelectorAll('main a[href*="/lojao/produto/"]').forEach((a) => {
      let w = a, n = 0;
      const ehLista = (el) => el && el.children.length > 1 && /flex|grid/.test(getComputedStyle(el).display) && el.querySelectorAll('a[href*="/lojao/produto/"]').length > 1;
      while (w.parentElement && !ehLista(w.parentElement) && w.parentElement.tagName !== 'MAIN' && n++ < 5) w = w.parentElement;
      const pai = w.parentElement; if (!ehLista(pai)) return;
      const preco = parseInt((a.querySelector('b')?.textContent || '').replace(/D/g, ''), 10);
      const esg = /Esgotado/i.test(a.textContent);
      const v = esg ? 'esgotado' : (isNaN(preco) || preco <= saldo ? 'sim' : 'nao');
      if (w.dataset.pkCabe !== v) w.dataset.pkCabe = v;
      w.dataset.pkProd = '1'; caixas.add(pai);
    });
    caixas.forEach((pai) => {
      let viuProduto = false;
      [...pai.children].forEach((c) => {
        if (c.dataset.pkProd) { viuProduto = true; return; }
        const v = viuProduto ? 'fim' : 'outro';
        if (c.dataset.pkCabe !== v) c.dataset.pkCabe = v;
      });
    });
  }

  /* ---------- mini loja na edição do personagem ---------- */
  const LOJA = 'trilha:loja-avatar';
  const PRECO = { Looks: [150, 25], Camisa: [60, 10], Short: [50, 8], 'Tênis': [70, 10] };
  const COMBO = ['Camisa', 'Short', 'Tênis'];
  let carrinho = {};
  function lojaDados() { try { return { dono: [], visto: {}, ...JSON.parse(localStorage.getItem(LOJA) || '{}') }; } catch { return { dono: [], visto: {} }; } }
  function lojaSalvar(d) { try { localStorage.setItem(LOJA, JSON.stringify(d)); } catch {} }
  const abaAtual = () => (document.querySelector('main button.h-11[aria-pressed="true"]')?.textContent || '').trim();
  // peças trancadas pelo app (saem nos baús da trilha) também entram na loja: ao tocar, viram "prova"
  const itensDaGrade = () => [...document.querySelectorAll('main .grid > button[aria-label][aria-pressed]')];
  const travado = (b) => /, bloquead[ao]$/i.test(b.getAttribute('aria-label') || '');
  const nomeDe = (b) => b.getAttribute('title') || (b.getAttribute('aria-label') || '').replace(/, bloquead[ao]$/i, '');
  const chave = (b) => (b.getAttribute('aria-label') || '').replace(/, bloquead[ao]$/i, '');
  const idPeca = (n) => n.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  let liberar = null;
  // peça que o usuário já ganhou no app (baú da trilha) é dele: não cobra
  const jaTem = (b, d) => { const id = idPeca(nomeDe(b)); return (estadoApp().roupas || []).includes(id) && !(d.provas || []).includes(id); };
  function provar(btn) {
    const nome = nomeDe(btn), id = idPeca(nome);
    const d = lojaDados(); d.provas = [...new Set([...(d.provas || []), id])]; lojaSalvar(d);
    if (!mudarEstado((s) => (s.roupas || []).includes(id) ? s : { ...s, roupas: [...(s.roupas || []), id] })) return falhou();
    let n = 0;
    const tenta = () => {
      const b = itensDaGrade().find((x) => nomeDe(x) === nome);
      if (b && !travado(b)) return b.click();
      if (n++ < 12) return setTimeout(tenta, 60);
      falhou();
    };
    setTimeout(tenta, 60);
    function falhou() { // id diferente do esperado: deixa o app mostrar a folha da trilha
      const d2 = lojaDados(); d2.provas = (d2.provas || []).filter((x) => x !== id); lojaSalvar(d2);
      mudarEstado((s) => ({ ...s, roupas: (s.roupas || []).filter((r) => r !== id) }));
      setTimeout(() => { const b = itensDaGrade().find((x) => nomeDe(x) === nome); if (b) { liberar = b; b.click(); } }, 80);
    }
  }
  function devolverProvas() {
    const d = lojaDados(); const tirar = d.provas || []; if (!tirar.length) return;
    if (mudarEstado((s) => ({ ...s, roupas: (s.roupas || []).filter((r) => !tirar.includes(r)) }))) { d.provas = []; lojaSalvar(d); }
  }
  const precoDe = (cat, i) => { const p = PRECO[cat]; return p && i > 0 ? Math.round((p[0] + p[1] * i) / 10) * 10 : 0; };

  function marcarItens() {
    if (!rota().startsWith('/personagem')) return;
    const cat = abaAtual(); const itens = itensDaGrade(); if (!cat || !itens.length) return;
    const d = lojaDados();
    if (!d.visto[cat] && !Object.keys(carrinho).length) {
      const on = itens.find((b) => b.getAttribute('aria-pressed') === 'true');
      if (on) d.dono.push(cat + '|' + on.getAttribute('aria-label'));
      d.visto[cat] = 1; lojaSalvar(d);
    }
    itens.forEach((b, i) => {
      const nome = chave(b); const p = precoDe(cat, i);
      const preso = p > 0 && !d.dono.includes(cat + '|' + nome) && !jaTem(b, d);
      if (preso) { if (b.dataset.pkPreco !== String(p)) b.dataset.pkPreco = String(p); }
      else if (b.dataset.pkPreco) delete b.dataset.pkPreco;
    });
  }
  function aoEscolher(btn) {
    const cat = abaAtual(); if (!PRECO[cat]) return;
    setTimeout(() => {
      const on = itensDaGrade().find((b) => b.getAttribute('aria-pressed') === 'true') || btn;
      const nome = chave(on);
      const i = itensDaGrade().indexOf(on); const p = precoDe(cat, i);
      const preso = p > 0 && !lojaDados().dono.includes(cat + '|' + nome) && !jaTem(on, lojaDados());
      if (cat === 'Looks') COMBO.forEach((c) => delete carrinho[c]); else delete carrinho.Looks;
      if (preso) carrinho[cat] = { cat, nome, id: idPeca(nomeDe(on)), preco: p, img: on.querySelector('img')?.getAttribute('src') || '' };
      else delete carrinho[cat];
      desenharBarraLoja();
    }, 60);
  }
  const totalCarrinho = () => Object.values(carrinho).reduce((s, x) => s + x.preco, 0);
  function desenharBarraLoja() {
    let barra = document.querySelector('.pk-lojinha');
    const itens = Object.values(carrinho);
    if (!rota().startsWith('/personagem') || !itens.length) { if (barra) barra.remove(); return; }
    if (!barra) {
      barra = document.createElement('div'); barra.className = 'pk-lojinha';
      barra.addEventListener('click', (e) => { if (e.target.closest('button')) abrirPopupLoja(); });
    }
    const alvo = document.querySelector('main div.sticky.bottom-0');
    if (alvo && barra.parentElement !== alvo) alvo.prepend(barra); else if (!alvo && barra.parentElement !== document.body) document.body.appendChild(barra);
    barra.classList.toggle('solta', !alvo);
    const n = itens.length;
    barra.innerHTML = `<div class="pk-lj-fotos">${itens.slice(0, 3).map((x) => `<img src="${x.img}" alt="">`).join('')}</div>
      <div class="pk-lj-txt"><b>${n === 1 ? '1 peça bloqueada' : n + ' peças bloqueadas'}</b><span>custa <img src="${MOEDA}" alt=""> <b>${fmt(totalCarrinho())}</b> para liberar</span></div>
      <button type="button">Desbloquear</button>`;
  }
  function abrirPopupLoja() {
    let pop = document.querySelector('.pk-pop');
    if (!pop) {
      pop = document.createElement('div'); pop.className = 'pk-pop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-modal', 'true');
      pop.addEventListener('click', (e) => {
        if (e.target === pop || e.target.closest('.pk-pop-x')) return fecharPopupLoja();
        const b = e.target.closest('button[data-comprar]'); if (!b || b.disabled) return;
        comprar(b.dataset.comprar === '*' ? Object.keys(carrinho) : [b.dataset.comprar]);
      });
      document.body.appendChild(pop);
    }
    desenharPopupLoja(); requestAnimationFrame(() => pop.classList.add('on'));
  }
  function fecharPopupLoja() { const p = document.querySelector('.pk-pop'); if (p) { p.classList.remove('on'); setTimeout(() => p.remove(), 220); } }
  function desenharPopupLoja(msg) {
    const pop = document.querySelector('.pk-pop'); if (!pop) return;
    const saldo = estadoApp().creditos || 0; const itens = Object.values(carrinho); const total = totalCarrinho();
    const linha = (x) => `<li><span class="pk-pop-foto"><img src="${x.img}" alt=""></span><div><b>${x.nome}</b><small>${x.cat === 'Looks' ? 'Look completo' : x.cat}</small></div>
      <button type="button" data-comprar="${x.cat}"${x.preco > saldo ? ' disabled' : ''}><img src="${MOEDA}" alt="">${fmt(x.preco)}</button></li>`;
    pop.innerHTML = `<div class="pk-pop-folha">
      <button type="button" class="pk-pop-x" aria-label="Fechar">×</button>
      <h3>Desbloquear peças</h3>
      <p class="pk-pop-saldo">Você tem <img src="${MOEDA}" alt=""> <b>${fmt(saldo)}</b> créditos</p>
      ${msg ? `<p class="pk-pop-ok">${msg}</p>` : ''}
      ${itens.length ? `<ul>${itens.map(linha).join('')}</ul>
      <button type="button" class="pk-pop-tudo" data-comprar="*"${total > saldo ? ' disabled' : ''}>${total > saldo ? `Faltam ${fmt(total - saldo)} créditos` : `Comprar tudo e montar o look · <img src="${MOEDA}" alt=""> ${fmt(total)}`}</button>
      <p class="pk-pop-nota">Compre só a peça que quiser ou o look inteiro. As peças ficam suas para sempre.</p>` : ''}
    </div>`;
  }
  function comprar(cats) {
    const ac = acoesApp(); const d = lojaDados();
    const itens = cats.map((c) => carrinho[c]).filter(Boolean); const total = itens.reduce((s, x) => s + x.preco, 0);
    if (!itens.length || total > (estadoApp().creditos || 0)) return;
    itens.forEach((x) => { d.dono.push(x.cat + '|' + x.nome); d.provas = (d.provas || []).filter((i) => i !== x.id); delete carrinho[x.cat]; });
    lojaSalvar(d);
    if (ac) ac.mexerCreditos(-total, itens.length === 1 ? `Personagem: ${itens[0].nome}` : `Personagem: look com ${itens.length} peças`);
    setTimeout(() => {
      marcarItens(); desenharBarraLoja();
      if (!Object.keys(carrinho).length) {
        const salvar = [...document.querySelectorAll('main button')].find((b) => /Salvar altera/.test(b.textContent));
        desenharPopupLoja(salvar ? 'Peças desbloqueadas! Seu look foi salvo.' : 'Peças desbloqueadas!');
        if (salvar) salvar.click();
        setTimeout(fecharPopupLoja, 1400);
      } else desenharPopupLoja('Peça desbloqueada!');
    }, 80);
  }
  // escolhas na grade, troca de aba, cancelar e salvar com peça bloqueada
  document.addEventListener('click', (e) => {
    if (!rota().startsWith('/personagem')) return;
    const item = e.target.closest('main .grid > button[aria-label][aria-pressed]');
    if (item && travado(item)) {
      if (liberar === item) { liberar = null; return; }
      if (!PRECO[abaAtual()]) return;
      e.preventDefault(); e.stopImmediatePropagation(); provar(item); return;
    }
    if (item) return aoEscolher(item);
    const b = e.target.closest('main button'); if (!b) return;
    if (/^Cancelar$/.test(b.textContent.trim())) { carrinho = {}; setTimeout(() => { desenharBarraLoja(); devolverProvas(); }, 60); return; }
    if (/Salvar altera/.test(b.textContent) && Object.keys(carrinho).length) { e.preventDefault(); e.stopImmediatePropagation(); abrirPopupLoja(); }
    else if (/Salvar altera/.test(b.textContent)) setTimeout(devolverProvas, 400);
  }, true);

  /* ---------- trilha: baús coloridos e ao lado da parada ---------- */
  const pct = (s) => parseFloat(s) || 0;
  function ajustarTrilha() {
    if (!rota().startsWith('/trilha')) return;
    document.querySelectorAll('button[aria-label^="Baú da parada"]').forEach((b) => {
      const img = b.querySelector('img'); if (!img) return;
      const estado = /bau-aberto/.test(img.getAttribute('src')) ? 'aberto' : b.classList.contains('app-anim-caixa') ? 'disponivel' : 'bloqueado';
      if (b.dataset.pkBau !== estado) b.dataset.pkBau = estado;
      const disco = b.parentElement && b.parentElement.querySelector(':scope > span[style*="left"]');
      const mapa = b.closest('[style*="aspect-ratio"]'); if (!disco || !mapa) return;
      const dl = pct(disco.style.left), dt = pct(disco.style.top), dw = pct(disco.style.width);
      const bw = pct(b.style.width) || 14; const prop = mapa.clientWidth / Math.max(1, mapa.clientHeight);
      const lado = dl < 50 ? 1 : -1;
      const left = dl + lado * (dw / 2 + bw / 2 + 1.5);
      const top = dt + (dw * prop) * 0.42; // fundo do baú um pouco abaixo do centro da parada
      const L = left.toFixed(2) + '%', T = top.toFixed(2) + '%';
      if (b.style.getPropertyValue('left') !== L) b.style.setProperty('left', L, 'important');
      if (b.style.getPropertyValue('top') !== T) b.style.setProperty('top', T, 'important');
    });
  }

  // Meus números: marca a grade de números (000.000) para virar bilhetes e escalona a entrada
  function enfeitarNumeros() {
    document.querySelectorAll('main .grid').forEach((g) => {
      const f = g.firstElementChild;
      if (!f || f.tagName !== 'SPAN' || !/^\d{3}\.\d{3}$/.test(f.textContent.trim())) return;
      if (!g.hasAttribute('data-pk-numeros')) g.setAttribute('data-pk-numeros', '');
      [...g.children].forEach((s, i) => { if (!s.style.getPropertyValue('--pk-i')) s.style.setProperty('--pk-i', String(Math.min(i, 18))); });
    });
  }

  // Meus números: só os 6 sorteios parceiros, na ordem pedida. Banners em arte/sorteios/banner-<id>.webp
  // [id, nome, prêmio (só para o texto alternativo e o reserva sem imagem), data do sorteio, números do usuário (mock)]
  const SORTEIOS = [
    ['bolada-pix', 'Bolada Pix', 'R$ 500 mil', '2027-01-06T20:00:00-03:00', 12],
    ['sonhos-buq', 'Sonhos Buq', 'R$ 500 mil', '2026-12-16T20:00:00-03:00', 8],
    ['barone-premios', 'Barone Prêmios', 'R$ 500 mil', '2026-12-20T11:00:00-03:00', 20],
    ['sortudao', 'Sortudão', 'R$ 150 mil', '2026-12-28T20:00:00-03:00', 6],
    ['68-premios', '68 Prêmios', 'R$ 300 mil', '2026-12-13T11:00:00-03:00', 10],
    ['lary-premiacoes', 'Lary Premiações', 'R$ 100 mil', '2026-12-10T21:00:00-03:00', 4],
  ];
  // prova social de cada sorteio (fotos de banco de imagens e nomes fictícios, como no app)
  const GANHADORES = [
    [['6805146', 'R$ 500 mil', 'Equipe do Carlos', 'Recife, PE · 28/11'], ['8348739', 'R$ 10 mil', 'Diego e amigos', 'Campinas, SP · 21/11'], ['36729704', 'R$ 50 mil', 'Bruno e Lara', 'Goiânia, GO · 26/09']],
    [['7642037', 'R$ 500 mil', 'Família Souza', 'Contagem, MG · 31/10'], ['7144186', 'R$ 80 mil', 'Marta S.', 'Tucuruí, PA · 24/10'], ['4173099', 'R$ 20 mil', 'Jéssica M.', 'Joinville, SC · 10/10']],
    [['8293700', 'R$ 500 mil', 'Rita e João', 'Santo André, SP · 17/10'], ['6817003', 'R$ 20 mil', 'Paulo L.', 'Londrina, PR · 14/11'], ['7144214', 'R$ 10 mil', 'Ana P.', 'Belém, PA · 19/09']],
    [['8815932', 'R$ 150 mil', 'Dona Cida e Seu Zé', 'Feira de Santana, BA · 03/10'], ['7144214', 'R$ 10 mil', 'Luana R.', 'Manaus, AM · 12/11'], ['6817003', 'R$ 5 mil', 'Marcos V.', 'Natal, RN · 05/11']],
    [['36729704', 'R$ 300 mil', 'Camila e Rafa', 'Curitiba, PR · 22/11'], ['4173099', 'R$ 30 mil', 'Patrícia L.', 'Vitória, ES · 02/12'], ['7642037', 'R$ 10 mil', 'Família Lima', 'Uberlândia, MG · 15/11']],
    [['7144186', 'R$ 100 mil', 'Sandra M.', 'Salvador, BA · 26/11'], ['8293700', 'R$ 20 mil', 'Pedro e Bia', 'Niterói, RJ · 19/11'], ['6805146', 'R$ 5 mil', 'Turma do Léo', 'Fortaleza, CE · 12/11']],
  ];
  const provaSocial = (i) => `<h3 class="pk-sort-prova">Quem já ganhou</h3><div class="flex flex-col gap-2">${(GANHADORES[i] || []).map(([foto, premio, nome, onde]) =>
    `<div class="relative overflow-hidden rounded-[20px] bg-cream/10 shadow-[0_10px_28px_-16px_rgba(12,28,54,.35)]" style="height:170px"><img alt="" loading="lazy" class="h-full w-full object-cover" src="https://images.pexels.com/photos/${foto}/pexels-photo-${foto}.jpeg?auto=compress&cs=tinysrgb&w=700"><span class="absolute inset-x-0 bottom-0 bg-[linear-gradient(transparent,rgba(20,4,10,.88))] px-3 pb-2.5 pt-7 text-white"><i class="mb-0.5 inline-block rounded-full bg-[#ffcf5a] px-2 py-0.5 text-[10.5px] font-extrabold not-italic text-[#3a0818]">${premio}</i><b class="block text-[17px] leading-tight">${nome}</b><small class="block text-[11.5px] text-white/80">${onde}</small></span></div>`).join('')}</div>`;
  const numerosDe = (semente, n) => { let x = (semente + 1) * 2654435761 % 2147483648; const o = []; for (let i = 0; i < n; i++) { x = (x * 1103515245 + 12345) % 2147483648; const v = String(x % 1000000).padStart(6, '0'); o.push(v.slice(0, 3) + '.' + v.slice(3)); } return o; };
  const SETA = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const BILHETE = '<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><path d="M4 7.5A1.5 1.5 0 0 1 5.5 6h13A1.5 1.5 0 0 1 20 7.5V10a2 2 0 0 0 0 4v2.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 16.5V14a2 2 0 0 0 0-4z M14 6v12" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-dasharray="0"/></svg>';
  function cartaoSorteio([id, nome, premio, data, n], i) {
    const nums = numerosDe(i, n);
    return `<section class="pk-sort" aria-label="${nome}">
      <div class="pk-sort-banner" data-id="${id}"><img src="${B}/arte/sorteios/banner-${id}.webp" alt="${nome} · ${premio}" onerror="this.parentElement.classList.add('sem')"><span class="pk-sort-ph"><b>${nome}</b><i>${premio}</i></span></div>
      <div class="pk-sort-corpo">
        <div class="pk-sort-tempo" data-alvo="${data}">${['dias', 'horas', 'min', 'seg'].map((u) => `<div><b>00</b><small>${u}</small></div>`).join('')}</div>
        <button type="button" class="pk-sort-btn" aria-expanded="false"><span class="pk-sort-ic">${BILHETE}</span><span class="pk-sort-tit">Meus Números</span><em>${n} ${n === 1 ? 'número' : 'números'}</em><span class="pk-sort-seta">${SETA}</span></button>
        <div class="pk-sort-lista" hidden><div class="grid pk-nums" data-pk-numeros>${nums.map((v, k) => `<span class="font-display py-2 text-center text-[15px] font-bold leading-none tracking-wide tabular-nums" style="--pk-i:${Math.min(k, 18)}">${v}</span>`).join('')}</div>
          <button type="button" class="pk-sort-copiar">Copiar números</button>${provaSocial(i)}</div>
      </div></section>`;
  }
  function contarSorteios() {
    document.querySelectorAll('.pk-sort-tempo[data-alvo]').forEach((t) => {
      let s = Math.max(0, Math.floor((new Date(t.dataset.alvo) - Date.now()) / 1000));
      const v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60].map((x) => String(x).padStart(2, '0'));
      t.querySelectorAll('b').forEach((b, k) => { if (b.textContent !== v[k]) b.textContent = v[k]; });
    });
  }
  setInterval(contarSorteios, 1000);
  function montarSorteios() {
    if (!rota().startsWith('/meus-numeros')) return;
    const main = document.querySelector('main'); if (!main) return;
    const orig = main.querySelector(':scope > div.flex-col'); if (!orig) return;
    if (!orig.hasAttribute('data-pk-sorteios-orig')) orig.setAttribute('data-pk-sorteios-orig', '');
    if (main.querySelector(':scope > .pk-sorteios')) return;
    const box = document.createElement('div'); box.className = 'pk-sorteios';
    box.innerHTML = SORTEIOS.map(cartaoSorteio).join('');
    box.addEventListener('click', async (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.classList.contains('pk-sort-btn')) {
        const lista = b.nextElementSibling; const abrir = lista.hidden;
        lista.hidden = !abrir; b.setAttribute('aria-expanded', String(abrir));
        if (abrir) { const g = lista.querySelector('.pk-nums'); g.replaceWith(g.cloneNode(true)); } // reinicia a entrada dos bilhetes
      } else if (b.classList.contains('pk-sort-copiar')) {
        const t = [...b.parentElement.querySelectorAll('.pk-nums span')].map((s) => s.textContent).join(', ');
        try { await navigator.clipboard.writeText(t); b.textContent = 'Números copiados!'; } catch { b.textContent = 'Não deu para copiar'; }
        setTimeout(() => { b.textContent = 'Copiar números'; }, 1600);
      }
    });
    orig.after(box); contarSorteios();
  }

  function montar() {
    if (!document.getElementById('pk-estilo')) document.head.appendChild(st);
    enfeitarNumeros();
    montarSorteios();
    classes();
    montarMenuDeBaixo();
    creditosNoHeader();
    ordenarLojao();
    marcarItens();
    if (Object.keys(carrinho).length) { const bl = document.querySelector('.pk-lojinha'), al = document.querySelector('main div.sticky.bottom-0'); if (!bl || (al && bl.parentElement !== al)) desenharBarraLoja(); }
    if (!rota().startsWith('/personagem') && Object.keys(carrinho).length) { carrinho = {}; desenharBarraLoja(); }
    if (!rota().startsWith('/personagem') && (lojaDados().provas || []).length) devolverProvas();
    ajustarTrilha();
    const grade = document.querySelector('.rb-grade');
    if (!grade) return;
    const pai = grade.parentElement;
    pai.setAttribute('data-pk-pai', '');
    // ordem: stories 0 · banner 1 · chances 2 · título 3 · botões 4 · missões 5
    [...pai.children].forEach((c, i) => {
      let o = '9';
      if (i === 0) o = '0';
      else if (c.querySelector('.snap-x')) o = '1';
      else if (/chances de ganhar/i.test(c.textContent) && c.querySelector('a')) o = '2';
      else if (/Minhas recompensas/.test(c.textContent) && c.querySelector('h2')) o = '3';
      else if (c === grade || c.classList.contains('pk-grade')) o = '4';
      else if (/Suas miss/.test(c.textContent)) o = '5';
      if (c.getAttribute('data-pk-o') !== o) c.setAttribute('data-pk-o', o);
    });
    // CTA da caixa de chances
    pai.querySelectorAll('a').forEach((a) => { if (a.children.length === 0 && /^eu quero$/i.test(a.textContent.trim())) a.textContent = 'Eu Quero!'; });
    // grade da referência
    let g = pai.querySelector(':scope > .pk-grade');
    if (!ehRef()) { if (g) g.remove(); return; }
    if (!g) {
      g = document.createElement('div'); g.className = 'pk-grade'; g.setAttribute('data-pk-o', '4');
      g.addEventListener('click', (e) => {
        const av = e.target.closest('[data-pk-ir]');
        if (av) { const img = av.querySelector('.pk-boneco'); img.classList.remove('pk-pula'); void img.offsetWidth; img.classList.add('pk-pula'); setTimeout(irPersonagem, 450); return; }
        const c = e.target.closest('[data-pk-i]');
        if (c) grade.querySelectorAll(':scope > a')[+c.dataset.pkI]?.click();
      });
    }
    if (g.previousElementSibling !== grade) grade.after(g);
    const chave = emTexto(est) + '|' + grade.textContent + '|' + fotoAvatar().id;
    if (g.dataset.chave !== chave) { g.innerHTML = htmlGrade(grade); g.dataset.chave = chave; }
  }

  /* ---------- menu ---------- */
  let menu, pilula;
  function criarMenu() {
    menu = document.createElement('aside'); menu.className = 'pk-menu'; menu.setAttribute('aria-label', 'Propostas da home');
    document.body.appendChild(menu);
    menu.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.classList.contains('pk-x')) return alternar(false);
      if (b.dataset.pronta) { est = deTexto(b.dataset.pronta); }
      else if (b.dataset.sistema || b.dataset.preco) {
        // dois protótipos: o app lê a escolha e troca o fluxo de compra na hora
        try {
          if (b.dataset.sistema) localStorage.setItem('trilha:sistema-v2', b.dataset.sistema);
          if (b.dataset.preco) localStorage.setItem('trilha:preco-pacote', b.dataset.preco);
        } catch {}
        window.dispatchEvent(new Event('trilha:sistema'));
        return desenharMenu();
      }
      else if (b.dataset.volta) { volta = b.dataset.volta; }
      else if (b.dataset.k) { est[b.dataset.k] = b.dataset.v; }
      else if (b.classList.contains('pk-bau-prox')) return liberarProximoBau(b);
      else if (b.classList.contains('pk-copiar')) return copiar(b);
      else return;
      atualizar();
      const ini = document.querySelector('[data-pk-pai]'); if (ini && b.dataset.pronta) ini.closest('main, [class*=overflow-y]')?.scrollTo?.({ top: 0, behavior: 'smooth' });
      if (b.dataset.pronta) window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    desenharMenu();
  }
  const sistema = () => { try { return localStorage.getItem('trilha:sistema-v2') === 'atual' ? 'atual' : 'creditos'; } catch { return 'creditos'; } };
  const precoPacote = () => { try { return Number(localStorage.getItem('trilha:preco-pacote')) || 2000; } catch { return 2000; } };
  function desenharMenu() {
    if (!menu) return;
    const seg = (k, ops, off) => `<div class="pk-seg">${Object.entries(ops).map(([v, t]) => `<button data-k="${k}" data-v="${v}" aria-pressed="${est[k] === v}"${off ? ' disabled' : ''}>${t}</button>`).join('')}</div>`;
    const atual = emTexto(est);
    menu.innerHTML = `<button class="pk-x" aria-label="Fechar">×</button>
      <h2>Home · propostas</h2><p class="pk-lead">Troque as opções e veja o protótipo mudar. Vale para todas as telas.</p>
      <h3>Protótipo · sistema de compra</h3><div class="pk-seg">${[['creditos', 'Padrão · créditos e recarga'], ['atual', 'Antigo · dinheiro']].map(([v, t]) => `<button data-sistema="${v}" aria-pressed="${sistema() === v}">${t}</button>`).join('')}</div>
      ${sistema() === 'creditos' ? `<p class="pk-nota">Assinatura e pacotes pagos com créditos; sem saldo, a pessoa vai para a recarga (R$ 20 = 2.000 créditos, 2 roupas e +3 números). O “Eu Quero!” da Home abre a recarga.</p>
      <h3>Preço do pacote em créditos</h3><div class="pk-seg">${[1000, 2000, 3000, 5000].map((v) => `<button data-preco="${v}" aria-pressed="${precoPacote() === v}">${v.toLocaleString('pt-BR')}</button>`).join('')}</div>` : ''}
      <h3>Combinações prontas</h3><div class="pk-prontas">${PRONTAS.map(([t, s, c]) => `<button data-pronta="${c}" aria-pressed="${c === atual}"><b>${t}</b><span>${s}</span></button>`).join('')}</div>
      <h3>Cor do app</h3><div class="pk-cores">${Object.entries(TEMAS).map(([k, [n, c1, , c3]]) => `<button data-k="cor" data-v="${k}" aria-pressed="${est.cor === k}"><i style="background:linear-gradient(160deg,${c1},${c3})"></i>${n}</button>`).join('')}</div>
      <h3>Menu de baixo</h3>${seg('menu', MENUS)}
      <h3>Ordem do topo</h3>${seg('ordem', { atual: 'Atual', topo: 'Banner acima de tudo' })}
      <h3>Estilo dos 4 botões</h3>${seg('estilo', { ...FORMATOS, ref: 'Referência', refesc: 'Referência escura' })}
      <h3>Personagem no 3º botão</h3>${seg('pers', PERS, !ehRef())}
      ${!ehRef() ? '<p class="pk-nota">O personagem aparece nos estilos Referência.</p>' : ''}
      <h3>Cartão “R$ de volta” na Home</h3><div class="pk-seg">${[['off', 'Escondido'], ['on', 'Mostrar']].map(([v, t]) => `<button data-volta="${v}" aria-pressed="${volta === v}">${t}</button>`).join('')}</div>
      <h3>Teste da trilha</h3><button class="pk-copiar pk-bau-prox">Liberar próximo baú</button>
      <p class="pk-nota pk-bau-info">${infoTrilha()}</p>
      <button class="pk-copiar">Copiar link desta combinação</button>
      <p class="pk-dica">Aperte <kbd>L</kbd> para abrir e fechar</p>`;
  }
  // mesma regra do app: a parada N (1, 2, 3…) pede 100 + 20·(N-1) XP a mais que a anterior; 30 paradas
  const LIMITES = (() => { const a = []; let o = 0; for (let i = 0; i < 30; i++) { o += 100 + 20 * i; a.push(o); } return a; })();
  function infoTrilha() {
    const xp = estadoApp().xp || 0; const n = LIMITES.filter((x) => x <= xp).length;
    return n >= LIMITES.length ? 'Todas as 30 paradas liberadas.' : `Você está na parada ${n} com ${xp} XP. O próximo baú abre com ${LIMITES[n]} XP.`;
  }
  function liberarProximoBau(b) {
    const xp = estadoApp().xp || 0; const alvo = LIMITES.find((x) => x > xp);
    if (alvo == null) { b.textContent = 'Trilha completa'; return; }
    if (!mudarEstado((s) => ({ ...s, xp: alvo }))) { b.textContent = 'Abra uma tela do app primeiro'; return; }
    b.textContent = 'Baú liberado! Indo para a trilha…'; b.classList.add('ok');
    setTimeout(() => {
      desenharMenu(); alternar(false);
      if (!rota().startsWith('/trilha')) { const l = document.querySelector('a[href$="/trilha/"]'); if (l) l.click(); else location.href = B + '/trilha/'; }
      setTimeout(() => { const bau = [...document.querySelectorAll('button[aria-label^="Baú da parada"]')].find((x) => x.dataset.pkBau === 'disponivel'); bau?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 900);
    }, 700);
  }
  async function copiar(b) {
    const u = new URL(location.href); u.searchParams.set('combo', emTexto(est));
    try { await navigator.clipboard.writeText(u.href); b.textContent = 'Link copiado'; b.classList.add('ok'); setTimeout(() => { b.textContent = 'Copiar link desta combinação'; b.classList.remove('ok'); }, 1800); }
    catch { prompt('Copie o link:', u.href); }
  }
  function alternar(on) {
    if (!menu) criarMenu();
    const ligar = on ?? !menu.classList.contains('on');
    if (ligar) desenharMenu();
    menu.classList.toggle('on', ligar);
  }
  function atualizar() { est = valido(est); salvar(); formatoDoApp(); montar(); desenharMenu(); }

  // o L do app (só formatos) é trocado por este menu
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu?.classList.contains('on')) return alternar(false);
    if (e.key.toLowerCase() !== 'l' || e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target; if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    e.stopImmediatePropagation(); e.preventDefault(); alternar();
  }, true);

  function iniciar() {
    salvar(); formatoDoApp(); devolverProvas(); montar();
    setInterval(montar, 900);
    let pend = false;
    new MutationObserver(() => { if (pend) return; pend = true; requestAnimationFrame(() => { pend = false; montar(); }); })
      .observe(document.body, { childList: true, subtree: true });
    let pil = false; try { pil = sessionStorage.getItem('pk-pilula') === '1'; } catch {}
    if (pil) { pilula = document.createElement('button'); pilula.className = 'pk-pilula'; pilula.textContent = 'Propostas'; pilula.onclick = () => alternar(); document.body.appendChild(pilula); }
    if (abrirNoInicio) setTimeout(() => alternar(true), 300);
  }
  // só mexe na página depois que o React terminar de hidratar (senão ele acusa diferença no HTML)
  function hidratado() {
    const el = document.querySelector('main') || document.querySelector('header');
    return !!el && Object.keys(el).some((k) => k.startsWith('__reactFiber$'));
  }
  function esperarApp(t0 = Date.now()) {
    if (hidratado() || Date.now() - t0 > 4000) return setTimeout(iniciar, 60);
    setTimeout(() => esperarApp(t0), 50);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => esperarApp()); else esperarApp();
})();
/* Injeção nos HTML do app (rodar da raiz do portfólio depois de um novo export):
   node -e "const fs=require('fs'),p=require('path');const t='<script src=\"/trilhao-r4q8/app/propostas-kit.js\" defer></script>';(function a(d){for(const f of fs.readdirSync(d)){const c=p.join(d,f);if(fs.statSync(c).isDirectory()){if(f!=='_next')a(c)}else if(f.endsWith('.html')){let h=fs.readFileSync(c,'utf8');if(!h.includes('propostas-kit.js')){fs.writeFileSync(c,h.replace('</head>',t+'</head>'))}}}})('public/trilhao-r4q8/app')" */
