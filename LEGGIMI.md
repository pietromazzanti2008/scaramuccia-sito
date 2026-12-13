# Sito La Scaramuccia

Sito in HTML, CSS e JavaScript semplici: niente da installare, niente da compilare.
Per vederlo basta aprire `index.html` nel browser (o, meglio, con l'estensione **Live Server** di VS Code).

## Struttura

```
scaramuccia-sito/
├── index.html        ← la pagina (testi, menu, orari)
├── css/style.css     ← grafica e colori
├── js/main.js        ← slideshow e piccoli dettagli
└── img/
    ├── slideshow/    ← foto che scorrono in alto
    └── menu/         ← foto dei piatti
```

## Dove mettere le foto

**Slideshow in alto** (ristorante, sala, piatti) → cartella `img/slideshow/`
Chiamale `01.jpg`, `02.jpg`, `03.jpg`, `04.jpg`, `05.jpg`, `06.jpg`.
Meglio foto orizzontali, larghe circa 1920 px. Se ne metti meno di 6 non succede niente, salta quelle che mancano.
Per metterne di più, in `index.html` copia una riga `<img src="img/slideshow/06.jpg" ...>` e cambia il numero.

**Foto dei piatti** → cartella `img/menu/`, con questi nomi esatti.
Non servono tutte: se una foto manca, il piatto si vede lo stesso senza foto.
Vini e bevande non hanno foto. Vanno bene foto quadrate o quasi, larghe circa 400 px.

| File | Sezione | Piatto |
|---|---|---|
| `tortino-patate.jpg` | Antipasti | Tortino di patate con spuma di mortadella |
| `flan-zucchine.jpg` | Antipasti | Flan di zucchine con fonduta di gorgonzola |
| `tris-crostini.jpg` | Antipasti | Tris di crostini di pane |
| `crudo-parmigiano.jpg` | Antipasti | Crudo di Parma 24 mesi e Parmigiano Reggiano 30 mesi |
| `cappelletti-brodo.jpg` | Cappelletti | Cappelletti in brodo di cappone |
| `cappelletti-brodo-lambrusco.jpg` | Cappelletti | Cappelletti in brodo di cappone con Lambrusco |
| `cappelletti-panna.jpg` | Cappelletti | Cappelletti alla panna |
| `cappelletti-crema-parmigiano.jpg` | Cappelletti | Cappelletti in crema di Parmigiano |
| `cappelletti-verdi.jpg` | Cappelletti | Cappelletti verdi |
| `tortelloni-burro-salvia.jpg` | Tortelloni | Tortelloni di ricotta e spinaci al burro e salvia |
| `tortelloni-soffritto.jpg` | Tortelloni | Tortelloni di ricotta e spinaci al soffritto reggiano |
| `tortelloni-ragu-carne.jpg` | Tortelloni | Tortelloni di ricotta e spinaci al ragù di carne |
| `tortelloni-ragu-salsiccia.jpg` | Tortelloni | Tortelloni di ricotta e spinaci al ragù di salsiccia |
| `tortelloni-zucca-soffritto.jpg` | Tortelloni | Tortelloni di zucca al soffritto reggiano |
| `tortelloni-zucca-ragu-carne.jpg` | Tortelloni | Tortelloni di zucca al ragù di carne |
| `tortelloni-zucca-ragu-salsiccia.jpg` | Tortelloni | Tortelloni di zucca al ragù di salsiccia |
| `tortelloni-mortadella.jpg` | Tortelloni | Tortelloni di mortadella e ricotta |
| `tagliatelle-ragu-carne.jpg` | La nostra pasta | Tagliatelle al ragù di carne |
| `tagliatelle-ragu-bianco.jpg` | La nostra pasta | Tagliatelle al ragù bianco |
| `gnocchetti-ragu.jpg` | La nostra pasta | Gnocchetti al ragù di carne |
| `gnocchetti-gorgonzola.jpg` | La nostra pasta | Gnocchetti gorgonzola e noci |
| `vellutata.jpg` | Vellutata | Vellutata con prodotti di stagione |
| `tartare-fassona.jpg` | Secondi | Tartare di fassona piemontese con salse |
| `tagliata-bovino.jpg` | Secondi | Tagliata di bovino servita con sale nero |
| `guancialino.jpg` | Secondi | Guancialino di maiale arrosto con cipolline borettane |
| `carpaccio-bue.jpg` | Secondi | Carpaccio di bue affumicato |
| `polpette.jpg` | Secondi | Polpette fritte su salsa di pomodori secchi |
| `blackburger.jpg` | Secondi | Blackburger con tartare di fassona |
| `whiteburger.jpg` | Secondi | Whiteburger di cotechino |
| `cotechino.jpg` | Secondi | Cotechino in salsa verde |
| `tagliata-pollo.jpg` | Secondi | Tagliata di pollo su letto d'insalata |
| `contorno-scaramuccia.jpg` | Contorni | La Scaramuccia |
| `carpaccio-zucchine.jpg` | Contorni | Carpaccio di zucchine all'olio con pinoli tostati |
| `verdure-grigliate.jpg` | Contorni | Verdure grigliate |
| `patate-fritte.jpg` | Contorni | Patate fritte con salse |
| `insalata-mista.jpg` | Contorni | Insalata mista |
| `cipolline.jpg` | Contorni | Cipolline borettane in agrodolce |
| `insalata-verde.jpg` | Contorni | Insalata verde |
| `dolci.jpg` | Dolci | Dolci della casa |

**Attenzione:** i nomi sono sensibili a maiuscole e estensione (`01.JPG` o `01.jpeg` non funzionano se nel codice c'è `01.jpg`).
Le foto del telefono sono pesanti: prima di metterle, riducile (per esempio con https://squoosh.app) a qualche centinaio di KB l'una, così il sito resta veloce.

## Dati da controllare

- Telefono: 331 945 2588
- Indirizzo: Via Canale 126, 42013 Veggia di Casalgrande (RE)
- Orari: tutti i giorni 11:00–14:30 e 17:00–23:00, martedì chiuso
- TheFork: https://www.thefork.it/ristorante/la-scaramuccia-r718377
- Menu e prezzi: forniti da Pietro (dicembre 2026)

Presi da italia.it e TheFork: vanno confermati con il ristorante.
