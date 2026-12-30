/* Missione settori: smista = [cosa, settore, perche]; fila = [titolo, passi, perche]; raffica = [domanda, giusta, perche, sbagliate] */
(function (g) {
g.SETTORI = {
smista: [
["Il contadino che coltiva il grano", "Primario", "Prende il grano dalla terra: agricoltura."],
["Il pescatore", "Primario", "Prende i pesci dal mare: pesca."],
["L'allevatore di mucche", "Primario", "Allevamento: dà latte e carne, materie prime."],
["Il boscaiolo", "Primario", "Prende il legno dal bosco."],
["Il pastificio", "Secondario", "Trasforma la semola in pasta."],
["Il caseificio", "Secondario", "Trasforma il latte in formaggio."],
["L'acciaieria", "Secondario", "Trasforma il ferro in acciaio."],
["La fabbrica di biciclette", "Secondario", "Con metallo e gomma costruisce un prodotto finito."],
["L'impresa che costruisce una casa", "Secondario", "L'edilizia sta nel secondario."],
["La centrale che produce elettricità", "Secondario", "Anche produrre energia è industria."],
["Il falegname che fa un tavolo", "Secondario", "Artigianato: trasforma il legno."],
["La pizzeria", "Terziario", "Ti serve a tavola: offre un servizio."],
["Il negozio di carte Pokémon", "Terziario", "Vendere è commercio, quindi un servizio."],
["Il medico", "Terziario", "Cura le persone: è un servizio."],
["L'insegnante", "Terziario", "La scuola è un servizio."],
["L'autista dell'autobus", "Terziario", "I trasporti sono un servizio."],
["Chi crea app e siti", "Terziario", "Informatica e servizi digitali. Alcuni libri lo chiamano terziario avanzato."]
],
fila: [
["Dal campo alla pizza", ["Il contadino raccoglie il grano", "Il mulino fa la farina", "La pizzeria serve la pizza"], "Primario, secondario, terziario."],
["Dal pascolo al panino", ["L'allevatore munge le mucche", "Il caseificio fa il formaggio", "Il negozio vende il formaggio"], "Primario, secondario, terziario."],
["Dal cotone alla maglietta", ["Si raccoglie il cotone", "La filatura fa il filo", "La fabbrica tesse la stoffa e cuce la maglietta", "Il negozio vende la maglietta"], "Due passaggi stanno nel secondario: filo e maglietta."],
["Dal bosco alla sedia", ["Il boscaiolo taglia l'albero", "La segheria fa le assi", "Il falegname monta la sedia", "Il camion la porta a casa tua"], "Assi e sedia sono secondario, il trasporto è terziario."]
],
raffica: [
["Il settore secondario...", "trasforma le materie prime in prodotti", "Trasforma: è la parola da ricordare.", ["prende le materie prime dalla natura", "offre servizi alle persone"]],
["Il settore primario...", "prende le materie prime dalla natura", "Agricoltura, allevamento, pesca, boschi.", ["costruisce macchine", "vende nei negozi"]],
["Il settore terziario...", "offre servizi", "Commercio, turismo, trasporti, scuola, sanità.", ["coltiva la terra", "trasforma il ferro in acciaio"]],
["Quale di questi è una materia prima?", "il latte appena munto", "Formaggio e yogurt sono già trasformati.", ["il formaggio", "lo yogurt"]],
["Quale di questi è un prodotto finito?", "una bicicletta", "Ferro e gomma naturale sono materie prime.", ["il minerale di ferro", "la gomma naturale"]],
["L'edilizia, cioè costruire case e ponti, sta nel settore...", "secondario", "Con cemento, ferro e legno si costruisce qualcosa.", ["primario", "terziario"]],
["Una fabbrica di detersivi e plastica fa parte dell'industria...", "chimica", "Trasforma sostanze, per esempio il petrolio.", ["tessile", "alimentare"]],
["Una fabbrica di stoffe fa parte dell'industria...", "tessile", "Tessile viene da tessere.", ["metallurgica", "chimica"]],
["L'artigiano e la fabbrica hanno in comune che...", "trasformano materiali in prodotti", "Cambia la quantità: l'artigiano lavora in piccolo e spesso a mano.", ["coltivano la terra", "lavorano sempre con i robot"]],
["Miniere e cave: perché sono un caso dubbio?", "la scuola le mette spesso nel primario, le statistiche nell'industria", "Estraggono materie prime, ma nelle statistiche ufficiali contano come industria. Vale quello che dice il tuo libro.", ["non esistono più", "sono un servizio"]],
["In Italia la maggior parte delle persone lavora nel settore...", "terziario", "Come in Francia: servizi, commercio, turismo.", ["primario", "secondario"]],
["Il mulino che fa la farina sta nel settore...", "secondario", "Trasforma il grano in farina.", ["primario", "terziario"]]
]};
if (typeof module !== "undefined" && module.exports) module.exports = g.SETTORI;
})(typeof window !== "undefined" ? window : globalThis);
