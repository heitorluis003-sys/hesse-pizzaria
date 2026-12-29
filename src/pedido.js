// O pedido: itens, contas, mensagem do WhatsApp e a gaveta "Seu pedido".
import { LOJA, TAMANHOS, SABORES, ACRESCIMOS, PROMOCOES, ESFIHAS, COMBOS, FOGAZZAS, CALZONES, BEBIDAS, PAGAMENTOS, situacao, diaDaPromo } from "./dados.js";
import { slug } from "./texto.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const CHAVE = "hesse:pedido:v2";
const cent = (v) => (v == null ? null : Math.round(Number(String(v).replace(".", "").replace(",", ".")) * 100));
export const reais = (c) => `R$ ${(c / 100).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const zap = (t = "Olá! Quero fazer um pedido.") => `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(t)}`;
const limpo = (t) => t.replace(/[<>&"]/g, "");
const min = (t) => (t.startsWith("Catupiry") ? t : t[0].toLowerCase() + t.slice(1));

/* ---------- itens de preço fixo ---------- */
const GRUPOS = [["pr", "Promoções", ""], ["pz", "Pizzas", ""], ["es", "Esfihas", "Esfiha"], ["co", "Combos", ""], ["fo", "Fogazzas", "Fogazza"], ["ca", "Calzones", "Calzone"], ["bb", "Bebidas", ""]];
const itens = new Map();
const poe = (g, l) => l.forEach(([nome, preco, desc]) => itens.set(`${g}:${slug(nome)}`, { g, nome, desc, preco: cent(preco) }));
poe("pr", PROMOCOES); poe("co", COMBOS); poe("fo", FOGAZZAS); poe("ca", CALZONES);
ESFIHAS.forEach((x) => poe("es", x.itens));
BEBIDAS.forEach((x) => poe("bb", x.itens));

/* ---------- pizza montada: pz:tamanho:sabor1,sabor2:acréscimos ----------
   Sabor fora da lista entra como "=nome escrito". */
const nomeSabor = (s) => (s.startsWith("=") ? decodeURIComponent(s.slice(1)) : SABORES.find((x) => x.id === s)?.nome);
export const chavePizza = ({ tam, sabores, extras }) => `pz:${tam}:${sabores.map((s) => (s.startsWith("=") ? `=${encodeURIComponent(limpo(s.slice(1)).trim())}` : s)).join(",")}:${extras.join(",")}`;
export function pizzaDe(k) {
  const [, tam, sab, ext] = k.split(":");
  const t = TAMANHOS.find((x) => x.id === tam), nomes = (sab || "").split(",").map(nomeSabor);
  if (!t || nomes.some((n) => !n)) return null;
  const extras = (ext || "").split(",").filter(Boolean).map((e) => ACRESCIMOS.find(([n]) => slug(n) === e)).filter(Boolean);
  const nome = nomes.length > 1 ? `Meia ${min(nomes[0])}, meia ${min(nomes[1])}` : nomes[0];
  return { g: "pz", nome, desc: `Pizza ${min(t.nome)}${extras.length ? `, com ${extras.map(([n]) => min(n)).join(", ")}` : ""}`, preco: cent(t.preco) + extras.reduce((a, [, p]) => a + cent(p), 0), desde: true };
}
const item = (k) => (k.startsWith("pz:") ? pizzaDe(k) : itens.get(k));

/* ---------- estado ---------- */
const vazio = () => ({ itens: {}, modo: "entrega", pagamento: PAGAMENTOS[0].id, troco: "", nome: "", endereco: "", numero: "", bairro: "", referencia: "", obs: "" });
let P = vazio();
try {
  const g = JSON.parse(localStorage.getItem(CHAVE) || "null");
  if (g && typeof g === "object") {
    P = { ...vazio(), ...g };
    Object.keys(P.itens).forEach((k) => { if (!item(k) || !(P.itens[k] > 0)) delete P.itens[k]; });
  }
} catch {}
const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(P)); } catch {} };
const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
const taxa = cent(LOJA.taxaEntrega);
const doGrupo = (g) => Object.entries(P.itens).filter(([k]) => k.startsWith(`${g}:`));

function soma() {
  let qtd = 0, total = 0, desde = false;
  for (const [k, n] of Object.entries(P.itens)) { const i = item(k); qtd += n; total += i.preco * n; desde ||= !!i.desde; }
  const falta = P.modo === "entrega" && taxa == null;
  if (P.modo === "entrega" && taxa != null) total += taxa;
  return { qtd, total, desde, falta, valor: `${desde ? "a partir de " : ""}${reais(total)}` };
}
const pizzas = () => doGrupo("pz").reduce((a, [, n]) => a + n, 0);

function mensagem() {
  const s = soma(), l = ["Olá! Quero fazer este pedido pelo site:", ""];
  GRUPOS.forEach(([g, titulo]) => {
    const x = doGrupo(g);
    if (!x.length) return;
    l.push(`*${titulo}*`, ...x.map(([k, n]) => { const i = item(k); return `${n}x ${g === "pz" ? `${i.desc}: ${min(i.nome)}` : i.nome} (${i.desde ? "a partir de " : ""}${reais(i.preco * n)})`; }), "");
  });
  if (P.modo === "entrega") {
    l.push("*Entrega*", `Endereço: ${P.endereco.trim()}, ${P.numero.trim()}${P.bairro.trim() ? `, ${P.bairro.trim()}` : ""}`);
    if (P.referencia.trim()) l.push(`Complemento e referência: ${P.referencia.trim()}`);
  } else l.push("*Vou retirar no balcão*");
  l.push("");
  let pg = `*Pagamento:* ${PAGAMENTOS.find((x) => x.id === P.pagamento)?.nome ?? "a combinar"}`;
  if (P.pagamento === "dinheiro" && P.troco.trim()) pg += `, troco para ${P.troco.trim()}`;
  l.push(pg);
  if (P.nome.trim()) l.push(`*Nome:* ${P.nome.trim()}`);
  if (P.obs.trim()) l.push(`*Observações:* ${P.obs.trim()}`);
  if (pizzas() >= 2 && diaDaPromo()) l.push("*Promoção:* 2 pizzas com 1 refrigerante de brinde");
  l.push("", `*${s.falta ? "Itens, sem a entrega" : "Total"}:* ${s.valor}`, P.modo === "entrega" ? "Podem confirmar o total e o tempo de entrega?" : "Podem confirmar o total e a hora de retirar?");
  return l.join("\n");
}

/* ---------- botões de quantidade ---------- */
const MAIS = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M4 10h12"/></svg>';
const MENOS = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12"/></svg>';
function falado(k) { const i = item(k), g = GRUPOS.find((x) => x[0] === i.g)[2]; return i.g === "pz" ? `${i.desc}, ${min(i.nome)}` : g ? `${g} ${i.nome}` : i.nome; }
export function desenhaQtd(el) {
  const k = el.dataset.item, n = P.itens[k] || 0, nome = falado(k);
  if (el.dataset.n === String(n)) return;
  el.dataset.n = n;
  el.innerHTML = n
    ? `<div class="qty__step" role="group" aria-label="${nome}"><button type="button" class="qty__btn" data-act="minus" aria-label="Tirar um: ${nome}">${MENOS}</button><span class="qty__n">${n}</span><button type="button" class="qty__btn" data-act="plus" aria-label="Mais um: ${nome}">${MAIS}</button></div>`
    : `<button type="button" class="qty__add" data-act="add" aria-label="Adicionar ${nome}">${MAIS}</button>`;
}

let dlg, volta, cb = {};
const falar = (t) => $$(".js-fala").forEach((a) => { a.textContent = ""; requestAnimationFrame(() => (a.textContent = t)); });
const pula = () => { const b = $("#bagBtn"); b.classList.remove("is-bump"); void b.offsetWidth; b.classList.add("is-bump"); };

function muda(el, act) {
  const k = el.dataset.item, noPedido = !!el.closest("#bag"), nome = falado(k);
  const n = Math.max(0, (P.itens[k] || 0) + (act === "minus" ? -1 : 1));
  if (n) P.itens[k] = n; else delete P.itens[k];
  salvar();
  atualiza();
  falar(`${nome}: ${n || "saiu do pedido"}. ${soma().qtd ? `${plural(soma().qtd, "item", "itens")}, ${soma().valor}.` : "Pedido vazio."}`);
  const alvo = noPedido ? $(`.qty[data-item="${CSS.escape(k)}"]`, $("#bagItems")) : el;
  if (noPedido && !n) (soma().qtd ? $("#bagClose") : $("#bagBrowse")).focus({ preventScroll: true });
  else $(act === "minus" && n ? '[data-act="minus"]' : n ? '[data-act="plus"]' : '[data-act="add"]', alvo)?.focus({ preventScroll: true });
  if (act !== "minus") pula();
}
export function poePizza(k) {
  P.itens[k] = (P.itens[k] || 0) + 1;
  salvar(); atualiza(); pula();
  falar(`${falado(k)}: no pedido. ${plural(soma().qtd, "item", "itens")}, ${soma().valor}.`);
}

function atualiza() {
  const s = soma();
  $$(".qty[data-item]:not(.qty--bag)").forEach(desenhaQtd);
  $("#bagBtn").classList.toggle("is-hidden", !s.qtd);
  document.documentElement.classList.toggle("has-bag", s.qtd > 0);
  $("#bagCount").textContent = s.qtd;
  $("#bagBtn .bag-btn__v").textContent = s.qtd ? `${s.desde ? "desde " : ""}${reais(s.total)}` : "";
  $("#bagBtn").setAttribute("aria-label", `Ver meu pedido: ${plural(s.qtd, "item", "itens")}, ${s.valor}`);
  if (dlg.open) desenhaPedido();
}

function desenhaPedido() {
  const s = soma();
  $("#bagEmpty").hidden = s.qtd > 0;
  $("#bagForm").hidden = !s.qtd;
  $("#bagItems").innerHTML = GRUPOS.flatMap(([g, , um]) => doGrupo(g).map(([k, n]) => {
    const i = item(k);
    return `<li class="bag__item"><div><span class="bag__name">${i.nome}</span><span class="bag__sub">${g === "pz" ? `${i.desc}, a partir de ` : um ? `${um}, ` : ""}${reais(i.preco * n)}</span></div><div class="qty qty--bag" data-item="${k}"></div></li>`;
  })).join("");
  $$("#bagItems .qty").forEach(desenhaQtd);
  $("#bagPromo").hidden = !(pizzas() >= 2 && diaDaPromo());
  $("#bagAddress").hidden = P.modo !== "entrega";
  $("#bagTroco").hidden = P.pagamento !== "dinheiro";
  $("#bagTotalT").textContent = s.falta ? "Itens" : "Total";
  $("#bagTotal").textContent = s.valor;
  const nota = [s.desde && "O preço da pizza muda com o sabor.", s.falta && "A entrega depende do endereço.", (s.desde || s.falta) && "A Hesse confirma o total no WhatsApp."].filter(Boolean).join(" ");
  $("#bagNota").textContent = nota;
  $("#bagNota").hidden = !nota;
  $("#bagSend").href = zap(mensagem());
}

const CAMPOS = ["troco", "nome", "endereco", "numero", "bairro", "referencia", "obs"];
function preenche() {
  const f = $("#bagForm");
  $$('input[name="modo"]', f).forEach((e) => (e.checked = e.value === P.modo));
  $$('input[name="pagamento"]', f).forEach((e) => (e.checked = e.value === P.pagamento));
  CAMPOS.forEach((n) => (f.elements[n].value = P[n]));
}

/* ---------- gaveta ---------- */
function abre(de) {
  volta = de;
  $("#bagClosed").hidden = situacao().aberto;
  $("#bagSent").hidden = true;
  dlg.classList.remove("is-closing");
  dlg.showModal();
  desenhaPedido();
  cb.abre?.();
}
function fecha(depois) {
  if (!dlg.open || dlg.classList.contains("is-closing")) return;
  if (typeof depois === "function") { volta = null; dlg.addEventListener("close", depois, { once: true }); }
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return dlg.close();
  dlg.classList.add("is-closing");
  setTimeout(() => { dlg.classList.remove("is-closing"); dlg.close(); }, 260);
}

export function iniciaPedido(callbacks) {
  cb = callbacks;
  dlg = $("#bag");
  document.addEventListener("click", (e) => { const b = e.target.closest(".qty [data-act]"); if (b) muda(b.closest(".qty"), b.dataset.act); });
  $("#bagBtn").addEventListener("click", (e) => abre(e.currentTarget));
  $("#bagClose").addEventListener("click", () => fecha());
  dlg.addEventListener("cancel", (e) => { e.preventDefault(); fecha(); });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) fecha(); });
  // com o pedido vazio o botão que abriu some, então o foco volta para o cardápio
  dlg.addEventListener("close", () => { cb.fecha?.(); if (volta) (soma().qtd ? volta : $("#cardapioT")).focus({ preventScroll: true }); });
  $("#bagBrowse").addEventListener("click", () => fecha(() => cb.cardapio?.()));
  const f = $("#bagForm");
  f.addEventListener("submit", (e) => e.preventDefault());
  const ERRO = { endereco: "#bagAddrErr", numero: "#bagNumErr", troco: "#bagTrocoErr" };
  f.addEventListener("input", (e) => {
    const t = e.target;
    if (t.name in P) P[t.name] = t.value;
    if (ERRO[t.name]) { t.removeAttribute("aria-invalid"); $(ERRO[t.name]).hidden = true; }
    salvar();
    if (t.type === "radio") desenhaPedido(); else $("#bagSend").href = zap(mensagem());
  });
  $("#bagSend").addEventListener("click", (e) => {
    const erro = (nome) => { e.preventDefault(); const c = f.elements[nome]; c.setAttribute("aria-invalid", "true"); $(ERRO[nome]).hidden = false; c.focus(); };
    if (P.modo === "entrega" && !P.endereco.trim()) return erro("endereco");
    if (P.modo === "entrega" && !P.numero.trim()) return erro("numero");
    if (P.pagamento === "dinheiro" && P.troco.trim() && !/^\s*(r\$)?\s*\d+([.,]\d{1,2})?\s*$/i.test(P.troco)) return erro("troco");
    e.currentTarget.href = zap(mensagem());
    $("#bagSent").hidden = false;
  });
  $("#bagClear").addEventListener("click", () => { P.itens = {}; P.obs = ""; salvar(); preenche(); atualiza(); falar("Pedido limpo."); $("#bagBrowse").focus(); });
  preenche();
  atualiza();
}
