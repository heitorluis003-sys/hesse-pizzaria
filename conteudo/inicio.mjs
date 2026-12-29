import { LOJA, TAMANHOS, SABORES, ACRESCIMOS, PROMOCOES, ESFIHAS, COMBOS, FOGAZZAS, CALZONES, BEBIDAS } from "../src/dados.js";
import { slug } from "../src/texto.js";
import { cabeca, topo, rodape, restaurante, zap, maps, pagamentos, WA, URL_SITE } from "../scripts/partes.mjs";

const e = LOJA.endereco;
// linha do cardápio: nome, descrição, preço e o botão de pôr no pedido
const junto = (t) => t.replace(/(\d) (L|ml)\b/g, "$1&nbsp;$2");
const linha = (g) => ([n, p, d]) => `<li class="it"><div class="it__t"><b>${junto(n)}</b>${d ? `<span>${junto(d)}</span>` : ""}</div><span class="it__p">R$ ${p}</span><div class="qty" data-item="${g}:${slug(n)}"></div></li>`;
const lista = (g, l, classe = "") => `<ul class="lista ${classe}">${l.map(linha(g)).join("")}</ul>`;
const [doDia, ...outras] = ESFIHAS;
const pilula = (tipo, nome, valor, texto, extra = "", marcado) => `<label class="pill"><input type="${tipo}" name="${nome}" value="${valor}"${marcado ? " checked" : ""} /><span>${texto}${extra ? `<small>${extra}</small>` : ""}</span></label>`;
const ABAS = [["pizzas", "Pizza"], ["esfihas", "Esfiha"], ["combos", "Combo"], ["fogazzas", "Fogazza"], ["calzones", "Calzone"]];
const LUPA = '<svg viewBox="0 0 24 24" aria-hidden="true" class="traco"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>';

const cardapio = `<section class="menu" id="cardapio" data-tone="dark">
        <svg class="pinga" preserveAspectRatio="none" aria-hidden="true"></svg>
        <div class="menu__head">
          <h2 id="cardapioT" tabindex="-1">Qual vai ser?</h2>
          <p>Vá tocando no + e o pedido se escreve sozinho. No fim ele abre pronto no WhatsApp da Hesse.</p>
        </div>
        <div class="barra" id="barra">
          <div class="abas" id="abas">${ABAS.map(([id, t]) => `<a href="#${id}" id="aba-${id}">${t}</a>`).join("")}</div>
          <a class="barra__beb" href="#bebidas">Bebida</a>
        </div>
        <label class="busca" id="buscaL" hidden>${LUPA}<span class="sr-only">Procurar no cardápio</span><input type="search" id="busca" placeholder="Procure: catupiry, atum, bacon" autocomplete="off" enterkeyhint="search" /></label>
        <p class="sr-only" id="buscaN" role="status"></p>
        <div class="achados" id="achados" hidden></div>

        <div class="aba" id="pizzas">
          <form class="monta" id="monta" novalidate>
            <div class="monta__p" id="montaP" aria-hidden="true"><div class="metade metade--a"></div><div class="metade metade--b"></div></div>
            <div class="monta__c">
              <h3>Monte a sua</h3>
              <fieldset><legend>Tamanho</legend><div class="pills">${TAMANHOS.map((t, i) => pilula("radio", "tam", t.id, t.nome, `a partir de R$ ${t.preco}`, !i)).join("")}</div></fieldset>
              <fieldset><legend>Sabor. Quer meia a meia? Marque dois.</legend><div class="pills">${SABORES.map((x, i) => pilula("checkbox", "sabor", x.id, x.nome, "", i < 2)).join("")}${pilula("checkbox", "sabor", "=", "Outro sabor")}</div>
                <div id="montaOutro" hidden><label class="field"><span>Qual sabor?</span><input name="outro" type="text" maxlength="40" aria-describedby="montaErr" /></label></div>
                <p class="field__err" id="montaErr" role="alert" hidden></p></fieldset>
              <fieldset><legend>Acrescentar</legend><div class="pills">${ACRESCIMOS.map(([n, p]) => pilula("checkbox", "extra", slug(n), n, `+ R$ ${p}`)).join("")}</div></fieldset>
              <p class="monta__n" id="montaNome"></p>
              <div class="monta__f"><p><span>a partir de</span> <b id="montaPreco">R$ ${TAMANHOS[0].preco}</b></p><button class="btn" type="submit">Pôr no pedido</button></div>
            </div>
          </form>
          <div class="promo">
            <h3>Já vem com refri</h3>
            ${lista("pr", PROMOCOES)}
            <p class="promo__2">De segunda a quinta, quem leva 2 pizzas ganha 1 refrigerante.</p>
          </div>
        </div>

        <div class="aba" id="esfihas">
          <div class="aba__h"><div><h3>Esfiha a partir de R$ ${doDia.itens[0][1]}</h3><p>São mais de ${Math.floor(ESFIHAS.reduce((n, g) => n + g.itens.length, 0) / 10) * 10} sabores, contando os doces.</p></div><img loading="lazy" data-img="esfihas" alt="Esfihas abertas de carne, calabresa e queijo" width="760" height="752" /></div>
          ${lista("es", doDia.itens, "lista--g")}
          ${outras.map((g) => `<details class="grupo" open><summary><span>${g.grupo}</span><small>${g.itens.length} sabores</small></summary>${lista("es", g.itens)}</details>`).join("")}
        </div>

        <div class="aba" id="combos">
          <div class="aba__h"><div><h3>Combo de esfiha</h3><p>Já vem contado, é só pedir.</p></div><img loading="lazy" data-img="blog/fileira" alt="Três fileiras de esfihas: carne, calabresa e queijo" width="1200" height="800" /></div>
          ${lista("co", COMBOS, "lista--g")}
        </div>

        <div class="aba" id="fogazzas">
          <div class="aba__h"><div><h3>Fogazza a partir de R$ ${FOGAZZAS[0][1]}</h3><p>Massa fechada, recheio dentro, ${FOGAZZAS.length} sabores.</p></div><img loading="lazy" data-img="fogazza" alt="Fogazza cortada ao meio, com presunto e queijo esticando" width="800" height="506" /></div>
          ${lista("fo", FOGAZZAS)}
        </div>

        <div class="aba" id="calzones">
          <div class="aba__h"><div><h3>Calzone a partir de R$ ${CALZONES[0][1]}</h3><p>Tem 17,5 por 35 cm, o mesmo que meia pizza.</p></div></div>
          ${lista("ca", CALZONES)}
        </div>
      </section>`;

const compara = (id, a, b, la, lb) => `<figure class="compara compara--${id}">
            <div class="compara__v" style="--p:50%"><img data-img="${a}" alt="${la}" width="1024" height="1024" /><img class="compara__b" data-img="${b}" alt="${lb}" width="1024" height="1024" /><input type="range" min="0" max="100" value="50" aria-label="Comparar: ${la.toLowerCase()} e ${lb.toLowerCase()}" /><span class="compara__h" aria-hidden="true"></span></div>
            <figcaption><span>${la}</span><span>${lb}</span></figcaption>
          </figure>`;

const secaoLd = (name, l) => ({ "@type": "MenuSection", name, hasMenuItem: l.map(([n, p, d]) => ({ "@type": "MenuItem", name: n, ...(d && { description: d }), offers: { "@type": "Offer", priceCurrency: "BRL", price: p.replace(/\./g, "").replace(",", ".") } })) });
const menuLd = { "@type": "Menu", "@id": `${URL_SITE}/#cardapio`, name: "Cardápio", inLanguage: "pt-BR", hasMenuSection: [
  { "@type": "MenuSection", name: "Pizzas", description: TAMANHOS.map((t) => `${t.nome}, até 2 sabores, a partir de R$ ${t.preco}`).join(". "), hasMenuItem: SABORES.map((x) => ({ "@type": "MenuItem", name: `Pizza ${x.nome}`, description: x.desc || undefined })) },
  secaoLd("Promoções", PROMOCOES), ...ESFIHAS.map((g) => secaoLd(`Esfihas: ${g.grupo}`, g.itens)), secaoLd("Combos de esfiha", COMBOS), secaoLd("Fogazzas", FOGAZZAS), secaoLd("Calzones", CALZONES), ...BEBIDAS.map((g) => secaoLd(`Bebidas: ${g.grupo}`, g.itens)),
] };

export const inicio = () => `${cabeca({
  titulo: "Hesse Pizzaria | Pizza e esfiha na Av. São Miguel, Zona Leste",
  desc: "Pizza, esfiha a partir de R$ 2,49, fogazza e calzone na Av. São Miguel, 5518. Monte o pedido e mande pelo WhatsApp (11) 3756-0289. Todo dia a partir das 18h.",
  caminho: "/",
  ld: [{ "@type": "WebSite", "@id": `${URL_SITE}/#site`, url: `${URL_SITE}/`, name: LOJA.nome, inLanguage: "pt-BR" }, { ...restaurante(), hasMenu: { "@id": `${URL_SITE}/#cardapio` } }, menuLd],
})}
  <body class="inicio">
    <div class="loader" id="loader" aria-hidden="true">
      <svg class="loader__mark"><use href="/logo.svg#logo-selo" /></svg>
      <span class="loader__bar"><i id="loadBar"></i></span>
    </div>
    ${topo({ home: true })}
    <main>
      <section class="stage" id="top" aria-label="Da massa à fatia">
        <h1 class="hero__t" id="heroT"><span>Hoje é dia</span> <span>de Hesse</span></h1>
        <div class="stage__preto" id="stPreto" aria-hidden="true"><svg class="pinga" preserveAspectRatio="none"></svg></div>
        <div class="stage__forno" id="stForno" aria-hidden="true">
          <img data-img="forno" alt="" width="1920" height="1080" id="imgForno" />
          <div class="stage__glow"></div>
          <canvas id="brasas"></canvas>
        </div>
        <div class="dish" id="dish" aria-hidden="true">
          <div class="dish__ballwrap" id="ballWrap"><div class="dish__ballshadow"></div><img id="ball" data-img="massa" alt="" width="900" height="584" /></div>
          <div class="dish__plate" id="plate">
            <img class="dish__img" id="imgBase" data-img="base" alt="" width="1024" height="1024" />
            <canvas class="dish__img" id="molho"></canvas>
            <img class="dish__img" id="imgMontada" data-img="montada" alt="" width="1024" height="1024" />
            <img class="dish__img" id="imgAssada" data-img="assada" alt="" width="1024" height="1024" />
          </div>
        </div>
        <div class="notes" id="notes" aria-hidden="true">
          <svg class="notes__lines" id="noteLines"></svg>
          <span class="note" data-step="base" data-x="-0.44" data-y="-0.18" data-side="l">Massa aberta</span>
          <span class="note" data-step="sauce" data-x="0.2" data-y="0.08" data-side="r">Molho de tomate</span>
          <span class="note" data-step="top" data-x="-0.13" data-y="0.03" data-side="l">Azeitona preta</span>
          <span class="note" data-step="top" data-x="0.3" data-y="-0.08" data-side="r">Calabresa fatiada</span>
          <span class="note" data-step="top" data-x="-0.27" data-y="0.21" data-side="l">Cebola em rodelas</span>
        </div>
        <p class="stage__cap" id="cap" aria-hidden="true"></p>
        <h2 class="chapter chapter--monta" id="chMonta">Montada na sua frente</h2>
        <h2 class="chapter chapter--forno" id="chForno">Pro forno!</h2>
        <div class="abre" id="abre">
          <svg class="pinga" preserveAspectRatio="none" aria-hidden="true"></svg>
          <canvas id="abreCanvas" role="img" aria-label="Pizza de calabresa se abrindo, com o queijo esticando entre as fatias"></canvas>
          <h2 class="abre__t" id="abreT">Puxa&nbsp;que o&nbsp;queijo vem</h2>
          <a class="btn abre__cta" id="abreCta" href="#cardapio">Escolher minha pizza</a>
        </div>
        <div class="hero" id="hero">
          <p>Pizza, esfiha, fogazza e calzone todo dia a partir das 18h, na ${e.rua}. Sexta e sábado, até 00h45.</p>
          <div class="hero__ctas">
            <a class="btn" href="#cardapio">Montar meu pedido</a>
            <a class="hero__tel" href="tel:${LOJA.telefone}">ou ligue ${LOJA.whatsappLabel}</a>
          </div>
        </div>
        <svg class="selo" id="selo" aria-hidden="true"><use href="/logo.svg#logo-selo" /></svg>
      </section>

      ${cardapio}

      <section class="forno" id="antes-e-depois" data-tone="light">
        <div class="forno__txt"><h2>Antes e depois do forno</h2><p>Arraste a linha para os lados.</p></div>
        ${compara("g", "montada", "assada", "Montada", "Assada")}
        ${compara("p", "base", "molho", "Massa aberta", "Com molho")}
      </section>

      <section class="tarde" id="horario" data-tone="light">
        <h2>Sexta e sábado a gente vai até</h2>
        <p class="tarde__hora"><time datetime="00:45">00:45</time></p>
        <p>De domingo a quinta, até meia-noite. <a href="/pizza-ate-meia-noite-e-45/">Ver todos os horários</a></p>
      </section>

      <section class="drinks" id="bebidas" data-tone="light">
        <svg class="pinga" preserveAspectRatio="none" aria-hidden="true"></svg>
        <h2>E pra beber?</h2>
        <div class="drinks__grid">${BEBIDAS.map((g) => `<div class="dgroup"><h3>${g.grupo}</h3>${g.alcool ? "<p>Só para maiores de 18 anos.</p>" : ""}${lista("bb", g.itens)}</div>`).join("")}</div>
      </section>

      <section class="order" id="pedir" data-tone="dark">
        <h2>Anota aí</h2>
        <a class="order__zap" href="${zap()}" target="_blank" rel="noopener" aria-label="Chamar no WhatsApp: ${LOJA.whatsappLabel}">${LOJA.whatsappLabel}</a>
        <div class="order__txt">
          <p>É o <a href="/pedido-pelo-whatsapp/">WhatsApp da Hesse</a>. Também dá para <a href="tel:${LOJA.telefone}">ligar</a>. Se montar o pedido <a href="#cardapio">aqui pelo cardápio</a>, a conversa já abre com sabores, endereço, ponto de referência e pagamento.</p>
          <p>Prefere pedir sem conversar? O <a href="${LOJA.cardapioOnline}" target="_blank" rel="noopener">cardápio online</a> fecha o pedido por lá e dá 5% de cashback. No iFood, procure por Hesse Pizzaria. Veja também como funciona o <a href="/delivery/">delivery</a>.</p>
          <p class="order__pg">Paga com ${pagamentos}.</p>
        </div>
      </section>

      <section class="where" id="onde" data-tone="light">
        <div class="where__text">
          <h2>Av. São Miguel, 5518</h2>
          <p>${e.bairro}, ${e.cidade}<br />CEP ${e.cep}</p>
          <dl>
            <div><dt>Domingo a quinta</dt><dd>18h à meia-noite</dd></div>
            <div><dt>Sexta e sábado</dt><dd>18h às 00h45</dd></div>
          </dl>
          <a class="btn" href="${maps}" target="_blank" rel="noopener">Traçar rota no Google Maps</a>
        </div>
        <div class="where__map" id="mapa"><div><p>O mapa é do Google e pode gravar cookies no seu aparelho. <a href="/privacidade/">Saiba mais</a></p><button class="btn btn--sm" type="button" id="mapaSim">Mostrar o mapa aqui</button></div></div>
      </section>
    </main>
    ${rodape()}

    <a class="wa-float is-hidden" href="${zap()}" target="_blank" rel="noopener" aria-label="Chamar no WhatsApp">${WA}</a>
    <button class="bag-btn is-hidden" id="bagBtn" type="button" aria-haspopup="dialog" aria-controls="bag"><span>Ver meu pedido</span><span class="bag-btn__v"></span><b id="bagCount">0</b></button>
    <p class="sr-only js-fala" aria-live="polite"></p>
    <section class="cookies" id="cookies" aria-label="Aviso de cookies" hidden>
      <p>Seu pedido fica salvo só neste aparelho. O mapa do Google usa cookies e só abre se você deixar. <a href="/privacidade/">Saiba mais</a></p>
      <button type="button" class="btn btn--sm" id="cookiesOk">Entendi</button>
    </section>

    <dialog class="bag" id="bag" aria-labelledby="bagTitle" data-lenis-prevent>
      <div class="bag__panel">
        <p class="sr-only js-fala" aria-live="polite"></p>
        <header class="bag__head"><h2 id="bagTitle">Seu pedido</h2><button class="bag__close" id="bagClose" type="button" aria-label="Fechar o pedido"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15" /></svg></button></header>
        <p class="bag__closed" id="bagClosed" hidden>A Hesse está fechada agora e abre às 18h. Você já pode deixar o pedido montado.</p>
        <div class="bag__empty" id="bagEmpty" hidden><p>Ainda não tem nada aqui. Escolha alguma coisa no cardápio.</p><button class="btn btn--sm" id="bagBrowse" type="button">Ver o cardápio</button></div>
        <form id="bagForm" novalidate>
          <ul class="bag__items" id="bagItems"></ul>
          <p class="bag__promo" id="bagPromo" hidden>De segunda a quinta, 2 pizzas dão 1 refrigerante. O pedido da promoção já vai na mensagem.</p>
          <fieldset>
            <legend>Entrega ou retira?</legend>
            <div class="pills"><label class="pill"><input type="radio" name="modo" value="entrega" /><span>Entrega</span></label><label class="pill"><input type="radio" name="modo" value="retirada" /><span>Vou retirar</span></label></div>
            <div class="bag__fields" id="bagAddress" hidden>
              <div class="bag__rua"><label class="field"><span>Rua</span><input id="f-endereco" name="endereco" type="text" autocomplete="address-line1" aria-describedby="bagAddrErr" /></label><label class="field"><span>Número</span><input name="numero" type="text" aria-describedby="bagNumErr" /></label></div>
              <p class="field__err" id="bagAddrErr" role="alert" hidden>Falta o nome da rua.</p>
              <p class="field__err" id="bagNumErr" role="alert" hidden>Falta o número. Se a casa não tiver, escreva s/n.</p>
              <label class="field"><span>Bairro</span><input name="bairro" type="text" autocomplete="address-level3" /></label>
              <label class="field"><span>Complemento e ponto de referência</span><input name="referencia" type="text" autocomplete="address-line2" placeholder="Ex.: portão azul, ao lado do mercado" /></label>
            </div>
          </fieldset>
          <fieldset>
            <legend>Como vai pagar?</legend>
            <div class="pills" id="bagPay"></div>
            <div class="bag__fields" id="bagTroco" hidden><label class="field"><span>Troco pra quanto?</span><input name="troco" type="text" inputmode="decimal" placeholder="Ex.: 100" aria-describedby="bagTrocoErr" /></label><p class="field__err" id="bagTrocoErr" role="alert" hidden>Escreva só o valor, por exemplo 100. Se não precisa de troco, deixe em branco.</p></div>
          </fieldset>
          <div class="bag__fields bag__more">
            <label class="field"><span>Seu nome</span><input name="nome" type="text" autocomplete="given-name" /></label>
            <label class="field"><span>Observações</span><textarea name="obs" rows="2" placeholder="Ex.: esfiha de atum sem cebola"></textarea></label>
          </div>
          <p class="bag__total"><span id="bagTotalT">Total</span><b id="bagTotal"></b></p>
          <p class="bag__nota" id="bagNota" hidden></p>
          <a class="btn bag__send" id="bagSend" href="${zap()}" target="_blank" rel="noopener">Enviar pelo WhatsApp</a>
          <p class="bag__sent" id="bagSent" role="status" hidden>O WhatsApp abriu com o pedido escrito. Falta tocar em enviar por lá.</p>
          <button class="bag__clear" id="bagClear" type="button">Limpar pedido</button>
        </form>
      </div>
    </dialog>
    <noscript><style>.loader,.qty,.monta{display:none!important}</style></noscript>
    <script type="module" src="/src/main.js"></script>
  </body>
</html>
`;
