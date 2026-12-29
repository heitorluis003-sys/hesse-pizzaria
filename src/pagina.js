import "./estilo.css";
import { $, MAPA, guarda, iniciaComum } from "./comum.js";

iniciaComum();

// calculadora do texto "Quantas pizzas pedir"
const conta = $("#conta");
if (conta) {
  const faz = () => {
    const n = (x) => Math.max(0, Math.min(200, Math.floor(Number(conta.elements[x].value) || 0)));
    const p = Math.ceil((n("a") * 3 + n("c") * 2) / 8);
    $("#contaR").textContent = `${p} ${p === 1 ? "pizza" : "pizzas"}`;
  };
  conta.addEventListener("input", faz);
  conta.addEventListener("submit", (e) => e.preventDefault());
  faz();
}

// privacidade
const mapa = $("#mudaMapa");
if (mapa) {
  const pinta = () => (mapa.textContent = guarda.le(MAPA) === "sim" ? "Não carregar mais o mapa" : "Permitir o mapa do Google");
  mapa.onclick = () => { guarda.poe(MAPA, guarda.le(MAPA) === "sim" ? "nao" : "sim"); pinta(); };
  pinta();
  $("#apagaTudo").onclick = () => { guarda.limpa(); pinta(); $("#apagaOk").hidden = false; };
}
