# Parla – inglese per italiani (by OBTEC)

App come Praktika, pensata per italiani adulti che lavorano: prima lingua **inglese**, poi anche italiano, francese, spagnolo e tedesco.

## Le 5 schermate
1. **Home** – «Ciao, oggi facciamo 10 minuti?», bottone **PARLA ORA**, serie di giorni 🔥, minuti di oggi, lezione del giorno (5 frasi), ripasso, piano di 30 giorni, report settimanale.
2. **Parla** – tutor AI con avatar (uomo/donna, nome a scelta, accento americano o britannico). Parli a voce, risponde a voce. Correzione dolce in italiano («Ottimo! In inglese si dice… Ripeti con me»), «Non ho capito, dimmelo in italiano», **mani libere**.
3. **Scenari** – 15 conversazioni guidate (lavoro, cantiere/officina, vita quotidiana): 5 frasi obiettivo, voto finale, frasi salvate nel ripasso.
4. **Parole** – frasi intere per categoria (Lavoro, Casa, Medico, Viaggio, Scuola), le tue frasi, ripasso intelligente, mini-giochi (ascolta e scegli, scegli la frase giusta, ascolta e ripeti), **errori da evitare** con mini-test, grammatica, frasi su misura con l'AI.
5. **Progressi** – livello, frasi imparate e dette, settimana, calendario con i giorni in verde, storico dei voti.

All'inizio: nome, obiettivo, minuti al giorno e test di 5 domande → piano personale.
Pronuncia: voto da 1 a 100, parole giuste in verde e da sistemare in rosso, «Ascolta» normale e lento.

## Pubblicarla su GitHub Pages
Carica tutti i file (`index.html`, `data.js`, `manifest.json`, `sw.js`, icone, README) e attiva **Settings → Pages → main / (root)**.

## Funzioni con Gemini (consigliate)
- **Voce naturale:** il tutor parla con una voce umana (Gemini TTS); 3 voci da donna e 3 da uomo in *Cambia tutor*.
- **Pronuncia ascoltata dall'AI:** registra la tua voce e ti dice quali parole e suoni sistemare.
- **Fotografa e capisci:** foto di manuali, etichette, mail → traduzione, spiegazione e frasi da salvare.

Si attivano in *Opzioni → Voce* e usano la chiave Gemini, anche se per la chat scegli un altro servizio. Senza chiave Gemini l'app usa la voce e il microfono del telefono.

## Attivare il tutor AI
In **Opzioni** (ingranaggio in alto) scegli il servizio e incolla la chiave:
- **Google Gemini:** aistudio.google.com → Get API key (c'è un uso gratuito con limiti).
- **Anthropic (Claude):** platform.claude.com → Settings → API keys (serve un credito).
- **Meta AI (Llama):** llama.developer.meta.com → API keys (può servire la lista d'attesa).

La chiave resta solo sul dispositivo. **Non scriverla mai nei file del repository.**
Senza chiave funzionano: lezione del giorno, ripasso, mini-giochi, pronuncia, errori da evitare.

## Installarla
Android/PC: menu del browser → *Installa app*. iPhone: Safari → *Condividi* → *Aggiungi a schermata Home*.

## Aggiornare l'app
Carica i file nuovi e in `sw.js` aumenta la versione (ora `parla-v6`).

## Note
- L'app si apre dalla copia salvata sul telefono, quindi è istantanea e funziona anche offline.
- I progressi si salvano da soli sul dispositivo; per cambiare telefono usa **Opzioni → Salva backup / Carica backup**.
