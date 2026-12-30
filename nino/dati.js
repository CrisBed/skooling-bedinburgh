/* Spiegalo a Nino: argomenti. Tutto e scritto prima, nessuna IA e nessun invio: le spiegazioni restano sul dispositivo.
   idee: [nome, parole spia (servono solo a scegliere la domanda), domanda di Nino]
   cantonate: [frase sbagliata di Nino, risposta giusta]  vita: [domanda, risposta]  buona: spiegazione di confronto */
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
  vita: ["Prova tu con 3136: che radice ha?", "31 | 36. Dentro 31 ci sta 25, quindi la radice comincia con 5. Finisce in 6: 54 o 56. 55 × 55 = 3025 e 3136 è più grande: 56."],
  buona: "Un numero al quadrato è il numero moltiplicato per se stesso. La radice torna indietro: cerca il numero che al quadrato fa quello. Per 784 divido le cifre a due a due da destra: 7 | 84. Dentro 7 ci sta 4, cioè 2 × 2, quindi la radice è un 20 e qualcosa. 784 finisce in 4: può essere 22 o 28. Faccio 25 × 25 = 625. 784 è più grande, quindi è 28." },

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
  vita: ["Perché lo scriptorium aveva finestre grandi?", "Non c'era la luce elettrica: per copiare e disegnare serviva la luce del giorno."],
  buona: "I monasteri nascono fuori dalle città e sono come piccole città. Ci vivono i monaci, guidati dall'abate. Il cuore è la chiesa, con accanto il chiostro, un cortile con il colonnato coperto. Nello scriptorium gli amanuensi copiano i libri a mano, i miniaturisti li illustrano e i rilegatori li mettono insieme. I monasteri ospitano anche i pellegrini." },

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
  vita: ["Vuoi scoprire se un pallone cade più in fretta quando è più gonfio. Come faresti, alla maniera di Galileo?", "Faccio un'ipotesi, poi provo: stesso pallone, stessa altezza, più volte, cambiando solo quanto è gonfio. Misuro e confronto."],
  buona: "Nel Seicento nasce l'economia-mondo: l'Europa del Nord è il centro ricco e le colonie sono le periferie povere. In America del Nord arrivano coloni inglesi, olandesi e francesi, che tolgono le terre ai nativi. Con il commercio triangolare gli africani vengono portati come schiavi in America. Galileo usa gli esperimenti e Newton spiega la gravitazione. L'arte barocca vuole stupire." },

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
  vita: ["Al supermercato vedi un latte in frigo che scade fra pochi giorni e uno sullo scaffale che dura mesi. Cosa è cambiato?", "Il primo è pastorizzato, scaldato a 75-85 gradi. Il secondo è UHT, a 140 gradi per pochi secondi: chiuso, si conserva fuori dal frigo."],
  buona: "Dal grano si ottiene la farina. Con il grano tenero si fa il pane: si impasta con acqua, lievito e sale, si lascia lievitare e si cuoce in forno. Con la semola di grano duro si fa la pasta: l'impasto passa nelle trafile, che danno la forma, poi si essicca. Il latte pastorizzato va in frigo. Quello UHT è scaldato a 140 gradi e chiuso sta fuori. Con i fermenti il latte diventa yogurt, con la panna si fa il burro." }
];
if (typeof module !== "undefined" && module.exports) module.exports = g.NINO;
})(typeof window !== "undefined" ? window : globalThis);
