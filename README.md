# Parla – tutor AI di lingue (by OBTEC)

App per imparare **inglese, italiano e francese** con un tutor AI: conversazione scritta e a voce con correzioni, lezioni dal livello A1 al B2, flashcard, quiz e progressi.

## Pubblicarla su GitHub Pages

1. Su GitHub crea un nuovo repository, per esempio `Parla` (pubblico).
2. **Add file → Upload files** e carica tutti i file di questa cartella:
   `index.html`, `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`, `icon-maskable.png`, `apple-touch-icon.png`, `README.md`.
3. **Settings → Pages → Branch: `main`, cartella `/ (root)` → Save.**
4. Dopo 1–2 minuti l'app è online su `https://TUO-NOME-UTENTE.github.io/Parla/`.

## Attivare il tutor AI

Nell'app apri **Opzioni** e scegli il **Servizio AI**:

- **Anthropic (Claude):** crea la chiave su platform.claude.com → Settings → API keys (serve un credito in Billing). Imposta un limite di spesa mensile.
- **Google Gemini:** crea la chiave su aistudio.google.com → Get API key (c'è un uso gratuito con limiti).
- **Meta AI (Llama):** crea la chiave su llama.developer.meta.com → API keys (Meta può chiedere di iscriversi prima a una lista d'attesa).

Poi incolla la chiave e tocca **Salva chiave**. Ogni servizio ha la sua chiave, salvata a parte.

La chiave resta solo sul tuo dispositivo (va inserita su ogni telefono o PC).
**Non scrivere mai la chiave nei file del repository**: chiunque potrebbe vederla e usarla.

## Installarla

- **Android / PC (Chrome o Edge):** tocca **Installa app** in alto, oppure menu del browser → *Installa app*.
- **iPhone / iPad:** apri il sito in Safari → *Condividi* → *Aggiungi a schermata Home*.

## Aggiornare l'app

Carica il nuovo `index.html` e in `sw.js` aumenta il numero di versione (ora è `parla-v3`: poi v3, v4…), così telefoni e PC scaricano la nuova versione.

## Note

- Lezioni, quiz e progressi funzionano anche senza internet e senza chiave.
- Il microfono funziona meglio in Chrome; la voce del tutor usa le voci installate sul dispositivo.
- I progressi sono salvati sul dispositivo: se cancelli i dati del browser si perdono.
