/* Oltre la scuola: quindici mini lezioni (otto aggiunte il 27/12/2026). Contenuti scritti in modo semplice e controllati da Jarvis il 14/12/2026. */
(function () {
  var L = [
    { id: "soldi", t: "Educazione finanziaria", sub: "Come funzionano i soldi", s: [
      "I soldi sono <b>tempo di lavoro</b> trasformato in carta e numeri. Quando compri qualcosa, stai spendendo le ore che qualcuno ha lavorato per guadagnarli.",
      "Prima di comprare chiediti: è un <b>bisogno</b> (mi serve davvero, come le scarpe quando sono rotte) o un <b>desiderio</b> (mi piace, come una busta di carte in più)? I desideri vanno bene, ma dopo i bisogni.",
      "Regola dei tre barattoli: quando ti arrivano dei soldi, una parte la <b>spendi</b>, una la <b>risparmi</b> per un obiettivo (per esempio la gabbia del furetto) e una piccola la usi per <b>regalare</b> o aiutare.",
      "Il risparmio cresce se lo metti al lavoro. Con un interesse del 5% all'anno, 100 € diventano 105 € dopo un anno e circa 110,25 € dopo due, perché il secondo anno guadagni anche sugli interessi del primo. Si chiama <b>interesse composto</b>.",
      "Il <b>prezzo</b> è quanto paghi, il <b>valore</b> è quanto vale per te o quanto qualcuno pagherebbe dopo. Una carta rara può valere molto oggi e poco domani: il valore cambia."
    ], q: [
      { q: "Una busta di carte in più è…", o: ["un bisogno", "un desiderio", "un obbligo"], r: 1, s: "Non ti serve per vivere: è un desiderio. Va bene, ma dopo i bisogni." },
      { q: "100 € al 5% all'anno, dopo due anni (interesse composto) sono circa…", o: ["110 €", "105 €", "200 €"], r: 0, s: "100 × 1,05 = 105; 105 × 1,05 = 110,25." },
      { q: "A cosa serve il barattolo del risparmio?", o: ["A spendere subito", "A un obiettivo futuro", "A niente"], r: 1, s: "Il risparmio serve a raggiungere un obiettivo che costa più di quello che hai oggi." }
    ], f: "Per approfondire con papà: il portale «Economia per tutti» della Banca d'Italia." },
    { id: "meta", t: "Metacognizione", sub: "Pensare a come pensi", s: [
      "Metacognizione vuol dire <b>accorgersi di come stai imparando</b>. È come avere un allenatore dentro la testa che guarda la partita.",
      "<b>Prima</b> di studiare chiediti: cosa so già di questo argomento? Cosa mi chiederanno?",
      "<b>Durante</b>: ho capito davvero o sto solo leggendo? Prova a chiudere il libro e dire la cosa con parole tue.",
      "<b>Dopo</b>: spiegalo a qualcuno, anche al cane. Se riesci a spiegarlo in modo semplice, l'hai capito. Se ti blocchi, hai trovato il punto da ripassare.",
      "Un errore non è un fallimento: è un'<b>informazione</b>. Ti dice esattamente dove guardare."
    ], q: [
      { q: "Qual è un buon controllo per sapere se hai capito?", o: ["Rileggere tre volte", "Spiegarlo con parole tue", "Sottolineare tutto"], r: 1, s: "Se riesci a spiegarlo senza guardare, l'hai capito davvero." },
      { q: "Un errore in un esercizio ti dice…", o: ["che sei negato", "dove guardare per migliorare", "niente"], r: 1, s: "Gli errori sono informazioni: indicano il punto preciso da ripassare." },
      { q: "Cosa conviene chiedersi prima di studiare?", o: ["Cosa so già?", "Quanto manca alla merenda?", "Niente"], r: 0, s: "Collegare il nuovo a quello che sai già aiuta a ricordare." }
    ]},
    { id: "decisioni", t: "Prendere decisioni", sub: "Scegliere bene, senza panico", s: [
      "Prima di decidere, scrivi almeno <b>due o tre opzioni</b>. Spesso la scelta migliore è una che all'inizio non avevi visto.",
      "Per ogni opzione segna <b>pro e contro</b>. Vedere le cose scritte le rende più chiare.",
      "La prova del <b>10, 10, 10</b>: come mi sentirò tra 10 minuti, tra 10 mesi e tra 10 anni? Aiuta a non decidere solo con la voglia del momento.",
      "Ci sono decisioni <b>reversibili</b> (posso tornare indietro, come provare uno sport) e <b>irreversibili</b> (non si torna indietro). Le prime si possono prendere in fretta, le seconde con calma.",
      "Quando sei arrabbiato o stanco, se puoi, <b>dormici su</b>. Le decisioni importanti vengono meglio con la testa riposata."
    ], q: [
      { q: "Provare un nuovo sport per un mese è una decisione…", o: ["reversibile", "irreversibile", "impossibile"], r: 0, s: "Se non ti piace puoi smettere: è reversibile, si può provare." },
      { q: "A cosa serve la prova 10, 10, 10?", o: ["A contare fino a 30", "A guardare le conseguenze nel tempo", "A decidere a caso"], r: 1, s: "Ti fa pensare a come ti sentirai subito, tra mesi e tra anni." },
      { q: "Sei molto arrabbiato e devi decidere una cosa importante. Meglio…", o: ["decidere subito", "aspettare e calmarsi", "far decidere al lancio della moneta"], r: 1, s: "Con la rabbia si vede solo una parte delle cose: meglio aspettare." }
    ]},
    { id: "rimandare", t: "Perché procrastiniamo", sub: "Il trucco per smettere di rimandare", s: [
      "Procrastinare vuol dire <b>rimandare</b> una cosa che sai di dover fare. Non è pigrizia: di solito stiamo scappando da una sensazione sgradevole, come noia, paura di sbagliare o confusione.",
      "Il cervello preferisce il premio <b>subito</b> (un video) al premio <b>dopo</b> (il bel voto). Per questo il telefono vince quasi sempre, se è lì vicino.",
      "Trucco dei <b>5 minuti</b>: dici a te stesso «faccio solo 5 minuti». La parte più difficile è iniziare; spesso poi continui.",
      "<b>Spezza</b> il compito: non «studio storia», ma «leggo le prime due pagine e scrivo tre parole chiave». I pezzi piccoli fanno meno paura.",
      "Togli le distrazioni prima di iniziare (telefono in un'altra stanza) e decidi un <b>premio</b> per quando hai finito."
    ], q: [
      { q: "Di solito rimandiamo perché…", o: ["siamo pigri e basta", "scappiamo da una sensazione sgradevole", "il compito è inutile"], r: 1, s: "Rimandare è un modo per evitare noia, paura o confusione." },
      { q: "Il trucco dei 5 minuti funziona perché…", o: ["la parte più difficile è iniziare", "5 minuti bastano per tutto", "poi si può smettere per sempre"], r: 0, s: "Una volta partito, continuare è molto più facile." },
      { q: "Dove conviene tenere il telefono mentre studi?", o: ["In mano", "Sul tavolo a faccia in giù", "In un'altra stanza"], r: 2, s: "Se non è vicino, non ti chiama: il cervello non deve resistere." }
    ]},
    { id: "epi", t: "Epigenetica", sub: "Il DNA non è tutto", s: [
      "Il <b>DNA</b> è come un grande ricettario: contiene le istruzioni per costruire e far funzionare il corpo. Ogni ricetta è un <b>gene</b>.",
      "Non tutte le ricette si usano sempre. Le cellule mettono dei «<b>segnalibri</b>» chimici che dicono quali geni usare e quali lasciare chiusi. Lo studio di questi segnalibri si chiama epigenetica.",
      "I segnalibri <b>non cambiano le lettere</b> del DNA: cambiano quali pagine vengono lette. Per questo una cellula della pelle e una del cervello, con lo stesso DNA, fanno lavori diversi.",
      "Anche lo stile di vita può spostare alcuni segnalibri: sonno, alimentazione, movimento e stress sono tra le cose studiate dagli scienziati.",
      "Per esempio i gemelli identici hanno lo stesso DNA, ma crescendo possono diventare un po' diversi anche per questi segnalibri. La ricerca su questo è ancora in corso."
    ], q: [
      { q: "L'epigenetica cambia…", o: ["le lettere del DNA", "quali geni vengono usati", "il numero di cromosomi"], r: 1, s: "I segnalibri decidono quali ricette leggere, senza cambiare le lettere." },
      { q: "Perché una cellula della pelle è diversa da un neurone, se hanno lo stesso DNA?", o: ["Usano geni diversi", "Hanno DNA diverso", "Per caso"], r: 0, s: "Stesso ricettario, ricette diverse aperte." },
      { q: "Quale di queste cose è studiata per i suoi effetti sui segnalibri?", o: ["Il colore delle scarpe", "Il sonno", "Il nome che hai"], r: 1, s: "Sonno, cibo, movimento e stress sono tra i fattori studiati." }
    ]},
    { id: "neuro", t: "Neuroplasticità", sub: "Il cervello che si allena", s: [
      "Il cervello è fatto di miliardi di <b>neuroni</b> collegati tra loro. Quando impari, i collegamenti cambiano: questa capacità si chiama neuroplasticità.",
      "Ogni volta che ripeti una cosa, il collegamento si rinforza, come un <b>sentiero nel prato</b>: più ci passi, più diventa facile passarci.",
      "Per questo le tabelline, i quadrati e i cubi all'inizio costano fatica e poi vengono da soli: hai scavato il sentiero.",
      "Ripetere poco ma <b>spesso</b> funziona meglio che tanto tutto in una volta. Dieci minuti al giorno per una settimana battono un'ora la sera prima.",
      "Il <b>sonno</b> è il momento in cui il cervello sistema quello che hai imparato. Dormire bene prima di una verifica è parte dello studio."
    ], q: [
      { q: "Cosa succede quando ripeti una cosa tante volte?", o: ["Il collegamento si rinforza", "Il cervello si stanca per sempre", "Niente"], r: 0, s: "Come un sentiero: più ci passi, più diventa facile." },
      { q: "Meglio studiare…", o: ["un'ora tutta insieme la sera prima", "dieci minuti al giorno per una settimana", "solo quando ti va"], r: 1, s: "La ripetizione distanziata fissa meglio i ricordi." },
      { q: "Il sonno serve allo studio perché…", o: ["fa passare il tempo", "il cervello sistema quello che hai imparato", "non serve"], r: 1, s: "Durante il sonno il cervello consolida i ricordi." }
    ]},
    { id: "geo", t: "Geopolitica", sub: "Perché la geografia conta", s: [
      "La geopolitica studia come la <b>geografia</b> (mari, montagne, fiumi, risorse, confini) influenza il <b>potere</b> e i rapporti tra gli stati.",
      "Un paese con il mare ha porti e commerci; uno circondato da montagne è più facile da difendere ma più difficile da raggiungere.",
      "Le <b>risorse</b> contano: chi ha petrolio, gas, acqua o metalli rari ha qualcosa che gli altri vogliono, e questo crea accordi ma anche tensioni.",
      "Gli <b>stretti</b> sono passaggi di mare stretti dove passano tantissime navi. Chi li controlla ha un grande peso, perché da lì passano merci per tutto il mondo.",
      "L'<b>Unione Europea</b> è un esempio di stati che hanno scelto di unirsi: libera circolazione di persone e merci, regole comuni e, in molti paesi, la stessa moneta, l'euro."
    ], q: [
      { q: "La geopolitica studia…", o: ["solo le capitali", "come la geografia influenza il potere tra stati", "le montagne più alte"], r: 1, s: "Geografia più politica: come i luoghi influenzano i rapporti tra paesi." },
      { q: "Perché gli stretti di mare sono importanti?", o: ["Ci passano tante navi e merci", "Sono belli da vedere", "Non lo sono"], r: 0, s: "Sono strade del commercio mondiale: chi li controlla conta molto." },
      { q: "Cosa hanno in comune molti paesi dell'Unione Europea?", o: ["La stessa lingua", "La stessa moneta, l'euro", "Lo stesso re"], r: 1, s: "Molti paesi dell'UE usano l'euro; le lingue invece sono tante." }
    ]},
    {"id": "vendere", "t": "Comprare e vendere", "sub": "Costo, prezzo, guadagno", "s": ["Se compri una maglia a 12 € e la vendi a 20 €, non hai guadagnato 20 €. Hai <b>incassato</b> 20 € e <b>guadagnato</b> 8 €.", "Conta anche le <b>spese nascoste</b>: spedizione, busta, benzina, commissioni. Se sono 3 €, il guadagno vero è 5 €.", "Il <b>prezzo giusto</b> sta tra quello che ti è costato e quello che gli altri chiedono per la stessa cosa. Guarda tre annunci uguali prima di decidere.", "La <b>fiducia</b> vale più di una vendita. Se c'è un difetto, scrivilo e fotografalo: chi si fida torna.", "Vendere una cosa falsa come originale è una truffa e può mettere nei guai te e la tua famiglia. Se non sei sicuro che sia originale, non venderla."], "q": [{"q": "Compri a 12 €, vendi a 20 €, spendi 3 € di spedizione. Guadagno?", "o": ["5 €", "8 €", "20 €"], "r": 0, "s": "20 - 12 - 3 = 5."}, {"q": "La maglia ha una macchiolina. Che cosa fai?", "o": ["Non dico niente", "La scrivo e la fotografo", "La nascondo piegandola"], "r": 1, "s": "Chi compra lo scoprirà comunque: meglio dirlo prima."}, {"q": "Come scegli il prezzo?", "o": ["A caso", "Il più alto possibile", "Guardo tre annunci uguali"], "r": 2, "s": "Il mercato ti dice quanto vale adesso."}], "f": "Quando si vende davvero, ci pensa sempre un adulto."},
    {"id": "online", "t": "Sicuri online", "sub": "Truffe, password, foto", "s": ["Una truffa ha quasi sempre due ingredienti: <b>fretta</b> e <b>premio</b> (o paura). «Hai vinto, clicca entro 5 minuti». Se senti fretta, fermati.", "Una buona <b>password</b> è lunga: quattro parole a caso valgono più di una parola con un numero. E una diversa per ogni sito importante.", "Nessun gioco, amico o assistenza ha bisogno della tua password o di un <b>codice</b> arrivato per messaggio. Mai, nemmeno se sembra un amico.", "Prima di mandare una foto chiediti: mi andrebbe bene se la vedesse tutta la scuola? Una volta inviata <b>non torna più indietro</b>.", "Se succede qualcosa di strano o qualcuno ti chiede di tenere un <b>segreto</b>, dillo subito a papà o mamma. Non sei nei guai: li stai evitando."], "q": [{"q": "Un amico ti scrive: mandami il codice che ti è arrivato, è urgente. Tu...", "o": ["glielo mando", "non lo mando e lo chiamo a voce", "lo mando ma solo questa volta"], "r": 1, "s": "Spesso l'account dell'amico è stato rubato."}, {"q": "Quale password è più forte?", "o": ["gabbia-trattore-luna-pizza", "Rugby1", "12345678"], "r": 0, "s": "È la lunghezza che conta. Questa però è un esempio: inventane una tua."}, {"q": "Hai cliccato su un link strano. Che cosa fai?", "o": ["Spero che vada bene", "Lo dico subito a un adulto", "Spengo e non dico niente"], "r": 1, "s": "Prima si sa, più è facile rimediare."}], "f": "Per approfondire con papà: il sito della Polizia Postale."},
    {"id": "notizie", "t": "Vero o falso?", "sub": "Come controllare una notizia", "s": ["Internet è pieno di cose vere, sbagliate e inventate. Il tuo lavoro è fare il <b>detective</b>.", "Prima domanda: <b>chi lo dice?</b> Un sito conosciuto, uno scienziato, o un profilo senza nome?", "Seconda: <b>lo dicono anche altri?</b> Cerca la stessa notizia in altri due posti. Se la racconta solo uno, sospetta.", "Terza: <b>che cosa mi fa provare?</b> Se ti fa subito arrabbiare o ridere, è fatta per essere condivisa in fretta. Rallenta.", "Foto, voci e video possono essere creati con l'<b>intelligenza artificiale</b>. E anche un assistente come me può sbagliare: controlla sempre le cose importanti."], "q": [{"q": "Leggi una notizia incredibile. Prima cosa?", "o": ["La condivido", "Guardo chi la scrive e cerco altre fonti", "Ci credo se ha tanti like"], "r": 1, "s": "I like non dicono se una cosa è vera."}, {"q": "Una foto è una prova sicura?", "o": ["Sì, sempre", "No, può essere modificata o vecchia", "Solo se è a colori"], "r": 1, "s": "Può essere vera ma di un altro giorno, o fatta al computer."}, {"q": "Un'intelligenza artificiale ti dà una risposta per la ricerca. Tu...", "o": ["la copio", "la controllo sul libro", "la imparo a memoria"], "r": 1, "s": "Può essere utile e può sbagliare: il controllo è tuo."}]},
    {"id": "pubblicita", "t": "I trucchi della pubblicità", "sub": "Perché ti viene voglia di comprare", "s": ["Un prezzo di <b>9,99 €</b> sembra molto meno di 10 €. È un centesimo di differenza.", "<b>«Solo per oggi»</b> e «ultimi pezzi» servono a farti decidere in fretta, prima di pensare.", "Nei giochi le <b>monete finte</b> nascondono il prezzo vero. Prima di comprare trasforma le gemme in euro.", "Le <b>buste a sorpresa</b> funzionano perché non sai che cosa esce: è l'attesa che ti prende. Decidi prima quanto spendere, e poi fermati.", "Regola delle <b>24 ore</b>: se domani lo vuoi ancora, ne riparli. Spesso la voglia passa."], "q": [{"q": "Un'offerta «solo per oggi» serve soprattutto a...", "o": ["farti un regalo", "farti decidere in fretta", "aiutare il negozio a chiudere"], "r": 1, "s": "Meno tempo hai, meno ci pensi."}, {"q": "Un oggetto costa 800 gemme e 1000 gemme costano 10 €. Quanto costa davvero?", "o": ["8 €", "80 €", "0,80 €"], "r": 0, "s": "800 è l'80% di 1000: 8 euro."}, {"q": "Che cos'è la regola delle 24 ore?", "o": ["Dormire un giorno", "Aspettare un giorno prima di comprare", "Restituire tutto"], "r": 1, "s": "Se domani lo vuoi ancora, forse vale la pena."}]},
    {"id": "emergenze", "t": "Se succede qualcosa", "sub": "112 e sangue freddo", "s": ["Il <b>112</b> è il numero di emergenza in tutta Europa. È gratis e funziona da qualsiasi telefono.", "Prima cosa: <b>mettiti al sicuro tu</b>. Se ti fai male anche tu, nessuno può aiutare.", "Al telefono di' subito <b>dove sei</b>, poi che cosa è successo e quante persone ci sono. Rispondi alle domande.", "<b>Non riattaccare</b> finché non te lo dicono loro. Ti guidano passo per passo.", "Se qualcuno sta male non spostarlo, a meno che il posto sia pericoloso. Chiama un adulto e resta vicino."], "q": [{"q": "Qual è la prima cosa da dire al 112?", "o": ["Come mi chiamo", "Dove sono", "Che ora è"], "r": 1, "s": "Se cade la linea, sanno già dove mandare aiuto."}, {"q": "Vedi un incidente. Prima cosa?", "o": ["Corro in mezzo alla strada", "Controllo di essere al sicuro io", "Faccio un video"], "r": 1, "s": "Prima la tua sicurezza, poi la chiamata."}, {"q": "Quando riattacchi?", "o": ["Subito dopo aver parlato", "Quando me lo dicono loro", "Quando arriva un amico"], "r": 1, "s": "Possono servire altre informazioni."}], "f": "Al 112 si chiama solo per un'emergenza vera."},
    {"id": "abitudini", "t": "Le abitudini", "sub": "Piccole cose, tutti i giorni", "s": ["Un'abitudine è una cosa che fai <b>senza decidere</b> ogni volta, come lavarti i denti. Per questo costa poca fatica.", "Per crearne una, <b>attaccala</b> a una che hai già: «dopo colazione, dieci minuti di lettura».", "Comincia <b>ridicolmente piccolo</b>: una pagina, cinque minuti. È più facile crescere che ricominciare.", "Prepara il posto: il libro sul cuscino, lo zaino vicino alla porta. L'<b>ambiente</b> decide per te.", "Se salti un giorno non è finita. La regola è: <b>mai saltare due volte</b> di fila."], "q": [{"q": "Quale abitudine ha più probabilità di durare?", "o": ["Due ore di studio al giorno da domani", "Dieci minuti dopo la merenda", "Studiare quando ho voglia"], "r": 1, "s": "Piccola e attaccata a qualcosa che fai già."}, {"q": "Hai saltato un giorno. E adesso?", "o": ["Ho fallito", "Riprendo domani", "Aspetto lunedì"], "r": 1, "s": "Una volta è un inciampo, due diventano un'abitudine nuova."}, {"q": "Vuoi leggere di più la sera. Che cosa aiuta?", "o": ["Il libro sul cuscino e il telefono in cucina", "Ricordarmelo a memoria", "Una multa"], "r": 0, "s": "Rendi facile la cosa giusta e difficile quella che ti distrae."}]},
    {"id": "trattare", "t": "Trattare e mettersi d'accordo", "sub": "Vincere tutti e due", "s": ["Trattare non è litigare. È cercare una soluzione che vada bene a <b>tutti e due</b>.", "Separa quello che <b>chiedi</b> da quello che ti <b>serve</b>. Chiedi il telefono fino alle 23, ma ti serve finire la partita con gli amici: allora si può spostare l'orario della partita.", "Porta una <b>proposta</b>, non una lamentela: «se finisco i compiti entro le 18, posso uscire fino alle 19:30?».", "Ascolta che cosa preoccupa l'altro e mettilo nella proposta. Se risolvi la sua <b>preoccupazione</b>, il sì è più vicino.", "Se prendi un accordo, <b>mantienilo</b>. La volta dopo ti daranno più fiducia."], "q": [{"q": "Qual è una buona proposta?", "o": ["Non è giusto!", "Se faccio questo entro le 18, posso uscire?", "Tutti gli altri possono"], "r": 1, "s": "C'è quello che offri e quello che chiedi."}, {"q": "Papà dice no perché è tardi. Che cosa proponi?", "o": ["Un altro orario o un altro giorno", "Urlo", "Esco lo stesso"], "r": 0, "s": "Hai risolto la sua preoccupazione."}, {"q": "Che cosa ti fa ottenere più fiducia?", "o": ["Promettere tanto", "Mantenere gli accordi piccoli", "Insistere"], "r": 1, "s": "La fiducia si costruisce un accordo alla volta."}]},
    {"id": "scusa", "t": "Sbagliare e rimediare", "sub": "Le scuse che funzionano", "s": ["Tutti sbagliano. La differenza la fa <b>quello che fai dopo</b>.", "Una scusa buona ha tre pezzi: <b>che cosa ho fatto</b>, <b>come ti sei sentito tu</b>, <b>come rimedio</b>.", "«Scusa se ti sei offeso» non è una scusa: dà la colpa all'altro. «Scusa, ti ho preso in giro» sì.", "Il <b>ma</b> cancella tutto: «scusa, ma tu...». Fermati prima del ma.", "Dire subito la verità costa cinque minuti brutti. Nasconderla costa giorni."], "q": [{"q": "Quale scusa funziona?", "o": ["Scusa se ti sei offeso", "Ti ho rotto la penna, mi dispiace, domani te ne porto una", "Scusa, ma hai cominciato tu"], "r": 1, "s": "Che cosa ho fatto, mi dispiace, come rimedio."}, {"q": "Quale parola rovina una scusa?", "o": ["ma", "mi dispiace", "domani"], "r": 0, "s": "Quello che viene dopo il ma si mangia le scuse."}, {"q": "Hai rotto una cosa e nessuno ti ha visto. Meglio...", "o": ["aspettare", "dirlo subito", "dare la colpa al cane"], "r": 1, "s": "La fiducia vale più della cosa rotta."}]}
  ];

  var KEY = "scuola-extra-v1", fatte = {};
  try { fatte = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) {}
  function salva() { try { localStorage.setItem(KEY, JSON.stringify(fatte)); } catch (e) {} }
  var grid = document.getElementById("argomenti"), box = document.getElementById("lezione");
  function el(tag, attrs, html) { var e = document.createElement(tag); for (var k in attrs || {}) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; }

  // Scintille doppie: solo la prima volta che la risposta e giusta, nessuna penalita.
  function premio(x, qi) {
    var k = "vita|extra|" + x.id + "|" + qi;
    if (window.Scintille && !Scintille.dati().fatti[k]) Scintille.aggiungiVita(x.t, k);
  }

  function disegnaGriglia() {
    grid.innerHTML = "";
    L.forEach(function (x) {
      var b = el("button", { type: "button", class: fatte[x.id] ? "fatta" : "" }, x.t + "<small>" + x.sub + "</small>");
      b.onclick = function () { apri(x); };
      grid.appendChild(b);
    });
  }

  function apri(x) {
    var i = 0;
    box.hidden = false;
    function schermata() {
      box.innerHTML = "";
      box.appendChild(el("h2", { tabindex: "-1" }, x.t));
      if (i < x.s.length) {
        box.appendChild(el("p", { class: "schermo" }, x.s[i]));
        var nav = el("div", { class: "nav" });
        var indietro = el("button", { type: "button" }, "Indietro");
        indietro.disabled = i === 0;
        indietro.onclick = function () { i--; schermata(); };
        var avanti = el("button", { type: "button", class: "p" }, i === x.s.length - 1 ? "Alle domande" : "Avanti");
        avanti.onclick = function () { i++; schermata(); };
        nav.appendChild(indietro); nav.appendChild(avanti); nav.appendChild(el("span", { class: "punti" }, (i + 1) + " di " + x.s.length));
        box.appendChild(nav);
      } else {
        var scelte = {};
        x.q.forEach(function (d, qi) {
          var qd = el("div", { class: "qd" });
          qd.appendChild(el("p", {}, "<b>" + (qi + 1) + ".</b> " + d.q));
          var opz = el("div", { class: "opz" });
          d.o.forEach(function (t, j) {
            var b = el("button", { type: "button", "aria-pressed": "false" }, t);
            b.onclick = function () { scelte[qi] = j; opz.querySelectorAll("button").forEach(function (y, k) { y.setAttribute("aria-pressed", String(k === j)); }); };
            opz.appendChild(b);
          });
          qd.appendChild(opz);
          qd.appendChild(el("div", { class: "aiuto", hidden: "", "data-q": qi }));
          box.appendChild(qd);
        });
        var nav2 = el("div", { class: "nav" });
        var fine = el("button", { type: "button", class: "p" }, "Controlla");
        var ris = el("p", { class: "esito ok", "aria-live": "polite" });
        fine.onclick = function () {
          var giuste = 0;
          x.q.forEach(function (d, qi) {
            var a = box.querySelector('[data-q="' + qi + '"]');
            a.hidden = false;
            if (scelte[qi] === d.r) { giuste++; a.innerHTML = "<b>Giusto.</b> " + d.s; premio(x, qi); }
            else { a.innerHTML = "<b>Ecco perché:</b> " + d.s; }
          });
          ris.textContent = giuste === x.q.length ? "Perfetto, argomento fatto." : "Leggi le spiegazioni sotto ogni domanda: va benissimo così.";
          if (giuste === x.q.length && window.Scintille) Scintille.bonusVita("extra-" + x.id, x.t);
          fatte[x.id] = 1; salva(); disegnaGriglia();
        };
        var rivedi = el("button", { type: "button" }, "Rivedi le schermate");
        rivedi.onclick = function () { i = 0; schermata(); };
        nav2.appendChild(fine); nav2.appendChild(rivedi);
        box.appendChild(nav2); box.appendChild(ris);
        if (x.f) box.appendChild(el("p", { class: "fonte" }, x.f));
      }
      var h = box.querySelector("h2"); if (h) h.focus();
    }
    schermata();
    box.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }
  disegnaGriglia();
})();
