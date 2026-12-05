# Come pubblicare quiz e materiale

Basta caricare i file nelle cartelle giuste dentro `contenuti/`: l'app legge da sola l'elenco dei file su GitHub
e li fa arrivare a chi la usa. Non serve modificare nessun elenco e non serve reinviare il link.

## Dove mettere i file

```
contenuti/
  quiz/
    Ginecologia/
      SSM_Ginecologia_400_v2.json
      Ostetricia/
        set_parto.csv
    Reumatologia/
      Artrite reumatoide.docx
    Farmacologia/
      Antibiotici.md
  materiale/
    Ginecologia/
      Preeclampsia in 5 minuti.md
      Tabella farmaci in gravidanza.pdf
      img/              ← immagini usate dentro i .md (non compaiono come materiale a sé)
    Reumatologia/
      Vasculiti/
        Schema vasculiti.png
```

- **La prima cartella è la materia** (Ginecologia, Reumatologia…). Le sottocartelle diventano sottocartelle nell'app.
- **Il nome del file diventa il titolo**: `Preeclampsia_in_5_minuti.md` → "Preeclampsia in 5 minuti". Nei quiz JSON, se c'è `"title"`, vince quello.
- Puoi caricare quanti file vuoi, anche più file nella stessa materia.

## Formati

- **Quiz**: `.json` (consigliato, come `SSM_Ginecologia_400_v2.json`), `.csv`, `.docx`, `.md`, `.txt`: gli stessi formati che l'app accetta in "Importa".
- **Materiale**: `.md` (riassunti con titoli, grassetto, tabelle, immagini), `.pdf`, immagini (`.png` `.jpg` `.svg` `.webp`), `.html`.

## Aggiornare, correggere, togliere

- **Correggere un file**: carica la versione nuova con lo stesso nome nella stessa cartella. L'app se ne accorge da sola;
  le domande sono riconosciute dal loro `id` (es. `GIN-001`), quindi progressi, streak e commenti restano.
- **Aggiungere domande** a un file: aggiungile con id nuovi. Non cambiare gli id di quelle già pubblicate.
- **Togliere un file**: cancellalo da GitHub e sparisce anche dall'app (con i progressi di quelle domande).
- **Rinominare o spostare un file**:
  - materiale: sempre senza problemi;
  - quiz in JSON con l'`id` su ogni domanda (come `SSM_Ginecologia_400_v2.json`): senza problemi, i progressi restano;
  - quiz in CSV, Word, Markdown o testo (domande senza `id`): per l'app diventa un file nuovo e i progressi su quelle domande ripartono da zero. Meglio sceglierne bene il nome prima di pubblicarlo.
- Gli `id` delle domande devono essere diversi tra un file e l'altro (es. `GIN-001`, `REU-001`…).
- Evita i caratteri `#` e `?` nei nomi dei file.

Dopo il caricamento GitHub impiega 1-2 minuti a pubblicare: l'app aspetta che il file nuovo sia online e riprova da sola.

## catalogo.json (facoltativo)

Serve solo per cose che non sono file, come i link a video, o per dare una descrizione a un file:

```json
{
  "quiz": [],
  "materiale": [
    { "titolo": "Video lezione ECG", "materia": "Cardiologia", "url": "https://..." },
    { "file": "materiale/Ginecologia/Preeclampsia in 5 minuti.md", "descrizione": "Criteri, gravità, terapia" }
  ]
}
```

## Aggiornare l'app

Carica il nuovo `index.html`: chi ha l'app aperta vede l'avviso "È arrivata una nuova versione dell'app" con il tasto Aggiorna,
chi la apre dopo trova già la versione nuova.

## Markdown per il materiale

`# Titolo`, `**grassetto**`, `*corsivo*`, `==evidenziato==`, elenchi con `-` o `1.`, tabelle con `|`,
citazioni con `>`, immagini `![descrizione](img/schema.png)` (percorso relativo al file .md).
