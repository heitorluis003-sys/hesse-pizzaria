// Tudo o que muda no dia a dia da pizzaria fica neste arquivo.
// Preços sempre assim: "49,90". Taxa de entrega em `taxaEntrega`: enquanto for null, o site avisa que ela é confirmada no WhatsApp.
export const LOJA = {
  nome: "Hesse Pizzaria",
  // Endereço do site no ar. Provisório: trocar pelo domínio da Hesse antes de publicar (sitemap e canonical usam este valor).
  url: "https://hesse-pizzaria.netlify.app",
  // Preencha e o site mostra sozinho. Enquanto for null, não aparece.
  email: null,
  cnpj: null,
  razaoSocial: null,
  searchConsole: null, // código da meta tag "google-site-verification"
  telefone: "+551137560289",
  endereco: { rua: "Av. São Miguel, 5518", bairro: "Jardim Cotinha", cidade: "São Paulo", uf: "SP", cep: "03870-100" },
  whatsapp: "551137560289",
  whatsappLabel: "(11) 3756-0289",
  instagram: "https://www.instagram.com/hessepizzaria/",
  cardapioOnline: "https://pedido.anota.ai/loja/hesse-pizzaria-1",
  mapsQuery: "Hesse Pizzaria, Av. São Miguel, 5518, São Paulo - SP, 03870-100",
  taxaEntrega: null,
};

/* ---------- CARDÁPIO ----------
   Passado das telas do cardápio online da Hesse (Anota AI). Cada item é [nome, preço, descrição].
   Mudou o preço lá, mude aqui também. */

// Tamanhos da pizza. O preço final depende do sabor, por isso o site mostra "a partir de".
export const TAMANHOS = [
  { id: "padrao", nome: "Padrão", preco: "39,99" },
  { id: "broto", nome: "Broto", preco: "30,99" },
];
// Só os sabores que já vimos no cardápio da Hesse. Para incluir outro, copie uma linha e ponha a foto em src/assets/sabor/ID.webp.
export const SABORES = [
  { id: "calabresa", nome: "Calabresa", desc: "Calabresa fatiada com cebola." },
  { id: "mussarela", nome: "Mussarela", desc: "" },
  { id: "portuguesa", nome: "Portuguesa", desc: "" },
  { id: "frango", nome: "Frango com Catupiry", desc: "" },
];
export const ACRESCIMOS = [["Tomate", "5,00"], ["Cebola", "5,00"], ["Bacon", "7,00"], ["Cheddar", "10,00"], ["Catupiry", "12,00"]];

export const PROMOCOES = [
  ["Pizza meia mussarela, meia calabresa + Guaraná Antarctica 1 L", "44,99", "Calabresa fatiada com cebola."],
  ["Pizza meia mussarela, meia calabresa + Coca-Cola 1 L", "49,99", "Calabresa fatiada com cebola."],
  ["Pizza de frango com Catupiry + Guaraná Antarctica 1 L", "55,99"],
  ["Pizza portuguesa + Guaraná Antarctica 1 L", "55,99"],
];

export const ESFIHAS = [
  { grupo: "As de todo dia", itens: [
    ["Carne", "2,49"], ["Calabresa", "2,49", "Moída."], ["Frango", "2,49", "Temperado."], ["Queijo", "2,99", "Tipo mussarela."],
    ["Calabresa fatiada", "3,50", "Com cebola."], ["Carne com queijo", "5,99"], ["Calabresa com mussarela", "5,99"], ["Frango com Catupiry", "5,99"],
  ] },
  { grupo: "Queijo", itens: [
    ["Catupiry", "5,99"], ["Dois queijos", "5,99", "Catupiry e mussarela."], ["Três queijos", "6,00", "Mussarela, Catupiry e parmesão."], ["Quatro queijos", "6,99", "Mussarela, provolone, Catupiry e parmesão."],
    ["Marguerita", "6,00", "Mussarela, manjericão, tomate e parmesão."], ["Napolitana", "6,00", "Mussarela, rodelas de tomate e parmesão."], ["Alho", "6,00", "Mussarela, rodelas de tomate e alho frito."],
    ["Pomodoro", "6,00", "Alho, azeitonas sem caroço, tomate e mussarela."], ["Milho", "5,99", "Coberto com mussarela."], ["Chips", "5,99", "Mussarela coberta com batata palha."],
  ] },
  { grupo: "Calabresa e bacon", itens: [
    ["Calabresa com Catupiry", "6,00", "Fatiada."], ["Toscana", "6,00", "Calabresa moída coberta com mussarela."], ["Baiana", "5,99", "Calabresa moída, cebola, ovos e pimenta."], ["Baiacatu", "6,00", "Calabresa moída, pimenta e Catupiry."],
    ["Ação", "6,00", "Calabresa, bacon, Catupiry e mussarela."], ["Diretoria", "6,00", "Calabresa, champignon, bacon e mussarela."], ["À moda", "7,00", "Calabresa, palmito, bacon, cebola e mussarela."], ["Maravilha", "7,00", "Calabresa, palmito, ervilha, cebola, mussarela e alho."],
    ["Erótica com Catupiry", "7,99", "Calabresa, palmito, pepperoni, ovos e Catupiry."], ["Erótica com cheddar", "7,00", "Calabresa, palmito, pepperoni, ovos e cheddar."], ["Pepperoni", "6,99", "Salame tipo pepperoni, mussarela e cebola."],
    ["Bacon", "5,99", "Fatias de bacon, mussarela e parmesão."], ["Bacon especial", "6,00", "Mussarela, bacon, parmesão, Catupiry e cebola."], ["Alemã", "6,00", "Fatias de bacon, mussarela e rodelas de cebola."], ["Siciliana", "6,00", "Champignon, bacon e mussarela."],
  ] },
  { grupo: "Frango e carne", itens: [
    ["Caipira", "5,99", "Frango, milho e mussarela."], ["Caipira 2", "5,99"], ["Caprichosa", "6,00", "Frango, mussarela e Catupiry."], ["Dona Ana", "6,00", "Frango, palmito, mussarela e bacon."],
    ["Forneiro", "6,00", "Frango, palmito, bacon, cebola e Catupiry."], ["Tudo de bom", "7,00", "Frango, bacon, palmito, champignon e mussarela."], ["Francheddar", "7,00", "Frango desfiado, Catupiry, cheddar e bacon."], ["Portuguesa especial", "6,99", "Frango, ovos, cebola e mussarela."],
    ["Carne seca", "7,99", "Refogada, com cebola e mussarela."], ["Carne seca com Catupiry", "6,99"], ["Lasanha", "6,00", "Presunto, mussarela, rodelas de tomate e carne moída."],
  ] },
  { grupo: "Presunto, lombo, peru e outras", itens: [
    ["Bauru", "5,99", "Presunto, mussarela e rodelas de tomate."], ["Portuguesa", "5,99", "Presunto, ovos, cebola e mussarela."], ["Portuguesa 2", "7,99", "Presunto, ervilha, cebola, ovo, palmito e mussarela."], ["Especial", "6,00", "Presunto, palmito, bacon e mussarela."],
    ["Francesa", "7,99", "Presunto, mussarela, Catupiry e ovos."], ["Ti ti ti", "7,00", "Presunto, Catupiry, mussarela e parmesão."], ["Veneza", "7,00", "Presunto, bacon, champignon, milho e Catupiry."],
    ["Lombo", "6,00", "Defumado, com rodelas de cebola."], ["Lombo especial", "7,00", "Lombo defumado, mussarela e tomate."],
    ["Motoboy", "6,99", "Peito de peru, mussarela e bacon."], ["Infantil", "6,99", "Peito de peru, palmito, ervilha, milho e mussarela."], ["À moda do pizzaiolo", "6,99", "Peito de peru, milho, palmito, mussarela e Catupiry."], ["Qualquer uma", "6,00", "Peito de peru, mussarela e batata palha."],
    ["Eloá", "6,99"], // CONFERIR: o cardápio online não diz o recheio
  ] },
  { grupo: "Atum e camarão", itens: [
    ["Atum", "6,99", "Com rodelas de cebola."], ["Atum com mussarela", "6,99"], ["Atum com Catupiry", "6,99"], ["Atum à peruana", "7,00", "Atum, ovo, cebola, tomate, Catupiry, mussarela e bacon."],
    ["Peruana", "6,99", "Atum, ovos e cebola, coberta com mussarela."], ["Americana", "6,99", "Atum, palmito, ervilha, cebola e mussarela."], ["Havaiana", "6,99", "Atum e palmito, coberta com Catupiry."], ["Nacional", "6,99", "Atum, ovos, palmito, camarão e mussarela."], ["Camarão com Catupiry", "7,99"],
  ] },
  { grupo: "Verduras e legumes", itens: [
    ["Escarola", "5,99", "Temperada, com bacon, coberta com mussarela."], ["Light", "7,99", "Escarola temperada, palmito, milho, mussarela e mussarela de búfala."], ["Brócolis", "6,00", "Refogado, com Catupiry e mussarela."], ["Brócolis 2", "6,00", "Brócolis refogado, palmito, mussarela e bacon."],
    ["Palmito com mussarela", "5,99"], ["Palmito com Catupiry", "6,00"], ["Champignon", "6,00", "Com mussarela e Catupiry."], ["Aventura", "6,00", "Palmito, milho, mussarela e champignon."],
    ["Rúcula", "7,00", "Mussarela de búfala, rúcula e tomate seco."], ["Tomate seco", "6,99", "Com mussarela de búfala."],
  ] },
  { grupo: "Doces", itens: [
    ["Chocolate", "5,99", "Ao leite."], ["Brigadeiro", "7,00", "Chocolate com granulado."], ["Confeitos", "5,99", "Chocolate com confeitos coloridos."], ["Prestígio", "5,99", "Chocolate coberto com coco ralado."],
    ["Floresta Negra", "7,00", "Chocolate, leite condensado, granulado e coco."], ["Ouro Branco", "7,00", "Chocolate com o bombom picado."], ["Sonho de Valsa", "7,00", "Chocolate ao leite com o bombom."], ["Kit Kat", "7,99", "Chocolate ao leite com Kit Kat em pedaços."],
    ["Dueto", "7,00", "Chocolate branco com chocolate ao leite."], ["Chocolate com abacaxi", "7,99", "Abacaxi em calda."], ["Choconana", "7,00", "Chocolate, canela e banana."], ["Banana flambada", "7,99", "Massa macia, chocolate branco gratinado e canela."],
    ["Romeu e Julieta", "6,00", "Mussarela com goiabada."], ["Doce de leite", "6,99", "Com coco ralado."], ["Paçoca", "6,99"],
  ] },
];

export const COMBOS = [
  ["Combo Solteiro", "21,99", "2 esfihas de carne, 2 de calabresa moída, 1 de queijo e 1 Coca-Cola lata 350 ml."],
  ["Combo 1", "26,99", "5 esfihas de carne e 5 de queijo."],
  ["Combo 2", "26,99", "5 esfihas de carne e 5 de calabresa."],
  ["Combo Família", "89,99", "10 esfihas de carne, 10 de queijo, 10 de calabresa moída e 1 Sukita Laranja 2 L."],
];
// Estes combos existem no cardápio online, mas a descrição veio cortada na tela. Completar e passar para a lista de cima.
export const COMBOS_A_CONFERIR = [["Combo 3", "36,99"], ["Combo 4", "36,99"], ["Combo 5", "42,99"]];

export const FOGAZZAS = [
  ["Mussarela", "23,99"], ["Dois queijos", "23,99", "Catupiry e mussarela."], ["Três queijos", "24,99", "Mussarela, parmesão e Catupiry."], ["Quatro queijos", "28,99", "Mussarela, requeijão, parmesão e provolone."], ["Cinco queijos", "28,99"],
  ["Napolitana", "23,99", "Mussarela, tomate e parmesão."], ["Bauru", "23,99", "Presunto, mussarela e tomate."], ["Ti ti ti", "24,99", "Presunto, mussarela, Catupiry e parmesão."], ["Portuguesa", "26,99", "Presunto, ovo, cebola e mussarela."], ["Brasileira", "28,99", "Presunto, ovo, cebola, ervilha, palmito, Catupiry, mussarela e bacon."],
  ["Toscana", "23,99", "Calabresa moída e mussarela."], ["Ação", "24,99", "Calabresa, bacon, Catupiry e mussarela."], ["Bacon", "23,99", "Bacon, mussarela e parmesão."],
  ["Frango com Catupiry", "24,99"], ["Cheddar, bacon e frango", "25,99"], ["Brócolis 2", "24,99", "Brócolis, palmito, mussarela e bacon."], ["Atum 2", "28,99", "Atum com mussarela ou Catupiry. Diga qual nas observações."], ["Camarão", "32,99", "Camarão ao molho e mussarela."],
];

export const CALZONES = [
  ["Mussarela", "39,99", "Mussarela e orégano."], ["Dois queijos", "39,99", "Mussarela e Catupiry."], ["Quatro queijos", "44,99"], ["Calabresa", "39,99", "Calabresa e cebola."], ["Bacon", "39,99", "Mussarela, bacon e parmesão."],
  ["Ação", "42,99", "Calabresa fatiada, Catupiry, mussarela e bacon."], ["Frango com Catupiry", "42,99"], ["Portuguesa", "43,99", "Presunto, ovo, cebola e mussarela."],
  ["Atum", "45,99", "Atum e cebola."], ["Atum com Catupiry", "46,99"], ["Atum 2", "46,99", "Atum e mussarela."], ["Atum à peruana", "48,99", "Atum, tomate, cebola, Catupiry, ovo, mussarela e bacon."],
];

export const BEBIDAS = [
  { grupo: "Lata 350 ml", itens: [["Coca-Cola lata", "7,00"], ["Fanta Laranja lata", "7,00"], ["Fanta Uva lata", "7,00"], ["Tônica Schweppes lata", "7,00"]] },
  { grupo: "1 litro", itens: [["Coca-Cola 1 L", "12,00"], ["Coca-Cola Zero 1 L", "12,00"], ["Guaraná Antarctica 1 L", "10,00"], ["Del Valle Uva 1 L", "12,00"], ["Del Valle Laranja 1 L", "12,00"]] },
  { grupo: "2 litros ou mais", itens: [["Coca-Cola 2,5 L", "19,99"], ["Guaraná Antarctica 2 L", "17,99"], ["Fanta Guaraná 2 L", "17,99"], ["Sprite 2 L", "17,99"], ["Soda Antarctica 2 L", "17,99"], ["Convenção Guaraná 2 L", "12,00"], ["Sukita Tubaína 2 L", "12,00"], ["Sukita Uva 2 L", "12,00"], ["Dolly Guaraná 2 L", "10,00"], ["Tiss Guaraná", "10,00"], ["Tiss Tubaína", "10,00"]] },
  { grupo: "Água e outros", itens: [["Água sem gás 350 ml", "4,00"], ["Água com gás 510 ml", "4,00"], ["H2OH!", "8,00"], ["Guaraviton açaí 500 ml", "6,50"], ["Energético Vibe melancia", "12,00"]] },
  { grupo: "Cerveja", alcool: true, itens: [["Império 269 ml", "6,00"], ["Heineken 269 ml", "7,00"], ["Heineken lata 350 ml", "10,00"], ["Skol lata 350 ml", "7,00"], ["Bamboa puro malte long neck", "10,00"]] },
  { grupo: "Ice, gin e vinho", alcool: true, itens: [["51 Ice Limão 275 ml", "10,00"], ["51 Ice Maracujá 275 ml", "10,00"], ["Leonoff Ice Tropical 275 ml", "9,00"], ["Gin Intencion melancia", "24,99"], ["Vinho Pérgola 1 L", "35,99"]] },
];

// CONFERIR com a Hesse as formas aceitas.
export const PAGAMENTOS = [
  { id: "pix", nome: "Pix" },
  { id: "cartao", nome: "Cartão" },
  { id: "dinheiro", nome: "Dinheiro" },
];

// Domingo a quinta: 18h às 24h. Sexta e sábado: 18h às 00h45.
export function situacao(agora = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(agora).map((x) => [x.type, x.value]),
  );
  const min = Number(p.hour) * 60 + Number(p.minute);
  if ((p.weekday === "Sat" || p.weekday === "Sun") && min < 45) return { aberto: true, texto: "Aberto até 00h45" };
  if (min >= 18 * 60) return { aberto: true, texto: p.weekday === "Fri" || p.weekday === "Sat" ? "Aberto até 00h45" : "Aberto até meia-noite" };
  return { aberto: false, texto: "Fechado, abre às 18h" };
}

// "Na compra de 2 pizzas, ganhe 1 refrigerante", de segunda a quinta.
export function diaDaPromo(agora = new Date()) {
  return ["Mon", "Tue", "Wed", "Thu"].includes(new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short" }).format(agora));
}
