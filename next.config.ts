import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // landings estáticas em public/: o endereço curto abre a página de cada uma
  redirects() {
    return [
      // o site do Canastrium saiu daqui e tem domínio próprio
      { source: "/canastrium", destination: "https://canastrium.com.br", permanent: true },
      { source: "/canastrium/:path*", destination: "https://canastrium.com.br/:path*", permanent: true },
      { source: "/redline-test", destination: "/redline-test/index.html", permanent: false },
      // protótipo do site da Fazenda Um: link escondido (sem link no site, fora do sitemap, páginas com noindex)
      { source: "/fazenda-um", destination: "/fazenda-um/index.html", permanent: false },
      // proposta de home premium da UM Coffee Co.: link escondido (sem link no site, páginas com noindex)
      { source: "/ppumcoffe", destination: "/ppumcoffe/index.html", permanent: false },
    ];
  },
  // protótipos em inglês do desafio: endereço curto, arquivos em public/cc/ (as páginas usam <base href="/cc/">)
  rewrites() {
    return [
      { source: "/ccdesktop", destination: "/cc/desktop.html" },
      { source: "/ccmobile", destination: "/cc/app.html" },
      // Chama (desafio WeFit): app de página única em public/wefit-chama-k7x9/. Os arquivos existentes são
      // servidos antes; qualquer outra rota dele (/loja, /admin, /entregador, /processo) abre o index.html
      { source: "/wefit-chama-k7x9", destination: "/wefit-chama-k7x9/index.html" },
      { source: "/wefit-chama-k7x9/:path*", destination: "/wefit-chama-k7x9/index.html" },
      // Trilhão (projeto secreto, nome "Trilhão" na tecla L): fluxograma estático em public/trilhao-r4q8/
      { source: "/trilhao-r4q8", destination: "/trilhao-r4q8/index.html" },
      { source: "/trilhao-r4q8/", destination: "/trilhao-r4q8/index.html" },
      // o protótipo do Trilhão, exportado estático (FamilhaoTrilha: npm run exportar) em public/trilhao-r4q8/app:
      // os arquivos existentes são servidos antes; cada tela abre o index.html da pasta dela
      { source: "/trilhao-r4q8/app", destination: "/trilhao-r4q8/app/index.html" },
      { source: "/trilhao-r4q8/app/:path*", destination: "/trilhao-r4q8/app/:path*/index.html" },
      // ROB RUN: conferidor de coleções (nome "robrun" na tecla L), estático em public/robrun-v3k8/ (a página usa <base href="/robrun-v3k8/">)
      { source: "/robrun-v3k8", destination: "/robrun-v3k8/index.html" },
      { source: "/robrun-v3k8/", destination: "/robrun-v3k8/index.html" },
    ];
  },
  // link escondido: fora de buscadores
  headers() {
    return [
      { source: "/wefit-chama-k7x9/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }] },
      { source: "/wefit-chama-k7x9", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }] },
      { source: "/trilhao-r4q8/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }] },
      { source: "/trilhao-r4q8", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }] },
      { source: "/robrun-v3k8/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }] },
      { source: "/robrun-v3k8", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }] },
      // Barone Prêmios (nome "barone" na tecla L): protótipos estáticos em public/barone-b7m4/
      { source: "/barone-b7m4/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }] },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
