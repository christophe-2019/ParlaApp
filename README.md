# Parla – tutor AI di lingue (by OBTEC)

App per imparare **inglese, italiano e francese** con un tutor AI: conversazione scritta e a voce con correzioni, lezioni dal livello A1 al B2, flashcard, quiz e progressi.

## Pubblicarla su GitHub Pages

1. Su GitHub crea un nuovo repository, per esempio `Parla` (pubblico).
2. **Add file → Upload files** e carica tutti i file di questa cartella:
   `index.html`, `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`, `icon-maskable.png`, `apple-touch-icon.png`, `README.md`.
3. **Settings → Pages → Branch: `main`, cartella `/ (root)` → Save.**
4. Dopo 1–2 minuti l'app è online su `https://TUO-NOME-UTENTE.github.io/Parla/`.

## Attivare il tutor AI

1. Vai su console.anthropic.com, crea un account, aggiungi un credito e crea una chiave in **API Keys**.
2. Imposta un **limite di spesa mensile** nella console.
3. Nell'app apri **Opzioni**, incolla la chiave e tocca **Salva chiave**.

La chiave resta solo sul tuo dispositivo (va inserita su ogni telefono o PC).
**Non scrivere mai la chiave nei file del repository**: chiunque potrebbe vederla e usarla.

## Installarla

- **Android / PC (Chrome o Edge):** tocca **Installa app** in alto, oppure menu del browser → *Installa app*.
- **iPhone / iPad:** apri il sito in Safari → *Condividi* → *Aggiungi a schermata Home*.

## Aggiornare l'app

Carica il nuovo `index.html` e in `sw.js` cambia `parla-v1` in `parla-v2` (poi v3, ecc.), così telefoni e PC scaricano la nuova versione.

## Note

- Lezioni, quiz e progressi funzionano anche senza internet e senza chiave.
- Il microfono funziona meglio in Chrome; la voce del tutor usa le voci installate sul dispositivo.
- I progressi sono salvati sul dispositivo: se cancelli i dati del browser si perdono.
