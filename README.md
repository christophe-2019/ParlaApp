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

## Novità
- **Conversazione in tempo reale (Gemini Live):** «Parla ora» e «Mani libere» aprono una telefonata vera con il tutor; puoi interromperlo. Se non è disponibile, l'app usa le mani libere classiche.
- **Labbra sincronizzate:** la bocca dell'avatar segue la voce.
- **Inglese tecnico:** categoria «Tecnico» e 3 scenari (guasto PLC, quadro elettrico, manutenzione).
- **Scrivi con me:** dall'italiano a email e messaggi in inglese, con frasi chiave.
- **Storie da ascoltare** con 3 domande.
- **Badge e sfida della settimana**, **immagine dei progressi** da condividere.

## Account e cloud (facoltativo, gratis)
1. Vai su console.firebase.google.com → **Aggiungi progetto** (Google Analytics non serve).
2. **Aggiungi app → Web** (icona `</>`), dai un nome e copia l'oggetto `firebaseConfig`.
3. Apri `firebase-config.js` su GitHub (matita per modificare) e sostituisci `null` con la configurazione: `window.PARLA_FIREBASE = { apiKey: "...", authDomain: "...", projectId: "...", appId: "..." };`
4. **Authentication → Inizia → Google → Attiva**. In **Impostazioni → Domini autorizzati** aggiungi `christophe-2019.github.io`.
5. **Firestore Database → Crea database** (modalità produzione), poi in **Regole** incolla:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAdmin() { return request.auth != null && request.auth.token.email == 'chrisfranck2014@gmail.com'; }
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
      allow read: if isAdmin();
    }
    // classifica settimanale: tutti gli utenti con account leggono, ognuno scrive solo la sua riga
    match /board/{id} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && id.matches('.*_' + request.auth.uid);
    }
  }
}
```
Con queste regole funzionano anche la **classifica settimanale** e il **Pannello OBTEC** (solo per l'email scritta in `isAdmin` e in `firebase-config.js` → `PARLA_ADMIN`).
6. Nell'app: **Opzioni → Account e cloud → Accedi con Google**. I progressi si salvano da soli e li ritrovi su ogni telefono.

## Pubblicarla su GitHub Pages
Carica tutti i file (`index.html`, `data.js`, `firebase-config.js`, `manifest.json`, `sw.js`, icone, README) e attiva **Settings → Pages → main / (root)**.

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
Carica i file nuovi e in `sw.js` aumenta la versione (ora `parla-v14`).

## Note
- L'app si apre dalla copia salvata sul telefono, quindi è istantanea e funziona anche offline.
- I progressi si salvano da soli sul dispositivo; per cambiare telefono usa **Opzioni → Salva backup / Carica backup**.

## Strumenti (Home → Strumenti)
Corso a livelli A1-B2 con certificato · Diario vocale · Traduttore in conversazione · Simulazioni di lavoro · Dizionario di officina in 5 lingue · Dettato · Video e canzoni da YouTube (con chiave Gemini) · Verbi irregolari · Flashcard con immagini (Gemini) · Modelli di email tecniche · Classifica (Firebase) · Giochi per bambini (Profilo → Modalità bambini).

**Notifiche:** Profilo → Promemoria → *Attiva le notifiche*. Funzionano meglio con l'app installata su Android (Chrome). Il promemoria nel calendario (.ics) resta il metodo più sicuro.
**Scorciatoie:** tieni premuta l'icona dell'app installata: *5 minuti ora, Parla con il tutor, Traduttore, Diario vocale*.

## Pubblicare Parla sul Google Play Store
Parla è una PWA: si pubblica come app Android "TWA" senza riscrivere niente.
1. Crea un account sviluppatore su **play.google.com/console** (25 dollari, una volta sola).
2. Vai su **pwabuilder.com**, incolla `https://christophe-2019.github.io/ParlaApp/` e premi *Package for stores → Android*. Package ID per esempio `it.obtec.parla`. Scarica lo zip: contiene il file `.aab` da caricare e `assetlinks.json`.
3. **Conserva la chiave di firma** (signing key e password) che PWABuilder ti dà: serve per tutti gli aggiornamenti.
4. Il file `assetlinks.json` deve stare in `https://christophe-2019.github.io/.well-known/assetlinks.json`, cioè alla radice del dominio. Con GitHub Pages serve un secondo repository chiamato **`christophe-2019.github.io`** con dentro la cartella `.well-known` e quel file (e un file vuoto `.nojekyll`). Senza questo passo l'app funziona ma mostra la barra dell'indirizzo in alto.
5. Nella Play Console: crea l'app, carica il `.aab`, compila scheda, privacy policy (puoi pubblicarla come pagina nel repo), classificazione dei contenuti, e invia in revisione.
6. Gli aggiornamenti dell'app web arrivano da soli anche nell'app del Play Store: ricostruisci il pacchetto solo se cambi nome, icona o Package ID.
