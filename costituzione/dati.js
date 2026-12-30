/* Missione Costituzione: legge = [legge inventata, esito, perche]; fila = [titolo, passi, perche]; raffica = [domanda, giusta, perche, sbagliate] */
(function (g) {
g.COSTITUZIONE = {
legge: [
["Può votare solo chi ha almeno 1.000 euro in banca.", "Bocciata", "Articoli 3 e 48: siamo uguali e votano tutti i cittadini maggiorenni."],
["È vietato ai giornali criticare il Governo.", "Bocciata", "Articolo 21: ognuno può dire quello che pensa e la stampa è libera."],
["Le ragazze non possono studiare ingegneria.", "Bocciata", "Articolo 3: nessuna differenza di sesso. Articolo 34: la scuola è aperta a tutti."],
["L'Italia attacca un Paese vicino per prendersi le sue terre.", "Bocciata", "Articolo 11: l'Italia ripudia la guerra come offesa agli altri popoli."],
["Chi non ha soldi non viene curato in ospedale.", "Bocciata", "Articolo 32: la salute è un diritto e chi è povero ha cure gratuite."],
["Chi viene arrestato è colpevole anche senza processo.", "Bocciata", "Articolo 27: non sei colpevole fino alla condanna definitiva."],
["Torna la pena di morte.", "Bocciata", "Articolo 27: non è ammessa."],
["In Italia si può avere una sola religione.", "Bocciata", "Articoli 8 e 19: le religioni sono tutte libere."],
["Torna il re al posto del Presidente.", "Bocciata", "Articolo 139: la forma repubblicana non si può cambiare."],
["Chi guadagna di più paga una percentuale di tasse più alta.", "Passa", "Articolo 53: ognuno paga secondo le sue possibilità, e il sistema è progressivo."],
["Una borsa di studio per chi è bravo a scuola ma ha pochi soldi.", "Passa", "Articolo 34: i capaci e meritevoli hanno diritto di arrivare ai gradi più alti degli studi."],
["Un bosco diventa parco naturale protetto.", "Passa", "Articolo 9: la Repubblica tutela paesaggio, ambiente e animali."],
["Per eleggere i deputati bisogna avere 18 anni.", "Passa", "Articolo 48: votano i cittadini maggiorenni."]
],
fila: [
["Come è nata la Costituzione", ["Finisce la Seconda guerra mondiale", "Gli italiani scelgono la Repubblica", "L'Assemblea Costituente approva la Costituzione", "La Costituzione entra in vigore"], "1945, 2 giugno 1946, 22 dicembre 1947, 1° gennaio 1948."],
["Come è fatta, dall'inizio alla fine", ["Principi fondamentali (1-12)", "Diritti e doveri dei cittadini (13-54)", "Ordinamento della Repubblica (55-139)", "Disposizioni transitorie e finali"], "Prima le basi, poi le persone, poi come funziona lo Stato."]
],
raffica: [
["La Costituzione è...", "la legge fondamentale dello Stato", "Tutte le altre leggi devono rispettarla.", ["un libro di storia", "una legge come tutte le altre"]],
["Il 2 giugno 1946 gli italiani scelsero...", "la Repubblica", "Al posto della monarchia. Per questo il 2 giugno è festa.", ["la monarchia", "il Presidente"]],
["Chi ha scritto la Costituzione?", "l'Assemblea Costituente", "Eletta dagli italiani il 2 giugno 1946.", ["il re", "il Papa"]],
["È entrata in vigore il...", "1° gennaio 1948", "Era stata approvata il 22 dicembre 1947.", ["2 giugno 1946", "25 aprile 1945"]],
["Quanti articoli ha?", "139", "Più 18 disposizioni transitorie e finali.", ["12", "1.000"]],
["I principi fondamentali sono i primi...", "12 articoli", "Dal numero 1 al numero 12.", ["54 articoli", "3 articoli"]],
["Articolo 1: l'Italia è una Repubblica democratica fondata...", "sul lavoro", "E la sovranità appartiene al popolo.", ["sulla forza", "sul commercio"]],
["L'articolo 3 dice che...", "siamo tutti uguali davanti alla legge", "Senza differenze di sesso, razza, lingua, religione, opinioni.", ["la scuola è aperta a tutti", "l'Italia ripudia la guerra"]],
["L'Italia ripudia la guerra: è l'articolo...", "11", "Ricordalo così: due 1 fermi, uno accanto all'altro, come soldati che non sparano.", ["1", "21"]],
["La bandiera verde, bianca e rossa è nell'articolo...", "12", "L'ultimo dei principi fondamentali.", ["3", "34"]],
["La libertà di pensiero e di stampa è nell'articolo...", "21", "Tutti possono dire e scrivere quello che pensano.", ["11", "12"]],
["La scuola è aperta a tutti: è l'articolo...", "34", "Almeno otto anni sono obbligatori e gratuiti.", ["1", "11"]],
["Istruire ed educare i figli, per l'articolo 30, è...", "dovere e diritto dei genitori", "È anche la base dell'istruzione parentale.", ["compito solo dello Stato", "facoltativo"]],
["Chi fa le leggi?", "il Parlamento", "Camera e Senato: potere legislativo.", ["la magistratura", "la polizia"]],
["Chi ha il potere esecutivo, cioè mette in pratica le leggi?", "il Governo", "Presidente del Consiglio e ministri.", ["i giudici", "i sindaci"]],
["Chi giudica se una persona ha violato la legge?", "la magistratura", "I giudici: potere giudiziario.", ["il Governo", "il Parlamento"]],
["Chi annulla una legge contraria alla Costituzione?", "la Corte costituzionale", "È il guardiano della Costituzione.", ["il sindaco", "il Presidente del Consiglio"]],
["Quanto dura in carica il Presidente della Repubblica?", "7 anni", "Lo elegge il Parlamento insieme ai delegati delle Regioni.", ["5 anni", "tutta la vita"]],
["La Costituzione è rigida: vuol dire che...", "per cambiarla serve una procedura più lunga", "Due votazioni in ogni Camera, a distanza di almeno tre mesi.", ["non si può mai cambiare", "è scritta su carta dura"]]
]};
if (typeof module !== "undefined" && module.exports) module.exports = g.COSTITUZIONE;
})(typeof window !== "undefined" ? window : globalThis);
