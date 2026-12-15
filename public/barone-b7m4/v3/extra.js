// Layout 3 · comportamento só visual: marca o pacote escolhido para ele "saltar".
// Não cria, remove nem altera texto, links ou ordem do DOM.
document.documentElement.classList.add('js');
document.addEventListener('click', (e) => {
  const botao = e.target instanceof Element && e.target.closest('.pacote button');
  if (!botao) return;
  const pacote = botao.closest('.pacote');
  pacote.parentElement.querySelectorAll('.pacote[data-v3-escolhido]').forEach((p) => p.removeAttribute('data-v3-escolhido'));
  pacote.setAttribute('data-v3-escolhido', '');
}, true);
