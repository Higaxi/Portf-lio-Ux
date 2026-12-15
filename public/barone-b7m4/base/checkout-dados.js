// Dados do checkout com loja de parceiros.
// Sorteios e pacotes: os mesmos do app do Thiago (base/app.js).
// Parceiros e produtos: os mesmos da Trilha de Prêmios (portfólio, /trilhao-r4q8/app/checkout).

export const PRECO_TITULO = 0.6; // R$ por título (Entrada: 10 títulos = R$ 6,00)
export const REAIS_POR_NUMERO = 2; // compra no parceiro: 1 número da sorte a cada R$ 2

export const SORTEIOS = {
  "pix-500": {
    nome: "R$ 500 mil no Pix",
    premio: "R$ 500 mil",
    alternativa: "no Pix",
    encerra: "2026-12-26T18:00:00-03:00",
    foto: "",
  },
  mustang: {
    nome: "Mustang GT ou R$ 300 mil",
    premio: "Mustang GT",
    alternativa: "ou R$ 300 mil",
    encerra: "2026-12-30T18:00:00-03:00",
    foto: "../img/mustang-1.jpg",
  },
  ram: {
    nome: "RAM TRX ou R$ 350 mil",
    premio: "RAM TRX",
    alternativa: "ou R$ 350 mil",
    encerra: "2027-01-09T18:00:00-03:00",
    foto: "../img/ram-1.jpg",
  },
};

export const PACOTES = [
  { id: "entrada", nome: "Entrada", qtd: 10, acesso: "7 dias" },
  { id: "bronze", nome: "Bronze", qtd: 30, acesso: "1 mês" },
  { id: "prata", nome: "Prata", qtd: 100, acesso: "3 meses" },
  { id: "ouro", nome: "Ouro", qtd: 300, acesso: "6 meses" },
  { id: "platina", nome: "Platina", qtd: 1000, acesso: "12 meses" },
];

const W = "https://upload.wikimedia.org/wikipedia/commons/thumb/";

export const PARCEIROS = [
  {
    id: "mcdonalds",
    nome: "McDonald's",
    sub: "Lanches",
    logo: W + "3/36/McDonald%27s_Golden_Arches.svg/500px-McDonald%27s_Golden_Arches.svg.png",
    cor: "#da291c",
    produtos: [
      ["Big Mac", 35.9, 29.9, W + "9/9a/Big_Mac_hamburger.jpg/500px-Big_Mac_hamburger.jpg"],
      ["McOferta Média Big Mac", 49.9, 41.9, W + "e/ef/Big_Mac_meal_McDonald%27s_%28Elizabeth_Street%29_Melbourne_CBD_April_23%2C_2025_202504231157_IMG_3302.jpg/960px-Big_Mac_meal_McDonald%27s_%28Elizabeth_Street%29_Melbourne_CBD_April_23%2C_2025_202504231157_IMG_3302.jpg"],
      ["McLanche Feliz", 37.9, 31.9, W + "b/bd/Mcdonelds_Happy_meal.jpg/500px-Mcdonelds_Happy_meal.jpg"],
      ["Cheddar McMelt", 34.9, 29.9, "https://www.meioemensagem.com.br/wp-content/uploads/2025/04/McDonalds-cheddar-mcmelt.jpg"],
      ["McFritas Média", 18.9, 15.9, W + "e/eb/McDonald%27s_French_Fries_%282024%29.jpg/500px-McDonald%27s_French_Fries_%282024%29.jpg"],
      ["McFlurry Ovomaltine", 32.9, 27.5, W + "b/b1/McFlurry_on_January_27%2C_2015.jpg/500px-McFlurry_on_January_27%2C_2015.jpg"],
    ],
  },
  {
    id: "shell",
    nome: "Posto Shell",
    sub: "Abastecimento, troca de óleo e Select",
    logo: W + "9/98/Shell_1994_wordmark.svg/500px-Shell_1994_wordmark.svg.png",
    cor: "#f7c600",
    produtos: [
      ["Gasolina comum · 20 L", 149.8, 129.8, W + "7/79/Shell_fuel_station_forecourt%2C_S%C3%A3o_Paulo.jpg/960px-Shell_fuel_station_forecourt%2C_S%C3%A3o_Paulo.jpg"],
      ["Shell V-Power · 20 L", 159.8, 139.8, W + "8/80/Shell_vpower_at_filling_station_hong_kong.jpg/960px-Shell_vpower_at_filling_station_hong_kong.jpg"],
      ["Etanol · 20 L", 96.2, 82.2, W + "f/f1/Ethanol_fuel_pump_Brazil.jpg/960px-Ethanol_fuel_pump_Brazil.jpg"],
      ["Troca de óleo Helix + filtro", 299.9, 249.9, "https://americanas.vteximg.com.br/arquivos/ids/8605399/6973617859_1_xlarge.jpg"],
      ["Café expresso Select", 9.9, 7.9, W + "3/39/Cup_of_espresso_02.jpg/960px-Cup_of_espresso_02.jpg"],
      ["Energético 250 ml Select", 15.9, 12.9, "https://drogariasp.vteximg.com.br/arquivos/ids/1189621/3204---Energetico-Red-Bull-Energy-Drink-250ml_0005_611269991000_1.png.png"],
    ],
  },
  {
    id: "assai",
    nome: "Assaí Atacadista",
    sub: "Mercado do mês",
    logo: W + "3/35/Logo_Assai_Atacadista_2024.svg/500px-Logo_Assai_Atacadista_2024.svg.png",
    cor: "#e3242b",
    produtos: [
      ["Arroz branco tipo 1 · 5 kg", 27.9, 22.9, "https://savegnagoio.vteximg.com.br/arquivos/ids/367063/figura1frente.jpg"],
      ["Feijão carioca · 1 kg", 7.99, 6.49, "https://savegnagoio.vteximg.com.br/arquivos/ids/413621/FEIJAOCARIOCACAMIL1KG.jpg"],
      ["Óleo de soja · 900 ml", 8.99, 7.49, "https://savegnagoio.vteximg.com.br/arquivos/ids/499910/OleodeSojaSoyaPet900ml1.jpg"],
      ["Café torrado e moído · 500 g", 33.9, 27.9, "https://savegnagoio.vteximg.com.br/arquivos/ids/478027/CafePilao500gTradicional1.jpg"],
      ["Leite integral · 12×1 L", 71.88, 59.88, "https://savegnagoio.vteximg.com.br/arquivos/ids/501833/LeiteLongaVidaItalacIntegralcomTam.jpg"],
      ["Açúcar refinado · 5 kg", 23.9, 19.9, "https://americanas.vteximg.com.br/arquivos/ids/29127423/7473331259_1_xlarge.jpg"],
    ],
  },
  {
    id: "drogasil",
    nome: "Drogasil",
    sub: "Saúde e cuidado",
    logo: W + "a/ad/Logotipo_da_Drogasil_%282024%29.svg/500px-Logotipo_da_Drogasil_%282024%29.svg.png",
    cor: "#e30613",
    produtos: [
      ["Anthelios XL FPS 60 · 40 g", 119.9, 95.9, "https://drogariasp.vteximg.com.br/arquivos/ids/1187927/687901---protetor-solar-facial-la-roche-posay-anthelios-xl-protect-g-loreal-brasil_0010_01Pack.png.png"],
      ["Dipirona 1 g · 10 comp.", 12.49, 9.99, "https://drogariasp.vteximg.com.br/arquivos/ids/2105297/813877---Dipirona-Monoidratada-1g-Generico-Medley-10-Comprimidos-1.jpg"],
      ["Vitamina C Cewin 500 mg", 24.99, 19.99, "https://drogariasp.vteximg.com.br/arquivos/ids/1197274/725668-Vitamina-C-Cewin-500mg-com-30-Comprimidos.jpg.jpg"],
      ["Pampers Confort Sec M 44", 104.9, 85.9, "https://drogariasp.vteximg.com.br/arquivos/ids/1633279/578193---Fralda-Descartavel-Pampers-Confort-Sec-M-44-Unidades-1.jpg"],
      ["Shampoo Elseve 400 ml", 29.99, 24.99, "https://drogariasp.vteximg.com.br/arquivos/ids/2084917/729990---Shampoo-Elseve-Hidra-Hialuronico-400ml-1.jpg"],
      ["Escova dental Colgate", 15.99, 12.99, "https://drogariasp.vteximg.com.br/arquivos/ids/1363989/Escova-Dental-Colgate-Essencial-Clean-Macia.jpg"],
    ],
  },
  {
    id: "cobasi",
    nome: "Cobasi",
    sub: "Tudo para o seu pet",
    logo: "",
    cor: "#00a0df",
    produtos: [
      ["Golden Special Cães 15 kg", 194.99, 159.99, "https://cobasi.vteximg.com.br/arquivos/ids/1106741/racao-golden-special-para-caes-adultos-frango-e-carne-15-1.webp"],
      ["Golden Gatos Castrados 3 kg", 94.99, 77.99, "https://cobasi.vteximg.com.br/arquivos/ids/1106784/racao-golden-gatos-castrados-sabor-salmao-3-1.webp"],
      ["Areia Pipicat Classic 12 kg", 51.99, 38.99, "https://cobasi.vteximg.com.br/arquivos/ids/1118260/Pipicat--embalagem.webp"],
      ["Petisco Dreamies Carne", 11.49, 10.34, "https://cobasi.vteximg.com.br/arquivos/ids/1095500/Hero_Petisco-Dreamies-para-Gatos-Adultos-Carne-40g.webp"],
      ["Kong Classic PP", 69.9, 62.9, "https://cobasi.vteximg.com.br/arquivos/ids/1063784/Brinquedo-Mordedor-Kong-Classic-1.png"],
      ["Bravecto Cães 10 a 20 kg", 280.99, 182.5, "https://cobasi.vteximg.com.br/arquivos/ids/1068384/Bravecto-Caes-Transdermal-500mg-2.png"],
    ],
  },
];
