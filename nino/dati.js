/* Spiegalo a Nino: argomenti. Tutto e scritto prima, nessuna IA e nessun invio: le spiegazioni restano sul dispositivo.
   idee: [nome, parole spia (servono solo a scegliere la domanda), domanda di Nino]
   cantonate: [frase sbagliata di Nino, risposta giusta]  vere: [frase giusta di Nino, perche]  vita: [domanda, risposta]  buona: spiegazione di confronto */
(function (g) {
g.NINO = [
{ id: "radici", mat: "Aritmetica", t: "Quadrati e radici", per: "giovedì 7/01, interrogazione", link: ["/vedico/", "Missione radici vediche"],
  chiedi: "Cos'è un quadrato di un numero? E la radice, come la trovi senza le tavole? Fammi vedere con 784.",
  idee: [
    ["Quadrato: il numero per se stesso", ["per se stesso", "28 per 28", "due volte", "moltiplic"], "Aspetta, 28 al quadrato vuol dire 28 per che cosa?"],
    ["La radice torna indietro dal quadrato", ["torna indietro", "contrario", "inverso", "inversa", "al quadrato fa", "al quadrato da"], "E la radice cosa c'entra con il quadrato?"],
    ["Gruppi di due cifre da destra", ["grupp", "a due a due", "coppi", "divido le cifre"], "Da dove comincio? Le cifre di 784 come le divido?"],
    ["L'ultima cifra dà due candidate", ["ultima cifra", "finisce", "candidat", "2 o 8", "22", "unita"], "784 finisce in 4. Allora con che cifra può finire la radice?"],
    ["Il confronto con il numero che finisce in 5", ["25 per 25", "625", "finisce in 5", "confront", "numero di mezzo"], "Mi restano 22 e 28. Come faccio a sapere qual è quello giusto?"]],
  cantonate: [
    ["Ho capito! 7 al quadrato fa 14, perché è 7 due volte.", "7 al quadrato è 7 × 7 = 49. Con 7 + 7 = 14 hai fatto il doppio, non il quadrato."],
    ["Allora 2 al cubo fa 6, perché 2 per 3 fa 6.", "2 al cubo è 2 × 2 × 2 = 8. Il 3 dice quante volte scrivi il 2, non per quanto lo moltiplichi."],
    ["784 finisce in 4, quindi la radice finisce per forza in 2.", "Può finire in 2 o in 8, perché anche 8 × 8 = 64 finisce in 4. Poi si confronta con 25 × 25 = 625: 784 è più grande, quindi 28."]],
  vere: [["La radice quadrata di 81 è 9.", "9 × 9 = 81."], ["12 al quadrato fa 144.", "12 × 12 = 144."], ["Un quadrato che finisce in 5 ha la radice che finisce in 5.", "5 è l'unica cifra che al quadrato finisce in 5."]],
  vita: ["Prova tu con 3136: che radice ha?", "31 | 36. Dentro 31 ci sta 25, quindi la radice comincia con 5. Finisce in 6: 54 o 56. 55 × 55 = 3025 e 3136 è più grande: 56."],
  buona: "Un numero al quadrato è il numero moltiplicato per se stesso. La radice torna indietro: cerca il numero che al quadrato fa quello. Per 784 divido le cifre a due a due da destra: 7 | 84. Dentro 7 ci sta 4, cioè 2 × 2, quindi la radice è un 20 e qualcosa. 784 finisce in 4: può essere 22 o 28. Faccio 25 × 25 = 625. 784 è più grande, quindi è 28." },

{ id: "radicimente", mat: "Matematica", t: "Radici a mente, il trucco", per: "allenarti sulle radici, anche senza calcolatrice", link: null,
  chiedi: "Quanto fa la radice di 87? Non è un numero preciso! Come fai a trovarla a mente?",
  idee: [
    ["Il quadrato perfetto appena sotto", ["quadrato", "81", "sotto"], "Da che numero parti?"],
    ["La differenza va sopra la linea", ["differenza", "meno", "avanza", "6"], "E quello che avanza da 81 a 87, dove lo metti?"],
    ["Il doppio della radice va sotto", ["doppio", "18", "per 2", "per due"], "E sotto la linea di frazione cosa scrivi?"],
    ["Si sommano", ["somm", "aggiung", "9,33", "più"], "Adesso hai un 9 e una frazione. Che ci fai?"],
    ["È un valore approssimato", ["approssim", "circa", "quasi", "vicin"], "Ma viene giusta giusta?"]],
  cantonate: [
    ["Sotto la linea di frazione metto 9, cioè la radice.", "Ci va il doppio della radice: 9 × 2 = 18."],
    ["Con il trucco la radice di 87 viene esatta.", "È approssimata: il trucco dà 9,33, il valore vero è circa 9,327."],
    ["Per la radice di 39 parto da 49.", "Parti dal quadrato appena sotto: 36, che è 6 × 6."]],
  vere: [
    ["La radice di 39 è circa 6,25.", "36 è 6 × 6, avanza 3, il doppio di 6 è 12: 3 : 12 = 0,25."],
    ["La radice di 87 sta tra 9 e 10.", "9 × 9 = 81 e 10 × 10 = 100: 87 sta in mezzo."],
    ["Con i numeri molto piccoli il trucco sbaglia di più.", "Per la radice di 2 dà 1,5, ma il valore vero è circa 1,41."]],
  vita: ["Un'aiuola quadrata ha l'area di 30 metri quadrati. Quanto è lungo il lato, a mente?", "25 è 5 × 5, avanza 5, il doppio di 5 è 10: 5 : 10 = 0,5. Il lato è circa 5,5 metri."],
  buona: "Per la radice di 87 cerco il quadrato perfetto appena sotto: 81, che è 9 × 9. Quindi comincia con 9. Poi faccio la differenza, 87 meno 81, cioè 6, e la metto sopra la linea di frazione. Sotto metto il doppio di 9, cioè 18. 6 : 18 fa circa 0,33. Lo sommo a 9 e trovo 9,33. È un valore approssimato, ma molto vicino a quello vero." },

{ id: "triangoli", mat: "Geometria", t: "Area del triangolo ed Erone", per: "venerdì 8/01, esercizi sui triangoli", link: ["/erone/", "Missione Erone"],
  chiedi: "Come trovi quanto è grande un triangolo? E se non sai l'altezza ma hai i tre lati?",
  idee: [
    ["Base per altezza diviso 2", ["diviso 2", "diviso due", "la meta", "/2", ": 2"], "Base per altezza e basta? Quello non è il rettangolo?"],
    ["Perché si divide per 2", ["meta di un", "meta del", "due triangoli", "parallelogramma", "rettangolo"], "Ma perché proprio diviso 2?"],
    ["Erone si usa con i tre lati", ["tre lati", "3 lati", "erone"], "E quando uso quel signore, Erone?"],
    ["Il semiperimetro", ["semiperimetro", "meta del perimetro"], "Cos'è la p della formula?"],
    ["Differenze, prodotto e radice", ["radice", "differenz", "p meno"], "Ho trovato p. E adesso cosa faccio, fino alla fine?"]],
  cantonate: [
    ["Quindi per l'area del triangolo basta fare base per altezza.", "Manca il diviso 2. Base per altezza è il rettangolo o il parallelogramma: il triangolo è la metà."],
    ["Nella formula di Erone, p è il perimetro intero.", "p è il semiperimetro, cioè metà del perimetro. Lati 6, 8 e 10: il perimetro è 24, p è 12."],
    ["Se ho l'area e la base, l'altezza è area diviso base.", "Prima devi raddoppiare l'area: altezza = area × 2 : base."]],
  vere: [["Un triangolo con base 10 e altezza 6 ha area 30.", "10 × 6 = 60, diviso 2 fa 30."], ["Con Erone non serve conoscere l'altezza.", "Bastano i tre lati."], ["L'ultimo passo di Erone è la radice quadrata.", "Prima fai il prodotto, poi la radice."]],
  vita: ["Un triangolo ha i lati di 6, 8 e 10 cm. Quanto fa l'area con Erone?", "p = 24 : 2 = 12. Poi 12 × 6 × 4 × 2 = 576. La radice di 576 è 24: l'area è 24 cm²."],
  buona: "L'area del triangolo è base per altezza diviso 2, perché due triangoli uguali formano un parallelogramma. Se ho solo i tre lati uso Erone. Sommo i lati e divido per 2: è il semiperimetro p. Poi faccio p meno ogni lato, moltiplico p per le tre differenze e alla fine faccio la radice quadrata." },

{ id: "baricentro", mat: "Scienze", t: "Baricentro ed equilibrio", per: "la prossima lezione di scienze", link: ["/baricentro/", "Missione baricentro"],
  chiedi: "Perché certe cose stanno in piedi e altre cadono? Cos'è il baricentro?",
  idee: [
    ["Il punto dove si concentra il peso", ["concentra", "centro di gravita", "tutto il peso", "punto del peso"], "Il baricentro è un punto? E cosa c'è lì?"],
    ["Verticale dentro la base d'appoggio", ["base d'appoggio", "base di appoggio", "dentro la base", "verticale"], "La torre inclinata è tutta storta. Perché non cade?"],
    ["Le forze si annullano", ["annull", "somma zero", "zero", "reazione", "spinge in su"], "Il libro pesa. Perché non sfonda il tavolo?"],
    ["Stabile, instabile, indifferente", ["stabile", "instabile", "indifferente"], "Se sposto un pochino una cosa in equilibrio, cosa può succedere?"]],
  cantonate: [
    ["Le cose pesanti non cadono mai, perché il peso le tiene giù.", "Conta dove cade la verticale del baricentro. Se esce dalla base d'appoggio, cade anche un armadio pesantissimo."],
    ["Il baricentro è sempre esattamente a metà dell'oggetto.", "Solo se è regolare e fatto tutto uguale. Se una parte pesa di più, il baricentro si sposta verso quella parte."],
    ["Se la torre è storta, vuol dire che non ha il baricentro.", "Il baricentro ce l'hanno tutti gli oggetti. La torre sta in piedi perché la sua verticale cade ancora dentro la base."]],
  vere: [["Se allargo la base, un oggetto è più stabile.", "La verticale del baricentro resta dentro più facilmente."], ["Un po' d'acqua in fondo alla lattina abbassa il baricentro.", "Il peso sta in basso, quindi il baricentro scende."], ["Un cartoncino appeso nel suo baricentro resta come lo metto.", "È l'equilibrio indifferente."]],
  vita: ["Sei in piedi su un autobus che si muove. Perché con i piedi larghi stai più fermo?", "Allarghi la base d'appoggio. Così la verticale del baricentro resta dentro più facilmente."],
  buona: "Un corpo sta fermo quando le forze si annullano: il libro pesa, il tavolo spinge in su. Il baricentro è il punto dove si concentra il peso di un corpo. Un oggetto sta in piedi se la verticale che scende dal baricentro cade dentro la base d'appoggio. Se esce, cade. La torre inclinata è storta, ma la verticale è ancora dentro. L'equilibrio può essere stabile se torna com'era, instabile se cade, indifferente se resta dove lo metto." },

{ id: "archi", mat: "Arte", t: "Archi e volte", per: "la verifica di arte di gennaio", link: ["/arco/", "Missione arco"],
  chiedi: "Come fa un arco di pietra a stare su senza colla? E cos'è una volta?",
  idee: [
    ["I conci si schiacciano a vicenda", ["conci", "schiacci", "compression", "spingono"], "Di che pezzi è fatto l'arco? E perché non scivolano giù?"],
    ["La chiave di volta", ["chiave"], "C'è un pezzo più importante degli altri?"],
    ["A tutto sesto: un semicerchio", ["semicerchio", "mezzo cerchio", "tutto sesto", "compasso"], "Che forma ha l'arco a tutto sesto?"],
    ["Volta a botte", ["botte", "mezzo cilindro"], "E se allungo un arco come un tunnel, come si chiama?"],
    ["Volta a crociera", ["crociera", "quattro pilastri"], "Ho sentito dire crociera. È una nave?"]],
  cantonate: [
    ["La chiave di volta si mette per prima, così regge tutto il resto.", "Si mette per ultima, in alto. Prima i conci stanno su grazie alla centina di legno."],
    ["La volta a botte appoggia su quattro pilastri.", "La volta a botte appoggia su due muri. Sui quattro pilastri appoggia la volta a crociera."],
    ["Nell'arco le pietre vengono tirate, come una corda.", "Vengono schiacciate una contro l'altra: è la compressione. Per questo l'arco regge."]],
  vere: [["La centina è una struttura di legno che regge l'arco mentre lo costruisci.", "Si toglie dopo aver messo la chiave di volta."], ["I conci hanno la forma di un trapezio.", "Più larghi fuori e più stretti dentro: così non scivolano giù."], ["La volta a crociera è fatta di quattro unghie.", "Con i quattro fusi si fa quella a padiglione."]],
  vita: ["In una chiesa vuoi aprire grandi finestre nei muri. Scegli la volta a botte o a crociera?", "A crociera: il peso va sui quattro pilastri, quindi nei muri si possono aprire finestre."],
  buona: "L'arco è fatto di conci, pietre a forma di trapezio che si schiacciano una contro l'altra. In alto c'è la chiave di volta, che si mette per ultima. A tutto sesto vuol dire a semicerchio. Se allungo l'arco ottengo la volta a botte, che appoggia su due muri. La volta a crociera scarica il peso su quattro pilastri." },

{ id: "monasteri", mat: "Arte", t: "I monasteri", per: "lunedì 11/01, poi la verifica", link: null,
  chiedi: "Cos'era un monastero intorno all'anno Mille? Chi ci viveva e cosa facevano tutto il giorno?",
  idee: [
    ["Come piccole città, fuori dalle città", ["piccola citta", "piccole citta", "fuori dall"], "Dov'erano i monasteri? E perché la prof dice che erano come piccole città?"],
    ["Monaci e abate", ["abate", "monaci"], "Chi comandava lì dentro?"],
    ["Chiesa e chiostro", ["chiostro", "chiesa"], "Qual era il cuore del monastero? E quel cortile con le colonne?"],
    ["Amanuensi, miniaturisti e rilegatori", ["amanuens", "miniatur", "rilega", "copia"], "Non c'era la stampante. Come facevano i libri?"],
    ["Ospitavano i pellegrini", ["pellegrin", "ospita"], "Ci dormiva anche qualcuno che non era monaco?"]],
  cantonate: [
    ["Gli amanuensi erano quelli che facevano i disegni nei libri.", "I disegni li facevano i miniaturisti. Gli amanuensi copiavano il testo a mano. I rilegatori mettevano insieme le pagine e la copertina."],
    ["Il chiostro era la stanza dove si scrivevano i libri.", "Il chiostro è il cortile con intorno il colonnato coperto. I libri si scrivevano nello scriptorium."],
    ["I pellegrinaggi erano gare per vedere chi camminava di più.", "Erano cammini di fede e di penitenza. I monasteri lungo la strada davano riposo e cibo."]],
  vere: [["L'abate era il capo del monastero.", "Guidava la comunità dei monaci."], ["Nei monasteri si copiavano libri che altrimenti si sarebbero persi.", "È grazie agli amanuensi se leggiamo ancora molti testi antichi."], ["I monasteri potevano ospitare i pellegrini.", "Molti stavano lungo le vie dei pellegrinaggi."]],
  vita: ["Perché lo scriptorium aveva finestre grandi?", "Non c'era la luce elettrica: per copiare e disegnare serviva la luce del giorno."],
  buona: "I monasteri nascono fuori dalle città e sono come piccole città. Ci vivono i monaci, guidati dall'abate. Il cuore è la chiesa, con accanto il chiostro, un cortile con il colonnato coperto. Nello scriptorium gli amanuensi copiano i libri a mano, i miniaturisti li illustrano e i rilegatori li mettono insieme. I monasteri ospitano anche i pellegrini." },

{ id: "romanico", mat: "Arte", t: "Il romanico", per: "lunedì 11/01, pagina 17, poi la verifica", link: null,
  chiedi: "Cos'è il romanico? Come riconosco una cattedrale romanica quando ci passo davanti?",
  idee: [
    ["La cattedrale è l'edificio simbolo", ["cattedral"], "Qual è l'edificio più importante del romanico?"],
    ["Archi a tutto sesto, volte e pareti spesse", ["tutto sesto", "volta", "volte", "pareti spesse", "muri spessi"], "E com'è fatta? I muri sono sottili o grossi?"],
    ["Dentro: navate e campate", ["navat", "campat"], "Quando entro, lo spazio com'è diviso?"],
    ["Wiligelmo e Antelami", ["wiligelmo", "antelami"], "Chi erano gli scultori famosi?"],
    ["Scultura e pittura insegnano", ["didattic", "insegna", "spiega"], "Perché riempivano le chiese di figure?"]],
  cantonate: [
    ["Le chiese romaniche hanno muri sottili e leggeri.", "Hanno pareti spesse, che reggono il peso delle volte."],
    ["Wiligelmo era un pittore.", "Era uno scultore, come Benedetto Antelami. Il suo stile è semplice ed espressivo."],
    ["Il romanico è identico in tutta Italia.", "Cambia con le tradizioni e i materiali: loggette e archetti al Nord, fasce di due colori in Toscana, mosaici in Sicilia."]],
  vere: [
    ["La volta a crociera si usa nelle cattedrali romaniche.", "È una delle caratteristiche dell'interno, con le navate divise in campate."],
    ["In Sicilia si vede l'influenza araba e bizantina, soprattutto nei mosaici.", "È la caratteristica del romanico siciliano."],
    ["Le figure nelle chiese servivano anche a insegnare la fede.", "È la funzione didattica: immagini semplici e grandi, che tutti capivano."]],
  vita: ["Vedi una chiesa a Pisa con la facciata a strisce chiare e scure. Che indizio è?", "Le fasce di due colori sono tipiche del romanico di Pisa e della Toscana."],
  buona: "Il romanico è lo stile delle grandi cattedrali costruite intorno all'anno Mille. Riprende dall'architettura romana l'arco a tutto sesto e la volta a botte, usa la volta a crociera e ha pareti spesse. Dentro, lo spazio è diviso in navate, e le navate in campate. Gli scultori più importanti sono Wiligelmo e Benedetto Antelami. Scultura e pittura hanno una funzione didattica: spiegano la fede con immagini semplici." },

{ id: "crisi", mat: "Storia", t: "Il Seicento: la crisi", per: "la verifica di storia al rientro", link: ["/seicento/", "Missione Seicento"],
  chiedi: "Perché dicono che il Seicento è stato un secolo di crisi? Cosa succedeva alla gente?",
  idee: [
    ["Carestie, guerre ed epidemie", ["carest", "epidemi", "peste", "guerr"], "Quali erano i guai più grossi?"],
    ["Un guaio tira l'altro", ["alimentano", "a vicenda", "circolo vizioso", "peggior", "debol", "tira l'altr"], "Ma erano guai separati, o uno faceva peggiorare l'altro?"],
    ["Eserciti più grandi, armi da fuoco", ["esercit", "cannon", "artiglieria", "armi da fuoco"], "Le guerre erano come quelle dei cavalieri?"],
    ["La crisi spinge a cambiare", ["migliora", "innov", "igiene", "agricol", "strade"], "Quindi è andato tutto male, per cento anni?"]],
  cantonate: [
    ["Con la carestia la gente mangiava poco, però si ammalava di meno.", "Il contrario: chi mangia poco è debole e si ammala più facilmente. Così la carestia aiuta l'epidemia."],
    ["Nel Seicento i soldati contavano solo se erano bravissimi con la spada.", "Con i cannoni e le armi da fuoco conta meno la bravura del singolo. Gli eserciti diventano grandi e costosi."],
    ["Se c'è una crisi, non migliora niente.", "La crisi spinge anche a cambiare: nella seconda metà del secolo migliorano igiene, strade e tecniche agricole."]],
  vere: [["Gli eserciti in marcia portavano anche le malattie.", "I soldati si spostavano e diffondevano il contagio."], ["Nel Seicento gli eserciti diventano più numerosi e più costosi.", "Servono più soldati, armi e denaro."], ["La crisi ha spinto anche a cambiare.", "Migliorano igiene, strade e agricoltura."]],
  vita: ["Un esercito attraversa un paese. Fai due esempi di come peggiora la vita di chi ci abita.", "Distrugge i campi e prende il cibo, quindi arriva la fame. E i soldati possono portare le malattie da un posto all'altro."],
  buona: "Il Seicento è un secolo di crisi perché arrivano carestie, guerre ed epidemie, e una fa peggiorare l'altra. Chi mangia poco si ammala di più. Gli eserciti distruggono i campi e portano malattie. Le guerre costano di più, perché ci sono cannoni ed eserciti numerosi. Però la crisi spinge anche a migliorare igiene, strade e agricoltura." },

{ id: "mondo", mat: "Storia", t: "Il Seicento: mondo, scienza e barocco", per: "la verifica di storia al rientro", link: ["/seicento/", "Missione Seicento"],
  chiedi: "Cosa succedeva fuori dall'Europa nel Seicento? E cosa hanno scoperto gli scienziati?",
  idee: [
    ["Economia-mondo: centro e periferie", ["economia mondo", "economia-mondo", "periferi", "al centro"], "Economia-mondo è una parola difficile. Chi stava al centro e chi in periferia?"],
    ["Colonie e nativi americani", ["colon", "nativi", "pellegrini", "indiani"], "Chi è andato a vivere in America del Nord? E chi c'era già?"],
    ["Commercio triangolare e schiavi", ["triangolare", "schiav", "tratta"], "Perché il commercio si chiama triangolare?"],
    ["Galileo, Newton e l'esperimento", ["galileo", "newton", "sperimental", "esperiment"], "Come facevano gli scienziati a sapere se una cosa era vera?"],
    ["Il barocco vuole stupire", ["barocco", "stupi", "meravigli"], "E l'arte com'era?"]],
  cantonate: [
    ["Il commercio triangolare si chiama così perché vendevano oggetti a triangolo.", "Il viaggio ha tre lati: merci dall'Europa all'Africa, persone rese schiave dall'Africa all'America, zucchero, tabacco e cotone dall'America all'Europa."],
    ["Nell'economia-mondo le colonie erano la parte più ricca.", "Il centro ricco era l'Europa del Nord. Le colonie erano le periferie povere, che mandavano materie prime."],
    ["Galileo diceva: se una cosa è scritta nei libri antichi, è vera di sicuro.", "Galileo osserva, fa un'ipotesi e la controlla con gli esperimenti."]],
  vere: [["Newton ha spiegato la gravitazione universale.", "È la forza con cui i corpi si attirano."], ["I padri pellegrini arrivano in America nel 1620.", "Erano puritani inglesi."], ["Le accademie servivano agli scienziati per scambiarsi le scoperte.", "Erano luoghi di incontro."]],
  vita: ["Vuoi scoprire se un pallone cade più in fretta quando è più gonfio. Come faresti, alla maniera di Galileo?", "Faccio un'ipotesi, poi provo: stesso pallone, stessa altezza, più volte, cambiando solo quanto è gonfio. Misuro e confronto."],
  buona: "Nel Seicento nasce l'economia-mondo: l'Europa del Nord è il centro ricco e le colonie sono le periferie povere. In America del Nord arrivano coloni inglesi, olandesi e francesi, che tolgono le terre ai nativi. Con il commercio triangolare gli africani vengono portati come schiavi in America. Galileo usa gli esperimenti e Newton spiega la gravitazione. L'arte barocca vuole stupire." },

{ id: "trentanni", mat: "Storia", t: "La guerra dei Trent'anni", per: "la verifica al rientro, capitolo 5, pagine 134 e 135", link: null,
  chiedi: "Cos'è stata la guerra dei Trent'anni? Chi ha vinto e cosa è cambiato in Europa?",
  idee: [
    ["Dal 1618 al 1648", ["1618", "1648", "trent'anni", "trenta anni"], "Quando comincia e quando finisce?"],
    ["Prima la religione, poi il potere in Europa", ["cattolic", "protestant", "predominio", "comandare in europa"], "Perché litigavano? Solo per la religione?"],
    ["La pace di Vestfalia: su la Francia, giù la Spagna", ["vestfalia", "francia"], "Com'è finita? Chi ci ha guadagnato?"],
    ["Tasse e rivolte, la Fronda", ["tasse", "rivolt", "fronda"], "E la gente era contenta di pagare la guerra?"],
    ["La Spagna in crisi, l'Olanda in ascesa", ["olanda", "olandes", "paesi bassi", "amsterdam", "rendita"], "Dopo la guerra, chi diventa ricco e chi va in crisi?"]],
  cantonate: [
    ["La guerra è finita con la vittoria della Spagna, che è diventata più forte.", "La Spagna perde territori. È la Francia che si ingrandisce e diventa la nuova grande potenza."],
    ["La Spagna era ricca perché investiva bene l'oro delle colonie.", "La classe dirigente viveva di rendita, senza investire. Quando arrivano meno metalli preziosi, esplode la crisi."],
    ["Nella Fronda i contadini hanno cacciato il re per sempre.", "La corte deve fuggire, ma poi i nobili temono di perdere i privilegi e fanno finire la rivolta."]],
  vere: [
    ["Nel Seicento Amsterdam è al centro dei commerci mondiali.", "Diventa il porto più importante d'Europa, grazie anche ai canali."],
    ["All'inizio la guerra riguarda gli Stati cattolici e protestanti dell'Impero.", "Poi si allarga e la religione passa in secondo piano."],
    ["Dal 1639 il Giappone vieta agli stranieri di abitare nel Paese.", "Lo decidono i Tokugawa, la famiglia che ha il potere come shogun."]],
  vita: ["Un re deve pagare una guerra lunghissima. Da dove prende i soldi, e cosa rischia?", "Aumenta le tasse. I contadini, già in crisi, possono ribellarsi, come succede in Francia, Spagna e Italia meridionale."],
  buona: "La guerra dei Trent'anni va dal 1618 al 1648. Comincia tra principi cattolici e protestanti dell'Impero, poi diventa una guerra per il predominio in Europa. Finisce con la pace di Vestfalia: la Francia diventa una grande potenza, la Spagna perde territori. Per pagarla i re aumentano le tasse e scoppiano rivolte, come la Fronda. La Spagna va in crisi, mentre i Paesi Bassi diventano ricchi con i commerci." },

{ id: "alimenti", mat: "Tecnologia", t: "Pane, pasta e latte", per: "giovedì 7/01, pagine 225 e 228", link: ["/alimenti/", "Missione alimenti"],
  chiedi: "Come si arriva dal grano al pane e alla pasta? E perché certo latte sta fuori dal frigo?",
  idee: [
    ["Grano duro e grano tenero", ["duro", "tenero", "semola"], "La farina della pasta è uguale a quella del pane?"],
    ["Le fasi del pane", ["lievit", "impast", "forno", "cuoce", "cottura"], "Cosa succede tra la farina e il pane caldo?"],
    ["Trafilatura ed essiccatura", ["trafil", "essicc", "asciug"], "Come fanno a fare i buchi nei maccheroni?"],
    ["Latte pastorizzato e UHT", ["pastorizz", "uht", "140"], "Perché un latte sta in frigo e un altro sullo scaffale?"],
    ["Yogurt e burro", ["yogurt", "ferment", "burro", "panna"], "E lo yogurt da dove salta fuori?"]],
  cantonate: [
    ["La farina 00 è quella con più fibre.", "È il contrario: la 00 è la più raffinata. Quella con più fibre è l'integrale."],
    ["DOP e IGP sono la stessa cosa.", "DOP: tutte le fasi si fanno nel territorio d'origine. IGP: basta almeno una fase in quel territorio."],
    ["Il latte UHT sta fuori dal frigo anche dopo che l'hai aperto.", "Solo finché è chiuso. Dopo averlo aperto va in frigo."]],
  vere: [["Per la pasta si usa la semola di grano duro.", "Il grano tenero serve per pane e dolci."], ["La trafilatura dà la forma alla pasta.", "L'impasto passa attraverso i fori della trafila."], ["Nello yogurt il lattosio diventa acido lattico.", "Lo fanno i fermenti lattici."]],
  vita: ["Al supermercato vedi un latte in frigo che scade fra pochi giorni e uno sullo scaffale che dura mesi. Cosa è cambiato?", "Il primo è pastorizzato, scaldato a 75-85 gradi. Il secondo è UHT, a 140 gradi per pochi secondi: chiuso, si conserva fuori dal frigo."],
  buona: "Dal grano si ottiene la farina. Con il grano tenero si fa il pane: si impasta con acqua, lievito e sale, si lascia lievitare e si cuoce in forno. Con la semola di grano duro si fa la pasta: l'impasto passa nelle trafile, che danno la forma, poi si essicca. Il latte pastorizzato va in frigo. Quello UHT è scaldato a 140 gradi e chiuso sta fuori. Con i fermenti il latte diventa yogurt, con la panna si fa il burro." },

{ id: "formaggio", mat: "Tecnologia", t: "Come nasce il formaggio", per: "giovedì 7/01, pagine 225 e 228, dalle lezioni della prof", link: null,
  chiedi: "Il latte è liquido e il formaggio è solido. Cosa succede in mezzo?",
  idee: [
    ["Il caglio", ["caglio"], "Cosa ci metti nel latte per farlo diventare formaggio?"],
    ["La coagulazione", ["coagul", "solid", "rappr"], "E il latte cosa fa quando arriva il caglio?"],
    ["Da dove viene il caglio", ["vitello", "stomaco", "muff", "piant", "fico"], "Ma il caglio dove lo trovano?"],
    ["Si rompe la cagliata", ["cagliata"], "Poi hai un blocco morbido: cosa ne fai?"],
    ["Pasta molle, semiduri e duri", ["stagion", "molle", "semidur", "duro", "duri"], "Perché lo stracchino è morbido e il Parmigiano no?"]],
  cantonate: [
    ["Il caglio serve a dare il colore al formaggio.", "Serve a far coagulare il latte: gli enzimi si agganciano alla caseina, una proteina del latte."],
    ["Il caglio si trova solo negli animali.", "Può venire dallo stomaco dei vitelli e dei caprini che bevono ancora il latte, dalle muffe o dalle piante, come il fico."],
    ["Più un formaggio stagiona, più diventa morbido.", "È il contrario: stagionando diventa più duro e più saporito."]],
  vere: [
    ["La caseina è una proteina del latte.", "È quella a cui si aggancia il caglio."],
    ["Lo stracchino è un formaggio a pasta molle.", "Si confeziona subito dopo aver rotto la cagliata."],
    ["Il Parmigiano Reggiano è un formaggio duro e stagionato.", "È anche più ricco di proteine dei formaggi a pasta molle."]],
  vita: ["Ti fai un taglietto e dopo un po' il sangue si ferma da solo. Cosa ha in comune con il formaggio?", "La coagulazione: un liquido diventa più solido. Nel sangue c'entrano le piastrine, nel latte il caglio."],
  buona: "Per fare il formaggio si aggiunge al latte il caglio, che contiene enzimi. Il caglio si aggancia alla caseina e il latte coagula: da liquido diventa solido. Può venire dallo stomaco del vitello, dalle muffe o dalle piante. Poi si rompe la cagliata. I formaggi a pasta molle, come lo stracchino, sono pronti subito. Gli altri si mettono in forma e si lasciano stagionare: diventano semiduri o duri, come il Parmigiano Reggiano." },

{ id: "alberi", mat: "Scienze", t: "Gli alberi sono fatti d'aria", per: "la tua curiosità, scienze", link: null,
  chiedi: "Un albero pesa tantissimo. Ma tutto quel legno da dove arriva? Lo mangia dalla terra?",
  idee: [
    ["L'esperimento di Van Helmont", ["van helmont", "esperimento", "vaso", "pesò", "pesato"], "Come hanno fatto a scoprirlo?"],
    ["La terra non si consuma", ["terra", "terreno"], "Quindi nel vaso la terra è sparita?"],
    ["L'anidride carbonica dell'aria", ["anidride", "aria", "co2"], "E allora il legno da cosa è fatto?"],
    ["La fotosintesi con luce e acqua", ["fotosintesi", "luce", "sole", "acqua"], "E chi gli dà la forza per costruirlo?"],
    ["Le foglie liberano ossigeno", ["ossigeno"], "E l'albero butta fuori qualcosa?"]],
  cantonate: [
    ["L'albero cresce mangiando la terra.", "Dalla terra prende acqua e pochi sali minerali. Il grosso del legno nasce dall'anidride carbonica dell'aria."],
    ["Van Helmont scoprì che il legno viene dall'aria.", "Lui pensò che venisse solo dall'acqua. Il ruolo dell'aria e della luce si è capito dopo."],
    ["Con la fotosintesi la pianta consuma ossigeno e produce anidride carbonica.", "È il contrario: usa anidride carbonica e acqua, con la luce, e libera ossigeno."]],
  vere: [
    ["In cinque anni l'albero di Van Helmont crebbe di decine di chili, ma la terra calò pochissimo.", "È proprio questo che fece capire che il legno non viene dalla terra."],
    ["La fotosintesi avviene soprattutto nelle foglie.", "Lì c'è la clorofilla, che cattura la luce."],
    ["Il legno contiene energia che arriva dal Sole.", "Quando brucia, quell'energia esce come calore e luce."]],
  vita: ["Accendi il caminetto con un pezzo di legno. Da dove arriva il calore che senti?", "Dalla luce del Sole che l'albero ha catturato con la fotosintesi e messo da parte nel legno."],
  buona: "Nel Seicento Van Helmont piantò un alberello in un vaso e dopo cinque anni lo pesò: era cresciuto di decine di chili, ma la terra era quasi la stessa. Quindi il legno non viene dalla terra. Viene soprattutto dall'anidride carbonica dell'aria. Con la fotosintesi le foglie usano la luce del Sole, l'acqua e l'anidride carbonica per costruire la pianta, e liberano ossigeno." },

{ id: "settori", mat: "Geografia", t: "I tre settori dell'economia", per: "ripassare quando vuoi", link: ["/settori/", "Missione settori"],
  chiedi: "Cos'è il settore secondario? E perché secondario, c'è anche un primo?",
  idee: [
    ["Il secondario trasforma", ["trasform"], "Ma una fabbrica, alla fine, cosa fa alle cose che le arrivano?"],
    ["Le materie prime", ["materie prime", "materia prima"], "E le cose da trasformare come si chiamano?"],
    ["Il primario prende dalla natura", ["primario", "agricoltura", "natura"], "Allora il primo settore qual è?"],
    ["Il terziario offre servizi", ["terziario", "serviz"], "E la pizzeria e il dottore dove li metto?"],
    ["Un esempio di industria o artigianato", ["pastificio", "mulino", "fabbrica", "falegname", "caseificio", "acciaieria"], "Mi fai un esempio vero di secondario?"]],
  cantonate: [
    ["Il contadino sta nel secondario, perché lavora tanto.", "Sta nel primario: prende il grano dalla terra. Non conta quanto si lavora, ma cosa si fa."],
    ["La pizzeria è secondario, perché trasforma la farina in pizza.", "Di solito si mette nel terziario: è ristorazione, cioè un servizio al cliente. La fabbrica di pizze surgelate invece è secondario."],
    ["Il falegname non conta, perché non ha una fabbrica.", "Conta eccome: l'artigianato fa parte del secondario, trasforma il legno in mobili."]],
  vere: [
    ["Chi costruisce case lavora nel secondario.", "L'edilizia fa parte del secondario."],
    ["Il pescatore lavora nel primario.", "Prende i pesci dal mare."],
    ["Il negozio di scarpe sta nel terziario.", "Vendere è un servizio, il commercio."]],
  vita: ["Prendi la tua bici: riesci a trovarci tutti e tre i settori?", "Primario: la gomma naturale presa dagli alberi. Secondario: la fabbrica che fa il telaio e la monta. Terziario: il negozio che la vende e chi la ripara."],
  buona: "Il settore secondario trasforma le materie prime in prodotti. Per esempio il pastificio trasforma la semola in pasta e il falegname trasforma il legno in mobili. Il settore primario viene prima, perché prende le materie prime dalla natura: agricoltura, allevamento e pesca. Il terziario offre servizi: negozi, trasporti, scuola, ospedali." },

{ id: "costituzione", mat: "Educazione civica", t: "La Costituzione italiana", per: "ripassare quando vuoi", link: ["/costituzione/", "Missione Costituzione"],
  chiedi: "Cos'è la Costituzione? È una legge come le altre?",
  idee: [
    ["È la legge fondamentale", ["fondamental", "piu importante", "sopra tutte"], "Se ci sono tante leggi, questa cos'ha di speciale?"],
    ["Le altre leggi devono rispettarla", ["rispett", "non possono andare contro", "contraria"], "E se fanno una legge che dice il contrario?"],
    ["La data: 1948", ["1948", "48"], "Quando è cominciata a valere?"],
    ["Nasce dopo la scelta della Repubblica", ["repubblica", "1946", "costituente"], "E prima? Chi l'ha scritta?"],
    ["Diritti e doveri", ["diritt", "dover"], "Ma dentro cosa c'è scritto?"]],
  cantonate: [
    ["La Costituzione l'ha scritta il re.", "L'ha scritta l'Assemblea Costituente, eletta dagli italiani il 2 giugno 1946, lo stesso giorno in cui hanno scelto la Repubblica."],
    ["La Costituzione non si può cambiare mai, neanche una parola.", "Si può cambiare, con una procedura più lunga. Quello che non si può cambiare è la forma repubblicana."],
    ["La Costituzione dice solo cosa è vietato.", "Dice prima di tutto quali diritti hai, per esempio la scuola, la salute e la libertà di pensiero. Poi ci sono anche i doveri."]],
  vere: [
    ["Per l'articolo 3 siamo tutti uguali davanti alla legge.", "È il principio di uguaglianza."],
    ["Per l'articolo 11 l'Italia ripudia la guerra.", "La rifiuta come offesa agli altri popoli e come modo per risolvere le liti."],
    ["Le leggi le fa il Parlamento.", "Camera e Senato: è il potere legislativo."]],
  vita: ["In classe decidete un regolamento. Poi uno propone: chi porta gli occhiali non può parlare. Cosa direbbe la Costituzione?", "No: articolo 3, siamo tutti uguali. E articolo 21, tutti possono dire quello che pensano."],
  buona: "La Costituzione è la legge fondamentale dello Stato: tutte le altre leggi devono rispettarla. Il 2 giugno 1946 gli italiani hanno scelto la Repubblica e hanno eletto l'Assemblea Costituente, che l'ha scritta. È in vigore dal 1° gennaio 1948. Ha 139 articoli: dice quali sono i diritti e i doveri dei cittadini e come funziona lo Stato. Se una legge va contro la Costituzione, la Corte costituzionale la annulla." }
];
if (typeof module !== "undefined" && module.exports) module.exports = g.NINO;
})(typeof window !== "undefined" ? window : globalThis);
