// Layout V6 · "Galeria suíça" · comportamento só visual.
// 1) Revelação por máscara de títulos e fotos ao entrar na tela (classes rv / rv-img / visto).
// 2) Números estáticos "contando" até o valor final; o texto final é sempre
//    restaurado exatamente como o React o escreveu, e a animação para se o React mudar o nó.
// Não cria, remove nem move nós; não altera links. Respeita prefers-reduced-motion.
const raiz = document.documentElement;
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!calmo) raiz.classList.add('js');

const SEL_TXT = '#tela .tit, #tela .funil-titulo, #tela .louros';
const SEL_IMG = '#tela :is(.cartao-foto>img, .pilar>img, .galeria img, .ganhador img, .registro>img, .foto-larga, .premio-um img, .destaque-ganhador img, .video-destaque img, .videos img, .local img)';
const SEL_NUM = '#tela :is(.numeros-mentem dt, .pacote-qtd b, .dupla b, .redes-pct b, .contadores b, .pilar-num)';

const vistos = new WeakSet();
// O clip-path do próprio alvo atrapalha o IntersectionObserver: a checagem é feita pela posição na rolagem.
const pendentes = new Set();
const io = { observe: (el) => { pendentes.add(el); checar(); } };
let checando = false;
function checar() {
  if (checando) return; checando = true;
  requestAnimationFrame(() => {
    checando = false;
    const lim = innerHeight * 0.94;
    for (const el of pendentes) {
      if (!el.isConnected) { pendentes.delete(el); continue; }
      const r = el.getBoundingClientRect();
      if (r.top < lim && r.bottom > 0 || (r.width === 0 && r.height === 0)) {
        pendentes.delete(el);
        el.classList.add('visto');
        if (el.matches(SEL_NUM)) contar(el);
      }
    }
  });
}
addEventListener('scroll', checar, { passive: true });
addEventListener('resize', checar, { passive: true });

// números: anima o primeiro nó de texto com dígitos
const fmt = (v, casas, milhar) => {
  let s = v.toFixed(casas).replace('.', ',');
  if (milhar) s = s.replace(/^(\d+)/, (m) => m.replace(/\B(?=(\d{3})+(?!\d))/g, '.'));
  return s;
};
function contar(el) {
  if (vistos.has(el)) return;
  vistos.add(el);
  const no = [...el.childNodes].find((n) => n.nodeType === 3 && /\d/.test(n.nodeValue));
  if (!no) return;
  const original = no.nodeValue;
  const m = original.match(/\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?/);
  if (!m) return;
  const bruto = m[0];
  const milhar = /\.\d{3}/.test(bruto);
  const casas = (bruto.split(',')[1] || '').length;
  const alvo = parseFloat(bruto.replace(/\./g, '').replace(',', '.'));
  if (!isFinite(alvo) || alvo === 0) return;
  const pad = /^0\d/.test(bruto) ? bruto.length : 0;
  const dur = 900, t0 = performance.now();
  let ultimo = original;
  const passo = (t) => {
    if (!no.isConnected || no.nodeValue !== ultimo) return; // React mexeu: desiste
    const p = Math.min(1, (t - t0) / dur);
    const k = 1 - Math.pow(1 - p, 3);
    if (p >= 1) { no.nodeValue = original; return; }
    let s = fmt(alvo * k, casas, milhar);
    if (pad) s = s.padStart(pad, '0');
    ultimo = original.slice(0, m.index) + s + original.slice(m.index + bruto.length);
    no.nodeValue = ultimo;
    requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}

function ligar() {
  agendado = false;
  if (calmo) return;
  for (const el of document.querySelectorAll(SEL_TXT)) {
    if (el.closest('dialog, .slide')) continue;
    if (!el.classList.contains('rv')) { el.classList.add('rv'); io.observe(el); }
  }
  for (const el of document.querySelectorAll(SEL_IMG)) {
    if (!el.classList.contains('rv-img')) { el.classList.add('rv-img'); io.observe(el); }
  }
  for (const el of document.querySelectorAll(SEL_NUM)) {
    if (!el.dataset.v6n) { el.dataset.v6n = '1'; io.observe(el); }
  }
}

let agendado = false;
new MutationObserver(() => {
  if (!agendado) { agendado = true; requestAnimationFrame(ligar); }
}).observe(document.body, { childList: true, subtree: true });
ligar();
