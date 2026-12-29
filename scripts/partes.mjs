// Pedaços que se repetem em todas as páginas.
import { LOJA, PAGAMENTOS } from "../src/dados.js";
export const URL_SITE = (process.env.SITE_URL || LOJA.url).replace(/\/$/, "");
export const HOJE = "2026-12-28";
export const zap = (t = "Olá! Quero fazer um pedido.") => `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(t)}`;
export const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(LOJA.mapsQuery)}`;
const nomes = PAGAMENTOS.map((p, i) => (i ? p.nome.toLowerCase() : p.nome));
export const pagamentos = nomes.length > 1 ? `${nomes.slice(0, -1).join(", ")} ou ${nomes.at(-1)}` : nomes[0];
const e = LOJA.endereco;

export const restaurante = () => ({
  "@type": "Restaurant", "@id": `${URL_SITE}/#hesse`, name: LOJA.nome, url: `${URL_SITE}/`, image: `${URL_SITE}/og.jpg`, logo: `${URL_SITE}/icone.png`,
  telephone: LOJA.telefone, ...(LOJA.email && { email: LOJA.email }), servesCuisine: ["Pizza", "Esfiha"], hasMenu: LOJA.cardapioOnline, paymentAccepted: PAGAMENTOS.map((p) => p.nome).join(", "), currenciesAccepted: "BRL",
  address: { "@type": "PostalAddress", streetAddress: e.rua, addressLocality: e.cidade, addressRegion: e.uf, postalCode: e.cep, addressCountry: "BR" },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"], opens: "18:00", closes: "23:59" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Friday", "Saturday"], opens: "18:00", closes: "00:45" },
  ],
  sameAs: [LOJA.instagram],
});

export const cabeca = ({ titulo, desc, caminho, ld = [], tipo = "website", noindex }) => `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <title>${titulo}</title>
    <meta name="description" content="${desc}" />
    ${noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${URL_SITE}${caminho}" />`}
    ${LOJA.searchConsole ? `<meta name="google-site-verification" content="${LOJA.searchConsole}" />` : ""}
    <meta name="theme-color" content="#efbe25" />
    <meta property="og:type" content="${tipo}" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:site_name" content="${LOJA.nome}" />
    <meta property="og:title" content="${titulo}" />
    <meta property="og:description" content="${desc}" />
    <meta property="og:url" content="${URL_SITE}${caminho}" />
    <meta property="og:image" content="${URL_SITE}/og.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48.png" />
    <link rel="apple-touch-icon" href="/icone.png" />
    ${ld.length ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": ld })}</script>` : ""}
  </head>`;

const LINKS = [["/#cardapio", "Cardápio"], ["/#bebidas", "Bebidas"], ["/#pedir", "Como pedir"], ["/#onde", "Onde fica"], ["/sobre/", "Sobre"], ["/blog/", "Blog"]];
const lig = (home, atual) => LINKS.map(([h, t]) => `<a href="${home ? h.replace(/^\/#/, "#") : h}"${atual === h ? ' aria-current="page"' : ""}>${t}</a>`).join("");

export const topo = ({ home = false, atual = "" } = {}) => `
    <a class="pula" href="${home ? "#cardapio" : "#conteudo"}">${home ? "Pular para o cardápio" : "Pular para o conteúdo"}</a>
    <header class="nav" id="nav">
      <a class="nav__brand" href="${home ? "#top" : "/"}" aria-label="Hesse Pizzaria, início"><svg aria-hidden="true"><use href="/logo.svg#logo-nome" /></svg></a>
      <nav class="nav__links" aria-label="Principal">${lig(home, atual)}</nav>
      <span class="nav__status" id="status"><i></i><span></span></span>
      <a class="btn btn--sm nav__cta" href="${home ? "#cardapio" : "/#cardapio"}">Pedir</a>
      <button class="nav__menu" type="button" id="menuAbre" aria-haspopup="dialog">Menu</button>
    </header>
    <dialog class="gaveta" id="gaveta" aria-label="Menu" data-lenis-prevent>
      <button class="gaveta__x" type="button" id="menuFecha">Fechar</button>
      <nav aria-label="Menu">${lig(home, atual)}</nav>
      <a class="gaveta__tel" href="tel:${LOJA.telefone}">${LOJA.whatsappLabel}</a>
    </dialog>`;

const IG = '<svg viewBox="0 0 24 24" aria-hidden="true" class="traco"><rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><path d="M17.2 6.8h.01"/></svg>';
export const WA = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.7c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7Zm5.9-8c-.3-.2-1.9-1-2.2-1-.3-.1-.5-.2-.7.1l-1 1.3c-.2.2-.4.2-.7.1a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.6 14.6 0 0 0 5.6 5c2.1.9 2.9 1 4 .8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4Z"/></svg>';

export const rodape = () => `
    <footer class="foot" data-tone="light">
      <svg class="foot__wm" role="img" aria-label="Hesse"><use href="/logo.svg#logo-nome" /></svg>
      <div class="foot__l">
        <div>
          <p><a href="${maps}" target="_blank" rel="noopener">${e.rua}</a><br />${e.bairro}, ${e.cidade}</p>
          <p>Domingo a quinta, 18h à meia-noite<br />Sexta e sábado, 18h às 00h45</p>
        </div>
        <div>
          <p><a href="tel:${LOJA.telefone}">${LOJA.whatsappLabel}</a>${LOJA.email ? `<br /><a href="mailto:${LOJA.email}">${LOJA.email}</a>` : ""}</p>
          <p>${pagamentos}</p>
          <p class="foot__redes"><a href="${LOJA.instagram}" target="_blank" rel="noopener" aria-label="Instagram da Hesse">${IG}</a><a href="${zap()}" target="_blank" rel="noopener" aria-label="WhatsApp da Hesse">${WA}</a></p>
        </div>
        <nav aria-label="Rodapé">
          <a href="/sobre/">Sobre</a><a href="/blog/">Blog</a><a href="/esfiha/">Esfiha</a><a href="/delivery/">Delivery</a><a href="/pedido-pelo-whatsapp/">Pedido pelo WhatsApp</a><a href="/pizza-ate-meia-noite-e-45/">Pizza até 00h45</a>
        </nav>
        <nav aria-label="Informações legais">
          <a href="/garantia/">Pedido com problema</a><a href="/termos/">Termos de uso</a><a href="/privacidade/">Privacidade e cookies</a>
        </nav>
      </div>
      <p class="foot__copy">© <span id="year">2026</span> ${LOJA.razaoSocial || LOJA.nome}${LOJA.cnpj ? `, CNPJ ${LOJA.cnpj}` : ""}. Imagens ilustrativas.</p>
    </footer>`;

// Ímã de geladeira, igual ao que pizzaria de bairro distribui.
export const ima = () => `<aside class="ima" aria-label="Contato rápido"><svg aria-hidden="true"><use href="/logo.svg#logo-selo" /></svg><a href="tel:${LOJA.telefone}">${LOJA.whatsappLabel}</a><p>Domingo a quinta, 18h à meia-noite<br />Sexta e sábado, 18h às 00h45</p><p>${e.rua}</p></aside>`;
