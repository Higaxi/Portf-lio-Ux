// Layout 2 · comportamento só visual.
// Mede a altura do painel de pacotes da página do sorteio e publica em
// --painel-h, para o painel fixo (sticky) nunca ficar cortado: se ele for
// mais alto que a tela, gruda pela base em vez de grudar pelo topo.
// Não cria, remove nem altera conteúdo, links ou ordem do DOM.
const raiz = document.documentElement;
raiz.classList.add('js');

const SELETOR = '.funil > .secao:has(#pacotes)';
let painel = null;
let agendado = false;

const medir = () => {
  if (painel && painel.isConnected) raiz.style.setProperty('--painel-h', painel.offsetHeight + 'px');
};
const ro = new ResizeObserver(medir);

const ligar = () => {
  agendado = false;
  const atual = document.querySelector(SELETOR);
  if (atual === painel) return;
  if (painel) ro.unobserve(painel);
  painel = atual;
  if (painel) { ro.observe(painel); medir(); } else raiz.style.removeProperty('--painel-h');
};

// O React re-renderiza a cada rota (hash): observa e religa, no máximo 1x por quadro.
new MutationObserver(() => {
  if (!agendado) { agendado = true; requestAnimationFrame(ligar); }
}).observe(document.body, { childList: true, subtree: true });
addEventListener('resize', medir, { passive: true });
ligar();
