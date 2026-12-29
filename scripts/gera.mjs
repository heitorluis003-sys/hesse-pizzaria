// Escreve todas as páginas em HTML pronto, mais sitemap.xml, robots.txt e llms.txt. Roda antes do vite.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { inicio } from "../conteudo/inicio.mjs";
import { paginas as internas, posts } from "../conteudo/paginas.mjs";
import { LOJA, TAMANHOS, SABORES, ACRESCIMOS, PROMOCOES, ESFIHAS, COMBOS, FOGAZZAS, CALZONES, BEBIDAS } from "../src/dados.js";
import { cabeca, topo, rodape, ima, URL_SITE, HOJE, restaurante, pagamentos } from "./partes.mjs";

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const migalha = (...l) => ({ "@type": "BreadcrumbList", itemListElement: [["Início", "/"], ...l].map(([name, c], i) => ({ "@type": "ListItem", position: i + 1, name, item: URL_SITE + c })) });
const fim = `<script type="module" src="/src/pagina.js"></script>\n  </body>\n</html>\n`;

const interna = (p) => `${cabeca({ ...p, ld: [...(p.ld || []), migalha([p.h1, p.caminho])] })}
  <body class="interna${p.legal ? " interna--legal" : ""}">${topo({ atual: p.caminho })}
    <main id="conteudo">
      <header class="capa${p.img ? ` capa--img capa--${p.img}` : p.foto ? " capa--img capa--foto" : ""}"><h1>${p.h1}</h1>${p.img ? `<img src="/src/assets/${p.img}.webp" alt="" ${p.img === "forno" ? 'width="1920" height="1080"' : 'width="1024" height="1024"'} />` : p.foto ? `<img src="/src/assets/blog/${p.foto}.webp" alt="${p.alt}" width="1200" height="800" />` : ""}</header>
      <div class="corpo"><div class="prosa">${p.html}</div>${ima()}</div>
    </main>${rodape()}
    ${fim}`;

const post = (p, i) => {
  const c = `/blog/${p.slug}/`, outros = [1, 2].map((k) => posts[(i + k) % posts.length]);
  return `${cabeca({ titulo: `${p.titulo} | Hesse Pizzaria`, desc: p.desc, caminho: c, tipo: "article", ld: [{ "@type": "BlogPosting", headline: p.titulo, description: p.desc, datePublished: p.data || "2026-12-28", dateModified: HOJE, inLanguage: "pt-BR", image: `${URL_SITE}/og.jpg`, mainEntityOfPage: URL_SITE + c, author: { "@type": "Organization", name: LOJA.nome, url: `${URL_SITE}/` }, publisher: { "@id": `${URL_SITE}/#hesse` } }, restaurante(), migalha(["Blog", "/blog/"], [p.titulo, c])] })}
  <body class="interna">${topo({ atual: "/blog/" })}
    <main id="conteudo"><article>
      <header class="capa capa--img capa--foto"><h1>${p.titulo}</h1><img src="/src/assets/blog/${p.foto}.webp" alt="${p.alt}" width="1200" height="800" /></header>
      <div class="corpo"><div class="prosa">${p.html}<p class="acoes"><a class="btn" href="/#cardapio">Ver o cardápio</a></p></div>${ima()}</div>
    </article>
    <aside class="mais" aria-label="Outros textos"><h2>Leia também</h2><ul class="posts">${outros.map((o) => `<li><a href="/blog/${o.slug}/">${o.titulo}</a><p>${o.resumo}</p></li>`).join("")}</ul></aside></main>${rodape()}
    ${fim}`;
};

const blog = () => `${cabeca({ titulo: "Blog da Hesse Pizzaria", desc: "Quantas pizzas pedir, como esquentar a de ontem, meia a meia que combina e outros textos curtos da Hesse Pizzaria.", caminho: "/blog/", ld: [migalha(["Blog", "/blog/"])] })}
  <body class="interna">${topo({ atual: "/blog/" })}
    <main id="conteudo"><header class="capa"><h1>Conversa de pizzaria</h1></header>
      <ul class="posts posts--g">${posts.map((o) => `<li><a href="/blog/${o.slug}/"><img src="/src/assets/blog/${o.foto}.webp" alt="" width="1200" height="800" loading="lazy" />${o.titulo}</a><p>${o.resumo}</p></li>`).join("")}</ul>
    </main>${rodape()}
    ${fim}`;

const erro = () => `${cabeca({ titulo: "Página não encontrada | Hesse Pizzaria", desc: "Esta página não existe. Volte para o cardápio da Hesse Pizzaria.", caminho: "/404.html", noindex: true })}
  <body class="interna erro">${topo()}
    <main id="conteudo" class="erro__m">
      <p class="erro__n" aria-hidden="true"><span>4</span><img src="/src/assets/assada.webp" alt="" width="1024" height="1024" /><span>4</span></p>
      <h1>Comeram esta página</h1>
      <p>O endereço está errado ou a página saiu do ar. O cardápio continua no lugar.</p>
      <p class="acoes"><a class="btn" href="/#cardapio">Ver o cardápio</a><a class="link" href="/">Ir para o início</a></p>
    </main>
    ${fim}`;

export const paginas = [
  { arquivo: "index.html", caminho: "/", html: inicio },
  ...internas.map((p) => ({ arquivo: `${p.caminho.slice(1)}index.html`, caminho: p.caminho, html: () => interna(p), titulo: p.h1, desc: p.desc })),
  { arquivo: "blog/index.html", caminho: "/blog/", html: blog },
  ...posts.map((p, i) => ({ arquivo: `blog/${p.slug}/index.html`, caminho: `/blog/${p.slug}/`, html: () => post(p, i), titulo: p.titulo, desc: p.desc, blog: true })),
  { arquivo: "404.html", html: erro },
].map((p) => ({ ...p, arquivo: resolve(raiz, p.arquivo) }));

const grava = (f, t) => { mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, t); };

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  paginas.forEach((p) => grava(p.arquivo, p.html()));
  const noMapa = paginas.filter((p) => p.caminho);
  grava(resolve(raiz, "public/sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${noMapa.map((p) => `  <url><loc>${URL_SITE}${p.caminho}</loc><lastmod>${HOJE}</lastmod></url>`).join("\n")}\n</urlset>\n`);
  grava(resolve(raiz, "public/robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${URL_SITE}/sitemap.xml\n`);
  const e = LOJA.endereco, li = (p) => `- [${p.titulo}](${URL_SITE}${p.caminho}): ${p.desc}`;
  grava(resolve(raiz, "public/llms.txt"), `# ${LOJA.nome}

> Pizzaria na ${e.rua}, ${e.bairro}, Zona Leste de São Paulo. Pedidos pelo WhatsApp, telefone, cardápio online e iFood.

- Endereço: ${e.rua}, ${e.bairro}, ${e.cidade}, ${e.uf}, CEP ${e.cep}
- WhatsApp e telefone: ${LOJA.whatsappLabel}${LOJA.email ? `\n- E-mail: ${LOJA.email}` : ""}
- Horário: domingo a quinta, 18h às 24h. Sexta e sábado, 18h às 00h45.
- Pagamento: ${pagamentos}
- Cardápio online: ${LOJA.cardapioOnline}
- Instagram: ${LOJA.instagram}

## Cardápio e preços

Pizza: ${TAMANHOS.map((t) => `${t.nome} a partir de R$ ${t.preco}`).join(", ")}. Até 2 sabores. O preço final depende do sabor. Sabores: ${SABORES.map((x) => x.nome).join(", ")} e outros no cardápio online.
Acréscimos: ${ACRESCIMOS.map(([n, p]) => `${n} R$ ${p}`).join(", ")}.

${[["Promoções", PROMOCOES], ...ESFIHAS.map((g) => [`Esfihas, ${g.grupo.toLowerCase()}`, g.itens]), ["Combos de esfiha", COMBOS], ["Fogazzas", FOGAZZAS], ["Calzones", CALZONES], ...BEBIDAS.map((g) => [`Bebidas, ${g.grupo.toLowerCase()}`, g.itens])].map(([n, l]) => `### ${n}\n${l.map(([a, p, d]) => `- ${a}: R$ ${p}${d ? `. ${d}` : ""}`).join("\n")}`).join("\n\n")}

## Páginas

${paginas.filter((p) => p.titulo && !p.blog).map(li).join("\n")}

## Blog

${paginas.filter((p) => p.blog).map(li).join("\n")}
`);
  console.log(`${paginas.length} páginas, sitemap com ${noMapa.length} endereços. Endereço do site: ${URL_SITE}`);
}
