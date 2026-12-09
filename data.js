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
SCEN: [
 {id: 'colloquio', title: 'Colloquio di lavoro', role: "Tu sei il selezionatore di un'azienda e fai un colloquio allo studente per un posto da tecnico elettricista in officina."},
 {id: 'cliente', title: 'Telefonata con un cliente', role: "Tu sei un cliente che telefona all'officina perché una sua macchina si è guastata e vuoi sapere quando sarà riparata."},
 {id: 'capo', title: 'Spiegare un guasto al capo', role: 'Tu sei il capo reparto. Lo studente deve spiegarti un guasto su una macchina e come lo ha risolto; fai domande precise.'},
 {id: 'medico', title: 'Dal medico', role: 'Tu sei il medico di base. Lo studente ti descrive come sta; fai domande e dai consigli semplici.'},
 {id: 'ristorante', title: 'Al ristorante', role: 'Tu sei il cameriere di un ristorante. Accogli lo studente, presenta il menù e prendi l’ordinazione.'},
 {id: 'albergo', title: 'In albergo', role: "Tu sei il receptionist di un albergo. Lo studente fa il check-in e chiede informazioni sulla città."},
 {id: 'negozio', title: 'In un negozio', role: 'Tu sei il commesso di un negozio di elettronica. Lo studente vuole comprare un telefono e chiede consigli e sconti.'},
 {id: 'strada', title: 'Chiedere indicazioni', role: 'Tu sei un passante. Lo studente ti chiede come arrivare alla stazione e a una farmacia.'}
]
};
