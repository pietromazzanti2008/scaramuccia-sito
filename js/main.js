// =========================================================
// La Scaramuccia · script del sito
// =========================================================

// ---- Slideshow nella parte alta ----
// Ogni quanti millisecondi cambia foto (5000 = 5 secondi)
const INTERVALLO_SLIDE = 5000;

const slides = Array.from(document.querySelectorAll(".hero__slides img"));
let attuale = 0;

// Una foto è "buona" se è stata caricata davvero (se non l'hai ancora messa, viene saltata)
const fotoBuona = (img) => img.complete && img.naturalWidth > 0;

function mostra(indice) {
  slides.forEach((img, i) => img.classList.toggle("is-active", i === indice));
  attuale = indice;
}

function prossima() {
  for (let passo = 1; passo <= slides.length; passo++) {
    const i = (attuale + passo) % slides.length;
    if (fotoBuona(slides[i])) { mostra(i); return; }
  }
}

// Se la prima foto manca, passa subito alla prima disponibile
window.addEventListener("load", () => {
  if (slides.length && !fotoBuona(slides[attuale])) prossima();
});

setInterval(prossima, INTERVALLO_SLIDE);

// ---- Foto dei piatti mancanti: lasciamo lo sfondo color crema ----
document.querySelectorAll(".dish__photo img").forEach((img) => {
  const nascondi = () => { img.style.visibility = "hidden"; };
  if (img.complete && img.naturalWidth === 0) nascondi();
  else img.addEventListener("error", nascondi);
});

// ---- Evidenzia il giorno di oggi negli orari ----
const righe = document.querySelectorAll(".hours tr");
// getDay(): 0 = domenica, 1 = lunedì ... la tabella parte da lunedì
const oggi = (new Date().getDay() + 6) % 7;
if (righe[oggi]) righe[oggi].classList.add("is-today");

// ---- Anno nel footer ----
document.getElementById("year").textContent = new Date().getFullYear();
