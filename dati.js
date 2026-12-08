/* STRASSARIOL · DATI
   Questo file contiene solo i dati: mercatini del calendario regionale (D) e le tue visite (VIS).
   Per aggiornare il sito di solito basta modificare questo file. */
/* CALENDARIO: fonte Regione Veneto, mercatini dell'antiquariato e del collezionismo 2026.
   Regole: S(ordinale, mesi esclusi, mesi attivi) = domenica; SA(...) = sabato; ordinale -1 = ultimo. Mesi: 0 = gennaio.
   Colonne: id, comune, provincia, luogo, ricorrenza in breve, regole, orari, posteggi professionisti, posteggi hobbisti, nota */
const S=(o,ex,mesi)=>({ord:o,dow:0,excl:ex||[],mesi});
const SA=(o,ex,mesi)=>({ord:o,dow:6,excl:ex||[],mesi});
const D=[
['belluno','Belluno','BL','Piazza del Mercato, via Duomo, piazza Duomo','4ª domenica giugno–settembre, più due date speciali',[S(4,[],[5,6,7,8]),{t:'pasqua',delta:-14},{t:'dal',m:10,d:11,dow:0}],'8:00–20:00',46,18,'Oltre alle domeniche estive: seconda domenica prima di Pasqua e 11 novembre o domenica successiva (32 posteggi professionali in queste due date).'],
['lorenzago','Lorenzago di Cadore','BL','Piazza Calvi','26 luglio e 14 agosto',[{t:'fissa',m:6,d:26},{t:'fissa',m:7,d:14}],'6:00–19:00',12,18],
['pieve-di-cadore','Pieve di Cadore','BL','Piazzale Dolomiti, Tai di Cadore','2° e 4° sabato di luglio e agosto',[SA([2,4],[],[6,7])],'8:00–18:30',26,30,'Nel 2026 le date erano 11 e 25 luglio, 8 e 22 agosto.'],
['brugine','Brugine','PD','Villa Roberti, via Roma','1ª domenica',[S(1)],'8:00–18:00',150,120],
['cadoneghe','Cadoneghe','PD','Piazza della Pace e piazza De Gasperi','2ª domenica, no agosto',[S(2,[7])],'8:00–14:00',40,40],
['cittadella','Cittadella','PD','Centro storico, via Roma, via Garibaldi','3ª domenica',[S(3)],'8:00–20:00',53,52],
['limena','Limena','PD','Via Roma, dal municipio a via del Santo','1ª domenica',[S(1)],'8:00–18:00',176,174],
['montagnana','Montagnana','PD','Via Matteotti, via Carrarese, piazza Martiri della Libertà','3ª domenica, no luglio e agosto',[S(3,[6,7])],'8:00–20:30',61,60],
['montegrotto','Montegrotto Terme','PD','Via Stazione, piazza 1° maggio e vie vicine','2ª domenica',[S(2)],'8:30–20:00',91,90],
['padova','Padova','PD','Prato della Valle','3ª domenica, no agosto',[S(3,[7])],'8:00–19:00, d\'estate fino alle 20:00',70,30],
['piazzola','Piazzola sul Brenta','PD','Piazza Paolo Camerini e vie limitrofe','ultima domenica',[{...S(-1),feste:true}],'6:00–18:00',751,749,'Se l\'ultima domenica è Pasqua o Natale, il mercatino si sposta al lunedì successivo.',{fonte:'organizzatore'}],
['piove-di-sacco','Piove di Sacco','PD','Centro storico','2ª domenica, no novembre',[S(2,[10])],'6:00–20:00',136,135,'',{fonte:'comune'}],
['ponte-san-nicolo','Ponte San Nicolò','PD','Viale del Lavoro e vie della zona industriale','3ª domenica, no gennaio e agosto',[S(3,[0,7])],'8:00–19:00',150,150],
['adria','Adria','RO','Piazza Groto, piazza Bocchi','2° sabato, no agosto',[SA(2,[7])],'8:30–14:00',6,10],
['badia-polesine','Badia Polesine','RO','Via San Giovanni, piazza Vittorio Emanuele, piazza Marconi','2° sabato',[SA(2)],'8:00–20:00',40,40],
['calto','Calto','RO','Via dell\'Industria Est','1° sabato',[SA(1)],'7:00–19:00',20,20],
['occhiobello','Occhiobello','RO','Parcheggio Policentro Aquila, via Eridania','4ª domenica',[S(4)],'8:00–18:00',38,37],
['polesella','Polesella','RO','Corso Gramsci, piazza Matteotti','3ª domenica',[S(3)],'8:00–18:00, aprile–settembre fino alle 19:00',80,80],
['rovigo','Rovigo','RO','Piazza Vittorio Emanuele II','1ª domenica',[S(1)],'8:30–17:30, d\'estate fino alle 20:30',16,14],
['asolo','Asolo','TV','Via Roma, piazza Brugnoli, piazza Eleonora Duse','2ª domenica',[S(2)],'8:00–18:00',34,30],
['godega','Godega di Sant\'Urbano','TV','Via Don Francesco Tocchetti 4','3ª domenica, no luglio e agosto',[S(3,[6,7])],'8:30–17:30',90,80],
['morgano','Morgano (Badoere)','TV','Piazza Indipendenza, Badoere','1ª domenica, no luglio e agosto',[S(1,[6,7])],'8:00–19:00, d\'estate fino alle 20:00',96,40,'Nel 2026 è stato sospeso anche ad aprile.'],
['portobuffole','Portobuffolè','TV','Centro storico, piazza Beccaro e vie vicine','2ª domenica, no luglio e agosto',[S(2,[6,7])],'7:00–18:00',117,117,'Pausa estiva da verificare: alcune fonti indicano la sospensione solo ad agosto.'],
['san-zenone','San Zenone degli Ezzelini','TV','Piazza Rovero','3ª domenica',[S(3)],'7:00–19:00, con l\'ora legale fino alle 20:00',75,25],
['spresiano','Spresiano','TV','Piazza Rigo','ultima domenica',[S(-1)],'9:00–16:00, aprile–settembre 8:00–18:00',50,50],
['treviso','Treviso','TV','Borgo Cavour, via Canova','4ª domenica, no luglio',[S(4,[6])],'7:30–18:30, d\'estate fino alle 19:30',76,44],
['camponogara','Camponogara','VE','Piazza Mazzini','1ª domenica',[S(1)],'7:00–19:00',30,30],
['chioggia','Chioggia','VE','Corso del Popolo','2ª domenica',[S(2)],'8:30–19:00',20,13],
['mirano','Mirano','VE','Piazza Martiri, via XX Settembre, via Barche','3ª domenica, no luglio e agosto',[S(3,[6,7])],'9:00–18:00, aprile–settembre fino alle 19:00',77,77],
['noale','Noale','VE','Piazza Castello','2ª domenica, no aprile, luglio e agosto',[S(2,[3,6,7])],'7:00–19:00',39,39],
['portogruaro','Portogruaro','VE','Piazza della Repubblica, Liston, via Roma','2° sabato',[SA(2)],'8:30–19:00',16,15,'Alcune fonti indicano una pausa a luglio e agosto: verifica prima di partire.',{fonte:'organizzatore'}],
['san-dona','San Donà di Piave','VE','Via Cesare Battisti, via Risorgimento','ultimo sabato, no settembre; a dicembre il sabato prima di Natale',[SA(-1,[8,11]),{t:'prima',m:11,d:25,dow:6}],'8:00–18:00, aprile–agosto fino alle 20:00',30,19],
['bardolino','Bardolino','VR','Lungolago Riva Cornicello','3ª domenica',[S(3)],'8:00–18:00',20,10],
['povegliano','Povegliano Veronese','VR','Via Belvedere, piazza IV Novembre e vie vicine','1ª domenica, no gennaio e agosto',[S(1,[0,7])],'8:00–15:00',204,198],
['soave','Soave','VR','Via Roma, corso Vittorio Emanuele II, piazza Marogna','3ª domenica',[S(3)],'9:00–19:00',70,30],
['valeggio','Valeggio sul Mincio','VR','Centro storico, piazza Carlo Alberto e vie vicine','4ª domenica',[S(4)],'8:00–17:00, con l\'ora legale fino alle 18:30',84,27],
['verona-domenica','Verona, San Zeno (domenica)','VR','Quartiere San Zeno','1ª domenica',[S(1)],'8:00–17:00, aprile–ottobre fino alle 18:00',173,102],
['verona-sabato','Verona, San Zeno (sabato)','VR','Quartiere San Zeno','3° sabato',[SA(3)],'8:00–17:30',42,6],
['villafranca','Villafranca di Verona','VR','Corso Vittorio Emanuele II','2ª domenica, no luglio e agosto',[S(2,[6,7])],'8:00–18:00',22,22],
['asiago','Asiago','VI','Piazza Carli, via Verdi e vie del centro','3ª domenica da maggio a ottobre',[S(3,[],[4,5,6,7,8,9])],'8:30–19:00',192,84],
['marostica','Marostica','VI','Piazza Castello, corso Mazzini','1ª domenica',[S(1)],'8:00–19:00',59,28],
['noventa','Noventa Vicentina','VI','Piazza IV Novembre','1ª domenica',[S(1)],'8:00–17:00, maggio–settembre fino alle 19:00',26,24],
['roana','Roana (Cesuna)','VI','Cesuna, via Armistizio, via Brigata Liguria','2ª domenica da giugno a settembre',[S(2,[],[5,6,7,8])],'8:00–18:00',11,17],
['vicenza','Vicenza','VI','Piazze del centro storico','2ª domenica, no agosto',[S(2,[7])],'8:00–18:00',109,58,'"Non ho l\'età": antiquariato, collezionismo e vintage.',{fonte:'organizzatore'}],
/* Fuori dal calendario regionale, confermati da organizzatori, comuni o guide */
['feltre','Feltre','BL','Piazza Maggiore, via Mezzaterra e vie del centro storico','2ª domenica da aprile a dicembre',[S(2,[],[3,4,5,6,7,8,9,10,11])],'8:00–18:00',null,null,'"Fiera dell\'Oggetto Ritrovato": circa 120 espositori.',{tipo:'antiquariato',fonte:'organizzatore',esp:120}],
['mestre-midcentury','Mestre, Corso Mid-Century','VE','Corso del Popolo, tra piazza Barche e via Tasso','2° sabato',[SA(2)],'9:00–19:00',null,null,'Arredo vintage anni \'70 e \'80, modernariato, vetri di Murano, vinili, fumetti e giocattoli d\'epoca.',{tipo:'vintage',fonte:'guida'}],
['mestre-bricabrac','Mestre, Bric à Brac del Corso','VE','Corso del Popolo','1° sabato, no luglio e agosto',[SA(1,[6,7])],'',45,0,'Oggetti antichi, cose vecchie e usate, hobbistica e collezionismo. Orari da verificare.',{tipo:'usato',fonte:'comune'}],
['marghera','Marghera, Di tutto un po\'','VE','Piazza Mercato','4ª domenica, no agosto',[S(4,[7])],'8:00–18:00',null,null,'Hobbisti, artigianato e usato.',{tipo:'usato',fonte:'guida'}],
/* Da confermare: una sola fonte */
['este','Este','PD','Centro storico','3ª domenica, no agosto',[S(3,[7])],'',null,null,'Mercatino dei Robivecchi.',{tipo:'usato',fonte:'guida',dc:true}],
['arqua-petrarca','Arquà Petrarca','PD','Vie del borgo','2ª domenica da aprile a novembre',[S(2,[],[3,4,5,6,7,8,9,10])],'',null,null,'"Per le Vie del Borgo": hobbismo e antiquariato.',{tipo:'usato',fonte:'guida',dc:true}],
['monselice','Monselice','PD','Centro storico','ultimo sabato',[SA(-1)],'',null,null,'Mercatino dell\'hobbistica e dell\'antiquariato.',{tipo:'usato',fonte:'guida',dc:true}],
['cavarzere','Cavarzere','VE','Centro','1ª domenica',[S(1)],'',null,null,'"L\'Arte e l\'Antico".',{tipo:'antiquariato',fonte:'guida',dc:true}],
['dolo','Dolo','VE','Squero monumentale','4ª domenica, no luglio e agosto',[S(4,[6,7])],'',null,null,'Antiquariato e oggettistica allo squero.',{tipo:'antiquariato',fonte:'guida',dc:true}]
];

/* VISITE: quando visiti un mercatino aggiungi qui voti (1-10), bancarelle (1-3), consiglio, numero di visite e mese dell'ultima.
   Esempio: cittadella:{voti:{ampiezza:8,varieta:8,qualita:7,prezzi:6,location:9,parcheggio:5,cibo:8,servizi:6},stand:{vinili:3,libri:2},consiglio:'Arriva presto.',visite:1,ultima:'2027-01'} */
const VIS={
/* Aggiungi qui le visite. Esempio:
  cittadella:{voti:{ampiezza:8,varieta:8,qualita:7,prezzi:6,location:9,parcheggio:5,cibo:8,servizi:6},
    stand:{vinili:3,libri:2},
    consiglio:'Arriva presto: i vinili migliori sono vicino alle mura.',
    consiglio_en:'Get there early: the best records are by the city walls.',
    visite:1, ultima:'2027-01', coords:[45.648,11.786]},
*/
};
