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

**Foto dei piatti** → cartella `img/menu/`, con questi nomi esatti:

| File               | Piatto                                       |
|--------------------|----------------------------------------------|
| `cappelletti.jpg`  | Cappelletti in brodo di cappone              |
| `tortelloni.jpg`   | Tortelloni di zucca al burro                 |
| `tagliatelle.jpg`  | Tagliatelle al ragù                          |
| `guanciale.jpg`    | Guanciale arrosto con cipolline borettane    |
| `tartare.jpg`      | Tartare di fassona                           |
| `crudo.jpg`        | Crudo di Parma e Parmigiano                  |

Se hai foto di altri piatti, cambia nome, descrizione e prezzo della scheda in `index.html` (sezione `PIATTI IN EVIDENZA`).
Foto larghe circa 1000 px vanno benissimo.

**Attenzione:** i nomi sono sensibili a maiuscole e estensione (`01.JPG` o `01.jpeg` non funzionano se nel codice c'è `01.jpg`).
Le foto del telefono sono pesanti: prima di metterle, riducile (per esempio con https://squoosh.app) a qualche centinaio di KB l'una, così il sito resta veloce.

## Dati da controllare

- Telefono: 331 945 2588
- Indirizzo: Via Canale 126, 42013 Veggia di Casalgrande (RE)
- Orari: tutti i giorni 11:00–14:30 e 17:00–23:00, martedì chiuso
- TheFork: https://www.thefork.it/ristorante/la-scaramuccia-r718377
- Menu e prezzi presi dalla pagina TheFork del ristorante

Presi da italia.it e TheFork: vanno confermati con il ristorante.
