// Layout V5 · comportamento só visual.
// Não cria, remove nem altera texto, links ou a ordem do DOM: só lê medidas
// e escreve classes/variáveis CSS no <html>.
const raiz = document.documentElement;
raiz.classList.add('js');

let observador = null;
let painelObservado = null;
const medidor = new ResizeObserver(() => ajustarPainel());

// Painel de níveis (desktop): fica fixo no topo quando cabe na tela; quando é
// mais alto que a tela, rola junto até mostrar o fim e então fixa.
function ajustarPainel() {
  if (!painelObservado || !painelObservado.isConnected) return;
  const topo = 90;
  const sobra = innerHeight - painelObservado.offsetHeight - 24;
  raiz.style.setProperty('--v5-topo-painel', Math.min(topo, sobra) + 'px');
}

// Celular: o botão principal fixo some enquanto os pacotes estão na tela.
let pacotesAtuais;
function ligar() {
  const pacotes = document.getElementById('pacotes');
  if (pacotes === pacotesAtuais) return;
  pacotesAtuais = pacotes;
  if (observador) { observador.disconnect(); observador = null; }
  raiz.classList.remove('v5-pacotes-a-vista');
  if (pacotes) {
    observador = new IntersectionObserver(([e]) => {
      raiz.classList.toggle('v5-pacotes-a-vista', e.isIntersecting);
    }, { rootMargin: '0px 0px -15% 0px' });
    observador.observe(pacotes);
  }
  const painel = pacotes ? pacotes.parentElement : null;
  if (painel !== painelObservado) {
    if (painelObservado) medidor.unobserve(painelObservado);
    painelObservado = painel;
    if (painel) medidor.observe(painel);
  }
  ajustarPainel();
}

let pendente = 0;
new MutationObserver(() => {
  cancelAnimationFrame(pendente);
  pendente = requestAnimationFrame(ligar);
}).observe(document.body, { childList: true, subtree: true });
addEventListener('resize', ajustarPainel, { passive: true });
addEventListener('hashchange', () => requestAnimationFrame(ligar));
ligar();
