import * as donationService from "./donationService.js";
import * as donationUi from "./donationUi.js";

const search = document.querySelector("#search");
const prioridade = document.querySelector("#status-selected");

export function render() {
  const data = donationService.get(search.value, prioridade.value);
  donationUi.appendItens(data);
}

search.addEventListener("input", render);
prioridade.addEventListener("change", render);