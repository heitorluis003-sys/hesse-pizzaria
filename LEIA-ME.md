# Site da Hesse Pizzaria

## Colocar no ar
- Jeito rápido: arraste a pasta `dist` para https://app.netlify.com/drop
- Pelo código: `npm install` e depois `npm run build`. O site pronto sai em `dist`.

## Mudar preço, sabor ou horário
Tudo fica em `src/dados.js`. Mude o número, rode `npm run build` e publique `dist` de novo.
O cardápio, o carrinho, a página de esfiha, os dados do Google e o llms.txt mudam juntos.

## Preencher antes do lançamento (em `LOJA`, no começo de `src/dados.js`)
- `url`: o endereço definitivo do site
- `email`, `cnpj`, `razaoSocial`
- `taxaEntrega`
- `searchConsole`: o código que o Google dá na verificação
Enquanto um campo está `null`, o site não mostra nada no lugar.

## Conferir com a Hesse
- Formas de pagamento, retirada no balcão e bairro (Jardim Cotinha ou Vila Cotinha)
- Textos de `/garantia/` e `/termos/`
- Sabores de pizza que faltam e os combos 3, 4 e 5 (`COMBOS_A_CONFERIR`)
- As imagens são ilustrativas, feitas por computador. Foto real da casa vende mais.
