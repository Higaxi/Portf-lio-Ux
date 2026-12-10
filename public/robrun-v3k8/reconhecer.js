// Reconhecimento dos itens do ROB RUN no print, feito no navegador com OpenCV.js.
// Mesma lógica do reconhecer.py: 1ª etapa rápida pelo contorno (FFT), 2ª etapa confere a cor com máscara perto de cada candidato.

const ESCALA_1080 = 0.5; // escala do ícone do MetaForge num print de 1080p
const LIMIAR = 0.85; // nota mínima da 2ª etapa
const PRE_LIMIAR = 0.3; // 1ª etapa: só separa candidatos
const PICOS_POR_ICONE = 12;
const FOLGA = 3; // px em volta do candidato
const TRABALHO = 0.5; // o print é reduzido pela metade para comparar mais rápido

let cvPronto = null;
let iconesCarregados = null;

function esperarOpenCV() {
  if (cvPronto) return cvPronto;
  cvPronto = new Promise((resolver, falhar) => {
    const s = document.createElement("script");
    s.src = "opencv.js";
    s.async = true;
    s.onerror = () => falhar(new Error("Não consegui carregar o leitor de imagens."));
    // o módulo do OpenCV.js tem um then() próprio: devolvê-lo direto numa Promise entra em loop e trava a aba,
    // por isso ele vai embrulhado num objeto e o then é apagado
    const pronto = (modulo) => {
      delete modulo.then;
      window.cv = modulo;
      resolver({ cv: modulo });
    };
    s.onload = () => {
      const modulo = window.cv;
      if (modulo instanceof Promise) return modulo.then((m) => pronto(m));
      if (modulo && modulo.Mat) return pronto(modulo);
      modulo.onRuntimeInitialized = () => pronto(modulo);
    };
    document.head.appendChild(s);
  });
  return cvPronto;
}

function carregarImagem(src) {
  return new Promise((resolver, falhar) => {
    const img = new Image();
    img.onload = () => resolver(img);
    img.onerror = () => falhar(new Error("Falhou " + src));
    img.src = src;
  });
}

async function carregarIcones(ids) {
  if (iconesCarregados) return iconesCarregados;
  const { cv } = await esperarOpenCV();
  const mapa = new Map();
  await Promise.all(
    ids.map(async (id) => {
      try {
        const img = await carregarImagem(`icones/${id}.webp`);
        const tela = document.createElement("canvas");
        tela.width = img.naturalWidth;
        tela.height = img.naturalHeight;
        tela.getContext("2d").drawImage(img, 0, 0);
        mapa.set(id, cv.imread(tela)); // RGBA
      } catch {
        // ícone que não carregou fica de fora
      }
    }),
  );
  iconesCarregados = mapa;
  return mapa;
}

function prepararModelo(cv, icone, escala) {
  const nw = Math.max(8, Math.round(icone.cols * escala));
  const nh = Math.max(8, Math.round(icone.rows * escala));
  const pequeno = new cv.Mat();
  cv.resize(icone, pequeno, new cv.Size(nw, nh), 0, 0, cv.INTER_AREA);
  const canais = new cv.MatVector();
  cv.split(pequeno, canais);
  const alfa = canais.get(3);
  const mascara = new cv.Mat();
  cv.threshold(alfa, mascara, 160, 255, cv.THRESH_BINARY);
  const nucleo = cv.Mat.ones(2, 2, cv.CV_8U);
  cv.erode(mascara, mascara, nucleo);
  const cor = new cv.Mat();
  cv.cvtColor(pequeno, cor, cv.COLOR_RGBA2RGB);
  pequeno.delete();
  alfa.delete();
  canais.delete();
  nucleo.delete();
  return { cor, mascara };
}

function contorno(cv, rgb) {
  const cinza = new cv.Mat();
  cv.cvtColor(rgb, cinza, cv.COLOR_RGB2GRAY);
  const f = new cv.Mat();
  cinza.convertTo(f, cv.CV_32F);
  const gx = new cv.Mat();
  const gy = new cv.Mat();
  cv.Sobel(f, gx, cv.CV_32F, 1, 0, 3);
  cv.Sobel(f, gy, cv.CV_32F, 0, 1, 3);
  const mag = new cv.Mat();
  cv.magnitude(gx, gy, mag);
  for (const m of [cinza, f, gx, gy]) m.delete();
  return mag;
}

function contornoModelo(cv, cor, mascara) {
  const composto = new cv.Mat(cor.rows, cor.cols, cor.type(), new cv.Scalar(45, 45, 45));
  cor.copyTo(composto, mascara);
  const g = contorno(cv, composto);
  composto.delete();
  return g;
}

function picos(cv, res, limiar, quantos, raio) {
  const dil = new cv.Mat();
  const nucleo = cv.Mat.ones(raio * 2 + 1, raio * 2 + 1, cv.CV_8U);
  cv.dilate(res, dil, nucleo);
  const a = res.data32F;
  const b = dil.data32F;
  const lista = [];
  for (let i = 0; i < a.length; i++) {
    const v = a[i];
    if (v >= limiar && v >= b[i]) lista.push([v, i]);
  }
  dil.delete();
  nucleo.delete();
  lista.sort((p, q) => q[0] - p[0]);
  return lista.slice(0, quantos).map(([, i]) => [i % res.cols, Math.floor(i / res.cols)]);
}

function maiorNota(res) {
  const d = res.data32F;
  let melhor = -1;
  let pos = 0;
  for (let i = 0; i < d.length; i++) {
    const v = d[i];
    if (Number.isFinite(v) && v > melhor) {
      melhor = v;
      pos = i;
    }
  }
  return { nota: melhor, x: pos % res.cols, y: Math.floor(pos / res.cols) };
}

function suprimir(achados) {
  achados.sort((a, b) => b.nota - a.nota);
  const escolhidos = [];
  for (const a of achados) {
    const cx = a.x + a.w / 2;
    const cy = a.y + a.h / 2;
    const repetido = escolhidos.some(
      (b) => Math.abs(cx - (b.x + b.w / 2)) < Math.max(a.w, b.w) * 0.45 && Math.abs(cy - (b.y + b.h / 2)) < Math.max(a.h, b.h) * 0.45,
    );
    if (!repetido) escolhidos.push(a);
  }
  return escolhidos;
}

/** Recebe um <img> já carregado e a lista de ids dos itens. Devolve [{id, nota, caixa:[x,y,w,h]}] em pixels do print. */
async function reconhecerPrint(img, ids, aoAvancar) {
  const { cv } = await esperarOpenCV();
  aoAvancar?.("Carregando os ícones…");
  const icones = await carregarIcones(ids);

  const tela = document.createElement("canvas");
  tela.width = img.naturalWidth;
  tela.height = img.naturalHeight;
  tela.getContext("2d").drawImage(img, 0, 0);
  const original = cv.imread(tela);
  const rgbOriginal = new cv.Mat();
  cv.cvtColor(original, rgbOriginal, cv.COLOR_RGBA2RGB);
  original.delete();
  const imagem = new cv.Mat();
  cv.resize(rgbOriginal, imagem, new cv.Size(0, 0), TRABALHO, TRABALHO, cv.INTER_AREA);
  const fator = rgbOriginal.rows / 1080;
  rgbOriginal.delete();

  const base = ESCALA_1080 * fator * TRABALHO;
  const escalas = [0.97, 1.0, 1.03].map((f) => base * f);
  const grad = contorno(cv, imagem);
  const H = imagem.rows;
  const W = imagem.cols;
  const achados = [];
  let feitos = 0;

  for (const [id, icone] of icones) {
    feitos++;
    if (feitos % 20 === 0) {
      aoAvancar?.(`Conferindo os itens… ${Math.round((feitos / icones.size) * 100)}%`);
      await new Promise((r) => setTimeout(r, 0));
    }
    const meio = prepararModelo(cv, icone, escalas[1]);
    if (cv.countNonZero(meio.mascara) < 40 || meio.cor.rows >= H || meio.cor.cols >= W) {
      meio.cor.delete();
      meio.mascara.delete();
      continue;
    }
    const gm = contornoModelo(cv, meio.cor, meio.mascara);
    const res = new cv.Mat();
    cv.matchTemplate(grad, gm, res, cv.TM_CCOEFF_NORMED);
    gm.delete();
    const raio = Math.max(3, Math.floor(Math.min(meio.cor.rows, meio.cor.cols) / 3));
    const candidatos = picos(cv, res, PRE_LIMIAR, PICOS_POR_ICONE, raio);
    res.delete();

    if (candidatos.length) {
      const modelos = escalas.map((e) => prepararModelo(cv, icone, e));
      for (const [x, y] of candidatos) {
        let melhor = null;
        for (let k = 0; k < modelos.length; k++) {
          const { cor, mascara } = modelos[k];
          const dx = Math.floor((cor.cols - meio.cor.cols) / 2);
          const dy = Math.floor((cor.rows - meio.cor.rows) / 2);
          const x0 = Math.max(0, x - dx - FOLGA);
          const y0 = Math.max(0, y - dy - FOLGA);
          const x1 = Math.min(W, x - dx + cor.cols + FOLGA);
          const y1 = Math.min(H, y - dy + cor.rows + FOLGA);
          if (y1 - y0 < cor.rows || x1 - x0 < cor.cols) continue;
          const janela = imagem.roi(new cv.Rect(x0, y0, x1 - x0, y1 - y0));
          const r2 = new cv.Mat();
          cv.matchTemplate(janela, cor, r2, cv.TM_CCOEFF_NORMED, mascara);
          const { nota, x: px, y: py } = maiorNota(r2);
          r2.delete();
          janela.delete();
          if (!melhor || nota > melhor.nota) melhor = { id, nota, x: x0 + px, y: y0 + py, w: cor.cols, h: cor.rows };
        }
        if (melhor && melhor.nota >= LIMIAR) achados.push(melhor);
      }
      for (const m of modelos) {
        m.cor.delete();
        m.mascara.delete();
      }
    }
    meio.cor.delete();
    meio.mascara.delete();
  }
  grad.delete();
  imagem.delete();

  return suprimir(achados).map((a) => ({
    id: a.id,
    nota: Math.round(a.nota * 1000) / 1000,
    caixa: [a.x / TRABALHO, a.y / TRABALHO, a.w / TRABALHO, a.h / TRABALHO].map(Math.round),
  }));
}

window.reconhecerPrint = reconhecerPrint;
window.esperarOpenCV = esperarOpenCV;
