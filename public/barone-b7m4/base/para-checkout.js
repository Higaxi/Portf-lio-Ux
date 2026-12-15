// Leva o "Selecionar pacote" das páginas de sorteio para o checkout com a loja de parceiros (checkout.html da versão).
// Não altera o app: só intercepta o clique antes do React e troca de página.
const SORTEIOS = ["pix-500", "mustang", "ram"];
const PACOTES = { entrada: 1, bronze: 1, prata: 1, ouro: 1, platina: 1 };

document.addEventListener(
  "click",
  (e) => {
    const botao = e.target.closest('button[aria-label^="Selecionar pacote "]');
    if (!botao) return;
    const rota = location.hash.match(/^#\/sorteio\/([\w-]+)/);
    if (!rota || !SORTEIOS.includes(rota[1])) return;
    const nome = botao.getAttribute("aria-label").replace("Selecionar pacote ", "").split(",")[0].trim().toLowerCase();
    if (!PACOTES[nome]) return;
    e.preventDefault();
    e.stopPropagation();
    location.href = `checkout.html?s=${rota[1]}&p=${nome}`;
  },
  true,
);
