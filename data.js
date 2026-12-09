// Parla by OBTEC - contenuti: lingue, tutor, lezioni, frasi di pronuncia, grammatica, giochi di ruolo
window.PARLA_DATA = {
LANGS: {
  en: {label: 'EN', lang: 'Inglese', sr: 'en-US', acc: '#ff6b4a'},
  it: {label: 'IT', lang: 'Italiano', sr: 'it-IT', acc: '#20a464'},
  fr: {label: 'FR', lang: 'Francese', sr: 'fr-FR', acc: '#4a6dff'},
  es: {label: 'ES', lang: 'Spagnolo', sr: 'es-ES', acc: '#e39b00'},
  de: {label: 'DE', lang: 'Tedesco', sr: 'de-DE', acc: '#c8323c'}
},
TUTORS: {
  en: [{name: 'Emma', m: false, hair: '#3a2418', style: 'amichevole e paziente, ama parlare di vita quotidiana', desc: 'Amichevole · vita quotidiana', hello: "Hi! I'm Emma. What would you like to talk about today?"},
       {name: 'James', m: true, hair: '#2b2b2b', style: 'formale e professionale, esperto di lavoro, tecnica e officina', desc: 'Formale · lavoro', hello: "Good morning, I'm James. Shall we practise some professional English today?"}],
  it: [{name: 'Giulia', m: false, hair: '#1c1410', style: 'amichevole e paziente, ama parlare di vita quotidiana', desc: 'Amichevole · vita quotidiana', hello: 'Ciao! Sono Giulia. Di cosa vuoi parlare oggi?'},
       {name: 'Marco', m: true, hair: '#3b2a1e', style: 'formale e professionale, esperto di lavoro, tecnica e officina', desc: 'Formale · lavoro', hello: "Buongiorno, sono Marco. Vuoi esercitarti con l'italiano del lavoro?"}],
  fr: [{name: 'Léa', m: false, hair: '#9a5a2a', style: 'amichevole e paziente, ama parlare di vita quotidiana', desc: 'Amichevole · vita quotidiana', hello: "Salut ! Moi, c'est Léa. De quoi veux-tu parler aujourd'hui ?"},
       {name: 'Hugo', m: true, hair: '#4a3020', style: 'formale e professionale, esperto di lavoro, tecnica e officina', desc: 'Formale · lavoro', hello: "Bonjour, je suis Hugo. On s'entraîne au français professionnel ?"}],
  es: [{name: 'Sofía', m: false, hair: '#22160f', style: 'amichevole e paziente, ama parlare di vita quotidiana', desc: 'Amichevole · vita quotidiana', hello: '¡Hola! Soy Sofía. ¿De qué quieres hablar hoy?'},
       {name: 'Diego', m: true, hair: '#1d1d1d', style: 'formale e professionale, esperto di lavoro, tecnica e officina', desc: 'Formale · lavoro', hello: 'Buenos días, soy Diego. ¿Practicamos español para el trabajo?'}],
  de: [{name: 'Anna', m: false, hair: '#b8862f', style: 'amichevole e paziente, ama parlare di vita quotidiana', desc: 'Amichevole · vita quotidiana', hello: 'Hallo! Ich bin Anna. Worüber möchtest du heute sprechen?'},
       {name: 'Lukas', m: true, hair: '#5a3c22', style: 'formale e professionale, esperto di lavoro, tecnica e officina', desc: 'Formale · lavoro', hello: 'Guten Tag, ich bin Lukas. Wollen wir Deutsch für die Arbeit üben?'}]
},
// parola|traduzione;parola|traduzione...
W: {
 en: {A2: {'Saluti': "Hello|Ciao;Good morning|Buongiorno;How are you?|Come stai?;Nice to meet you|Piacere di conoscerti;See you later|A dopo;Thank you|Grazie",
           'Cibo': "bread|pane;water|acqua;cheese|formaggio;apple|mela;the bill|il conto;breakfast|colazione",
           'Lavoro': "workshop|officina;tool|attrezzo;wire|filo;screw|vite;shift|turno;deadline|scadenza",
           'Viaggi': "train station|stazione;ticket|biglietto;luggage|bagagli;on the left|a sinistra;on the right|a destra;airport|aeroporto"},
      B1: {'Guasti e sicurezza': "to fix a fault|riparare un guasto;to meet a deadline|rispettare una scadenza;spare parts|pezzi di ricambio;to wire up|cablare;safety gloves|guanti di sicurezza;to report a problem|segnalare un problema",
           'Vita quotidiana': "to look forward to|non vedere l'ora di;to get used to|abituarsi a;to run out of|rimanere senza;appointment|appuntamento;to book|prenotare;to be worth it|valerne la pena"},
      B2: {'Carriera': "to take on responsibility|assumersi responsabilità;to troubleshoot|individuare e risolvere un guasto;workload|carico di lavoro;to fall behind schedule|essere in ritardo sul programma;to come up with a solution|trovare una soluzione;reliable|affidabile",
           'Opinioni': "in my view|secondo me;on the other hand|d'altra parte;to point out|far notare;nevertheless|tuttavia;to be in favour of|essere a favore di;it depends on|dipende da"}},
 fr: {A2: {'Saluti': "Bonjour|Buongiorno;Salut|Ciao;Comment ça va ?|Come va?;Enchanté|Piacere;À bientôt|A presto;Merci|Grazie",
           'Cibo': "le pain|il pane;l'eau|l'acqua;le fromage|il formaggio;la pomme|la mela;l'addition|il conto;le petit-déjeuner|la colazione",
           'Lavoro': "l'atelier|l'officina;l'outil|l'attrezzo;le fil|il filo;la vis|la vite;l'équipe de nuit|il turno di notte;la date limite|la scadenza",
           'Viaggi': "la gare|la stazione;le billet|il biglietto;les bagages|i bagagli;à gauche|a sinistra;à droite|a destra;l'aéroport|l'aeroporto"},
      B1: {'Guasti e sicurezza': "réparer une panne|riparare un guasto;respecter un délai|rispettare una scadenza;les pièces de rechange|i pezzi di ricambio;câbler|cablare;les gants de sécurité|i guanti di sicurezza;signaler un problème|segnalare un problema",
           'Vita quotidiana': "avoir hâte de|non vedere l'ora di;s'habituer à|abituarsi a;manquer de|essere a corto di;prendre rendez-vous|prendere un appuntamento;réserver|prenotare;ça vaut la peine|ne vale la pena"},
      B2: {'Carriera': "prendre des responsabilités|assumersi responsabilità;dépanner|riparare un guasto;la charge de travail|il carico di lavoro;être en retard sur le planning|essere in ritardo sul programma;trouver une solution|trovare una soluzione;fiable|affidabile",
           'Opinioni': "à mon avis|secondo me;en revanche|invece;souligner|sottolineare;néanmoins|tuttavia;être favorable à|essere a favore di;cela dépend de|dipende da"}},
 it: {A2: {'Saluti': "Ciao|Hi · Salut;Buongiorno|Good morning · Bonjour;Come stai?|How are you? · Comment ça va ?;Piacere|Nice to meet you · Enchanté;A dopo|See you later · À plus tard;Grazie|Thank you · Merci",
           'Cibo': "il pane|bread · le pain;l'acqua|water · l'eau;il formaggio|cheese · le fromage;la mela|apple · la pomme;il conto|the bill · l'addition;la colazione|breakfast · le petit-déjeuner",
           'Lavoro': "l'officina|workshop · l'atelier;l'attrezzo|tool · l'outil;il filo|wire · le fil;la vite|screw · la vis;il turno|shift · le poste;la scadenza|deadline · la date limite",
           'Viaggi': "la stazione|station · la gare;il biglietto|ticket · le billet;i bagagli|luggage · les bagages;a sinistra|on the left · à gauche;a destra|on the right · à droite;l'aeroporto|airport · l'aéroport"},
      B1: {'Guasti e sicurezza': "riparare un guasto|to fix a fault · réparer une panne;rispettare una scadenza|to meet a deadline · respecter un délai;i pezzi di ricambio|spare parts · les pièces de rechange;cablare|to wire up · câbler;i guanti di sicurezza|safety gloves · les gants de sécurité;segnalare un problema|to report a problem · signaler un problème",
           'Vita quotidiana': "non vedere l'ora di|to look forward to · avoir hâte de;abituarsi a|to get used to · s'habituer à;prenotare|to book · réserver;l'appuntamento|appointment · le rendez-vous;valerne la pena|to be worth it · valoir la peine;essere a corto di|to run out of · manquer de"},
      B2: {'Carriera': "assumersi responsabilità|to take on responsibility · prendre des responsabilités;il carico di lavoro|workload · la charge de travail;essere in ritardo sul programma|to fall behind schedule · être en retard sur le planning;trovare una soluzione|to come up with a solution · trouver une solution;affidabile|reliable · fiable;individuare un guasto|to troubleshoot · localiser une panne",
           'Opinioni': "secondo me|in my view · à mon avis;d'altra parte|on the other hand · d'un autre côté;far notare|to point out · faire remarquer;tuttavia|nevertheless · néanmoins;essere a favore di|to be in favour of · être favorable à;dipende da|it depends on · cela dépend de"}},
 es: {A2: {'Saluti': "Hola|Ciao;Buenos días|Buongiorno;¿Cómo estás?|Come stai?;Mucho gusto|Piacere;Hasta luego|A dopo;Gracias|Grazie",
           'Cibo': "el pan|il pane;el agua|l'acqua;el queso|il formaggio;la manzana|la mela;la cuenta|il conto;el desayuno|la colazione",
           'Lavoro': "el taller|l'officina;la herramienta|l'attrezzo;el cable|il filo;el tornillo|la vite;el turno|il turno;el plazo|la scadenza",
           'Viaggi': "la estación|la stazione;el billete|il biglietto;el equipaje|i bagagli;a la izquierda|a sinistra;a la derecha|a destra;el aeropuerto|l'aeroporto"},
      B1: {'Guasti e sicurezza': "reparar una avería|riparare un guasto;cumplir un plazo|rispettare una scadenza;las piezas de repuesto|i pezzi di ricambio;cablear|cablare;los guantes de seguridad|i guanti di sicurezza;avisar de un problema|segnalare un problema",
           'Vita quotidiana': "tener ganas de|non vedere l'ora di;acostumbrarse a|abituarsi a;quedarse sin|rimanere senza;la cita|l'appuntamento;reservar|prenotare;valer la pena|valerne la pena"},
      B2: {'Carriera': "asumir responsabilidades|assumersi responsabilità;la carga de trabajo|il carico di lavoro;ir con retraso|essere in ritardo;encontrar una solución|trovare una soluzione;fiable|affidabile;localizar una avería|individuare un guasto",
           'Opinioni': "en mi opinión|secondo me;por otro lado|d'altra parte;señalar|far notare;sin embargo|tuttavia;estar a favor de|essere a favore di;depende de|dipende da"}},
 de: {A2: {'Saluti': "Hallo|Ciao;Guten Morgen|Buongiorno;Wie geht's?|Come va?;Freut mich|Piacere;Bis später|A dopo;Danke|Grazie",
           'Cibo': "das Brot|il pane;das Wasser|l'acqua;der Käse|il formaggio;der Apfel|la mela;die Rechnung|il conto;das Frühstück|la colazione",
           'Lavoro': "die Werkstatt|l'officina;das Werkzeug|l'attrezzo;das Kabel|il filo;die Schraube|la vite;die Schicht|il turno;die Frist|la scadenza",
           'Viaggi': "der Bahnhof|la stazione;die Fahrkarte|il biglietto;das Gepäck|i bagagli;links|a sinistra;rechts|a destra;der Flughafen|l'aeroporto"},
      B1: {'Guasti e sicurezza': "eine Störung beheben|riparare un guasto;eine Frist einhalten|rispettare una scadenza;die Ersatzteile|i pezzi di ricambio;verkabeln|cablare;die Schutzhandschuhe|i guanti di sicurezza;ein Problem melden|segnalare un problema",
           'Vita quotidiana': "sich freuen auf|non vedere l'ora di;sich gewöhnen an|abituarsi a;der Termin|l'appuntamento;reservieren|prenotare;sich lohnen|valerne la pena;ausgehen|finire (le scorte)"},
      B2: {'Carriera': "Verantwortung übernehmen|assumersi responsabilità;die Arbeitsbelastung|il carico di lavoro;im Verzug sein|essere in ritardo;eine Lösung finden|trovare una soluzione;zuverlässig|affidabile;einen Fehler suchen|cercare un guasto",
           'Opinioni': "meiner Meinung nach|secondo me;andererseits|d'altra parte;hinweisen auf|far notare;trotzdem|tuttavia;dafür sein|essere a favore;es hängt davon ab|dipende"}}
},
PRON: {
 en: ['Nice to meet you.', 'Could you help me with this machine?', 'I usually start work at seven.', 'The cable needs to be replaced.', "I've been learning English for a year.", 'If I had more time, I would travel more.'],
 it: ['Piacere di conoscerti.', 'Mi puoi aiutare con questa macchina?', 'Di solito comincio a lavorare alle sette.', 'Bisogna sostituire il cavo.', "Studio l'italiano da un anno.", 'Se avessi più tempo, viaggerei di più.'],
 fr: ['Enchanté de faire ta connaissance.', "Tu peux m'aider avec cette machine ?", "D'habitude, je commence à sept heures.", 'Il faut remplacer le câble.', "J'apprends le français depuis un an.", "Si j'avais plus de temps, je voyagerais plus."],
 es: ['Encantado de conocerte.', '¿Me puedes ayudar con esta máquina?', 'Normalmente empiezo a trabajar a las siete.', 'Hay que cambiar el cable.', 'Estudio español desde hace un año.', 'Si tuviera más tiempo, viajaría más.'],
 de: ['Freut mich, dich kennenzulernen.', 'Kannst du mir mit dieser Maschine helfen?', 'Normalerweise fange ich um sieben an.', 'Das Kabel muss ersetzt werden.', 'Ich lerne seit einem Jahr Deutsch.', 'Wenn ich mehr Zeit hätte, würde ich mehr reisen.']
},
GRAM: {
 en: ['Present simple e present continuous', 'Past simple', 'Present perfect', 'Futuro: will e going to', 'Periodo ipotetico (if)', 'Forma passiva'],
 it: ['Articoli determinativi e indeterminativi', 'Passato prossimo', 'Imperfetto', 'Pronomi diretti e indiretti', 'Congiuntivo presente', 'Periodo ipotetico'],
 fr: ['Articoli e partitivi', 'Passé composé', 'Imparfait', 'Pronomi COD, COI, y ed en', 'Subjonctif présent', 'Frase ipotetica con si'],
 es: ['Ser ed estar', 'Pretérito indefinido', 'Pretérito imperfecto', 'Por e para', 'Subjuntivo presente', 'Frase condizionale con si'],
 de: ['Casi: nominativo, accusativo, dativo', 'Perfekt', 'Verbi separabili', "Ordine delle parole nella frase", 'Präteritum', 'Konjunktiv II']
},
// ---------- INGLESE PER ITALIANI ----------
// Frasi intere per categoria: inglese|italiano
PHR: {
 'Lavoro': "Pass me the ladder, please.|Passami la scala, per favore.;The machine is not working.|La macchina non funziona.;I've finished the job.|Ho finito il lavoro.;I need more time.|Mi serve più tempo.;Can you check this for me?|Puoi controllarmi questo?;Where do I sign?|Dove devo firmare?;We're running out of screws.|Stiamo finendo le viti.;The meeting is at nine.|La riunione è alle nove.",
 'Tecnico': "Turn off the main switch.|Spegni l'interruttore generale.;The fuse has blown.|Il fusibile è saltato.;Check the sensor.|Controlla il sensore.;The contactor is not closing.|Il contattore non chiude.;Upload the program to the PLC.|Carica il programma nel PLC.;The input is not active.|L'ingresso non è attivo.;The cable is damaged.|Il cavo è danneggiato.;We need to update the wiring diagram.|Dobbiamo aggiornare lo schema elettrico.;The emergency stop is pressed.|Il pulsante di emergenza è premuto.;Measure the current.|Misura la corrente.",
 'Casa': "Can you open the window?|Puoi aprire la finestra?;Dinner is ready.|La cena è pronta.;I'm going to bed.|Vado a letto.;The heating is broken.|Il riscaldamento è rotto.;Turn off the light, please.|Spegni la luce, per favore.;We need to buy bread.|Dobbiamo comprare il pane.;Who is at the door?|Chi c'è alla porta?;I'll do the washing up.|Lavo io i piatti.",
 'Medico': "I've got a fever.|Ho la febbre.;My back hurts.|Mi fa male la schiena.;I'm allergic to penicillin.|Sono allergico alla penicillina.;I need an appointment.|Mi serve un appuntamento.;I feel dizzy.|Mi gira la testa.;I cut my hand at work.|Mi sono tagliato la mano al lavoro.;Is it serious?|È grave?;Call an ambulance!|Chiama un'ambulanza!",
 'Viaggio': "Where is the train station?|Dov'è la stazione?;I'd like to book a room.|Vorrei prenotare una camera.;How long does it take?|Quanto ci vuole?;Is breakfast included?|La colazione è inclusa?;I've lost my passport.|Ho perso il passaporto.;Can you take a photo of us?|Ci fai una foto?;Turn left at the lights.|Gira a sinistra al semaforo.;What time is check-out?|A che ora è il check-out?",
 'Scuola': "My son is sick today.|Mio figlio oggi è malato.;What homework do they have?|Che compiti hanno?;When is the parents' meeting?|Quando è il colloquio con i genitori?;I'll pick him up at four.|Lo vengo a prendere alle quattro.;Does she need anything for the trip?|Le serve qualcosa per la gita?;He forgot his lunch box.|Ha dimenticato il portapranzo.;Can I sign the form tomorrow?|Posso firmare il modulo domani?;Thank you for your help.|Grazie per il vostro aiuto."
},
SCAT: [
 {id: 'lavoro', title: 'Al lavoro'},
 {id: 'cantiere', title: 'Cantiere e officina'},
 {id: 'tecnico', title: 'Tecnico: elettrico e PLC'},
 {id: 'vita', title: 'Vita quotidiana'}
],
// Scenari guidati: role = cosa fa il tutor; ph = 5 frasi obiettivo (inglese|italiano)
SCEN: [
 {id: 'permesso', cat: 'lavoro', voc: 'Lavoro', title: 'Chiedere un permesso al capo', role: 'Tu sei il capo reparto. Lo studente ti chiede un giorno di permesso: fai domande sul motivo e su come recupererà le ore.',
  ph: "Can I talk to you for a minute?|Posso parlarti un minuto?;I need a day off on Friday.|Mi serve un giorno libero venerdì.;I have a doctor's appointment.|Ho un appuntamento dal medico.;I can make up the hours next week.|Posso recuperare le ore la settimana prossima.;Thank you for understanding.|Grazie per la comprensione."},
 {id: 'rotto', cat: 'lavoro', voc: 'Lavoro', title: 'Dire che un attrezzo è rotto', role: 'Tu sei il responsabile del magazzino attrezzi. Lo studente ti dice che un attrezzo è rotto: chiedi cosa è successo e cosa gli serve.',
  ph: "The drill is broken.|Il trapano è rotto.;It stopped working this morning.|Ha smesso di funzionare stamattina.;Can I get a new one?|Posso averne uno nuovo?;I need it to finish the job.|Mi serve per finire il lavoro.;Who should I report it to?|A chi devo segnalarlo?"},
 {id: 'ritardo', cat: 'lavoro', voc: 'Lavoro', title: 'Spiegare un ritardo', role: 'Tu sei il capo. Lo studente arriva tardi al lavoro: chiedi spiegazioni, in modo un po’ severo ma gentile.',
  ph: "Sorry I'm late.|Scusa il ritardo.;There was a lot of traffic.|C'era molto traffico.;My train was cancelled.|Il mio treno è stato cancellato.;It won't happen again.|Non succederà più.;I'll stay later today.|Oggi resto più a lungo."},
 {id: 'cliente', cat: 'lavoro', voc: 'Lavoro', title: 'Parlare con un cliente', role: "Tu sei un cliente che porta in officina una macchina guasta. Lo studente lavora in officina e ti deve aiutare.",
  ph: "How can I help you?|Come posso aiutarla?;Could you describe the problem?|Può descrivere il problema?;We'll fix it by tomorrow.|Lo ripariamo entro domani.;It will cost about two hundred euros.|Costerà circa duecento euro.;I'll call you when it's ready.|La chiamo quando è pronto."},
 {id: 'colloquio', cat: 'lavoro', voc: 'Lavoro', title: 'Colloquio di lavoro', role: "Tu sei il selezionatore di un'azienda e fai un colloquio allo studente per un posto da tecnico.",
  ph: "I have five years of experience.|Ho cinque anni di esperienza.;I'm a technician.|Sono un tecnico.;I work well in a team.|Lavoro bene in squadra.;I can start next month.|Posso iniziare il mese prossimo.;What are the working hours?|Quali sono gli orari di lavoro?"},
 {id: 'attrezzi', cat: 'cantiere', voc: 'Lavoro', title: 'Chiedere gli attrezzi', role: 'Tu sei un collega in cantiere. Lavorate insieme: lo studente ti chiede attrezzi e aiuto.',
  ph: "Can you pass me the ladder, please?|Mi passi la scala, per favore?;I need a screwdriver.|Mi serve un cacciavite.;Where is the toolbox?|Dov'è la cassetta degli attrezzi?;Hold this for a second.|Tieni questo un secondo.;Put it back when you're done.|Rimettilo a posto quando hai finito."},
 {id: 'sicurezza', cat: 'cantiere', voc: 'Lavoro', title: 'Parlare di sicurezza', role: 'Tu sei un nuovo collega in cantiere che non conosce le regole di sicurezza. Lo studente ti deve spiegare cosa fare.',
  ph: "Wear your helmet, please.|Metti il casco, per favore.;Be careful, the floor is wet.|Attento, il pavimento è bagnato.;Turn off the power first.|Prima togli la corrente.;Where is the first aid kit?|Dov'è la cassetta del pronto soccorso?;Stop! It's dangerous.|Fermo! È pericoloso."},
 {id: 'orari', cat: 'cantiere', voc: 'Lavoro', title: 'Orari e straordinario', role: 'Tu sei il capocantiere. Lo studente ti chiede degli orari, dei turni e dello straordinario.',
  ph: "What time do we start tomorrow?|A che ora iniziamo domani?;I finish at five.|Finisco alle cinque.;Can I work overtime on Saturday?|Posso fare straordinario sabato?;How much is overtime paid?|Quanto è pagato lo straordinario?;I'm on the night shift this week.|Questa settimana faccio il turno di notte."},
 {id: 'guastoplc', cat: 'tecnico', voc: 'Tecnico', title: 'Spiegare un guasto sul PLC', role: "Tu sei il tecnico dell'assistenza del fornitore della macchina, al telefono. Lo studente ti spiega un guasto: fai domande precise (allarmi, ingressi, uscite, ultime modifiche).",
  ph: "The PLC is in stop mode.|Il PLC è in stop.;There's an error on the HMI.|C'è un errore sul pannello operatore.;The motor doesn't start.|Il motore non parte.;I checked the wiring.|Ho controllato il cablaggio.;Can you send me the manual?|Mi può mandare il manuale?"},
 {id: 'quadro', cat: 'tecnico', voc: 'Tecnico', title: 'Lavorare su un quadro elettrico', role: 'Tu sei un collega tecnico straniero che lavora con lo studente su un quadro elettrico. Parlate di sicurezza, misure e collegamenti.',
  ph: "Is the panel isolated?|Il quadro è sezionato?;We need to lock out the main switch.|Dobbiamo bloccare l'interruttore generale.;The breaker has tripped.|È scattato l'interruttore.;Check the voltage with the multimeter.|Controlla la tensione con il multimetro.;This wire goes to terminal 12.|Questo filo va al morsetto 12."},
 {id: 'manutenzione', cat: 'tecnico', voc: 'Tecnico', title: 'Manutenzione e consegna lavori', role: 'Tu sei il responsabile di produzione di un cliente estero. Chiedi allo studente com’è andata la manutenzione della macchina e quando potete ripartire.',
  ph: "The maintenance is finished.|La manutenzione è finita.;I replaced the sensor.|Ho sostituito il sensore.;The machine is ready for testing.|La macchina è pronta per il collaudo.;We need a spare part.|Ci serve un pezzo di ricambio.;I'll write a report.|Scrivo un rapporto."},
 {id: 'supermercato', cat: 'vita', voc: 'Casa', title: 'Al supermercato', role: 'Tu sei un commesso del supermercato. Lo studente cerca prodotti e poi paga alla cassa.',
  ph: "Where can I find the milk?|Dove trovo il latte?;How much is this?|Quanto costa questo?;Can I pay by card?|Posso pagare con la carta?;Do you have a bag?|Ha una busta?;I'd like half a kilo of cheese.|Vorrei mezzo chilo di formaggio."},
 {id: 'medico', cat: 'vita', voc: 'Medico', title: 'Dal medico', role: 'Tu sei il medico di base. Lo studente ti descrive come sta: fai domande semplici.',
  ph: "I don't feel well.|Non mi sento bene.;I have a headache.|Ho mal di testa.;It started two days ago.|È iniziato due giorni fa.;Do I need to take anything?|Devo prendere qualcosa?;How many times a day?|Quante volte al giorno?"},
 {id: 'farmacia', cat: 'vita', voc: 'Medico', title: 'In farmacia', role: 'Tu sei il farmacista. Lo studente chiede qualcosa per il raffreddore.',
  ph: "I need something for a cold.|Mi serve qualcosa per il raffreddore.;Do I need a prescription?|Serve la ricetta?;Is it OK for children?|Va bene per i bambini?;How often should I take it?|Ogni quanto devo prenderlo?;Are there any side effects?|Ci sono effetti collaterali?"},
 {id: 'scuola', cat: 'vita', voc: 'Scuola', title: 'A scuola dei figli', role: "Tu sei l'insegnante. Il genitore (lo studente) viene a parlare di sua figlia.",
  ph: "My daughter is in your class.|Mia figlia è nella sua classe.;How is she doing at school?|Come va a scuola?;She was sick yesterday.|Ieri era malata.;What time does school finish?|A che ora finisce la scuola?;Can I talk to you after class?|Posso parlarle dopo la lezione?"},
 {id: 'aeroporto', cat: 'vita', voc: 'Viaggio', title: "All'aeroporto", role: "Tu sei l'impiegato al banco del check-in. Lo studente parte per un viaggio.",
  ph: "Where is the check-in desk?|Dov'è il banco del check-in?;I have one suitcase.|Ho una valigia.;Can I have a window seat?|Posso avere un posto al finestrino?;What time is boarding?|A che ora è l'imbarco?;My flight is delayed.|Il mio volo è in ritardo."},
 {id: 'ristorante', cat: 'vita', voc: 'Viaggio', title: 'Al ristorante', role: 'Tu sei il cameriere. Accogli lo studente, presenta il menù e prendi l’ordinazione.',
  ph: "A table for two, please.|Un tavolo per due, per favore.;Can I see the menu?|Posso vedere il menù?;I'd like the chicken, please.|Vorrei il pollo, per favore.;Can I have some water?|Posso avere dell'acqua?;Can we have the bill, please?|Possiamo avere il conto, per favore?"},
 {id: 'autobus', cat: 'vita', voc: 'Viaggio', title: "Sull'autobus", role: "Tu sei l'autista dell'autobus. Lo studente compra il biglietto e chiede dove scendere.",
  ph: "Does this bus go to the station?|Questo autobus va alla stazione?;A single ticket, please.|Un biglietto di sola andata, per favore.;How many stops is it?|Quante fermate sono?;Can you tell me when to get off?|Mi dice quando devo scendere?;Is this seat free?|È libero questo posto?"}
],
// Errori tipici degli italiani in inglese
ERR: [
 {w: 'I have 24 years.', r: "I'm 24 (years old).", why: "Per l'età in inglese si usa to be (essere), non to have."},
 {w: 'I am agree.', r: 'I agree.', why: 'Agree è già un verbo: non serve am.'},
 {w: 'I speak small English.', r: 'I speak a little English.', why: 'Un po’ si dice a little, non small.'},
 {w: 'I have hunger.', r: "I'm hungry.", why: 'Fame, sete, freddo e caldo si dicono con to be: hungry, thirsty, cold, hot.'},
 {w: 'Can you borrow me your pen?', r: 'Can you lend me your pen?', why: 'Lend = prestare a qualcuno. Borrow = prendere in prestito.'},
 {w: 'I am here since two years.', r: "I've been here for two years.", why: 'Per una cosa iniziata nel passato e ancora vera si usa have been + for.'},
 {w: 'People is nice.', r: 'People are nice.', why: 'People è sempre plurale.'},
 {w: 'I go to home.', r: 'I go home.', why: 'Con home non si mette to.'},
 {w: 'Can you give me some informations?', r: 'Can you give me some information?', why: 'Information non ha il plurale.'},
 {w: 'Yesterday I have seen him.', r: 'Yesterday I saw him.', why: 'Con yesterday, last week, ago si usa il passato semplice.'}
],
// Test iniziale (inglese)
ONB: [
 {q: '___ name is Marco.', o: ['My', 'I', 'Me'], a: 0},
 {q: 'She ___ 30 years old.', o: ['has', 'is', 'have'], a: 1},
 {q: 'Yesterday I ___ to work by bus.', o: ['go', 'gone', 'went'], a: 2},
 {q: 'I ___ here since 2020.', o: ['have lived', 'am living', 'live'], a: 0},
 {q: 'If I ___ more time, I would study more.', o: ['will have', 'had', 'have'], a: 1}
]
};
// ---------- Tutor da scegliere (aspetto, voce, carattere) ----------
window.PARLA_DATA.TL = {
 en: [
  {id:'emma', name:'Emma', m:false, accent:'us', voice:'Kore', src:'tutors/emma.jpg', photo:'emmaA', skin:'#F6CBA9', hair:'#6B3A22', hs:'long', shirt:'#FFFFFF', eye:'#4E8F5A', tags:['Dolce','Paziente','Incoraggia sempre'], style:'dolce, paziente, incoraggia sempre lo studente'},
  {id:'jack', name:'Jack', m:true, accent:'gb', voice:'Puck', src:'tutors/jack.jpg', photo:'jack', skin:'#F0C4A0', hair:'#5a3a22', hs:'short', shirt:'#8EC5F0', eye:'#5A3A22', tags:['Calmo','Chiaro','Esempi di lavoro'], style:'calmo e chiaro, spiega con esempi presi dal mondo del lavoro'}
 ],
 it: [
  {id:'aisha', name:'Aisha', m:false, voice:'Kore', src:'tutors/aisha.jpg', skin:'#8D5A3B', hair:'#1b1b1b', hs:'long', shirt:'#C0392B', tags:['Solare','Paziente'], style:'solare e paziente, incoraggia sempre'},
  {id:'giulia', eye:'#6B4A2E', name:'Giulia', m:false, voice:'Kore', skin:'#F6CBA9', hair:'#1c1410', hs:'long', shirt:'#FFFFFF', tags:['Allegra','Paziente'], style:'allegra e paziente'},
  {id:'marco', name:'Marco', m:true, voice:'Charon', skin:'#E9B48E', hair:'#3b2a1e', hs:'short', shirt:'#24305A', tags:['Formale','Lavoro'], style:'formale, esperto di lavoro'},
  {id:'chiara', name:'Chiara', m:false, voice:'Aoede', skin:'#F3D2BC', hair:'#7A3E1D', hs:'curly', shirt:'#9BC4A6', tags:['Calma','Chiara'], style:'calma e chiara'},
  {id:'luca', name:'Luca', m:true, voice:'Puck', skin:'#D7A27A', hair:'#1b1b1b', hs:'buzz', shirt:'#C0392B', tags:['Divertente','Energico'], style:'divertente ed energico'}
 ],
 fr: [
  {id:'sophie', name:'Sophie', m:false, voice:'Aoede', src:'tutors/sophie.jpg', photo:'sophie', skin:'#F7D3BD', hair:'#E6C36A', hs:'long', shirt:'#F7A8C4', eye:'#3C8FB0', tags:['Allegra','Elegante','Parla lentamente'], style:'allegra ed elegante, parla lentamente e con frasi semplici per i principianti'},
  {id:'lucas', name:'Lucas', m:true, voice:'Orus', src:'tutors/lucas.jpg', photo:'lucas', skin:'#E9B48E', hair:'#1b1b1b', hs:'short', shirt:'#5DBB63', eye:'#4E8F5A', tags:['Divertente','Energico','Vita vera'], style:'divertente ed energico, usa esempi di vita vera'}
 ],
 es: [
  {id:'mateo', name:'Mateo', m:true, voice:'Puck', src:'tutors/mateo.jpg', skin:'#7A4A2E', hair:'#1b1b1b', hs:'curly', shirt:'#E8833A', tags:['Simpatico','Calmo'], style:'simpatico e calmo, usa esempi di vita quotidiana'},
  {id:'sofia', name:'Sofía', m:false, voice:'Kore', skin:'#E9B48E', hair:'#22160f', hs:'long', shirt:'#FFFFFF', tags:['Allegra','Paziente'], style:'allegra e paziente'},
  {id:'diego', name:'Diego', m:true, voice:'Charon', skin:'#D7A27A', hair:'#1d1d1d', hs:'short', shirt:'#24305A', tags:['Formale','Lavoro'], style:'formale, esperto di lavoro'},
  {id:'lucia', eye:'#4E8F5A', name:'Lucía', m:false, voice:'Aoede', skin:'#F5C7A1', hair:'#6B3A1E', hs:'bob', shirt:'#E57373', tags:['Solare','Sicura'], style:'solare e sicura'},
  {id:'javier', name:'Javier', m:true, voice:'Puck', skin:'#8D5A3B', hair:'#1b1b1b', hs:'curly', shirt:'#3E6B48', tags:['Divertente','Energico'], style:'divertente ed energico'}
 ],
 de: [
  {id:'finn', name:'Finn', m:true, voice:'Puck', src:'tutors/finn.jpg', skin:'#F3D2BC', hair:'#D9B866', hs:'short', shirt:'#24305A', tags:['Allegro','Chiaro'], style:'allegro e chiaro, spiega passo per passo'},
  {id:'anna', eye:'#3D6FA8', name:'Anna', m:false, voice:'Kore', skin:'#F6CBA9', hair:'#b8862f', hs:'long', shirt:'#FFFFFF', tags:['Allegra','Paziente'], style:'allegra e paziente'},
  {id:'lukas', name:'Lukas', m:true, voice:'Charon', skin:'#F3D2BC', hair:'#5a3c22', hs:'short', shirt:'#24305A', tags:['Formale','Lavoro'], style:'formale, esperto di lavoro'},
  {id:'lena', eye:'#5B7C99', name:'Lena', m:false, voice:'Aoede', skin:'#F5C7A1', hair:'#B9B4AE', hs:'bun', shirt:'#9BC4A6', tags:['Calma','Precisa'], style:'calma e precisa'},
  {id:'felix', name:'Felix', m:true, voice:'Puck', skin:'#E9B48E', hair:'#C9A14A', hs:'buzz', shirt:'#C0392B', glasses:true, tags:['Divertente','Tecnico'], style:'divertente e tecnico'}
 ]
};
window.PARLA_DATA.MODES = {
 disc: {title:'Discussione', topics:['Il tuo lavoro','Tecnologia e intelligenza artificiale','Famiglia e tempo libero','Viaggi e vacanze','Cibo e cucina','Sport e salute']},
 deb: {title:'Dibattito', topics:['Lavorare da casa è meglio che in ufficio','L’intelligenza artificiale ruberà molti lavori','Le auto elettriche sono il futuro','I social network fanno più male che bene','Da adulti si impara una lingua più in fretta','Le città dovrebbero vietare le auto in centro']},
 int: {title:'Colloquio', topics:['Tecnico o elettricista','Operaio di produzione','Magazziniere','Impiegato d’ufficio','Autista','Cameriere o barista']}
};
window.PARLA_DATA.FAST = [
 {e:'☕', t:'Chiacchiere del mattino', k:'disc', v:'chiacchiere del mattino al bar prima del lavoro'},
 {e:'💬', t:'Chat con amici', k:'disc', v:'una chiacchierata informale con un amico'},
 {e:'🔧', t:'Pausa in officina', k:'disc', v:'pausa caffè con un collega straniero in officina'},
 {e:'📞', t:'Telefonata a un cliente', k:'scen', v:'cliente'},
 {e:'✈️', t:'In aeroporto', k:'scen', v:'aeroporto'},
 {e:'🎯', t:'Colloquio di lavoro', k:'int', v:'Tecnico o elettricista'}
];

// Foto 3D dei tutor, create con Gemini (Nano Banana 2) e salvate sul telefono
window.PARLA_DATA.PHOTOS = (function(){
 const STYLE='Stylized 3D animated feature-film character, realistic 3D rendering with soft subsurface skin, soft studio lighting with a gentle rim light, waist-up half-body portrait, centered, looking at the camera, friendly expression, vertical 4:5 framing with some space above the head, smooth clean gradient background, plain clothes with no text, no logo, no watermark, high detail.';
 return [
  {k:'emmaA', name:'Emma (saluta)', ref:null, prompt:STYLE+' Character: Emma, a young woman with long wavy chestnut-brown hair, green eyes, a sweet warm smile, wearing a plain white t-shirt without any print. Pose: waving hello with one hand raised. Background: purple fading to soft pink. Personality: sweet, patient, always encouraging.'},
  {k:'emmaB', name:'Emma (benvenuto)', ref:'emmaA', prompt:'Same character as the reference image: identical face, hair, eyes, clothes, art style, lighting and background. New pose: both arms open wide in a welcoming gesture, an even bigger smile. '+STYLE},
  {k:'jack', name:'Jack', ref:'emmaA', prompt:'Match exactly the art style, rendering, lighting and framing of the reference image, but this is a different character. '+STYLE+' Character: Jack, a young man with short brown hair, brown eyes, a friendly smile, wearing a plain light-blue t-shirt without any print. Pose: waving hello with one hand. Background: blue gradient. Personality: calm and clear.'},
  {k:'sophie', name:'Sophie', ref:'emmaA', prompt:'Match exactly the art style, rendering, lighting and framing of the reference image, but this is a different character. '+STYLE+' Character: Sophie, a young woman with long straight blonde hair, blue eyes, a sweet smile, wearing a plain pink t-shirt without any print. Pose: waving hello with one hand. Background: light purple gradient. Personality: cheerful and elegant.'},
  {k:'lucas', name:'Lucas', ref:'emmaA', prompt:'Match exactly the art style, rendering, lighting and framing of the reference image, but this is a different character. '+STYLE+' Character: Lucas, a young man with short black hair, green eyes, a friendly smile, wearing a plain green t-shirt without any print. Pose: waving hello with one hand. Background: light orange gradient. Personality: fun and energetic.'}
 ];})();
