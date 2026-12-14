/* Parla by OBTEC — alfabeti e suoni fonetici (IPA) per ogni lingua.
   ABC: [lettera, IPA del nome, come si legge (lettere italiane), testo da far leggere alla voce]
   SND: {s: simbolo IPA, n: nome breve, d: come farlo (in italiano), e: esempi con le lettere del suono tra [ ] } */
window.PARLA_PHON = {
ABC: {
 en: [['A','/eɪ/','ei'],['B','/biː/','bi'],['C','/siː/','si'],['D','/diː/','di'],['E','/iː/','i'],['F','/ɛf/','ef'],['G','/dʒiː/','gi'],['H','/eɪtʃ/','eic'],['I','/aɪ/','ai'],['J','/dʒeɪ/','gei'],['K','/keɪ/','kei'],['L','/ɛl/','el'],['M','/ɛm/','em'],['N','/ɛn/','en'],['O','/oʊ/','ou'],['P','/piː/','pi'],['Q','/kjuː/','chiu'],['R','/ɑːr/','ar'],['S','/ɛs/','es'],['T','/tiː/','ti'],['U','/juː/','iu'],['V','/viː/','vi'],['W','/ˈdʌbəl.juː/','dàbol-iu'],['X','/ɛks/','ecs'],['Y','/waɪ/','uai'],['Z','/ziː/ · UK /zɛd/','zi · UK zed']],
 fr: [['A','/a/','a'],['B','/be/','bé'],['C','/se/','sé'],['D','/de/','dé'],['E','/ə/','e (muta)'],['F','/ɛf/','ef'],['G','/ʒe/','jé (j di garage)'],['H','/aʃ/','asc'],['I','/i/','i'],['J','/ʒi/','ji'],['K','/ka/','ka'],['L','/ɛl/','el'],['M','/ɛm/','em'],['N','/ɛn/','en'],['O','/o/','o'],['P','/pe/','pé'],['Q','/ky/','kü'],['R','/ɛʁ/','er (r di gola)'],['S','/ɛs/','es'],['T','/te/','té'],['U','/y/','ü'],['V','/ve/','vé'],['W','/dubləve/','dubl-vé'],['X','/iks/','iks'],['Y','/iɡʁɛk/','i-grec'],['Z','/zɛd/','zed']],
 es: [['A','/a/','a'],['B','/be/','be','be'],['C','/θe/ · America /se/','ze · se','ce'],['D','/de/','de','de'],['E','/e/','e'],['F','/ˈefe/','efe','efe'],['G','/xe/','he (h di gola)','ge'],['H','/ˈatʃe/','acie','hache'],['I','/i/','i'],['J','/ˈxota/','hota (h di gola)','jota'],['K','/ka/','ka','ka'],['L','/ˈele/','ele','ele'],['M','/ˈeme/','eme','eme'],['N','/ˈene/','ene','ene'],['Ñ','/ˈeɲe/','egne','eñe'],['O','/o/','o'],['P','/pe/','pe','pe'],['Q','/ku/','cu','cu'],['R','/ˈere/','erre','erre'],['S','/ˈese/','ese','ese'],['T','/te/','te','te'],['U','/u/','u'],['V','/ˈuβe/','ube','uve'],['W','/ˈuβe ˈdoβle/','ube doble','uve doble'],['X','/ˈekis/','èkis','equis'],['Y','/ʝe/','ie','ye'],['Z','/ˈθeta/ · America /ˈseta/','zeta (th inglese)','zeta']],
 de: [['A','/aː/','aa'],['B','/beː/','bee'],['C','/tseː/','tsee'],['D','/deː/','dee'],['E','/eː/','ee'],['F','/ɛf/','ef'],['G','/ɡeː/','ghee'],['H','/haː/','haa (h aspirata)'],['I','/iː/','ii'],['J','/jɔt/','iot'],['K','/kaː/','kaa'],['L','/ɛl/','el'],['M','/ɛm/','em'],['N','/ɛn/','en'],['O','/oː/','oo'],['P','/peː/','pee'],['Q','/kuː/','kuu'],['R','/ɛʁ/','er (r di gola)'],['S','/ɛs/','es'],['T','/teː/','tee'],['U','/uː/','uu'],['V','/faʊ/','fau'],['W','/veː/','vee'],['X','/ɪks/','iks'],['Y','/ˈʏpsilɔn/','üpsilon'],['Z','/tsɛt/','tset'],['Ä','/ɛː/','èè'],['Ö','/øː/','öö (e con labbra a o)'],['Ü','/yː/','üü (i con labbra a u)'],['ß','/ɛsˈtsɛt/','es-tset']],
 it: [['A','/a/','a'],['B','/bi/','bi'],['C','/tʃi/','ci'],['D','/di/','di'],['E','/e/','e'],['F','/ˈɛffe/','effe','effe'],['G','/dʒi/','gi'],['H','/ˈakka/','acca','acca'],['I','/i/','i'],['J','/i ˈlunɡa/','i lunga','i lunga'],['K','/ˈkappa/','cappa','cappa'],['L','/ˈɛlle/','elle','elle'],['M','/ˈɛmme/','emme','emme'],['N','/ˈɛnne/','enne','enne'],['O','/ɔ/','o'],['P','/pi/','pi'],['Q','/ku/','cu','cu'],['R','/ˈɛrre/','erre','erre'],['S','/ˈɛsse/','esse','esse'],['T','/ti/','ti'],['U','/u/','u'],['V','/vu/','vu','vu'],['W','/ˈdoppja vu/','doppia vu','doppia vu'],['X','/iks/','ics','ics'],['Y','/ˈipsilon/','ipsilon','ipsilon'],['Z','/ˈdzɛːta/','zeta','zeta']]
},
SND: {
 en: [
  {g:'Vocali',s:'iː',n:'i lunga',d:'Una i tesa e lunga, sorridendo.',e:['sh[ee]p','s[ee]','m[ea]t']},
  {g:'Vocali',s:'ɪ',n:'i breve',d:'Una i corta e rilassata, quasi una e. Non è la i italiana.',e:['sh[i]p','s[i]t','b[i]g']},
  {g:'Vocali',s:'e',n:'e',d:'Come la e di «bello», un po’ più chiusa.',e:['b[e]d','t[e]n','h[ea]d']},
  {g:'Vocali',s:'æ',n:'a aperta',d:'A metà tra a ed e: apri bene la bocca e tira le labbra.',e:['c[a]t','m[a]n','b[a]d']},
  {g:'Vocali',s:'ʌ',n:'a breve',d:'Una a corta e chiusa, con la bocca rilassata.',e:['c[u]p','b[u]t','m[o]ney']},
  {g:'Vocali',s:'ɑː',n:'a lunga',d:'Una a lunga e profonda, dal fondo della bocca.',e:['c[ar]','f[a]ther','st[ar]t']},
  {g:'Vocali',s:'ɒ',n:'o breve (UK)',d:'Una o aperta e corta. In americano suona come una a.',e:['h[o]t','d[o]g','st[o]p']},
  {g:'Vocali',s:'ɔː',n:'o lunga',d:'Una o aperta e lunga, labbra arrotondate.',e:['d[oor]','s[aw]','w[a]ll']},
  {g:'Vocali',s:'ʊ',n:'u breve',d:'Una u corta e rilassata, labbra poco arrotondate.',e:['b[oo]k','p[u]t','g[oo]d']},
  {g:'Vocali',s:'uː',n:'u lunga',d:'Una u lunga e tesa.',e:['f[oo]d','bl[ue]','t[wo]']},
  {g:'Vocali',s:'ɜː',n:'vocale di «bird»',d:'Tra e ed o, senza arrotondare le labbra. Lunga.',e:['b[ir]d','w[or]k','l[ear]n']},
  {g:'Vocali',s:'ə',n:'schwa (vocale debole)',d:'Il suono più comune in inglese: una vocale piccola e neutra nelle sillabe senza accento.',e:['[a]bout','teach[er]','s[o]fa']},
  {g:'Dittonghi',s:'eɪ',n:'ei',d:'Parti da e e scivola verso i.',e:['d[ay]','m[a]ke','r[ai]n']},
  {g:'Dittonghi',s:'aɪ',n:'ai',d:'Parti da a e scivola verso i.',e:['m[y]','t[i]me','h[igh]']},
  {g:'Dittonghi',s:'ɔɪ',n:'oi',d:'Parti da o aperta e scivola verso i.',e:['b[oy]','n[oi]se','[oi]l']},
  {g:'Dittonghi',s:'aʊ',n:'au',d:'Parti da a e chiudi verso u.',e:['n[ow]','h[ou]se','[ou]t']},
  {g:'Dittonghi',s:'oʊ',n:'ou',d:'Parti da o e scivola verso u (UK: əʊ). Non dire una o sola.',e:['g[o]','h[o]me','kn[ow]']},
  {g:'Dittonghi',s:'ɪə',n:'ia (UK)',d:'Da i breve verso la schwa.',e:['h[ere]','n[ear]','id[ea]']},
  {g:'Dittonghi',s:'eə',n:'ea (UK)',d:'Da e verso la schwa.',e:['h[air]','wh[ere]','c[are]']},
  {g:'Consonanti difficili',s:'θ',n:'th sorda',d:'Punta della lingua tra i denti e soffia, senza voce. Non è t né f.',e:['[th]ink','[th]ree','ba[th]']},
  {g:'Consonanti difficili',s:'ð',n:'th sonora',d:'Come la th sorda ma con la voce: la lingua vibra tra i denti. Non è d.',e:['[th]is','mo[th]er','[th]ey']},
  {g:'Consonanti difficili',s:'h',n:'h aspirata',d:'Un soffio d’aria, come quando appanni un vetro. Non va saltata.',e:['[h]ouse','[h]ello','be[h]ind']},
  {g:'Consonanti difficili',s:'r',n:'r inglese',d:'La lingua va indietro e non tocca il palato: non vibra.',e:['[r]ed','ve[r]y','[wr]ite']},
  {g:'Consonanti difficili',s:'ŋ',n:'ng',d:'Una n fatta in gola. Alla fine di -ing la g quasi non si sente.',e:['si[ng]','work[ing]','lo[ng]']},
  {g:'Consonanti difficili',s:'w',n:'w',d:'Labbra arrotondate come per «uovo», poi apri.',e:['[w]e','[w]ater','[wh]at']},
  {g:'Consonanti difficili',s:'j',n:'y',d:'Come la i di «ieri».',e:['[y]es','[y]ou','[u]se']},
  {g:'Consonanti difficili',s:'v',n:'v',d:'Denti sopra sul labbro sotto, con voce. Non dire b.',e:['[v]ery','ha[v]e','[v]oice']},
  {g:'Consonanti difficili',s:'z',n:'s sonora',d:'Come la s di «rosa». Spesso nelle -s finali.',e:['[z]oo','i[s]','dog[s]']},
  {g:'Consonanti difficili',s:'ʃ',n:'sh',d:'Come «sc» di «scena».',e:['[sh]e','ma[ch]ine','sta[t]ion']},
  {g:'Consonanti difficili',s:'ʒ',n:'j dolce',d:'Come la j francese di «garage».',e:['vi[s]ion','u[s]ually','mea[s]ure']},
  {g:'Consonanti difficili',s:'tʃ',n:'ch',d:'Come la c di «ciao».',e:['[ch]air','wa[tch]','tea[ch]']},
  {g:'Consonanti difficili',s:'dʒ',n:'j',d:'Come la g di «giro».',e:['[j]ob','a[g]e','[g]eneral']},
  {g:'Consonanti difficili',s:'pʰ tʰ kʰ',n:'p t k soffiate',d:'All’inizio di parola p, t e k escono con un piccolo soffio d’aria.',e:['[p]en','[t]ime','[k]ey']}
 ],
 fr: [
  {g:'Vocali',s:'y',n:'u francese',d:'Di’ «i» e arrotonda le labbra come per «u».',e:['t[u]','r[u]e','s[u]r']},
  {g:'Vocali',s:'u',n:'ou',d:'«ou» si legge come la u italiana.',e:['v[ou]s','t[ou]t','b[ou]che']},
  {g:'Vocali',s:'ø',n:'eu chiusa',d:'Di’ «e» chiusa con le labbra arrotondate.',e:['p[eu]','d[eu]x','bl[eu]']},
  {g:'Vocali',s:'œ',n:'eu aperta',d:'Di’ «è» aperta con le labbra arrotondate.',e:['p[eu]r','fl[eu]r','s[œu]r']},
  {g:'Vocali',s:'ə',n:'e muta',d:'Una vocale debole e corta; spesso quasi sparisce.',e:['l[e]','p[e]tit','j[e]']},
  {g:'Vocali',s:'e',n:'é chiusa',d:'Come la e di «perché».',e:['ét[é]','parl[er]','n[ez]']},
  {g:'Vocali',s:'ɛ',n:'è aperta',d:'Come la e di «bello».',e:['m[è]re','l[ai]t','f[ê]te']},
  {g:'Vocali',s:'o',n:'au / eau',d:'Una o chiusa.',e:['[eau]','b[eau]','[au]ssi']},
  {g:'Nasali',s:'ɑ̃',n:'an / en',d:'Una a che esce anche dal naso. Non pronunciare la n.',e:['enf[an]t','t[em]ps','[en]core']},
  {g:'Nasali',s:'ɔ̃',n:'on',d:'Una o che esce anche dal naso, senza n.',e:['b[on]','n[om]','m[on]']},
  {g:'Nasali',s:'ɛ̃',n:'in / ain',d:'Una è aperta nasale, senza n.',e:['v[in]','p[ain]','m[ain]']},
  {g:'Nasali',s:'œ̃',n:'un',d:'Come «in», ma con le labbra un po’ arrotondate.',e:['[un]','parf[um]','l[un]di']},
  {g:'Consonanti',s:'ʁ',n:'r di gola',d:'La r si fa in fondo alla gola, come un leggero raschio.',e:['[r]ouge','Pa[r]is','t[r]ois']},
  {g:'Consonanti',s:'ʒ',n:'j / g dolce',d:'Come la j di «garage».',e:['[j]e','[g]enou','rou[g]e']},
  {g:'Consonanti',s:'ʃ',n:'ch',d:'«ch» si legge come «sc» di «scena».',e:['[ch]at','[ch]er[ch]er','va[ch]e']},
  {g:'Consonanti',s:'ɲ',n:'gn',d:'Come «gn» di «bagno».',e:['monta[gn]e','ga[gn]er','li[gn]e']},
  {g:'Consonanti',s:'j',n:'ill',d:'«ill» dopo una vocale suona come la i di «ieri».',e:['fi[ll]e','trava[il]','so[l]eil']},
  {g:'Gruppi',s:'wa',n:'oi',d:'«oi» si legge «ua».',e:['m[oi]','tr[oi]s','v[oi]ture']},
  {g:'Gruppi',s:'ɥi',n:'ui',d:'Una u francese che scivola veloce verso i.',e:['h[ui]t','n[ui]t','c[ui]sine']},
  {g:'Gruppi',s:'∅',n:'lettere mute',d:'Le consonanti finali di solito non si leggono, come la -e finale e la h.',e:['peti[t]','[h]omme','parlen[t]']}
 ],
 es: [
  {g:'Consonanti',s:'θ',n:'z · ce · ci (Spagna)',d:'Come la th inglese: lingua tra i denti. In America si dice s.',e:['[z]apato','[c]ielo','gra[c]ias']},
  {g:'Consonanti',s:'x',n:'j · ge · gi',d:'Una h forte, fatta in gola.',e:['[j]amón','[g]ente','ro[j]o']},
  {g:'Consonanti',s:'ɲ',n:'ñ',d:'Come «gn» di «bagno».',e:['a[ñ]o','Espa[ñ]a','ma[ñ]ana']},
  {g:'Consonanti',s:'ɾ',n:'r semplice',d:'Un solo battito della lingua, come in «caro».',e:['pe[r]o','ca[r]a','ha[bl]ar']},
  {g:'Consonanti',s:'r',n:'rr forte',d:'Vibrante forte: la lingua batte più volte. Anche la r a inizio parola.',e:['pe[rr]o','[r]ojo','ca[rr]o']},
  {g:'Consonanti',s:'β',n:'b / v morbida',d:'b e v suonano uguali. Tra due vocali le labbra quasi non si chiudono.',e:['ha[b]er','u[v]a','la[v]ar']},
  {g:'Consonanti',s:'ð',n:'d morbida',d:'Tra due vocali la d è leggera, quasi come la th di «this».',e:['na[d]a','to[d]o','ca[d]a']},
  {g:'Consonanti',s:'ɣ',n:'g morbida',d:'Tra due vocali la g è leggera e soffiata.',e:['a[g]ua','la[g]o','ami[g]o']},
  {g:'Consonanti',s:'ʝ',n:'ll / y',d:'Quasi come la «gi» di «già», morbida.',e:['[ll]amar','[y]o','ca[ll]e']},
  {g:'Consonanti',s:'tʃ',n:'ch',d:'Come la c di «ciao».',e:['[ch]ico','mu[ch]o','no[ch]e']},
  {g:'Consonanti',s:'∅',n:'h muta',d:'La h non si legge mai.',e:['[h]ola','[h]acer','a[h]ora']},
  {g:'Vocali',s:'a e i o u',n:'5 vocali pure',d:'Sempre chiare e uguali, come in italiano, ma la e e la o sono a metà tra aperte e chiuse.',e:['c[a]s[a]','p[e]rr[o]','m[u]ch[o]']}
 ],
 de: [
  {g:'Vocali',s:'yː',n:'ü',d:'Di’ «i» e arrotonda le labbra come per «u».',e:['[ü]ber','m[ü]de','f[ü]r']},
  {g:'Vocali',s:'øː',n:'ö',d:'Di’ «e» chiusa con le labbra arrotondate.',e:['sch[ö]n','[Ö]l','h[ö]ren']},
  {g:'Vocali',s:'ɛː',n:'ä',d:'Una è aperta e lunga.',e:['K[ä]se','sp[ä]t','M[ä]dchen']},
  {g:'Vocali',s:'iː',n:'ie',d:'«ie» si legge come una i lunga.',e:['L[ie]be','s[ie]','v[ie]l']},
  {g:'Vocali',s:'ɐ',n:'-er finale',d:'La -er alla fine suona come una a debole.',e:['Vat[er]','bess[er]','Wass[er]']},
  {g:'Vocali',s:'aː / a',n:'vocali lunghe e brevi',d:'Prima di doppia consonante la vocale è breve; con h o vocale doppia è lunga.',e:['B[ah]n','St[a]dt','M[a]nn']},
  {g:'Dittonghi',s:'aɪ',n:'ei',d:'«ei» si legge «ai».',e:['m[ei]n','[Ei]','Z[ei]t']},
  {g:'Dittonghi',s:'ɔʏ',n:'eu / äu',d:'Si leggono «oi».',e:['h[eu]te','H[äu]ser','D[eu]tsch']},
  {g:'Dittonghi',s:'aʊ',n:'au',d:'Come «au» italiano.',e:['H[au]s','[au]ch','Fr[au]']},
  {g:'Consonanti',s:'ç',n:'ch dolce (ich)',d:'Dopo e, i, ä, ö, ü: un soffio con la lingua alta, tra «sc» e «h».',e:['i[ch]','ni[ch]t','Mil[ch]']},
  {g:'Consonanti',s:'x',n:'ch duro (ach)',d:'Dopo a, o, u: una h forte in gola.',e:['a[ch]t','Bu[ch]','Na[ch]t']},
  {g:'Consonanti',s:'ʃ',n:'sch · st · sp',d:'«sch» = «sc» di «scena». Anche s in st e sp all’inizio.',e:['[Sch]ule','[St]adt','[Sp]iel']},
  {g:'Consonanti',s:'ts',n:'z',d:'La z tedesca è sempre «ts».',e:['[Z]eit','[z]ehn','Pla[tz]']},
  {g:'Consonanti',s:'ʁ',n:'r di gola',d:'La r si fa in fondo alla gola.',e:['[r]ot','B[r]ot','[R]ad']},
  {g:'Consonanti',s:'h',n:'h aspirata',d:'All’inizio si soffia; dopo una vocale è muta e allunga la vocale.',e:['[H]aus','[H]and','ge[h]en']},
  {g:'Consonanti',s:'f',n:'v = f',d:'La v tedesca si legge quasi sempre f.',e:['[V]ater','[v]iel','[v]on']},
  {g:'Consonanti',s:'v',n:'w = v',d:'La w tedesca si legge v.',e:['[W]asser','[w]ie','[W]elt']},
  {g:'Consonanti',s:'z',n:'s sonora',d:'s prima di una vocale è sonora, come in «rosa».',e:['[S]onne','[S]ie','le[s]en']},
  {g:'Consonanti',s:'ŋ',n:'ng',d:'Una n in gola, la g non si sente.',e:['la[ng]','Zeitu[ng]','si[ng]en']},
  {g:'Consonanti',s:'p t k',n:'finali dure',d:'b, d, g alla fine della parola diventano p, t, k.',e:['Kin[d]','Ta[g]','gel[b]']}
 ],
 it: [
  {g:'C e G',s:'tʃ',n:'c dolce',d:'c prima di e / i: come «ch» inglese.',e:['[c]iao','[c]ena','ami[c]i']},
  {g:'C e G',s:'k',n:'c dura · ch',d:'c prima di a / o / u, e «ch» prima di e / i.',e:['[c]asa','[ch]iesa','[ch]e']},
  {g:'C e G',s:'dʒ',n:'g dolce',d:'g prima di e / i: come la j inglese.',e:['[g]elato','[gi]orno','man[gi]are']},
  {g:'C e G',s:'ɡ',n:'g dura · gh',d:'g prima di a / o / u, e «gh» prima di e / i.',e:['[g]atto','[gh]iaccio','spa[gh]etti']},
  {g:'Gruppi',s:'ʃ',n:'sc',d:'«sc» prima di e / i: come «sh» inglese.',e:['[sc]ena','[sc]i','pe[sc]e']},
  {g:'Gruppi',s:'ʎ',n:'gli',d:'La lingua tocca il palato: una l «bagnata».',e:['fi[gli]o','fami[gli]a','[gli]']},
  {g:'Gruppi',s:'ɲ',n:'gn',d:'Come la ñ spagnola.',e:['ba[gn]o','[gn]occhi','so[gn]o']},
  {g:'Consonanti',s:'ts / dz',n:'z',d:'La z può essere sorda (ts) o sonora (dz).',e:['pi[zz]a','gra[z]ie','[z]ero']},
  {g:'Consonanti',s:'r',n:'r vibrante',d:'La punta della lingua batte sul palato.',e:['[R]oma','ca[r]o','te[rr]a']},
  {g:'Consonanti',s:'Cː',n:'doppie',d:'Le consonanti doppie si tengono più a lungo: cambiano il significato.',e:['no[nn]o','pa[ll]a','ca[ss]a']},
  {g:'Consonanti',s:'∅',n:'h muta',d:'La h non si legge: serve solo a cambiare c e g, o in «ho, hai, ha, hanno».',e:['[h]o','[h]anno','[h]ai']},
  {g:'Vocali',s:'ɛ / e',n:'e aperta e chiusa',d:'è aperta come in «caffè», é chiusa come in «perché».',e:['b[e]ne','caff[è]','perch[é]']},
  {g:'Vocali',s:'ɔ / o',n:'o aperta e chiusa',d:'ò aperta come in «però», o chiusa come in «sole».',e:['per[ò]','c[o]sa','s[o]le']}
 ]
}
};

/* ---------- esercizi e approfondimenti ---------- */
Object.assign(window.PARLA_PHON, {
/* coppie minime: [parola A, parola B, suono A, suono B] */
MP: {
 en: [['ship','sheep','ɪ','iː'],['live','leave','ɪ','iː'],['bit','beat','ɪ','iː'],['full','fool','ʊ','uː'],['bed','bad','e','æ'],['pen','pan','e','æ'],['cat','cut','æ','ʌ'],['hat','hut','æ','ʌ'],['cap','cup','æ','ʌ'],['walk','work','ɔː','ɜː'],['think','sink','θ','s'],['three','tree','θ','t'],['thin','tin','θ','t'],['they','day','ð','d'],['then','den','ð','d'],['heat','eat','h','∅'],['hair','air','h','∅'],['hill','ill','h','∅'],['very','berry','v','b'],['vote','boat','v','b'],['ice','eyes','s','z'],['price','prize','s','z'],['sheep','cheap','ʃ','tʃ'],['wash','watch','ʃ','tʃ'],['sing','sin','ŋ','n'],['light','right','l','r'],['collect','correct','l','r'],['wine','vine','w','v'],['west','vest','w','v'],['man','men','æ','e']],
 fr: [['tu','tout','y','u'],['rue','roue','y','u'],['vu','vous','y','u'],['dessus','dessous','y','u'],['deux','doux','ø','u'],['peu','peur','ø','œ'],['vin','vent','ɛ̃','ɑ̃'],['vent','vont','ɑ̃','ɔ̃'],['bon','banc','ɔ̃','ɑ̃'],['beau','bon','o','ɔ̃'],['le','les','ə','e'],['poisson','poison','s','z'],['chou','joue','ʃ','ʒ'],['riz','lit','ʁ','l']],
 es: [['pero','perro','ɾ','r'],['caro','carro','ɾ','r'],['coro','corro','ɾ','r'],['casa','caza','s','θ'],['pena','peña','n','ɲ'],['cana','caña','n','ɲ'],['pala','paja','l','x'],['higo','hijo','ɣ','x'],['lama','llama','l','ʝ'],['cosa','cocha','s','tʃ']],
 de: [['Kuchen','Küchen','u','y'],['Mutter','Mütter','u','y'],['schon','schön','o','ø'],['Hölle','Hülle','ø','y'],['Bett','Beet','ɛ','eː'],['Stadt','Staat','a','aː'],['Mitte','Miete','ɪ','iː'],['Kirche','Kirsche','ç','ʃ'],['Wein','Bein','v','b'],['Zahl','Saal','ts','z'],['Tier','dir','t','d'],['Bach','Bauch','a','aʊ']],
 it: [['nono','nonno','n','nː'],['pala','palla','l','lː'],['caro','carro','r','rː'],['sete','sette','t','tː'],['fato','fatto','t','tː'],['capello','cappello','p','pː'],['casa','cassa','s','sː'],['cena','scena','tʃ','ʃ'],['filo','figlio','l','ʎ'],['lena','legna','n','ɲ']]
},
/* leggi l'IPA: [parola, IPA] */
IPAW: {
 en: [['water','/ˈwɔːtər/'],['thought','/θɔːt/'],['through','/θruː/'],['enough','/ɪˈnʌf/'],['because','/bɪˈkɒz/'],['people','/ˈpiːpəl/'],['women','/ˈwɪmɪn/'],['island','/ˈaɪlənd/'],['comfortable','/ˈkʌmftəbəl/'],['Wednesday','/ˈwenzdeɪ/'],['vegetable','/ˈvedʒtəbəl/'],['clothes','/kloʊðz/'],['world','/wɜːld/'],['although','/ɔːlˈðoʊ/'],['knife','/naɪf/'],['hour','/aʊər/'],['answer','/ˈænsər/'],['listen','/ˈlɪsən/'],['colleague','/ˈkɒliːɡ/'],['receipt','/rɪˈsiːt/'],['height','/haɪt/'],['quiet','/ˈkwaɪət/'],['chef','/ʃef/'],['cable','/ˈkeɪbəl/'],['circuit','/ˈsɜːkɪt/'],['measure','/ˈmeʒər/'],['busy','/ˈbɪzi/'],['friend','/frend/']],
 fr: [['eau','/o/'],['oiseau','/wazo/'],['bonjour','/bɔ̃ʒuʁ/'],['merci','/mɛʁsi/'],['travail','/tʁavaj/'],['fille','/fij/'],['huit','/ɥit/'],['enfant','/ɑ̃fɑ̃/'],['peu','/pø/'],['rue','/ʁy/'],['pain','/pɛ̃/'],['chose','/ʃoz/']],
 es: [['perro','/ˈpero/'],['jamón','/xaˈmon/'],['gracias','/ˈɡɾaθjas/'],['niño','/ˈniɲo/'],['llave','/ˈʝaβe/'],['hola','/ˈola/'],['agua','/ˈaɣwa/'],['zapato','/θaˈpato/'],['mucho','/ˈmutʃo/'],['gente','/ˈxente/']],
 de: [['ich','/ɪç/'],['acht','/axt/'],['Schule','/ˈʃuːlə/'],['Zeit','/tsaɪt/'],['schön','/ʃøːn/'],['über','/ˈyːbɐ/'],['heute','/ˈhɔʏtə/'],['Wasser','/ˈvasɐ/'],['Vater','/ˈfaːtɐ/'],['Liebe','/ˈliːbə/']],
 it: [['gnocchi','/ˈɲɔkki/'],['figlio','/ˈfiʎʎo/'],['scena','/ˈʃɛːna/'],['pizza','/ˈpittsa/'],['chiesa','/ˈkjɛːza/'],['ghiaccio','/ˈɡjattʃo/'],['cena','/ˈtʃeːna/'],['nonno','/ˈnɔnno/'],['zaino','/ˈdzaino/'],['famiglia','/faˈmiʎʎa/']]
},
/* accento della parola: [sillabe, indice sillaba forte, IPA, significato] */
STRESS: {
 en: [[['ho','tel'],1,'/hoʊˈtel/','hotel'],[['de','vel','op'],1,'/dɪˈveləp/','sviluppare'],[['pho','to','graph'],0,'/ˈfoʊtəɡræf/','fotografia'],[['pho','tog','ra','phy'],1,'/fəˈtɒɡrəfi/','la fotografia (arte)'],[['com','fort','a','ble'],0,'/ˈkʌmftəbəl/','comodo'],[['ec','o','nom','ic'],2,'/ˌekəˈnɒmɪk/','economico'],[['com','pu','ter'],1,'/kəmˈpjuːtər/','computer'],[['en','gi','neer'],2,'/ˌendʒɪˈnɪər/','ingegnere'],[['cat','e','go','ry'],0,'/ˈkætəɡəri/','categoria'],[['in','ter','est','ing'],0,'/ˈɪntrəstɪŋ/','interessante'],[['veg','e','ta','ble'],0,'/ˈvedʒtəbəl/','verdura'],[['a','nal','y','sis'],1,'/əˈnæləsɪs/','analisi'],[['main','te','nance'],0,'/ˈmeɪntənəns/','manutenzione'],[['e','lec','tri','cal'],1,'/ɪˈlektrɪkəl/','elettrico'],[['e','lec','tri','cian'],2,'/ɪˌlekˈtrɪʃən/','elettricista'],[['tech','ni','cal'],0,'/ˈteknɪkəl/','tecnico'],[['me','chan','ic'],1,'/məˈkænɪk/','meccanico'],[['pro','ce','dure'],1,'/prəˈsiːdʒər/','procedura'],[['de','sign'],1,'/dɪˈzaɪn/','progetto'],[['e','vent'],1,'/ɪˈvent/','evento'],[['ho','ri','zon'],1,'/həˈraɪzən/','orizzonte'],[['in','dus','try'],0,'/ˈɪndəstri/','industria'],[['ad','vice'],1,'/ədˈvaɪs/','consiglio'],[['ca','ble'],0,'/ˈkeɪbəl/','cavo']],
 rule: {en:'In inglese l’accento non ha una regola fissa: va imparato parola per parola. Le sillabe senza accento diventano deboli (/ə/).',fr:'In francese l’accento cade sempre sull’ultima sillaba pronunciata: tutte le altre hanno la stessa forza.',es:'In spagnolo: parole che finiscono in vocale, n o s → accento sulla penultima; le altre → sull’ultima. Se c’è un accento scritto (á, é…) comanda lui.',de:'In tedesco l’accento di solito cade sulla prima sillaba della radice: KIN-der, AR-beit. I prefissi be-, ge-, ver- non sono mai accentati.',it:'In italiano l’accento cade spesso sulla penultima sillaba, ma non sempre: TA-vo-lo, cit-TÀ. Se la parola finisce con una vocale accentata, l’accento si scrive.'}
},
/* parole legate: [scritto, come si dice, IPA, esempio] */
CONN: {en: [['want to','wanna','/ˈwɑːnə/','I wanna go home.'],['going to','gonna','/ˈɡʌnə/','I’m gonna call him.'],['got to','gotta','/ˈɡɑːtə/','I gotta finish this job.'],['did you','didja','/ˈdɪdʒə/','Did you check the cable?'],['would you','wouldja','/ˈwʊdʒə/','Would you help me?'],['don’t know','dunno','/dəˈnoʊ/','I don’t know where it is.'],['let me','lemme','/ˈlemi/','Let me see.'],['give me','gimme','/ˈɡɪmi/','Give me the drawing.'],['kind of','kinda','/ˈkaɪndə/','It’s kind of heavy.'],['a lot of','a lotta','/əˈlɑːtə/','We have a lot of work.'],['an apple','a-napple','/əˈnæpəl/','Consonante + vocale si uniscono: an apple.'],['turn it off','tur-ni-toff','/ˌtɜːrnɪˈtɒf/','Turn it off, please.'],['check it out','che-ki-tout','/ˌtʃekɪˈtaʊt/','Check it out!'],['next day','nex day','/neks deɪ/','La t tra due consonanti quasi sparisce: next day.'],['what do you','whaddaya','/ˈwʌdəjə/','What do you need?']]},
/* forme deboli: [parola, forte, debole, esempio] */
WEAK: {en: [['to','/tuː/','/tə/','I need to go.'],['for','/fɔːr/','/fər/','This is for you.'],['can','/kæn/','/kən/','I can help you.'],['was','/wɒz/','/wəz/','It was late.'],['and','/ænd/','/ən/','fish and chips'],['of','/ɒv/','/əv/','a cup of tea'],['at','/æt/','/ət/','I’m at work.'],['them','/ðem/','/ðəm/','Call them later.'],['have','/hæv/','/əv/','You should have told me.'],['are','/ɑːr/','/ər/','They are ready.'],['some','/sʌm/','/səm/','Some water, please.'],['from','/frɒm/','/frəm/','I’m from Italy.']]},
/* intonazione: [frase, freccia, spiegazione] */
INTON: {en: [['Are you ready?','↗','Domanda sì/no: la voce sale alla fine.'],['Where do you work?','↘','Domanda con where, what, when…: la voce scende.'],['I work in a workshop.','↘','Frase normale: la voce scende alla fine.'],['You work here?','↗','Frase con la voce che sale: diventa una domanda o sorpresa.'],['Would you like tea or coffee?','↗ ↘','Scelta: sale sulla prima opzione e scende sull’ultima.'],['It’s ready, isn’t it?','↘','Chiedi conferma: la voce scende sulla coda.'],['Thank you!','↘','Ringraziamento: scende, deciso.'],['Sorry?','↗','Non hai capito: la voce sale.']]},
/* americano e britannico: [parola, USA, UK, nota] */
USUK: {en: [['tomato','/təˈmeɪtoʊ/','/təˈmɑːtəʊ/','a diversa'],['water','/ˈwɑːt̬ər/','/ˈwɔːtə/','in USA la t tra vocali suona quasi d'],['schedule','/ˈskedʒuːl/','/ˈʃedjuːl/','sk- in USA, sh- in UK'],['can’t','/kænt/','/kɑːnt/','a aperta in USA, a lunga in UK'],['car','/kɑːr/','/kɑː/','in UK la r finale non si sente'],['hot','/hɑːt/','/hɒt/','in USA la o sembra una a'],['better','/ˈbet̬ər/','/ˈbetə/','t morbida e r finale in USA'],['either','/ˈiːðər/','/ˈaɪðə/','i- in USA, ai- in UK'],['garage','/ɡəˈrɑːʒ/','/ˈɡærɑːʒ/','accento diverso'],['aluminum','/əˈluːmɪnəm/','/ˌæljʊˈmɪniəm/','in UK si scrive aluminium'],['route','/raʊt/','/ruːt/','rau-t in USA, ruut in UK'],['vitamin','/ˈvaɪtəmɪn/','/ˈvɪtəmɪn/','vai- / vi-'],['dance','/dæns/','/dɑːns/','a aperta / a lunga'],['Tuesday','/ˈtuːzdeɪ/','/ˈtjuːzdeɪ/','tu- / tiu-']]},
/* parole tecniche: [parola, IPA, come si legge, significato] */
TECH: {en: [['schedule','/ˈskedʒuːl/','SKÈ-giul (UK SHÈ-diul)','programma, orario'],['circuit','/ˈsɜːkɪt/','SÖR-chit','circuito'],['cable','/ˈkeɪbəl/','KÈI-bol','cavo'],['wire','/waɪər/','UÀI-er','filo'],['switch','/swɪtʃ/','suìc','interruttore'],['breaker','/ˈbreɪkər/','BRÈI-ker','interruttore automatico'],['fuse','/fjuːz/','fiùuz','fusibile'],['relay','/ˈriːleɪ/','RÌI-lei','relè'],['voltage','/ˈvoʊltɪdʒ/','VÒUL-tigg','tensione'],['ground','/ɡraʊnd/','gràund','terra, massa'],['panel','/ˈpænəl/','PÈ-nol','quadro elettrico'],['sensor','/ˈsensər/','SÈN-ser','sensore'],['motor','/ˈmoʊtər/','MÒU-ter','motore'],['PLC','/ˌpiː el ˈsiː/','pii-el-SII','PLC'],['gauge','/ɡeɪdʒ/','ghèig','calibro, manometro'],['measure','/ˈmeʒər/','MÈ-jer','misurare'],['screw','/skruː/','scrùu','vite'],['bolt','/boʊlt/','bòult','bullone'],['nut','/nʌt/','nat','dado'],['washer','/ˈwɒʃər/','UÒ-scer','rondella'],['wrench','/rentʃ/','rènc','chiave inglese'],['pliers','/ˈplaɪərz/','PLÀI-erz','pinze'],['drill','/drɪl/','dril','trapano'],['welding','/ˈweldɪŋ/','UÈL-ding','saldatura'],['thread','/θred/','thred (th)','filettatura'],['torque','/tɔːrk/','tòork','coppia di serraggio'],['width','/wɪdθ/','uìdth','larghezza'],['length','/leŋθ/','lènth','lunghezza'],['height','/haɪt/','hàit','altezza'],['hydraulic','/haɪˈdrɔːlɪk/','hai-DRÒ-lik','idraulico'],['pneumatic','/njuːˈmætɪk/','niu-MÈ-tik (p muta)','pneumatico'],['maintenance','/ˈmeɪntənəns/','MÈIN-te-nens','manutenzione'],['drawing','/ˈdrɔːɪŋ/','DRÒ-ing','disegno, schema'],['tool','/tuːl/','tùul','attrezzo']]},
/* numeri e sigle: [scritto, come si dice] */
NUMS: {en: [['0.5 mm','zero point five millimetres'],['3/4','three quarters'],['1,250','one thousand two hundred and fifty'],['24 V','twenty-four volts'],['230 V AC','two hundred and thirty volts A C'],['M8 × 20','M eight by twenty'],['50%','fifty percent'],['−5 °C','minus five degrees Celsius'],['12/03/2026','the twelfth of March, twenty twenty-six (UK)'],['3:45','three forty-five, or a quarter to four'],['1st, 2nd, 3rd','first, second, third'],['2026','twenty twenty-six'],['ISO 9001','I S O nine thousand and one'],['10 kW','ten kilowatts'],['IP65','I P six five']]},
/* parole per lo spelling di codici */
SPK: {
 en:{d:['zero','one','two','three','four','five','six','seven','eight','nine'],'-':'dash','/':'slash','.':'dot','_':'underscore','@':'at',',':'comma','+':'plus'},
 fr:{d:['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf'],'-':'tiret','/':'barre oblique','.':'point','_':'tiret bas','@':'arobase',',':'virgule','+':'plus'},
 es:{d:['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve'],'-':'guion','/':'barra','.':'punto','_':'guion bajo','@':'arroba',',':'coma','+':'más'},
 de:{d:['null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun'],'-':'Bindestrich','/':'Schrägstrich','.':'Punkt','_':'Unterstrich','@':'at',',':'Komma','+':'plus'},
 it:{d:['zero','uno','due','tre','quattro','cinque','sei','sette','otto','nove'],'-':'trattino','/':'barra','.':'punto','_':'trattino basso','@':'chiocciola',',':'virgola','+':'più'}
}
});
