/* Trilha · app completo · módulo sorteios
   Rotas: sorteio/<id> (checkout do parceiro), sorteio-ok/<id>, milhao, meus-numeros, ganhadores.
   Mesmas informações do app do Trilhão (checkout, meus-números, ganhadores do milhão); visual da Trilha. */
(() => {
  const X = window.X, T = window.TRI;
  if (!X || !T) return;
  const { esc, fmt } = X;
  const ARTE = "/trilhao-r4q8/trilha-v1/a/arte/";
  const TREVO = ARTE + "icones/trevo.webp";
  const PRECO = 250; // créditos por número nos sorteios parceiros
  const SALDO = X.D.creditos; // 1.000
  const MINHAS = new Set(["sorteio", "sorteio-ok", "milhao", "meus-numeros", "ganhadores"]);

  /* ---------- relógio do protótipo: 16/12/2026 10h06 (-03:00) e anda a partir daí ---------- */
  const BASE = new Date("2026-12-16T10:06:00-03:00").getTime();
  const T0 = Date.now();
  const agora = () => BASE + (Date.now() - T0);
  const resta = (q) => {
    const ms = Math.max(0, new Date(q).getTime() - agora());
    return { ms, d: Math.floor(ms / 864e5), h: Math.floor((ms % 864e5) / 36e5), m: Math.floor((ms % 36e5) / 6e4), s: Math.floor((ms % 6e4) / 1e3) };
  };
  const dd = (n) => String(n).padStart(2, "0");
  const cd = (q) => {
    const r = resta(q);
    return `<div class="so-cd" data-q="${q}">${[[r.d, "dias"], [r.h, "horas"], [r.m, "min"], [r.s, "seg"]].map(([v, l]) => `<div><b>${dd(v)}</b><small>${l}</small></div>`).join("")}</div>`;
  };
  const hoje = (q) => new Date(q).toDateString() === new Date(BASE).toDateString();

  /* ---------- dados (app do Trilhão) ---------- */
  const MILHAO = {
    q: "2026-12-26T20:00:00-03:00",
    data: "Sábado, 26 de dezembro · 20h",
    fonte: "resultado pela Loteria Federal",
    ate: "sexta, 25/12, às 23h59",
    total: 1240000,
    nums: ["403.903", "904.642", "954.628"], // os 3 números da Maria
  };
  const ULTIMO = { data: "29 de novembro", premio: "Barra de ouro de R$ 1 milhão", sorteado: "601.877", nome: "Josiane R.", cidade: "Feira de Santana, BA", frase: "Eu nem acreditei quando ligaram. Vou reformar a casa da minha mãe.", meus: ["601.872", "248.121", "842.093"] };
  const MILIONARIOS = [
    ["Josiane R.", "Feira de Santana - BA", "29 NOV", "601.877"],
    ["Marta *****", "Santo André - SP", "06 OUT", "189022853"],
    ["Gilvano *****", "Tucuruí - PA", "31 AGO", "170331904"],
    ["Antônio *****", "Recife - PE", "27 JUL", "166728112"],
    ["Wilderson *****", "Cuiabá - MT", "29 JUN", "158100437"],
  ];
  const GANHOU = [
    [6805146, "R$ 100 mil", "Equipe do Carlos", "Recife, PE · 28/11"],
    [8348739, "R$ 10 mil", "Diego e amigos", "Campinas, SP · 21/11"],
    [6817003, "Carro 0 km", "Paulo L.", "Londrina, PR · 14/11"],
    [7642037, "Casa própria", "Família Souza", "Contagem, MG · 31/10"],
    [7144186, "Carro 0 km", "Marta S.", "Tucuruí, PA · 24/10"],
    [8293700, "Casa própria", "Rita e João", "Santo André, SP · 17/10"],
    [4173099, "Carro 0 km", "Jéssica M.", "Joinville, SC · 10/10"],
    [8815932, "Casa própria", "Dona Cida e Seu Zé", "Feira de Santana, BA · 03/10"],
    [36729704, "R$ 50 mil", "Bruno e Lara", "Goiânia, GO · 26/09"],
    [7144214, "Carro 0 km", "Ana P.", "Belém, PA · 19/09"],
  ];
  const W15 = [
    [6805162, "R$ 100 mil", "Equipe do Carlos", "Recife, PE"], [40895118, "Carro 0 km", "Família Andrade", "Campinas, SP"], [7579206, "Casa própria", "Rita e João", "Santo André, SP"],
    [36767059, "R$ 50 mil", "Marcelo T.", "Salvador, BA"], [8348741, "R$ 10 mil", "Diego e amigos", "Campinas, SP"], [6817036, "Carro 0 km", "Paulo e Ana", "Londrina, PR"],
    [8730048, "Casa própria", "Lúcia e Beto", "Contagem, MG"], [6913298, "R$ 20 mil", "Turma da Jéssica", "Joinville, SC"], [6805156, "R$ 100 mil", "Equipe Norte", "Belém, PA"],
    [36730210, "Carro 0 km", "Fernanda e Léo", "Goiânia, GO"], [8293693, "Casa própria", "Dona Cida e Seu Zé", "Feira de Santana, BA"], [6914471, "R$ 5 mil", "Bruno e Lara", "Manaus, AM"],
    [8348628, "R$ 10 mil", "Amigos do Rafa", "Curitiba, PR"], [7654628, "R$ 50 mil", "Equipe da Simone", "Porto Alegre, RS"], [8348737, "R$ 10 mil", "Edson e Marcos", "Fortaleza, CE"],
  ];
  const foto = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=500`;
  const PROVA = ["Carla, de Recife, pegou 2 pacotes", "João, de Campinas, pegou 1 pacote", "Débora, de Manaus, pegou 3 pacotes", "Rafael, de Goiânia, pegou 1 pacote", "Simone, de Porto Alegre, pegou 2 pacotes"];
  // Loja de Prêmios do checkout: compre no site do parceiro e ganhe 30% de volta em créditos
  const LOJAS = [
    ["mcdonalds", "McDonald's", "Lanches com 30% de volta", "🍔", [["Big Mac", 29.9, 35.9, "🍔"], ["McOferta Média Big Mac", 41.9, 49.9, "🍔"], ["McLanche Feliz", 31.9, 37.9, "🎁"], ["Cheddar McMelt", 29.9, 34.9, "🧀"], ["McFritas Média", 15.9, 18.9, "🍟"], ["McFlurry Ovomaltine", 27.5, 32.9, "🍨"]]],
    ["shell", "Posto Shell", "Abastecimento, troca de óleo e Select", "⛽", [["Gasolina comum · 20 L", 129.8, 149.8, "⛽"], ["Shell V-Power · 20 L", 139.8, 159.8, "⛽"], ["Etanol · 20 L", 82.2, 96.2, "🌱"], ["Troca de óleo Helix + filtro", 249.9, 299.9, "🛢️"], ["Café expresso Select", 7.9, 9.9, "☕"], ["Energético 250 ml Select", 12.9, 15.9, "⚡"]]],
    ["assai", "Assaí Atacadista", "Mercado do mês", "🛒", [["Arroz branco tipo 1 · 5 kg", 22.9, 27.9, "🍚"], ["Feijão carioca · 1 kg", 6.49, 7.99, "🫘"], ["Óleo de soja · 900 ml", 7.49, 8.99, "🧴"], ["Café torrado e moído · 500 g", 27.9, 33.9, "☕"], ["Leite integral · 12×1 L", 59.88, 71.88, "🥛"], ["Açúcar refinado · 5 kg", 19.9, 23.9, "🧂"]]],
    ["drogasil", "Drogasil", "Saúde e cuidado", "💊", [["Anthelios XL FPS 60 · 40 g", 95.9, 119.9, "🧴"], ["Dipirona 1 g · 10 comp.", 9.99, 12.49, "💊"], ["Vitamina C Cewin 500 mg", 19.99, 24.99, "🍊"], ["Pampers Confort Sec M 44", 85.9, 104.9, "👶"], ["Shampoo Elseve 400 ml", 24.99, 29.99, "🧴"], ["Escova dental Colgate", 12.99, 15.99, "🪥"]]],
    ["cobasi", "Cobasi", "Tudo para o seu pet", "🐾", [["Golden Special Cães 15 kg", 159.99, 194.99, "🐶"], ["Golden Gatos Castrados 3 kg", 77.99, 94.99, "🐱"], ["Areia Pipicat Classic 12 kg", 38.99, 51.99, "🪣"], ["Petisco Dreamies Carne", 10.34, 11.49, "🐾"], ["Kong Classic PP", 62.9, 69.9, "🦴"], ["Bravecto Cães 10 a 20 kg", 182.5, 280.99, "💊"]]],
  ];
  /* identidade visual de cada parceiro no checkout (mesmas cores do Trilhão) */
  const TEMA = {"bolada-pix":{"bg1":"#2a3f7a","bg2":"#121d3d","fundo":"#f3f5fb","ac":"#fde50c","ac2":"#23366a","soft":"#fff7b8","line":"#e9dc6a","btn":"#fde50c","btnt":"#1b2a55"},"sonhos-buq":{"bg1":"#8b465e","bg2":"#3e1027","fundo":"#fbf3f5","ac":"#d9467e","ac2":"#661e3b","soft":"#fbe3ec","line":"#f0c3d3","btn":"linear-gradient(180deg,#e0558a,#b3245c)","btnt":"#fff"},"barone-premios":{"bg1":"#0a2a8a","bg2":"#010a30","fundo":"#f1f3fa","ac":"#e7c64a","ac2":"#021150","soft":"#fbf2cc","line":"#e7d881","btn":"linear-gradient(180deg,#f2d86a,#c99a2e)","btnt":"#021150"},"sortudao":{"bg1":"#1d5a17","bg2":"#082707","fundo":"#f2f7ef","ac":"#d0391d","ac2":"#0d3b0b","soft":"#fde4dc","line":"#f8c9b8","btn":"linear-gradient(180deg,#e04a2a,#a82812)","btnt":"#fff"},"68-premios":{"bg1":"#3a2550","bg2":"#120d1a","fundo":"#f6f3f9","ac":"#fdd746","ac2":"#3a2550","soft":"#fff3c2","line":"#ecd27a","btn":"linear-gradient(180deg,#ffe066,#e0a92a)","btnt":"#1a1222"},"lary-premiacoes":{"bg1":"#d63a7c","bg2":"#7a0f38","fundo":"#fdf2f6","ac":"#be084d","ac2":"#8a0a3a","soft":"#fde0eb","line":"#f5b7cd","btn":"linear-gradient(180deg,#e4337a,#a8073f)","btnt":"#fff"}};
  const LOGOS = {"mcdonalds":{"cor":"#DA291C","tx":"#fff","lbg":"#DA291C","soft":"#fff4e0","logo":"https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/McDonald%27s_Golden_Arches.svg/500px-McDonald%27s_Golden_Arches.svg.png","img":["https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Big_Mac_hamburger.jpg/500px-Big_Mac_hamburger.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Big_Mac_meal_McDonald%27s_%28Elizabeth_Street%29_Melbourne_CBD_April_23%2C_2025_202504231157_IMG_3302.jpg/960px-Big_Mac_meal_McDonald%27s_%28Elizabeth_Street%29_Melbourne_CBD_April_23%2C_2025_202504231157_IMG_3302.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Mcdonelds_Happy_meal.jpg/500px-Mcdonelds_Happy_meal.jpg","https://www.meioemensagem.com.br/wp-content/uploads/2025/04/McDonalds-cheddar-mcmelt.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/McDonald%27s_French_Fries_%282024%29.jpg/500px-McDonald%27s_French_Fries_%282024%29.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/McFlurry_on_January_27%2C_2015.jpg/500px-McFlurry_on_January_27%2C_2015.jpg"]},"shell":{"cor":"#DD1D21","tx":"#FFD500","lbg":"#FFD500","soft":"#fff8d6","logo":"https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Shell_1994_wordmark.svg/500px-Shell_1994_wordmark.svg.png","img":["https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Shell_fuel_station_forecourt%2C_S%C3%A3o_Paulo.jpg/960px-Shell_fuel_station_forecourt%2C_S%C3%A3o_Paulo.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Shell_vpower_at_filling_station_hong_kong.jpg/960px-Shell_vpower_at_filling_station_hong_kong.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Ethanol_fuel_pump_Brazil.jpg/960px-Ethanol_fuel_pump_Brazil.jpg","https://americanas.vteximg.com.br/arquivos/ids/8605399/6973617859_1_xlarge.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Cup_of_espresso_02.jpg/960px-Cup_of_espresso_02.jpg","https://drogariasp.vteximg.com.br/arquivos/ids/1189621/3204---Energetico-Red-Bull-Energy-Drink-250ml_0005_611269991000_1.png.png"]},"assai":{"cor":"#0B4EA2","tx":"#fff","lbg":"#fff","soft":"#eaf2ff","logo":"https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Logo_Assai_Atacadista_2024.svg/500px-Logo_Assai_Atacadista_2024.svg.png","img":["https://savegnagoio.vteximg.com.br/arquivos/ids/367063/figura1frente.jpg","https://savegnagoio.vteximg.com.br/arquivos/ids/413621/FEIJAOCARIOCACAMIL1KG.jpg","https://savegnagoio.vteximg.com.br/arquivos/ids/499910/OleodeSojaSoyaPet900ml1.jpg","https://savegnagoio.vteximg.com.br/arquivos/ids/478027/CafePilao500gTradicional1.jpg","https://savegnagoio.vteximg.com.br/arquivos/ids/501833/LeiteLongaVidaItalacIntegralcomTam.jpg","https://americanas.vteximg.com.br/arquivos/ids/29127423/7473331259_1_xlarge.jpg"]},"drogasil":{"cor":"#E30613","tx":"#fff","lbg":"#fff","soft":"#ffeef0","logo":"https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Logotipo_da_Drogasil_%282024%29.svg/500px-Logotipo_da_Drogasil_%282024%29.svg.png","img":["https://drogariasp.vteximg.com.br/arquivos/ids/1187927/687901---protetor-solar-facial-la-roche-posay-anthelios-xl-protect-g-loreal-brasil_0010_01Pack.png.png","https://drogariasp.vteximg.com.br/arquivos/ids/2105297/813877---Dipirona-Monoidratada-1g-Generico-Medley-10-Comprimidos-1.jpg","https://drogariasp.vteximg.com.br/arquivos/ids/1197274/725668-Vitamina-C-Cewin-500mg-com-30-Comprimidos.jpg.jpg","https://drogariasp.vteximg.com.br/arquivos/ids/1633279/578193---Fralda-Descartavel-Pampers-Confort-Sec-M-44-Unidades-1.jpg","https://drogariasp.vteximg.com.br/arquivos/ids/2084917/729990---Shampoo-Elseve-Hidra-Hialuronico-400ml-1.jpg","https://drogariasp.vteximg.com.br/arquivos/ids/1363989/Escova-Dental-Colgate-Essencial-Clean-Macia.jpg"]},"cobasi":{"cor":"#0070C0","tx":"#fff","lbg":"#0070C0","soft":"#e8f4ff","logo":"","img":["https://cobasi.vteximg.com.br/arquivos/ids/1106741/racao-golden-special-para-caes-adultos-frango-e-carne-15-1.webp","https://cobasi.vteximg.com.br/arquivos/ids/1106784/racao-golden-gatos-castrados-sabor-salmao-3-1.webp","https://cobasi.vteximg.com.br/arquivos/ids/1118260/Pipicat--embalagem.webp","https://cobasi.vteximg.com.br/arquivos/ids/1095500/Hero_Petisco-Dreamies-para-Gatos-Adultos-Carne-40g.webp","https://cobasi.vteximg.com.br/arquivos/ids/1063784/Brinquedo-Mordedor-Kong-Classic-1.png","https://cobasi.vteximg.com.br/arquivos/ids/1068384/Bravecto-Caes-Transdermal-500mg-2.png"]}};
  const reais = (v) => "R$ " + v.toFixed(2).replace(".", ",");
  const volta = (v) => Math.round(100 * v * 0.3);

  /* ---------- parceiros: TRI.PARC = [id, nome, quando, dataTexto] ---------- */
  const PARC = () => T.PARC || [];
  const parc = (id) => PARC().find((p) => p[0] === id);
  const passou = (q) => new Date(q).getTime() <= agora();
  const banner = (id) => `${ARTE}sorteios/banner-${id}.webp`;

  /* ---------- números comprados (nesta sessão) ---------- */
  // Exemplo: a Maria já tinha 2 números no 68 Prêmios (sorteado em 13/12)
  const SEMENTE = { "68-premios": 2, "bolada-pix": 15 };
  const ler = () => { try { return { ...SEMENTE, ...(JSON.parse(sessionStorage.getItem("so:nums")) || {}) }; } catch { return { ...SEMENTE }; } };
  const gravar = (o) => { try { sessionStorage.setItem("so:nums", JSON.stringify(o)); } catch {} };
  let QTD = ler();
  const gera = (id, de, n) => {
    const t = [...id].reduce((a, c) => a + c.charCodeAt(0), 0);
    return Array.from({ length: n }, (_, i) => String((7907 * t + (de + i + 1) * 104723) % 1e6).padStart(6, "0").replace(/(\d{3})(\d{3})/, "$1.$2"));
  };
  const numsDe = (id) => gera(id, 0, QTD[id] || 0);
  let ULTIMA = null; // { id, de, q }

  /* ---------- peças locais ---------- */
  const bilhetes = (nums, cls = "") => {
    if (!nums.length) return "";
    const mais = nums.length > 6;
    return `<div class="so-bilw"><div class="so-bils ${mais ? "so-curto" : ""} ${cls}">${nums.map((n, i) => `<div class="so-bil" data-n="${n.replace(/\D/g, "")}" style="--i:${i}"><i class="so-holo" aria-hidden="true"></i><span class="so-bil__ic"><img src="${TREVO}" alt=""></span><span class="so-bil__tx"><small>Nº da sorte ${i + 1}</small><b>${n}</b></span></div>`).join("")}</div>${mais ? `<button type="button" class="so-vermais" data-acao="so_todos">Ver os ${nums.length} números</button>` : ""}</div>`;
  };
  const prova = () => `<div class="so-prova" data-so-prova><i></i><span>${PROVA[0]} · <b>2.341 hoje</b></span></div>`;
  const wn = ([id, p, n, o]) => `<div class="so-wn"><div class="so-wn__im"><img src="${foto(id)}" alt=""><span class="x-tag ou">${p}</span></div><div class="so-wn__tx"><b>${n}</b><small>${o}</small></div></div>`;
  const outros = (menos) => {
    const lista = PARC().filter(([id, , q]) => id !== menos && !passou(q));
    return `<div class="so-mini">${lista.map(([id, n, q, d]) => `<a class="so-mini__li" data-ir="sorteio/${id}"><span class="so-mini__im"><img src="${banner(id)}" alt="" ${id === "sonhos-buq" ? 'class="so-zoom"' : ""}></span><span class="so-mini__tx"><b>${n}</b><small>${d} · faltam <em>${T.falta(q)}</em></small></span><span class="so-mini__bt"><b>Concorrer${T.arr}</b><small><img src="${ARTE}icones/moeda.webp" alt="">${PRECO}</small></span></a>`).join("")}</div>`;
  };
  const loja = () => `<div class="x-chips so-lojas">${[["", "Todas"], ...LOJAS.map(([k, n]) => [k, n])].map(([k, n], j) => `<button type="button" class="${j ? "" : "on"}" data-acao="so_loja" data-l="${k}">${n}</button>`).join("")}</div>
${LOJAS.map(([k, n, d, em, itens]) => `<div class="so-loja" data-loja="${k}" style="--lj:${LOGOS[k].cor};--ljt:${LOGOS[k].tx};--ljb:${LOGOS[k].lbg};--ljs:${LOGOS[k].soft}">
  <div class="so-loja__hd"><span class="so-logo">${LOGOS[k].logo ? `<img src="${LOGOS[k].logo}" alt="${n}" onerror="this.replaceWith('${em}')">` : em}</span><span class="so-loja__tx"><b>${n}</b><small>${d}</small></span><a class="so-fora" data-acao="so_fora">Ver loja ↗</a></div>
  <div class="so-hs">${itens.map(([nome, p, de, e], ii) => `<a class="so-it" data-acao="so_fora"><span class="so-it__im">${LOGOS[k].img[ii] ? `<img src="${LOGOS[k].img[ii]}" alt="" loading="lazy" onerror="this.replaceWith('${e}')">` : e}<i>-${Math.round((1 - p / de) * 100)}%</i></span><b>${nome}</b><s>de ${reais(de)}</s><span class="so-it__por">por <b>${reais(p)}</b></span><span class="so-it__cr"><small>Ganhe</small><b>+${fmt(volta(p))} créditos</b></span><span class="so-it__bt">Comprar na loja ↗</span></a>`).join("")}</div>
</div>`).join("")}`;

  const VARS = ["bg1","bg2","fundo","ac","ac2","soft","line","btn","btnt"];
  X.depois.push((tela, arg, ph) => {
    const id = (tela === "sorteio" || tela === "sorteio-ok") && ((parc(arg) || PARC()[0]) || [])[0];
    const t = id && TEMA[id];
    VARS.forEach((v) => (t ? ph.style.setProperty("--pk-" + v, t[v]) : ph.style.removeProperty("--pk-" + v)));
    if (t) ph.dataset.pk = id; else delete ph.dataset.pk;
  });

  /* ---------- sorteio/<id>: checkout do parceiro ---------- */
  X.tela("sorteio", (arg) => {
    const p = parc(arg) || PARC()[0];
    const [id, nome, q, data] = p;
    const fim = passou(q);
    const meus = numsDe(id);
    const topo = X.topo({
      cls: "so-topo" + (id === "sonhos-buq" ? " so-sb" : ""),
      img: banner(id),
      k: fim ? "Sorteio realizado" : hoje(q) ? "Sorteio hoje" : "Sorteio parceiro",
      t: nome,
      sub: fim ? `Foi sorteado em ${data}.` : `${data} · sorteio em`,
      extra: fim ? "" : cd(q),
    });
    const compra = fim
      ? X.card(`<div class="so-fim">${X.ico("trofeu")}<span><b>Este sorteio já foi realizado</b><small>Escolha outro sorteio abaixo para usar seus créditos.</small></span></div>${X.btn2("Ver quem já ganhou", "ganhadores")}`, "so-qtd")
      : X.card(`<div class="so-qtd__hd"><img src="${TREVO}" alt=""><b>Comprar números</b><em>${PRECO} créditos cada</em></div>
  <div class="so-qtd__row" data-so-id="${id}" data-so-q="1">
    <button type="button" class="so-pm" data-acao="so_menos" aria-label="Menos um número">−</button>
    <b class="so-n" aria-live="polite">1</b>
    <button type="button" class="so-pm so-pm--mais" data-acao="so_mais" aria-label="Mais um número">+</button>
    <span class="so-rap">${[5, 10, 20].map((n) => `<button type="button" data-acao="so_add" data-n="${n}"${n === 10 ? ' class="so-top"' : ""}>+${n}${n === 10 ? "<i>Mais escolhido</i>" : ""}</button>`).join("")}</span>
  </div>
  <dl class="x-kv so-tot">
    <div><dt>Total da compra</dt><dd data-so="total">${X.moeda(PRECO)}</dd></div>
    <div><dt>Seus créditos</dt><dd>${X.moeda(SALDO)}</dd></div>
    <div><dt data-so="rot">Saldo depois da compra</dt><dd data-so="saldo">${X.moeda(SALDO - PRECO)}</dd></div>
  </dl>
  <a class="btn x-btn so-ir" data-acao="so_concorrer" data-so-id="${id}"><span data-so="bt">Concorrer · ${fmt(PRECO)} créditos</span></a>
  <p class="so-dica" data-so="dica">Os números saem na hora e aparecem em Meus números.</p>
  <ul class="so-sel"><li>✓ Números na hora</li><li>✓ Resultado pela Loteria Federal</li><li>✓ Sem taxa extra</li></ul>`, "so-qtd");
    return X.pg(nome,
      topo + `<div class="so-pad">${compra}</div>` + prova() +
      (meus.length ? X.sec("Seus números neste sorteio", bilhetes(meus), "Meus números", "meus-numeros") : "") +
      X.sec("Loja de Prêmios", `<p class="so-intro">Compre no site do parceiro e ganhe 30% de volta em créditos na Trilha.</p>${loja()}`) +
      X.sec("Quem já ganhou", `<div class="so-hs so-wns">${GANHOU.map(wn).join("")}</div>`, "+1.240 ganhadores", "ganhadores") +
      X.sec("Outros sorteios", outros(id), "Todos", "sorteios") +
      X.sec("", X.lista([{ ic: "📄", t: "Regulamento", s: "Regras, datas e como o sorteio é feito", r: "regulamentos" }, { ic: "trofeu", t: "Ganhadores", s: "Quem já ganhou na Trilha", r: "ganhadores" }])) +
      X.nota("Preços de referência; promoções e links de afiliado de exemplo. Fotos de banco de imagens e nomes fictícios: dados mocados do protótipo.") +
      (fim ? "" : `<div class="so-barra"><span class="so-barra__tx"><b data-so="bq">1 número · ${fmt(PRECO)} créditos</b><small>⏳ Sorteio em <em>${T.falta(q) || "breve"}</em></small></span><a class="btn so-barra__bt" data-acao="so_concorrer" data-so-id="${id}"><span data-so="bb">Concorrer agora</span>${T.arr}</a></div>`),
      { cls: "so-pg" });
  });

  const qtdAtual = (el) => el.closest(".x-card")?.querySelector(".so-qtd__row") || T.ph.querySelector(".so-qtd__row");
  const mudar = (el, delta) => {
    const row = qtdAtual(el);
    if (!row) return;
    const q = Math.max(0, Math.min(500, (+row.dataset.soQ || 0) + delta));
    row.dataset.soQ = q;
    const card = row.closest(".x-card");
    const set = (k, h) => { const e = card.querySelector(`[data-so="${k}"]`); if (e) e.innerHTML = h; };
    const total = q * PRECO, falta = total - SALDO;
    row.querySelector(".so-n").textContent = q;
    set("total", X.moeda(total));
    set("rot", falta > 0 ? "Faltam" : "Saldo depois da compra");
    set("saldo", X.moeda(falta > 0 ? falta : SALDO - total));
    card.querySelector('[data-so="saldo"]').classList.toggle("so-falta", falta > 0);
    const barra = T.ph.querySelector(".so-barra");
    if (barra) {
      barra.querySelector('[data-so="bq"]').textContent = q ? `${q} ${q === 1 ? "número" : "números"} · ${fmt(total)} créditos` : "Escolha quantos números";
      const bb = barra.querySelector(".so-barra__bt");
      bb.dataset.acao = falta > 0 ? "so_recarga" : "so_concorrer";
      bb.classList.toggle("so-off", q === 0);
      bb.querySelector('[data-so="bb"]').textContent = falta > 0 ? "Eu quero ganhar" : "Concorrer agora";
      barra.classList.remove("x-pulo"); void barra.offsetWidth; barra.classList.add("x-pulo");
    }
    const bt = card.querySelector(".so-ir");
    bt.classList.toggle("so-off", q === 0);
    if (falta > 0) {
      bt.dataset.acao = "so_recarga";
      set("bt", `Eu quero ganhar · faltam ${fmt(falta)} créditos`);
      set("dica", "Seus créditos não dão para essa quantidade. Recarregue e volte para concorrer.");
    } else {
      bt.dataset.acao = "so_concorrer";
      set("bt", q ? `Concorrer · ${fmt(total)} créditos` : "Escolha quantos números");
      set("dica", "Os números saem na hora e aparecem em Meus números.");
    }
  };
  X.acoes.so_mais = (el) => mudar(el, 1);
  X.acoes.so_menos = (el) => mudar(el, -1);
  X.acoes.so_add = (el) => mudar(el, +el.dataset.n);
  X.acoes.so_recarga = () => X.vai("chances");
  X.acoes.so_concorrer = (el) => {
    const id = el.dataset.soId;
    const q = +qtdAtual(el)?.dataset.soQ || 0;
    if (!q) { X.toast("Escolha pelo menos 1 número."); return; }
    const de = QTD[id] || 0;
    QTD[id] = de + q;
    gravar(QTD);
    ULTIMA = { id, de, q };
    X.vai("sorteio-ok/" + id);
  };
  X.acoes.so_fora = () => X.toast("Demonstração: abre o site do parceiro com o link de afiliado; 30% da compra volta em créditos.");
  X.acoes.so_loja = (el) => {
    el.parentElement.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b === el));
    T.ph.querySelectorAll("[data-loja]").forEach((d) => (d.hidden = !!el.dataset.l && d.dataset.loja !== el.dataset.l));
  };
  X.acoes.so_todos = (el) => { el.previousElementSibling?.classList.remove("so-curto"); el.remove(); };

  /* ---------- sorteio-ok/<id>: números gerados ---------- */
  X.tela("sorteio-ok", (arg) => {
    const p = parc(arg) || PARC()[0];
    const [id, nome, , data] = p;
    let u = ULTIMA && ULTIMA.id === id ? ULTIMA : null;
    if (!u) { const tem = QTD[id] || 0; u = tem ? { id, de: Math.max(0, tem - 1), q: 1 } : { id, de: 0, q: 1 }; } // aberto direto pelo endereço: mostra o último número
    const nums = gera(id, u.de, u.q);
    const pago = u.q * PRECO;
    return `<div class="x-fx so-ok">${X.ok({
      ic: "trevo",
      k: "Compra feita!",
      t: `+${u.q} ${u.q > 1 ? "números" : "número"} no ${esc(nome)}`,
      sub: `Sorteio ${data}. Boa sorte, ${X.D.usuaria.nome}!`,
      extra: `<div class="so-ok__bils">${bilhetes(nums.map((n) => n), "so-claro")}</div>
<div class="so-ok__kv"><span>Pago com <b>${fmt(pago)} créditos</b></span><span>Saldo: <b>${fmt(Math.max(0, SALDO - pago))} créditos</b></span></div>`,
      cta: ["Ver meus números", "meus-numeros"],
      cta2: ["Ver outros sorteios", "sorteios"],
    })}</div>`;
  }, { fx: 1 });

  /* ---------- milhao ---------- */
  X.tela("milhao", () => {
    const mais = [...ULTIMO.meus].sort((a, b) => Math.abs(+a.replace(/\D/g, "") - +ULTIMO.sorteado.replace(/\D/g, "")) - Math.abs(+b.replace(/\D/g, "") - +ULTIMO.sorteado.replace(/\D/g, "")))[0];
    const dist = Math.abs(+mais.replace(/\D/g, "") - +ULTIMO.sorteado.replace(/\D/g, ""));
    const topo = X.topo({
      cls: "so-mil",
      k: "Último sábado do mês · 20h",
      ic: "trevo",
      t: "R$ 1 milhão",
      sub: "em barras de ouro",
      extra: cd(MILHAO.q) + `<p class="so-mil__dt">${MILHAO.data} · ${MILHAO.fonte}</p>
<a class="so-mil__eu" data-ir="meus-numeros"><span><small>Você concorre com</small><b>${MILHAO.nums.length} números</b></span><em class="x-tag ok">Concorrendo</em></a>`,
      cta: ["Eu quero ganhar", "chances"],
      cta2: ["Meus números", "meus-numeros"],
    });
    return X.pg("Sorteio do milhão",
      topo + prova() +
      X.sec(`Seus números da sorte`, `<div><p class="so-intro">Valem para o milhão de 26/12. Pagando em dia, você concorre sempre.</p>${bilhetes(MILHAO.nums)}
<div class="so-acs"><a class="x-btn2" data-acao="copiar" data-txt="${MILHAO.nums.join("\n")}">Copiar meus números</a></div>
<button type="button" class="so-avise" data-acao="so_avise" aria-pressed="false"><span class="so-avise__ic">🔔</span><span class="so-avise__tx"><b>Me avise no resultado</b><small>Sábado às 20h, com seus números já conferidos.</small></span><span class="so-sw"><i></i></span></button></div>`) +
      X.sec("Como você concorre", X.lista([
        { ic: "trevo", t: "Assinatura paga em dia", s: "R$ 20 por mês. Pagando em dia, seus números entram em todo sorteio do milhão." },
        { ic: "presente", t: "Números da sorte no pacote do mês", s: "Cada pacote traz números para o milhão e as viagens." },
        { ic: "moeda", t: "Mais chances com uma assinatura", s: "Cada assinatura soma números no milhão, créditos e experiências do SBT.", r: "chances" },
        { ic: "⏰", t: `Pago até ${MILHAO.ate}`, s: "entra neste sorteio." },
        { ic: "🎱", t: "Resultado pela Loteria Federal", s: `${fmt(MILHAO.total)} números concorrendo neste sorteio.` },
      ])) +
      X.sec("Resultado do seu último sorteio", X.card(`<small class="x-k">${ULTIMO.premio} · ${ULTIMO.data}</small>
<div class="so-res__g"><span class="so-res__tr">🏆</span><span><small>Ganhou o milhão</small><b>${ULTIMO.nome}</b><small>${ULTIMO.cidade}</small></span></div>
<p class="so-res__fr">“${ULTIMO.frase}”</p>
<div class="so-res__n"><div><small>Número sorteado</small><b>${ULTIMO.sorteado}</b></div><div><small>Seu mais perto</small><b>${mais}</b></div></div>
<p class="so-res__p"><b>Passou perto!</b> Seu número ficou a <b>${dist}</b> do sorteado. Quem tem mais números cobre mais da sorte.</p>
${X.btn2("Aumentar minhas chances", "chances")}`, "so-res")) +
      X.sec("Últimos ganhadores", milionarios(3), "Ver todos", "ganhadores") +
      X.sec("", X.lista([{ ic: "📄", t: "Regulamento do sorteio", s: "Título de capitalização · Loteria Federal", r: "regulamentos" }, { ic: "trofeu", t: "Ganhadores", s: "Quem já levou o milhão e os prêmios", r: "ganhadores" }])) +
      X.nota("Protótipo de estudo. A Trilha de Prêmios seria um título de capitalização de pagamento mensal, com sorteios pela Loteria Federal (textos legais de exemplo)."),
      { cls: "so-pg" });
  });
  X.acoes.so_avise = (el) => {
    const on = el.getAttribute("aria-pressed") !== "true";
    el.setAttribute("aria-pressed", on);
    el.classList.toggle("on", on);
    el.querySelector("b").textContent = on ? "Vamos te avisar no resultado" : "Me avise no resultado";
    X.toast(on ? "Pronto: avisamos no sábado às 20h." : "Aviso desligado.");
  };
  const milionarios = (n) => X.lista(MILIONARIOS.slice(0, n).map(([nome, onde, d, num]) => ({ ic: "🏆", t: nome, s: `${onde} · nº ${num}`, d, cls: "so-mi", r: "!so_video" })));
  X.acoes.so_video = () => X.toast("Vídeo mocado: aqui entraria a entrega do prêmio ao ganhador.");

  /* ---------- meus-numeros ---------- */
  X.tela("meus-numeros", () => {
    const itens = [
      { id: "milhao", nome: "R$ 1 milhão em barras de ouro", k: "Trilha", q: MILHAO.q, d: "Sábado, 26/12 · 20h", nums: MILHAO.nums, img: TREVO, r: "milhao" },
      ...PARC().map(([id, nome, q, d]) => ({ id, nome, k: "Parceiro", q, d, nums: numsDe(id), img: banner(id), r: "sorteio/" + id, ban: 1 })),
    ];
    const total = itens.reduce((a, i) => a + i.nums.length, 0);
    const parcN = total - MILHAO.nums.length;
    /* carteira de números: cada sorteio com arte, contagem ao vivo, números em grade de 3 e ações */
    const tk = (nums) => `<div class="so-tks">${nums.map((n, j) => `<div class="so-bil so-tk" data-n="${n.replace(/\D/g, "")}" style="--i:${j}"><i class="so-holo" aria-hidden="true"></i><span class="so-bil__tx"><small>Nº ${j + 1}</small><b>${n}</b></span></div>`).join("")}</div>`;
    /* várias provas sociais por sorteio (dados mocados, fixos por sorteio) */
    const NOMES = [["Carla", "Recife"], ["João", "Campinas"], ["Débora", "Manaus"], ["Rafael", "Goiânia"], ["Simone", "Porto Alegre"], ["Marcos", "Salvador"], ["Patrícia", "Curitiba"], ["Edson", "Belém"]];
    const provas = (i, fim) => {
      const h = [...i.id].reduce((a, c) => a + c.charCodeAt(0), 0);
      const pessoas = fmt(1800 + (h * 37) % 4200), hoje = fmt(300 + (h * 13) % 2100);
      const nm = (k) => NOMES[(h + k) % NOMES.length];
      const w = GANHOU[h % GANHOU.length];
      const lin = fim
        ? [["🏆", `<b>${w[2]}</b>, de ${w[3].split(" · ")[0]}, ganhou <b>${w[1]}</b>`], ["🎟️", `<b>${pessoas} pessoas</b> concorreram neste sorteio`], ["📺", "Resultado pela <b>Loteria Federal</b>"]]
        : [["🔥", `<b>${hoje} números</b> vendidos hoje`], ["👥", `<b>${pessoas} pessoas</b> já estão concorrendo`], ["⚡", `<b>${nm(0)[0]}</b>, de ${nm(0)[1]}, pegou <b>${2 + h % 4} números</b> há ${1 + h % 5} min`], ["⚡", `<b>${nm(3)[0]}</b>, de ${nm(3)[1]}, pegou <b>${1 + h % 3} número${h % 3 ? "s" : ""}</b> há ${6 + h % 9} min`], ["🏆", `Último ganhador: <b>${w[2]}</b> · ${w[1]}`]];
      const fotos = W15.map((_, k) => W15[(h + k) % W15.length]);
      return `<div class="so-gw"><div class="so-gw__hd"><b>Gente ganhando de verdade</b><small>15 entregas</small></div>
      <div class="so-gw__hs">${fotos.map(([id, pr, nome, onde], k) => `<a class="so-gw__c ${k % 2 ? "" : "vid"}" data-acao="so_video" style="--k:${k}"><img src="${foto(id)}" alt="${esc(nome)} recebendo o prêmio" loading="lazy"><span class="so-gw__pr">${pr}</span>${k % 2 ? "" : `<span class="so-gw__play" aria-label="Ver vídeo">▶</span><span class="so-gw__dur">0:${dd(18 + (h + k * 7) % 40)}</span>`}<span class="so-gw__tx"><b>${nome}</b><small>${onde}</small></span></a>`).join("")}</div>
      <div class="so-gw__live"><i></i><span>${lin[fim ? 1 : 2][1]}</span></div>
      <p class="so-gw__res">${lin[fim ? 0 : 0][1]} · ${lin[1][1]}</p></div>`;
    };
    const card = (i) => {
      const fim = passou(i.q);
      const n = i.nums.length;
      return `<article class="so-mn so-cart ${fim ? "so-mn--fim" : ""}" data-parc="${i.id}">
  <a class="so-cart__arte ${i.ban ? "ban" : "mil"}" data-ir="${i.r}">${i.ban ? `<img src="${i.img}" alt="" ${i.id === "sonhos-buq" ? 'class="so-zoom"' : ""}>` : `<img class="so-cart__trevo" src="${i.img}" alt=""><span class="so-cart__mil"><small>Sorteio do</small><b>R$ 1 milhão</b><small>em barras de ouro</small></span>`}
   <span class="x-tag ${fim ? "cz" : "ok"} so-cart__st">${fim ? "Sorteado" : "Concorrendo"}</span></a>
  <div class="so-cart__bd">
   <div class="so-cart__tt"><span><small class="x-k">${i.k}</small><b>${i.nome}</b><small>${i.d}${fim ? " · já sorteado" : ""}</small></span><span class="so-cart__q"><b>${n}</b><small>${n > 1 ? "números" : "número"}</small></span></div>
   ${fim ? "" : `<div class="so-cart__cd"><small>O sorteio começa em</small>${cd(i.q)}</div>`}
   <button type="button" class="so-cart__ver" data-acao="so_ver" aria-expanded="false"><b>Ver meus números</b><em>${n}</em><span class="so-cart__seta" aria-hidden="true">▾</span></button>
   <div class="so-cart__dd" hidden>
    ${tk(i.nums)}
    <div class="so-cart__ac">
     ${fim ? `<a class="so-cart__bt so-cart__bt--2" data-ir="ganhadores">Ver resultado</a>` : `<a class="so-cart__bt" data-ir="${i.r}">Comprar mais${T.arr || ""}</a>`}
    </div>
    ${provas(i, fim)}
   </div>
  </div>
</article>`;
    };
    const ag = itens.filter((i) => !passou(i.q) && i.nums.length).sort((a, b) => (b.id === "milhao") - (a.id === "milhao") || new Date(a.q) - new Date(b.q));
    const so = itens.filter((i) => passou(i.q) && i.nums.length);
    const livres = itens.filter((i) => !passou(i.q) && !i.nums.length).sort((a, b) => new Date(a.q) - new Date(b.q));
    const prox = ag[0];
    const resumo = `<section class="so-mnr">
  <div class="so-mnr__l"><small>Meus números</small><b>${total} ${total === 1 ? "número" : "números"} da sorte</b><span>em ${ag.length} ${ag.length === 1 ? "sorteio" : "sorteios"} · ${MILHAO.nums.length} no milhão</span></div>
  ${prox ? `<div class="so-mnr__p"><small>Próximo: ${prox.nome}</small>${cd(prox.q)}</div>` : ""}
</section>`;
    const livresHtml = livres.length ? X.sec("Você ainda pode concorrer", `<div class="so-mini">${livres.map((i) => `<a class="so-mini__li" data-ir="${i.r}"><span class="so-mini__im"><img src="${i.img}" alt="" ${i.id === "sonhos-buq" ? 'class="so-zoom"' : ""}></span><span class="so-mini__tx"><b>${i.nome}</b><small>${i.d} · faltam <em>${T.falta(i.q)}</em></small></span><span class="so-mini__bt"><b>Concorrer${T.arr}</b><small><img src="${ARTE}icones/moeda.webp" alt="">${PRECO}</small></span></a>`).join("")}</div>`) : "";
    return X.pg("Meus números",
      resumo +
      `<div class="so-busca"><label>${T.s ? T.s("search", 18) : "🔍"}<input type="search" inputmode="numeric" placeholder="Procurar um número" aria-label="Procurar um número" data-so-busca></label></div>` +
      X.abas([`Concorrendo (${ag.length})`, `Já sorteados (${so.length})`], 0, "so-mn") +
      `<div class="so-mns" data-painel="so-mn">${ag.length ? ag.map(card).join("") : X.nota("Você ainda não tem números em sorteios abertos.")}</div>
<div class="so-mns" data-painel="so-mn" hidden>${so.length ? so.map(card).join("") : X.nota("Nenhum sorteio seu foi realizado ainda.")}</div>
<p class="so-nada" data-so-nada hidden>Nenhum número seu tem esses dígitos.</p>` +
      livresHtml +
      X.nota("Os números do milhão valem enquanto a assinatura estiver em dia. Resultado pela Loteria Federal."),
      { cls: "so-pg" });
  });
  X.acoes.so_copiar = (b) => { const t = b.dataset.nums || ""; try { navigator.clipboard && navigator.clipboard.writeText(t); } catch (e) {} X.toast("Números copiados: " + t); };
  X.acoes.so_ver = (b) => { const c = b.closest(".so-cart"), d = c.querySelector(".so-cart__dd"), on = b.getAttribute("aria-expanded") !== "true"; b.setAttribute("aria-expanded", on); c.classList.toggle("aberto", on); d.hidden = !on; if (on) setTimeout(() => b.scrollIntoView({ behavior: "smooth", block: "start" }), 60); };
  X.acoes.so_tkmais = (b) => { b.previousElementSibling && b.previousElementSibling.classList.add("so-tks--todos"); b.remove(); };

  /* ---------- ganhadores ---------- */
  X.tela("ganhadores", () => X.pg("Ganhadores",
    X.topo({ k: "Quem já ganhou", ic: "trofeu", t: "+1.240 ganhadores", sub: "Os sorteios usam a Loteria Federal e os ganhadores aparecem no app.", cta: ["Concorrer ao milhão", "milhao"] }) +
    X.abas(["R$ 1 milhão", "Outros prêmios"], 0, "so-gn") +
    `<div data-painel="so-gn">${X.sec("Você pode ser o próximo milionário", `<p class="so-intro">Ganhadores do R$ 1 milhão (nomes e documentos cortados).</p>${milionarios(MILIONARIOS.length)}`)}
${X.sec("", X.card(`<p class="so-res__fr">“${ULTIMO.frase}”</p><small class="so-res__au">${ULTIMO.nome} · ${ULTIMO.cidade} · ${ULTIMO.data}</small>`, "so-res"))}</div>
<div data-painel="so-gn" hidden>${X.sec("Prêmios entregues", `<div class="so-wgrid">${GANHOU.map(wn).join("")}</div>`)}</div>` +
    X.nota("Fotos de banco de imagens e nomes fictícios: dados mocados do protótipo."),
    { cls: "so-pg" }));

  X.titulo("sorteio", "Sorteio");
  X.titulo("sorteio-ok", "Números da sorte");
  X.titulo("milhao", "Sorteio do milhão");
  X.titulo("meus-numeros", "Meus números");
  X.titulo("ganhadores", "Ganhadores");

  /* ---------- depois de desenhar: contagem viva, prova social, busca ---------- */
  let tick = null;
  X.depois.push((tela, arg, ph) => {
    clearInterval(tick);
    tick = null;
    if (!MINHAS.has(tela)) return;
    let k = 0, n = 0;
    tick = setInterval(() => {
      if (!MINHAS.has(T.tela) || !ph.isConnected) { clearInterval(tick); return; }
      ph.querySelectorAll(".so-cd[data-q]").forEach((c) => {
        const r = resta(c.dataset.q);
        const b = c.querySelectorAll("b");
        [r.d, r.h, r.m, r.s].forEach((v, i) => b[i] && (b[i].textContent = dd(v)));
      });
      if (++n % 4 === 0) {
        const p = ph.querySelector("[data-so-prova] span");
        if (p) { k = (k + 1) % PROVA.length; p.innerHTML = `${PROVA[k]} · <b>2.341 hoje</b>`; }
      }
    }, 1000);
    const bu = ph.querySelector("[data-so-busca]");
    if (bu) bu.addEventListener("input", () => {
      const q = bu.value.replace(/\D/g, "");
      let achou = 0;
      ph.querySelectorAll(".so-mns .so-bil").forEach((b) => { const ok = !q || b.dataset.n.includes(q); b.hidden = !ok; if (ok && q && !b.closest("[hidden]")) achou++; });
      if (q) ph.querySelectorAll(".so-curto").forEach((c) => c.classList.remove("so-curto"));
      ph.querySelectorAll(".so-mns .so-mn").forEach((m) => { m.hidden = !!q && !m.querySelector(".so-bil:not([hidden])"); });
      const nada = ph.querySelector("[data-so-nada]");
      if (nada) nada.hidden = !q || achou > 0;
    });
  });
})();

/* holográfico: o brilho e a inclinação seguem o mouse ou o dedo em cada número da sorte */
(() => {
  const T = window.TRI;
  if (!T || !T.ph) return;
  const ph = T.ph;
  const solta = (b) => { b.classList.remove("holo-on"); b.style.removeProperty("--rx"); b.style.removeProperty("--ry"); b.style.removeProperty("--mx"); b.style.removeProperty("--my"); b.style.removeProperty("--pos"); };
  let atual = null;
  const move = (e) => {
    const b = e.target.closest && e.target.closest(".so-bil");
    if (atual && atual !== b) { solta(atual); atual = null; }
    if (!b) return;
    const r = b.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    b.classList.add("holo-on");
    b.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
    b.style.setProperty("--my", (y * 100).toFixed(1) + "%");
    b.style.setProperty("--pos", (x * 100).toFixed(1) + "%");
    b.style.setProperty("--ry", ((x - 0.5) * 16).toFixed(2) + "deg");
    b.style.setProperty("--rx", ((0.5 - y) * 14).toFixed(2) + "deg");
    atual = b;
  };
  ph.addEventListener("pointermove", move, { passive: true });
  ph.addEventListener("pointerdown", move, { passive: true });
  const fim = () => { if (atual) { solta(atual); atual = null; } };
  ph.addEventListener("pointerleave", fim);
  addEventListener("pointerup", (e) => { if (e.pointerType !== "mouse") fim(); });
  addEventListener("pointercancel", fim);
})();

/* fotos de quem ganhou: passam sozinhas, devagar e em loop, como os carrosséis */
(() => {
  const T = window.TRI, X = window.X;
  if (!T || !X) return;
  const liga = (c) => {
    if (c.dataset.loop) return;
    c.dataset.loop = "1";
    [...c.children].forEach((x) => { const k = x.cloneNode(true); k.setAttribute("aria-hidden", "true"); c.append(k); });
    let pos = null, ult = 0, parado = 0, toca = false;
    c.addEventListener("pointerdown", () => { toca = true; });
    addEventListener("pointerup", () => { if (toca) { toca = false; parado = performance.now() + 1800; } });
    c.addEventListener("wheel", () => { parado = performance.now() + 1800; }, { passive: true });
    const anda = (t) => {
      if (!c.isConnected) return;
      requestAnimationFrame(anda);
      const dt = ult ? Math.min(64, t - ult) : 16; ult = t;
      if (!c.offsetParent || toca || t < parado || c.matches(":hover") || T.ph.classList.contains("x-arrastando") || document.hidden) { pos = null; return; }
      const meio = c.scrollWidth / 2;
      if (pos === null) pos = c.scrollLeft;
      pos += 20 * dt / 1000;
      if (pos >= meio) pos -= meio;
      c.scrollLeft = pos;
    };
    requestAnimationFrame(anda);
  };
  X.depois.push((tela, arg, ph) => { if (tela === "meus-numeros") ph.querySelectorAll(".so-gw__hs").forEach(liga); });
})();
