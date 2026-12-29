import "./estilo.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { LOJA, PAGAMENTOS } from "./dados.js";
import { iniciaPedido } from "./pedido.js";
import { iniciaCardapio } from "./cardapio.js";
import { $, $$, MAPA, AVISO, guarda, iniciaComum } from "./comum.js";

const fotos = import.meta.glob(["./assets/*.webp", "./assets/m/*.webp", "./assets/sabor/*.webp", "./assets/blog/fileira.webp"], { eager: true, import: "default", query: "?url" });
gsap.registerPlugin(ScrollTrigger);
const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
const mob = () => matchMedia("(max-width: 900px)").matches;
const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const foto = (n) => (mob() && fotos[`./assets/m/${n}.webp`]) || fotos[`./assets/${n}.webp`];
document.documentElement.classList.toggle("is-calmo", calmo);

/* ---------- queijo derretido entre as seções amarelas e as outras ---------- */
function queijo(svg, i) {
  let s = 31 + i * 97;
  const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const w = innerWidth, h = svg.clientHeight || 100, topo = h * 0.16;
  let x = -20, d = `M-20,0 L-20,${topo}`;
  while (x < w + 20) {
    const larg = h * (0.2 + r() * 0.24), vao = h * (0.24 + r() * 0.5), y = h * (0.42 + r() ** 2 * 0.54), rr = larg / 2;
    const a = x + vao, b = a + larg;
    d += ` C${x + vao * 0.5},${topo} ${a},${topo} ${a},${topo + (y - topo) * 0.42} L${a},${y - rr} A${rr},${rr} 0 0 0 ${b},${y - rr} L${b},${topo + (y - topo) * 0.42} C${b},${topo} ${b + vao * 0.15},${topo} ${b + vao * 0.4},${topo}`;
    x = b + vao * 0.4;
  }
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  svg.innerHTML = `<path d="${d} L${x + 20},0 Z"/>`;
}
const queijos = () => $$(".pinga").forEach(queijo);

/* ---------- vídeo da pizza abrindo, quadro a quadro ---------- */
const N = 70;
const quadros = Array(N);
const filme = { p: 0, desenhado: null };
const baixa = (i) => new Promise((ok) => {
  const im = new Image();
  im.onload = () => { quadros[i] = im; desenhaFilme(); ok(); };
  im.onerror = ok;
  im.src = `/abre/${mob() ? "m" : "d"}/${String(i).padStart(2, "0")}.webp`;
});
// Do mais espaçado para o mais fino: a animação já funciona antes de baixar tudo.
async function carregaFilme() {
  const ordem = [0, N - 1];
  for (let passo = 32; passo >= 1; passo /= 2) for (let i = 0; i < N; i += passo) if (!ordem.includes(i)) ordem.push(i);
  if (navigator.connection?.saveData) ordem.length = 19;
  const fila = async (n) => { while (ordem.length > n) await baixa(ordem.shift()); };
  const varias = (n) => Promise.all([fila(n), fila(n), fila(n), fila(n)]);
  await varias(ordem.length - 10);
  // o resto só vem quando a pessoa começa a rolar
  if (scrollY < 40) await new Promise((r) => addEventListener("scroll", r, { once: true, passive: true }));
  await varias(0);
}
function desenhaFilme() {
  const alvo = Math.round(filme.p * (N - 1));
  let i = alvo;
  for (let k = 0; k < N && !quadros[i]; k++) i = quadros[alvo - k] ? alvo - k : quadros[alvo + k] ? alvo + k : i;
  const im = quadros[i];
  if (!im || filme.desenhado === i) return;
  filme.desenhado = i;
  const c = $("#abreCanvas"), x = c.getContext("2d");
  x.fillStyle = "#efbe25";
  x.fillRect(0, 0, c.width, c.height);
  const W = c.width, H = c.height;
  const m = mob(), w = m ? Math.min(W * 1.26, H * 0.95) : Math.min(W * 0.94, (H * 0.9 * 16) / 9), h = (w * 9) / 16;
  x.drawImage(im, (W - w) / 2 + (m ? 0 : W * (innerHeight < 500 ? 0.17 : 0.05)), H * (m ? 0.55 : 0.53) - h / 2, w, h);
}

/* ---------- carga ---------- */
const imgMolho = new Image();
async function carrega() {
  imgMolho.src = foto("molho");
  $$("img[data-img]").forEach((im) => { im.src = foto(im.dataset.img); });
  const l = calmo ? [$("#imgAssada")] : [$("#ball"), $("#imgBase"), imgMolho, $("#imgMontada"), $("#imgAssada")];
  let n = 0;
  const tudo = Promise.all(l.map((im) => im.decode().catch(() => {}).then(() => { $("#loadBar").style.transform = `scaleX(${++n / l.length})`; })));
  await Promise.race([tudo, new Promise((r) => setTimeout(r, 5000))]);
}

/* ---------- molho em espiral ---------- */
let pMolho = 0;
function pintaMolho(p) {
  pMolho = p;
  const c = $("#molho"), x = c.getContext("2d"), w = c.width;
  x.clearRect(0, 0, w, w);
  if (p <= 0.001 || !imgMolho.complete) return;
  const voltas = 4.2, passo = (w * 0.45) / voltas, fim = lim(p / 0.9) * voltas * Math.PI * 2;
  x.beginPath();
  x.moveTo(w / 2, w / 2);
  for (let a = 0; a <= fim; a += 0.05) { const r = (passo * a) / (Math.PI * 2); x.lineTo(w / 2 + r * Math.cos(-a - 1.2), w / 2 + r * Math.sin(-a - 1.2)); }
  x.lineWidth = passo * 1.28; x.lineCap = x.lineJoin = "round"; x.stroke();
  x.globalCompositeOperation = "source-in"; x.drawImage(imgMolho, 0, 0, w, w);
  x.globalCompositeOperation = "source-over";
  if (p > 0.9) { x.globalAlpha = lim((p - 0.9) / 0.1); x.drawImage(imgMolho, 0, 0, w, w); x.globalAlpha = 1; }
}

/* ---------- brasas ---------- */
const br = { on: false, l: [] };
function brasas(dt) {
  const c = $("#brasas");
  if (calmo || (!br.on && !br.l.length)) return;
  const x = c.getContext("2d");
  x.clearRect(0, 0, c.width, c.height);
  if (br.on && br.l.length < (mob() ? 22 : 42) && Math.random() < 0.5) br.l.push({ x: c.width * (0.2 + Math.random() * 0.6), y: c.height * 0.42, vy: 40 + Math.random() * 70, t: 0, m: 2 + Math.random() * 2.5, f: Math.random() * 6, s: 1.2 + Math.random() * 2 });
  x.globalCompositeOperation = "lighter";
  br.l = br.on ? br.l.filter((b) => (b.t += dt) < b.m) : [];
  for (const b of br.l) {
    b.y -= b.vy * dt; b.x += Math.sin(b.t * 2 + b.f) * 0.5;
    const k = b.t / b.m;
    x.fillStyle = `rgba(255,${150 + 70 * (1 - k)},70,${Math.min(1, k * 6) * (1 - k)})`;
    x.beginPath(); x.arc(b.x, b.y, b.s, 0, 7); x.fill();
  }
  x.globalCompositeOperation = "source-over";
}

/* ---------- palco ---------- */
const g = {};
let tl = null, T = 0;
const nota = { base: 0, sauce: 0, top: 0 };
const FIM = 12.6;

function medidas() {
  const st = $("#top"), m = mob();
  // preso na tela, o palco guarda o tamanho antigo: solta antes de medir de novo
  if (st.style.width) Object.assign(st.style, { width: "100vw", maxWidth: "none", height: "100svh", maxHeight: "none" });
  const W = document.documentElement.clientWidth, H = st.clientHeight;
  const D = Math.round(m ? Math.min(W * 0.92, H * 0.5) : Math.min(H * 0.72, W * 0.44));
  $("#dish").style.setProperty("--D", `${D}px`);
  Object.assign(g, { W, H, D });
  // a massa pousa embaixo do título, encostando nas letras
  const ht = $("#heroT"), he = $("#hero"), topo = ht.offsetTop + ht.offsetHeight, piso = m ? he.offsetTop : H - H * 0.05;
  const s = lim((piso - topo + (m ? 0.06 : 0.08) * D) / (0.6 * D), 0.55, m ? 1.2 : 1.12);
  g.hero = { x: m ? 0 : W * 0.1, y: (piso + topo) / 2 - H / 2 - (m ? 0 : 0.02 * D), s };
  // celular deitado: a massa vai para o lado do título
  if (!m && H < 500) g.hero = { x: W * 0.25, y: ht.offsetTop / 2, s: 1.1 };
  const t = $("#chMonta"), b = t.offsetTop + t.offsetHeight, sob = m ? H * 0.2 : 30;
  const lado = Math.max(170, Math.min(m ? W * 0.9 : W * 0.45, H - b - sob - 18));
  g.monta = { x: 0, y: b + 18 + lado / 2 - H / 2, s: lado / D };
  const f = $("#imgForno"), fw = f.offsetWidth, fh = (fw * 9) / 16;
  g.forno = { x: -0.004 * fw, y: 0.082 * fh, s: (0.85 * fw) / D };
  const dpr = Math.min(2, devicePixelRatio || 1);
  const mc = $("#molho"); mc.width = mc.height = Math.min(1024, Math.round(D * dpr)); pintaMolho(pMolho);
  const ac = $("#abreCanvas"); ac.width = Math.round(W * dpr); ac.height = Math.round(H * dpr); filme.desenhado = null; desenhaFilme();
  const bc = $("#brasas"); bc.width = W; bc.height = H;
}

function palco() {
  gsap.matchMedia().add({ desk: "(min-width: 901px)", mob: "(max-width: 900px)" }, (c) => {
    ScrollTrigger.addEventListener("refreshInit", medidas);
    medidas();
    const d = "#dish", sauce = { p: 0 };
    const pos = (k) => ({ x: () => g[k].x, y: () => g[k].y, scale: () => g[k].s });
    const t = gsap.timeline({
      defaults: { ease: "none" },
      onUpdate: () => aoRolar(t.time()),
      scrollTrigger: { trigger: "#top", start: "top top", end: `+=${c.conditions.mob ? 620 : 760}%`, scrub: calmo ? true : 0.5, pin: true, anticipatePin: 1, invalidateOnRefresh: true },
    });
    tl = t;
    gsap.set(d, pos("hero"));
    t.to("#hero", { y: -60, autoAlpha: 0, duration: 0.5 }, 0)
      .to("#heroT", { yPercent: -14, duration: 1.3 }, 0)
      .to("#selo", { autoAlpha: 0, rotation: -30, transformOrigin: "50% 50%", duration: 0.45 }, 0)
      .fromTo("#stPreto", { yPercent: 101, autoAlpha: 1 }, { yPercent: 0, duration: 1.4, ease: "power2.inOut" }, 0.1)
      .fromTo("#stPreto .pinga", { scaleY: 1.6, autoAlpha: 1, transformOrigin: "50% 0" }, { scaleY: 0.2, autoAlpha: 0, duration: 0.8 }, 1.1)
      .fromTo(d, pos("hero"), { ...pos("monta"), duration: 1.6, ease: "power2.inOut" }, 0)
      // a massa abre
      .to("#ballWrap", { scaleY: 0.4, scaleX: 0.96, duration: 0.42, ease: "power2.in" }, 1.55)
      .fromTo("#plate", { rotationX: 62, scale: 0.92 }, { rotationX: 0, scale: 1, duration: 0.9, ease: "power2.inOut" }, 1.95)
      .fromTo("#plate", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.07 }, 1.93)
      .to("#ballWrap", { autoAlpha: 0, duration: 0.04 }, 2.0)
      .fromTo("#chMonta", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 1.8)
      .fromTo(nota, { base: 0 }, { base: 1, duration: 0.2 }, 2.7)
      // molho e recheio
      .fromTo(sauce, { p: 0 }, { p: 1, duration: 1.15, ease: "power1.inOut", onUpdate: () => pintaMolho(sauce.p) }, 2.85)
      .fromTo(nota, { sauce: 0 }, { sauce: 1, duration: 0.25 }, 3.2)
      .fromTo("#imgMontada", { autoAlpha: 0, scale: 1.05 }, { autoAlpha: 1, scale: 1, duration: 0.7, ease: "power1.out" }, 3.9)
      .fromTo(nota, { top: 0 }, { top: 1, duration: 0.3 }, 4.4)
      // forno
      .to("#chMonta", { autoAlpha: 0, y: -24, duration: 0.35 }, 5.3)
      .to(nota, { base: 0, sauce: 0, top: 0, duration: 0.25 }, 5.3)
      .to(d, { ...pos("forno"), duration: 1.1, ease: "power2.inOut" }, 5.5)
      .to("#plate", { rotationX: 63, duration: 1.1, ease: "power2.inOut" }, 5.5)
      .fromTo("#imgAssada", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.7 }, 5.8)
      .fromTo("#stForno", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, 6.2)
      .to("#plate", { autoAlpha: 0, duration: 0.35 }, 6.55)
      .fromTo("#chForno", { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 6.7)
      // abre
      // o queijo desce por cima do forno e a pizza aparece inteira no amarelo
      .fromTo("#abre", { yPercent: -125, visibility: "visible" }, { yPercent: 0, duration: 1.1, ease: "power1.inOut" }, 7.45)
      .set("#chForno", { autoAlpha: 0 }, 8.55)
      .fromTo("#abreCanvas", { autoAlpha: 0, scale: 0.72 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: "back.out(1.3)" }, 8.3)
      .fromTo(filme, { p: 0 }, { p: 1, duration: 2.85, onUpdate: desenhaFilme }, 8.8)
      .fromTo("#abreT", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, 9.5)
      .fromTo("#abreCta", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: "power2.out" }, 10.6)
      .to({}, { duration: 0.6 }, FIM - 0.6);
    return () => { ScrollTrigger.removeEventListener("refreshInit", medidas); tl = null; };
  });
}

let tomPalco = "light", legenda = "";
function aoRolar(t) {
  T = t;
  tomPalco = t > 1.3 && t < 7.72 ? "dark" : "light";
  $("#top").classList.toggle("is-baking", (br.on = t > 6.3 && t < 8.7));
  const [txt, a] = nota.top > 0.01 ? ["Mussarela, calabresa, cebola e azeitona", nota.top] : nota.sauce > 0.01 ? ["Molho de tomate", nota.sauce] : ["Massa aberta", nota.base];
  if (txt !== legenda) $("#cap").textContent = legenda = txt;
  $("#cap").style.opacity = a;
}

const linhas = new Map();
function notas() {
  if (mob()) return;
  const d = $("#dish"), s = gsap.getProperty(d, "scale"), cx = g.W / 2 + gsap.getProperty(d, "x"), cy = g.H / 2 + gsap.getProperty(d, "y"), raio = (g.D * s) / 2;
  $$(".note").forEach((n) => {
    let l = linhas.get(n);
    if (!l) { l = document.createElementNS("http://www.w3.org/2000/svg", "g"); l.innerHTML = '<line/><circle r="6"/>'; $("#noteLines").appendChild(l); linhas.set(n, l); }
    const v = nota[n.dataset.step];
    n.style.opacity = l.style.opacity = v;
    if (v < 0.01) return;
    const x = cx + n.dataset.x * g.D * s, y = cy + n.dataset.y * g.D * s, esq = n.dataset.side === "l", fx = esq ? cx - raio - 34 : cx + raio + 34;
    n.style.transform = `translate(${esq ? fx - n.offsetWidth - 12 : fx + 12}px,${y - n.offsetHeight / 2}px)`;
    const [li, ci] = l.children;
    li.setAttribute("x1", x); li.setAttribute("y1", y); li.setAttribute("x2", x + (fx - x) * v); li.setAttribute("y2", y);
    ci.setAttribute("cx", x); ci.setAttribute("cy", y);
  });
}

let tom = "";
function tomNav() {
  const st = tl?.scrollTrigger, m = 36;
  let n = "light";
  if (st && scrollY < st.end - 2) n = tomPalco;
  else for (const s of $$("[data-tone]")) { const r = s.getBoundingClientRect(); if (r.top <= m && r.bottom > m) n = s.matches(".forno,.drinks,.where") ? "white" : s.dataset.tone; }
  if (n === tom) return;
  tom = n;
  $("#nav").classList.toggle("is-dark", n === "dark");
  $("#nav").classList.toggle("is-white", n === "white");
}

/* ---------- antes e depois ---------- */
function comparas() {
  $$(".compara__v").forEach((v) => {
    const i = $("input", v), poe = () => v.style.setProperty("--p", `${i.value}%`);
    i.addEventListener("input", poe);
    if (calmo) return;
    // na primeira vez que aparece, a linha anda sozinha para mostrar que arrasta
    const o = { v: 92 };
    const ve = new IntersectionObserver(([x]) => {
      if (!x.isIntersecting) return;
      ve.disconnect();
      const t = gsap.to(o, { v: 50, duration: 1.3, ease: "power3.out", onUpdate: () => { i.value = o.v; poe(); } });
      ["pointerdown", "keydown"].forEach((k) => i.addEventListener(k, () => t.kill(), { once: true }));
    }, { threshold: 0.4 });
    ve.observe(v);
  });
}

/* ---------- mapa só com permissão ---------- */
function mapa() {
  const cx = $("#mapa"), aviso = $("#cookies");
  const poe = () => { if (!$("iframe", cx)) cx.insertAdjacentHTML("beforeend", `<iframe title="Mapa: Av. São Miguel, 5518" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(LOJA.mapsQuery)}&z=16&output=embed"></iframe>`); };
  $("#mapaSim").onclick = () => { guarda.poe(MAPA, "sim"); poe(); $("iframe", cx).focus(); };
  if (guarda.le(MAPA) === "sim") poe();
  // o aviso aparece depois da abertura e some no mapa, onde a escolha é feita
  $("#cookiesOk").onclick = () => { guarda.poe(AVISO, "1"); aviso.hidden = true; };
}
// o que aparece e some conforme a parte da página
function vigia() {
  const topo = (q) => $(q).getBoundingClientRect(), h = innerHeight;
  const zap = topo("#pedir").bottom < h * 0.9, av = topo("#antes-e-depois").top < h * 0.4 && topo("#onde").top > h * 0.7 && !guarda.le(AVISO);
  $(".wa-float").classList.toggle("is-hidden", !zap);
  $("#cookies").hidden = !av;
}

let lenis = null, visto = -1;
const vai = (y) => (lenis ? lenis.scrollTo(y, { duration: 1.4 }) : typeof y === "number" ? scrollTo(0, y) : $(y).scrollIntoView());

async function inicia() {
  document.body.classList.add("is-loading");
  history.scrollRestoration = "manual";
  if (!location.hash) scrollTo(0, 0);
  $("#bagPay").innerHTML = PAGAMENTOS.map((p) => `<label class="pill"><input type="radio" name="pagamento" value="${p.id}" /><span>${p.nome}</span></label>`).join("");
  const trava = { abre: () => lenis?.stop(), fecha: () => lenis?.start() };
  iniciaComum(trava);
  queijos();
  iniciaPedido({ ...trava, cardapio: () => { vai("#cardapio"); $("#cardapioT").focus({ preventScroll: true }); } });
  const cardapio = iniciaCardapio({ foto, calmo, rolaPara: (y) => (lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y)) });
  if (!calmo) {
    lenis = new Lenis({ lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }
  // âncoras: rolagem suave, foco na seção e o "voltar" do navegador funcionando
  const ir = (h, foca) => {
    const id = h.slice(1), aba = cardapio.ehAba(id);
    if (aba) cardapio.mostra(id);
    const alvo = !id || id === "top" ? null : aba ? $("#barra") : $(h);
    lenis?.start();
    if (aba) { const y = $("#buscaL").getBoundingClientRect().top + scrollY - $("#nav").offsetHeight - $("#barra").offsetHeight - 14; vai(y); } else vai(alvo ? h : 0);
    if (foca && alvo) { const s = $("h2", $(h)) || $(h); s.tabIndex = -1; s.focus({ preventScroll: true }); }
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]:not([role="tab"])');
    if (!a) return;
    e.preventDefault();
    const h = a.getAttribute("href");
    if (h !== location.hash) history.pushState(null, "", h === "#top" ? location.pathname : h);
    ir(h, h !== "#top");
  });
  addEventListener("popstate", () => ir(location.hash || "#top", false));
  // quem volta de outra página cai no ponto onde estava
  addEventListener("pagehide", () => { try { sessionStorage.setItem("hesse:rolagem", scrollY); } catch {} });
  const voltou = performance.getEntriesByType("navigation")[0]?.type;
  const ponto = voltou === "back_forward" || voltou === "reload" ? Number(sessionStorage.getItem("hesse:rolagem")) || 0 : 0;
  await Promise.all([carrega(), document.fonts.load('800 40px "Sniglet"').catch(() => {})]);
  if (calmo) {
    medidas();
    gsap.set("#dish", { x: g.hero.x, y: g.hero.y, scale: g.hero.s * 0.8 });
    addEventListener("resize", () => { medidas(); gsap.set("#dish", { x: g.hero.x, y: g.hero.y, scale: g.hero.s * 0.8 }); });
  } else {
    palco();
    carregaFilme();
  }
  comparas();
  mapa();
  addEventListener("resize", queijos);
  gsap.ticker.add((t, dt) => {
    tomNav();
    if (scrollY !== visto) { visto = scrollY; vigia(); }
    if (calmo) return;
    notas(); brasas(Math.min(0.05, dt / 1000));
  });
  ScrollTrigger.refresh();
  document.body.classList.remove("is-loading");
  lenis?.start();
  const h = location.hash;
  if (ponto) { lenis?.resize(); lenis ? lenis.scrollTo(ponto, { immediate: true, force: true }) : scrollTo(0, ponto); } else if (h && $(h)) { cardapio.ehAba(h.slice(1)) ? ir(h) : $(h).scrollIntoView(); }
  if (calmo || ponto || h) return $("#loader").remove();
  gsap.timeline()
    .to("#loader", { autoAlpha: 0, duration: 0.4 })
    .from("#ballWrap", { y: -innerHeight, duration: 0.6, ease: "power2.in" }, 0.1)
    .fromTo("#ball", { scaleY: 0.8, scaleX: 1.1, transformOrigin: "50% 100%" }, { scaleY: 1, scaleX: 1, duration: 0.9, ease: "elastic.out(1,.4)" }, 0.7)
    // as letras sentem o baque da massa
    .fromTo("#heroT span", { y: 0 }, { y: -16, duration: 0.12, yoyo: true, repeat: 1, stagger: { each: 0.05, from: "end" }, ease: "power1.out" }, 0.7);
}
inicia();
