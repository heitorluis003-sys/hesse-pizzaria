// Abas, busca e a pizza que se monta na tela.
import { SABORES } from "./dados.js";
import { $, $$ } from "./comum.js";
import { chavePizza, pizzaDe, poePizza, desenhaQtd, reais } from "./pedido.js";

const sem = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function iniciaCardapio({ foto, rolaPara, calmo }) {
  /* ---------- abas ---------- */
  const abas = $$("#abas a"), paineis = abas.map((a) => $(a.getAttribute("href")));
  const busca = $("#busca"), achados = $("#achados");
  let atual = "pizzas";
  $("#abas").setAttribute("role", "tablist");
  $("#abas").setAttribute("aria-label", "Partes do cardápio");
  abas.forEach((a, i) => { a.setAttribute("role", "tab"); a.setAttribute("aria-controls", paineis[i].id); paineis[i].setAttribute("role", "tabpanel"); paineis[i].setAttribute("aria-labelledby", a.id); });
  function mostra(id) {
    atual = id;
    abas.forEach((a, i) => {
      const s = paineis[i].id === id;
      a.setAttribute("aria-selected", s);
      a.tabIndex = s ? 0 : -1;
      paineis[i].hidden = !s;
      if (s) $("#barra").scrollTo({ left: a.offsetLeft - 60, behavior: calmo ? "auto" : "smooth" });
    });
    if (busca.value) busca.value = "";
    achados.hidden = true;
    $("#buscaN").textContent = "";
    try { sessionStorage.setItem("hesse:aba", id); } catch {}
    // o endereço acompanha a aba, para recarregar ou mandar o link cair no lugar certo
    if (location.hash && location.hash !== `#${id}` && paineis.some((p) => `#${p.id}` === location.hash)) history.replaceState(null, "", `#${id}`);
  }
  // com a barra grudada no topo, trocar de aba volta para o começo da lista
  function troca(id) {
    const presa = $("#barra").getBoundingClientRect().top <= $("#nav").offsetHeight + 2;
    mostra(id);
    if (presa) rolaPara($("#buscaL").getBoundingClientRect().top + scrollY - $("#nav").offsetHeight - $("#barra").offsetHeight - 14);
  }
  abas.forEach((a, i) => {
    a.addEventListener("click", (e) => { e.preventDefault(); troca(paineis[i].id); });
    a.addEventListener("keydown", (e) => {
      const j = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: abas.length - 1 }[e.key];
      if (e.key === " ") { e.preventDefault(); return troca(paineis[i].id); }
      if (j === undefined) return;
      e.preventDefault();
      const n = (j + abas.length) % abas.length;
      troca(paineis[n].id); abas[n].focus({ preventScroll: true });
    });
  });
  // no celular as esfihas chegam dobradas por tipo
  if (matchMedia("(max-width: 900px)").matches) $$(".grupo").forEach((d) => (d.open = false));

  /* ---------- busca ---------- */
  const nome = (li) => { const b = li.closest(".aba"); return b ? { pizzas: "Promoções", esfihas: "Esfihas", combos: "Combos", fogazzas: "Fogazzas", calzones: "Calzones" }[b.id] : "Bebidas"; };
  const indice = $$(".aba .it, #bebidas .it").map((li) => { const onde = nome(li); return { li, onde, t: sem(`${$(".it__t", li).textContent} ${onde}`) }; });
  $("#buscaL").hidden = false;
  busca.addEventListener("input", () => {
    const q = sem(busca.value).trim().split(/\s+/).filter(Boolean);
    if (q.join("").length < 2) { paineis.forEach((p) => (p.hidden = p.id !== atual)); achados.hidden = true; $("#buscaN").textContent = ""; return; }
    const r = indice.filter((x) => q.every((p) => x.t.includes(p)));
    const saborPizza = SABORES.filter((x) => q.every((p) => sem(`${x.nome} ${x.desc} pizza`).includes(p)));
    achados.replaceChildren();
    if (saborPizza.length) {
      achados.insertAdjacentHTML("beforeend", `<h3>Pizzas</h3><ul class="lista">${saborPizza.map((x) => `<li class="it"><div class="it__t"><b>${x.nome}</b>${x.desc ? `<span>${x.desc}</span>` : ""}</div><button type="button" class="btn btn--sm" data-monta="${x.id}" aria-label="Montar pizza de ${x.nome}">Montar</button></li>`).join("")}</ul>`);
    }
    [...new Set(r.map((x) => x.onde))].forEach((o) => {
      const h = document.createElement("h3"), ul = document.createElement("ul");
      h.textContent = o; ul.className = "lista";
      r.filter((x) => x.onde === o).forEach((x) => { const c = x.li.cloneNode(true), d = $(".qty", c); d.removeAttribute("data-n"); desenhaQtd(d); ul.append(c); });
      achados.append(h, ul);
    });
    const n = r.length + saborPizza.length;
    if (!n) { const p = document.createElement("p"); p.className = "achados__0"; p.textContent = `Nada com "${busca.value.trim()}" por aqui. Tente só uma parte do nome ou pergunte no WhatsApp.`; achados.append(p); }
    $("#buscaN").textContent = n ? `${n} ${n === 1 ? "item encontrado" : "itens encontrados"}` : "Nada encontrado";
    paineis.forEach((p) => (p.hidden = true));
    achados.hidden = false;
  });
  achados.addEventListener("click", (e) => {
    const b = e.target.closest("[data-monta]");
    if (!b) return;
    escolha = [b.dataset.monta];
    troca("pizzas"); pinta(true);
    $("#montaNome").focus({ preventScroll: true });
  });

  /* ---------- monte a sua ---------- */
  const f = $("#monta"), met = [$(".metade--a"), $(".metade--b")], naTela = [null, null];
  let escolha = $$('input[name="sabor"]:checked', f).map((i) => i.value);
  const imagem = (s) => foto(s === "=" ? "molho" : `sabor/${s}`);
  const dados = () => ({ tam: f.elements.tam.value, sabores: escolha.map((s) => (s === "=" ? `=${f.elements.outro.value.trim() || "outro sabor"}` : s)), extras: $$('input[name="extra"]:checked', f).map((i) => i.value) });
  function pinta(gira) {
    $$('input[name="sabor"]', f).forEach((i) => (i.checked = escolha.includes(i.value)));
    $("#montaOutro").hidden = !escolha.includes("=");
    const lados = [escolha[0], escolha[1] || escolha[0]];
    met.forEach((m, i) => {
      if (naTela[i] === lados[i]) return;
      naTela[i] = lados[i];
      const im = new Image(640, 640);
      im.alt = ""; im.loading = gira ? "eager" : "lazy"; im.src = imagem(lados[i]);
      if (gira && !calmo) { im.className = "gira"; im.addEventListener("animationend", () => $$("img", m).slice(0, -1).forEach((x) => x.remove()), { once: true }); m.append(im); }
      else m.replaceChildren(im);
    });
    const p = pizzaDe(chavePizza(dados()));
    $("#montaNome").textContent = p.nome;
    $("#montaPreco").textContent = reais(p.preco);
    $("#montaP").classList.toggle("is-broto", f.elements.tam.value === "broto");
  }
  const erro = (t) => { const e = $("#montaErr"); e.textContent = t || ""; e.hidden = !t; f.elements.outro.toggleAttribute("aria-invalid", false); };
  $("#montaNome").tabIndex = -1;
  f.addEventListener("change", (e) => {
    const t = e.target;
    if (t.name === "sabor") {
      erro();
      // no terceiro sabor sai o mais antigo; e sempre fica pelo menos um
      if (t.checked) escolha = [...escolha, t.value].slice(-2);
      else if (escolha.length > 1) escolha = escolha.filter((s) => s !== t.value);
      if (t.value === "=" && t.checked) { pinta(true); f.elements.outro.focus(); return; }
    }
    pinta(true);
  });
  f.addEventListener("input", (e) => { if (e.target.name === "outro") { erro(); f.elements.outro.removeAttribute("aria-invalid"); pinta(true); } });
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    if (escolha.includes("=") && !f.elements.outro.value.trim()) { erro("Escreva o nome do sabor."); f.elements.outro.setAttribute("aria-invalid", "true"); f.elements.outro.focus(); return; }
    poePizza(chavePizza(dados()));
    if (!calmo) { const p = $("#montaP"); p.classList.remove("is-foi"); void p.offsetWidth; p.classList.add("is-foi"); }
  });
  pinta(false);
  // as fotos dos outros sabores chegam quando a pessoa se aproxima do montador
  const perto = new IntersectionObserver(([x]) => { if (x.isIntersecting) { perto.disconnect(); SABORES.forEach((v) => { new Image().src = imagem(v.id); }); } }, { rootMargin: "300px" });
  perto.observe(f);

  let guardada; try { guardada = sessionStorage.getItem("hesse:aba"); } catch {}
  const pedida = location.hash.slice(1);
  mostra(paineis.some((p) => p.id === pedida) ? pedida : paineis.some((p) => p.id === guardada) ? guardada : "pizzas");
  return { mostra, ehAba: (id) => paineis.some((p) => p.id === id) };
}
