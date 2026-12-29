// Textos das páginas internas. Aqui só entra o que a Hesse já publicou ou o que vale para qualquer pizza.
import { LOJA, ESFIHAS, COMBOS, FOGAZZAS, CALZONES } from "../src/dados.js";
import { zap, pagamentos, restaurante, maps } from "../scripts/partes.mjs";
const e = LOJA.endereco;
const wa = (t, m) => `<a href="${zap(m)}" target="_blank" rel="noopener">${t}</a>`;
const botoes = `<p class="acoes"><a class="btn" href="/#cardapio">Montar meu pedido</a><a class="link" href="tel:${LOJA.telefone}">Ligar ${LOJA.whatsappLabel}</a></p>`;
const nEsfihas = `mais de ${Math.floor(ESFIHAS.reduce((n, g) => n + g.itens.length, 0) / 10) * 10}`;
const perguntas = (l) => ({ html: `<h2>Perguntas de quem liga</h2>${l.map(([p, r]) => `<h3>${p}</h3><p>${r}</p>`).join("")}`, ld: { "@type": "FAQPage", mainEntity: l.map(([p, r]) => ({ "@type": "Question", name: p, acceptedAnswer: { "@type": "Answer", text: r.replace(/<[^>]+>/g, "") } })) } });

const fDelivery = perguntas([
  ["Vocês entregam no meu endereço?", `Mande a rua e o número no WhatsApp ${LOJA.whatsappLabel}. A gente confirma se atende a sua rua e quanto fica a taxa.`],
  ["Quanto custa a entrega?", "O valor é confirmado na conversa, antes de você fechar o pedido."],
  ["Como eu pago?", `${pagamentos}. Se for em dinheiro, diga para quanto precisa de troco.`],
  ["Dá para pedir pelo iFood?", "Dá. Procure por Hesse Pizzaria no aplicativo."],
]);

export const paginas = [
  {
    caminho: "/sobre/", titulo: "Sobre a Hesse Pizzaria, na Av. São Miguel", h1: "A Hesse, na Av. São Miguel", img: "forno",
    desc: "A Hesse Pizzaria fica na Av. São Miguel, 5518, no Jardim Cotinha, Zona Leste de São Paulo. Abre todo dia às 18h e atende pelo WhatsApp e iFood.",
    ld: [restaurante()],
    html: `<p class="abertura">A Hesse fica no número 5518, no Jardim Cotinha, Zona Leste de São Paulo. Abre todo dia às 18h, inclusive segunda-feira.</p>
<p>De domingo a quinta o atendimento vai até meia-noite. Na sexta e no sábado, até 00h45, para quem sai tarde do trabalho ou volta do rolê com fome.</p>
<p>O forno trabalha com pizza, ${nEsfihas} sabores de <a href="/esfiha/">esfiha</a>, ${FOGAZZAS.length} de fogazza e ${CALZONES.length} de calzone. Os preços estão no <a href="/#cardapio">cardápio</a>.</p>
<p>O pedido é simples: ${wa("chame no WhatsApp")}, ligue ou procure a Hesse no iFood. Quem prefere escolher com calma pode montar tudo aqui no site e mandar a mensagem pronta.</p>
<p>O dia a dia da casa aparece no <a href="${LOJA.instagram}" target="_blank" rel="noopener">Instagram @hessepizzaria</a>.</p>${botoes}`,
  },
  {
    caminho: "/delivery/", titulo: "Delivery de pizza na região da Av. São Miguel | Hesse Pizzaria", h1: "Delivery de pizza", foto: "caixa", alt: "Pizza cortada em oito pedaços dentro da caixa aberta",
    desc: "Peça pizza em casa com a Hesse, na Av. São Miguel, 5518. Mande o endereço pelo WhatsApp (11) 3756-0289 e receba a confirmação da taxa e do prazo.",
    ld: [{ "@type": "Service", serviceType: "Delivery de pizza", provider: restaurante() }, fDelivery.ld],
    html: `<p class="abertura">Você escolhe, a Hesse assa e manda para a sua casa, saindo da ${e.rua}. Todo dia a partir das 18h.</p>
<h2>Como funciona</h2>
<ol><li>Escolha no <a href="/#cardapio">cardápio</a> e ponha rua, número e bairro.</li><li>O site escreve a mensagem e abre o WhatsApp. Confira e envie.</li><li>A gente responde com o total e o tempo de entrega.</li></ol>
<p>Capriche no ponto de referência. Cor do portão, nome do condomínio, o comércio do lado: isso poupa voltas e a pizza chega mais quente. Tem <a href="/blog/endereco-que-o-motoboy-acha/">um texto só sobre isso</a> no blog.</p>
${fDelivery.html}${botoes}`,
  },
  {
    caminho: "/esfiha/", titulo: "Esfiha a partir de R$ 2,49 na Av. São Miguel | Hesse Pizzaria", h1: "Esfiha", foto: "fileira", alt: "Três fileiras de esfihas abertas: carne, calabresa e queijo",
    desc: `Esfiha de carne, calabresa e frango por R$ 2,49 e queijo por R$ 2,99. São ${nEsfihas} sabores. Veja os preços e os combos da Hesse Pizzaria.`,
    ld: [{ "@type": "Service", serviceType: "Esfiha aberta para entrega", provider: restaurante() }],
    html: `<p class="abertura">Carne, calabresa e frango saem por R$ 2,49. Queijo, por R$ 2,99. São ${nEsfihas} sabores, salgados e doces, assados todo dia a partir das 18h.</p>
<h2>Combos</h2>
<table><tbody>${COMBOS.map(([n, p, d]) => `<tr><th scope="row">${n}<br /><small>${d}</small></th><td>R$ ${p}</td></tr>`).join("")}</tbody></table>
${ESFIHAS.map((g) => `<h2>${g.grupo}</h2><table><tbody>${g.itens.map(([n, p, d]) => `<tr><th scope="row">${n}${d ? `<br /><small>${d}</small>` : ""}</th><td>R$ ${p}</td></tr>`).join("")}</tbody></table>`).join("")}
<p class="acoes"><a class="btn" href="/#esfihas">Escolher minhas esfihas</a><a class="link" href="tel:${LOJA.telefone}">Ligar ${LOJA.whatsappLabel}</a></p>`,
  },
  {
    caminho: "/pedido-pelo-whatsapp/", titulo: "Pedir pizza pelo WhatsApp | Hesse Pizzaria (11) 3756-0289", h1: "Pedido pelo WhatsApp",
    desc: "O WhatsApp da Hesse Pizzaria é (11) 3756-0289. Veja o que mandar na mensagem ou monte o pedido no site e envie pronto.",
    ld: [{ "@type": "Service", serviceType: "Pedido de pizza pelo WhatsApp", provider: restaurante() }],
    html: `<p class="abertura">O número é ${wa(LOJA.whatsappLabel)}. Chame por ele para pedir direto com a gente.</p>
<p>Monte o pedido no <a href="/#cardapio">cardápio do site</a> e a conversa abre com a mensagem escrita, mais ou menos assim:</p>
<div class="comanda" role="img" aria-label="Exemplo de mensagem de pedido"><b>Pizzas</b><br />1x Pizza padrão: meia calabresa, meia mussarela (a partir de R$ 39,99)<br /><br /><b>Esfihas</b><br />10x Carne (R$ 24,90)<br /><br /><b>Entrega</b><br />Endereço: Rua Exemplo, 100, Vila Exemplo<br />Referência: portão azul<br /><br /><b>Pagamento:</b> Dinheiro, troco para 100<br /><br /><b>Itens, sem a entrega:</b> a partir de R$ 64,89<br />Podem confirmar o total e o tempo de entrega?</div>
<h2>Se preferir escrever na mão</h2>
<ul><li>Sabores e quantidade. Se for meia a meia, diga quais são as metades.</li><li>Rua, número, complemento e um ponto de referência.</li><li>Forma de pagamento, e o troco se for dinheiro.</li></ul>
<p>A lista completa dos sabores de pizza está no <a href="${LOJA.cardapioOnline}" target="_blank" rel="noopener">cardápio online</a>, que também fecha o pedido sozinho.</p>${botoes}`,
  },
  {
    caminho: "/pizza-ate-meia-noite-e-45/", titulo: "Pizza até 00h45 na Zona Leste, sexta e sábado | Hesse Pizzaria", h1: "Pizza até 00h45",
    desc: "Sexta e sábado a Hesse Pizzaria atende até 00h45 na Av. São Miguel, 5518. De domingo a quinta, até meia-noite.",
    ld: [{ "@type": "Service", serviceType: "Pizza à noite, até 00h45 na sexta e no sábado", provider: restaurante() }],
    html: `<p class="abertura">Na sexta e no sábado a Hesse atende das 18h às 00h45. De domingo a quinta, das 18h à meia-noite.</p>
<p>Se já está perto do horário de fechar, chame direto no ${wa("WhatsApp", "Oi! Ainda dá tempo de pedir uma pizza?")} e pergunte se dá tempo. É mais rápido do que descobrir depois.</p>
<table><thead><tr><th scope="col">Dia</th><th scope="col">Abre</th><th scope="col">Fecha</th></tr></thead><tbody><tr><th scope="row">Domingo a quinta</th><td>18h</td><td>Meia-noite</td></tr><tr><th scope="row">Sexta e sábado</th><td>18h</td><td>00h45</td></tr></tbody></table>${botoes}`,
  },
  {
    caminho: "/garantia/", titulo: "Pedido com problema? Veja o que fazer | Hesse Pizzaria", h1: "Pedido com problema", legal: true,
    desc: "Pizza errada, fria ou que não chegou: como avisar a Hesse Pizzaria e o que o Código de Defesa do Consumidor garante.",
    html: `<p class="abertura">Veio sabor trocado, faltou item, chegou frio ou não chegou? Avise pelo ${wa("WhatsApp", "Oi! Tive um problema com o meu pedido.")} ou pelo telefone <a href="tel:${LOJA.telefone}">${LOJA.whatsappLabel}</a>, de preferência na mesma noite.</p>
<h2>O que mandar</h2>
<ul><li>Nome e endereço usados no pedido.</li><li>Uma foto do que chegou, se o problema aparecer nela.</li><li>O que você prefere: receber outra, abater do valor ou o dinheiro de volta.</li></ul>
<h2>O que a lei garante</h2>
<p>Quando o que chega é diferente do que foi combinado, o Código de Defesa do Consumidor (Lei 8.078/1990, art. 35) deixa você escolher entre o cumprimento do pedido, um produto equivalente ou o cancelamento com a devolução do que pagou.</p>
<p>Alimento impróprio para consumo entra no art. 18 da mesma lei: você escolhe entre a troca, o dinheiro de volta ou o abatimento no preço. O prazo para reclamar de problema aparente em produto não durável, como comida, é de 30 dias (art. 26).</p>
<p>Se pediu pelo iFood, abra o chamado também pelo aplicativo, porque o pagamento passa por lá.</p>`,
  },
  {
    caminho: "/termos/", titulo: "Termos de uso | Hesse Pizzaria", h1: "Termos de uso", legal: true,
    desc: "Como funcionam o site e os pedidos da Hesse Pizzaria: confirmação, preços, imagens e cancelamento.",
    html: `<p>Atualizado em 28 de dezembro de 2026.</p>
<h2>Quem responde pelo site</h2><p>${LOJA.razaoSocial || LOJA.nome}${LOJA.cnpj ? `, CNPJ ${LOJA.cnpj}` : ""}, ${e.rua}, ${e.bairro}, ${e.cidade}, ${e.uf}, CEP ${e.cep}. Contato: ${LOJA.whatsappLabel}${LOJA.email ? ` e ${LOJA.email}` : ""}.</p>
<h2>Quando o pedido vale</h2><p>O site só escreve a mensagem. A Hesse responde no WhatsApp com o total e o tempo de entrega, e o pedido passa a valer quando você dá o ok. Até aí, nada foi vendido nem cobrado.</p>
<h2>Preços e disponibilidade</h2><p>Sabores, preços e taxa de entrega podem mudar. Vale o que for confirmado na conversa. O preço da pizza aparece como "a partir de" porque muda com o sabor.</p>
<h2>Bebida alcoólica</h2><p>Só é vendida para maiores de 18 anos.</p>
<h2>Pagamento</h2><p>O site não recebe pagamento e não pede dados de cartão. Você paga como combinar com a Hesse: ${pagamentos}.</p>
<h2>Cancelamento</h2><p>Para cancelar, avise o quanto antes pelo WhatsApp ou telefone. Se o pedido veio com problema, veja <a href="/garantia/">o que fazer</a>. Estes termos não tiram nenhum direito previsto no Código de Defesa do Consumidor.</p>
<h2>Imagens</h2><p>As fotos e animações são ilustrativas. A pizza que chega pode ter aparência diferente.</p>`,
  },
  {
    caminho: "/privacidade/", titulo: "Privacidade e cookies | Hesse Pizzaria", h1: "Privacidade e cookies", legal: true,
    desc: "O que o site da Hesse Pizzaria guarda, onde guarda e como apagar. O pedido fica no seu aparelho até você enviar pelo WhatsApp.",
    html: `<p>Atualizado em 28 de dezembro de 2026.</p>
<h2>O que fica no seu aparelho</h2><p>Os itens do pedido, o endereço, o nome, a forma de pagamento, o troco e as observações ficam salvos no seu navegador, para você não perder tudo se fechar a página. O site não envia isso para nenhum servidor. O botão "Limpar pedido" tira os itens e as observações. O botão abaixo apaga tudo.</p>
<p class="acoes"><button class="btn" type="button" id="apagaTudo">Apagar meus dados deste aparelho</button></p><p role="status" id="apagaOk" hidden>Pronto. Não ficou nada salvo neste navegador.</p>
<h2>O que vai para a Hesse</h2><p>Quando você toca em enviar no WhatsApp, a mensagem com o pedido chega à Hesse, que usa esses dados para preparar, entregar e cobrar. O WhatsApp tem a própria política de privacidade.</p>
<h2>Cookies</h2><p>O site não usa cookies de propaganda nem de medição. O mapa do Google pode gravar cookies e só carrega se você deixar. A hospedagem do site registra dados técnicos de acesso, como o endereço IP.</p>
<p class="acoes"><button class="btn" type="button" id="mudaMapa"></button></p>
<h2>Seus direitos</h2><p>Pela Lei Geral de Proteção de Dados (Lei 13.709/2018), você pode pedir para ver, corrigir ou apagar os dados que a Hesse guarda sobre você. Peça pelo ${wa("WhatsApp", "Oi! Quero falar sobre os meus dados pessoais.")}.</p>`,
  },
];

export const posts = [
  {
    slug: "quantas-pizzas-pedir", foto: "turma", alt: "Pizza de calabresa se abrindo em três partes, com o queijo esticando", titulo: "Quantas pizzas pedir para a turma", resumo: "A conta de três pedaços por adulto, com calculadora.",
    desc: "Calcule quantas pizzas pedir: três pedaços por adulto, dois por criança, oito pedaços por pizza grande. Com calculadora e tabela.",
    html: `<p class="abertura">Conte três pedaços por adulto e dois por criança. Some, divida por oito, que é o corte mais comum da pizza grande, e arredonde para cima.</p>
<form class="conta" id="conta"><label class="field"><span>Adultos</span><input type="number" name="a" min="0" max="200" value="6" inputmode="numeric" /></label><label class="field"><span>Crianças</span><input type="number" name="c" min="0" max="200" value="2" inputmode="numeric" /></label><output id="contaR">3 pizzas</output></form>
<h2>Tabela rápida, só adultos</h2>
<table><thead><tr><th scope="col">Gente</th><th scope="col">Pedaços</th><th scope="col">Pizzas</th></tr></thead><tbody><tr><td>2</td><td>6</td><td>1</td></tr><tr><td>4</td><td>12</td><td>2</td></tr><tr><td>6</td><td>18</td><td>3</td></tr><tr><td>8</td><td>24</td><td>3</td></tr><tr><td>10</td><td>30</td><td>4</td></tr></tbody></table>
<h2>Quando fugir da conta</h2>
<p>Depois do futebol, conte quatro pedaços por pessoa. Se tem salgadinho antes ou bolo depois, dois resolvem. E, de cada quatro pizzas, deixe uma ser doce: ela entra no fim, quando ninguém mais quer salgada, e quase sempre acaba.</p>`,
  },
  {
    slug: "esquentar-pizza-no-dia-seguinte", foto: "frigideira", alt: "Fatia de pizza numa frigideira preta de ferro", titulo: "Como esquentar a pizza de ontem na frigideira", resumo: "Fogo baixo, duas gotas de água e tampa. A massa volta a ficar firme.",
    desc: "Esquente pizza amanhecida na frigideira: fogo baixo, algumas gotas de água e tampa. Passo a passo e como guardar na geladeira.",
    html: `<p class="abertura">Frigideira ganha do micro-ondas. O micro-ondas solta a umidade do queijo dentro da massa, e ela sai mole e esfria dura.</p>
<ol><li>Ponha a fatia na frigideira antiaderente fria, sem óleo.</li><li>Fogo baixo por uns três minutos, até o fundo firmar.</li><li>Pingue algumas gotas de água no canto da frigideira, longe da fatia, e tampe na hora.</li><li>Mais um ou dois minutos. O vapor derrete o queijo sem molhar a massa.</li></ol>
<h2>Para muita fatia</h2><p>Use o forno a 200 °C, com a assadeira já quente, por cinco a oito minutos. Assadeira fria dá fundo mole.</p>
<h2>Como guardar</h2><p>Leve para a geladeira em até duas horas, em pote fechado, com papel-manteiga entre as fatias. A caixa de papelão resseca a massa e pega cheiro. Coma em até três dias.</p>`,
  },
  {
    slug: "calabresa-leva-queijo", foto: "calabresa", alt: "Pizza de calabresa sem queijo, com molho e cebola", titulo: "Calabresa leva queijo? Depende de quem pede", resumo: "A receita antiga de São Paulo não leva. Muita gente jura que sim.",
    desc: "A pizza de calabresa tradicional de São Paulo vai sem mussarela, só com molho, calabresa e cebola. Saiba o que perguntar antes de pedir.",
    html: `<p class="abertura">Em muita pizzaria antiga de São Paulo, calabresa é molho, linguiça fatiada e cebola. Sem mussarela. Quem cresceu com a outra versão estranha quando abre a caixa.</p>
<p>As duas têm defesa. Sem queijo, a gordura da calabresa tempera o molho e a cebola aparece mais. Com queijo, fica mais pesada e mais macia, e segura melhor o recheio na hora de puxar a fatia.</p>
<h2>O que perguntar</h2><p>Antes de fechar o pedido, pergunte se a calabresa da casa vem com mussarela. É uma linha de mensagem e evita discussão na mesa.</p>
<p>No cardápio da Hesse ela aparece como calabresa fatiada com cebola, sem falar em queijo. Quem quer pode acrescentar Catupiry ou cheddar.</p>
<h2>E a cebola?</h2><p>Fatiada fina, ela amolece no forno e fica doce. Se alguém não come, peça para vir em metade da pizza. Tirar depois não resolve, porque o gosto já ficou.</p>`,
  },
  {
    slug: "meia-a-meia-que-combina", foto: "meia", alt: "Pizza meia portuguesa, meia margherita", titulo: "Meia a meia: metades que combinam e as que brigam", resumo: "Uma metade molhada estraga a seca. Veja como montar o par.",
    desc: "Como escolher os dois sabores da pizza meia a meia: combine recheios de peso parecido e evite pôr metade molhada com metade seca.",
    html: `<p class="abertura">As duas metades assam juntas, pelo mesmo tempo. O par funciona quando os recheios têm peso e umidade parecidos.</p>
<table><thead><tr><th scope="col">Metade</th><th scope="col">Combina com</th></tr></thead><tbody><tr><td>Calabresa</td><td>Mussarela, portuguesa</td></tr><tr><td>Frango com Catupiry</td><td>Mussarela, quatro queijos</td></tr><tr><td>Margherita</td><td>Mussarela</td></tr><tr><td>Atum</td><td>Portuguesa</td></tr></tbody></table>
<h2>As que dão trabalho</h2><p>Metade doce com metade salgada mistura na divisa: a fatia do meio vem com chocolate e cebola. Se quiser as duas coisas, peça uma pizza de cada.</p>
<p>Atum com quatro queijos também disputa, porque os dois têm gosto forte e nenhum aparece.</p>
<h2>Como pedir</h2><p>No <a href="/#pizzas">cardápio do site</a>, marque dois sabores e veja a pizza dividida na tela. O preço final sai na conversa, antes de fechar.</p>`,
  },
  {
    slug: "endereco-que-o-motoboy-acha", foto: "motoboy", alt: "Capacete preto em cima de duas caixas de pizza", titulo: "O endereço que o motoboy acha de primeira", resumo: "Portão, farmácia do lado, bloco: o que escrever para o motoboy não rodar à toa.",
    desc: "O que pôr no endereço para a pizza chegar rápido: número, referência que se vê à noite, portaria e telefone por perto.",
    html: `<p class="abertura">Pizza esfria enquanto alguém procura a sua casa. Trinta segundos escrevendo o endereço direito rendem uma pizza mais quente.</p>
<div class="comanda"><b>Ruim</b><br />Rua das Flores, 120<br /><br /><b>Bom</b><br />Rua das Flores, 120, casa 2<br />Portão cinza ao lado da farmácia<br />Interfone quebrado, me chama no WhatsApp</div>
<h2>O que ajuda de noite</h2><ul><li>Referência iluminada: farmácia, posto, mercado aberto. Árvore não serve.</li><li>Cor do portão, se ele fica perto de um poste.</li><li>Em condomínio: bloco, apartamento e qual portaria recebe entrega.</li><li>Rua com nome repetido no bairro: escreva a travessa mais próxima.</li></ul>
<h2>Na hora da entrega</h2><p>Deixe a luz da frente acesa e o celular por perto, com som. Se for pagar em dinheiro, avise antes para quanto precisa de troco.</p>
<p>No <a href="/#cardapio">pedido pelo site</a> da Hesse tem um campo só para o ponto de referência. Use.</p>`,
  },
];
