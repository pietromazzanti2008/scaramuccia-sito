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

// ---- Menu: i pulsanti mostrano una sezione alla volta ----
const tabs = Array.from(document.querySelectorAll(".menu-tabs [role=tab]"));

function apriSezione(tab) {
  tabs.forEach((t) => {
    const attivo = t === tab;
    t.setAttribute("aria-selected", attivo);
    t.tabIndex = attivo ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).hidden = !attivo;
  });
}

tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => apriSezione(tab));
  // frecce della tastiera per passare da una sezione all'altra
  tab.addEventListener("keydown", (ev) => {
    const passo = ev.key === "ArrowRight" ? 1 : ev.key === "ArrowLeft" ? -1 : 0;
    if (!passo) return;
    const prossimo = tabs[(i + passo + tabs.length) % tabs.length];
    apriSezione(prossimo);
    prossimo.focus();
  });
});
if (tabs.length) apriSezione(tabs[0]);

// ---- Foto dei piatti mancanti: il piatto resta, la foto sparisce ----
document.querySelectorAll(".menu-item img").forEach((img) => {
  const togli = () => img.remove();
  if (img.complete && img.naturalWidth === 0) togli();
  else img.addEventListener("error", togli);
});

// ---- Evidenzia il giorno di oggi negli orari ----
const righe = document.querySelectorAll(".hours tr");
// getDay(): 0 = domenica, 1 = lunedì ... la tabella parte da lunedì
const oggi = (new Date().getDay() + 6) % 7;
if (righe[oggi]) righe[oggi].classList.add("is-today");

// ---- Anno nel footer ----
document.getElementById("year").textContent = new Date().getFullYear();
