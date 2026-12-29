// O que toda página usa: horário, menu do celular e escolha do mapa.
import { situacao } from "./dados.js";
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const MAPA = "hesse:mapa";
export const AVISO = "hesse:aviso";
export const guarda = { le: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, poe: (k, v) => { try { localStorage.setItem(k, v); } catch {} }, limpa: () => { try { Object.keys(localStorage).filter((k) => k.startsWith("hesse:")).forEach((k) => localStorage.removeItem(k)); sessionStorage.clear(); } catch {} } };

export function iniciaComum({ abre, fecha } = {}) {
  const status = () => {
    const s = situacao();
    $("#status").classList.toggle("is-open", s.aberto);
    $("#status span").textContent = s.texto;
  };
  status();
  setInterval(status, 30000);
  $$("#year").forEach((y) => (y.textContent = new Date().getFullYear()));
  const g = $("#gaveta");
  $("#menuAbre").onclick = () => { g.showModal(); abre?.(); };
  $("#menuFecha").onclick = () => g.close();
  g.addEventListener("close", () => fecha?.());
  g.addEventListener("click", (e) => e.target.closest("a") && g.close(), true);
}
