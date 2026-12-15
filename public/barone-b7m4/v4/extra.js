// V4 · Showroom — só comportamento visual.
// Marca estados no <html> (que o React não controla). Não cria, remove nem altera conteúdo.
const html = document.documentElement;
html.classList.add('js');

// Cabeçalho: sombra fina depois que a página rola.
const aoRolar = () => html.classList.toggle('v4-rolou', scrollY > 24);
addEventListener('scroll', aoRolar, { passive: true });
aoRolar();

// Página do sorteio: o botão fixo some enquanto o configurador de pacotes está na tela.
let observador = null;
let alvoAtual = null;
const vigiarPacotes = () => {
  const alvo = document.getElementById('pacotes');
  if (alvo === alvoAtual) return;
  observador?.disconnect();
  alvoAtual = alvo;
  html.classList.remove('v4-pacotes');
  if (!alvo) return;
  observador = new IntersectionObserver(
    ([e]) => html.classList.toggle('v4-pacotes', e.isIntersecting),
    { rootMargin: '-15% 0px -25% 0px' }
  );
  observador.observe(alvo);
};
let pendente = 0;
new MutationObserver(() => {
  cancelAnimationFrame(pendente);
  pendente = requestAnimationFrame(vigiarPacotes);
}).observe(document.body, { childList: true, subtree: true });
addEventListener('hashchange', () => requestAnimationFrame(vigiarPacotes));
vigiarPacotes();
