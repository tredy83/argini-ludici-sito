/* La Forgia degli Eroi - motore per "Forgia il tuo personaggio" (solo Manuale del Giocatore, livelli 1-5). Dati in parole nostre. */
/* Generatore di PG D&D 5e – DATI DI GIOCO (Manuale del Giocatore)
   Tutti i testi sono sintesi originali: modificali liberamente per allinearli alla tua localizzazione.
   Per aggiungere contenuti di altri manuali basta aggiungere voci agli array qui sotto. */
(function (G) {
  const D = (G.DND = G.DND || {});

  D.ABIL = ['for', 'des', 'cos', 'int', 'sag', 'car'];
  D.ABIL_NOME = { for: 'Forza', des: 'Destrezza', cos: 'Costituzione', int: 'Intelligenza', sag: 'Saggezza', car: 'Carisma' };
  D.ABIL_SIGLA = { for: 'FOR', des: 'DES', cos: 'COS', int: 'INT', sag: 'SAG', car: 'CAR' };

  D.ABILITA = [
    { id: 'acrobazia', nome: 'Acrobazia', car: 'des' },
    { id: 'addestrare', nome: 'Addestrare Animali', car: 'sag' },
    { id: 'arcano', nome: 'Arcano', car: 'int' },
    { id: 'atletica', nome: 'Atletica', car: 'for' },
    { id: 'furtivita', nome: 'Furtività', car: 'des' },
    { id: 'indagare', nome: 'Indagare', car: 'int' },
    { id: 'inganno', nome: 'Inganno', car: 'car' },
    { id: 'intimidire', nome: 'Intimidire', car: 'car' },
    { id: 'intrattenere', nome: 'Intrattenere', car: 'car' },
    { id: 'intuizione', nome: 'Intuizione', car: 'sag' },
    { id: 'medicina', nome: 'Medicina', car: 'sag' },
    { id: 'natura', nome: 'Natura', car: 'int' },
    { id: 'percezione', nome: 'Percezione', car: 'sag' },
    { id: 'persuasione', nome: 'Persuasione', car: 'car' },
    { id: 'rapidita', nome: 'Rapidità di Mano', car: 'des' },
    { id: 'religione', nome: 'Religione', car: 'int' },
    { id: 'sopravvivenza', nome: 'Sopravvivenza', car: 'sag' },
    { id: 'storia', nome: 'Storia', car: 'int' },
  ];

  D.ALLINEAMENTI = ['Legale Buono', 'Neutrale Buono', 'Caotico Buono', 'Legale Neutrale', 'Neutrale', 'Caotico Neutrale', 'Legale Malvagio', 'Neutrale Malvagio', 'Caotico Malvagio'];

  /* ---------- RAZZE ---------- */
  const TUTTE = { for: 1, des: 1, cos: 1, int: 1, sag: 1, car: 1 };
  D.RAZZE = [
    {
      id: 'umano', nome: 'Umano', velocita: 9, taglia: 'Media', bonus: TUTTE, lingue: ['Comune', 'una a scelta'],
      tratti: [['Versatilità', 'Ogni punteggio di caratteristica aumenta di 1.']],
    },
    {
      id: 'elfo', nome: 'Elfo', velocita: 9, taglia: 'Media', bonus: { des: 2 }, lingue: ['Comune', 'Elfico'], abilita: ['percezione'],
      tratti: [
        ['Scurovisione', 'Vedi al buio entro 18 m (luce fioca come luce, buio come luce fioca, solo in grigio).'],
        ['Sensi Acuti', 'Competenza in Percezione.'],
        ['Retaggio Fatato', 'Vantaggio ai TS contro charme; la magia non può farti addormentare.'],
        ['Trance', 'Meditazione di 4 ore al posto del sonno: ottieni gli stessi benefici di un riposo lungo.'],
      ],
      sub: [
        { id: 'alto', nome: 'Alto Elfo', bonus: { int: 1 }, incRazza: { car: 'int', lista: [], scelta: { liv: 1, lista: 'mago', cl: 'mago' } }, armi: ['Spada lunga', 'Spada corta', 'Arco corto', 'Arco lungo'], lingue: ['una a scelta'],
          tratti: [['Addestramento con le Armi Elfiche', 'Competenza con spada lunga, spada corta, arco corto e arco lungo.'], ['Trucchetto', 'Conosci un trucchetto da mago (Intelligenza come caratteristica).'], ['Lingua Extra', 'Conosci una lingua a scelta.']] },
        { id: 'boschi', nome: 'Elfo dei Boschi', bonus: { sag: 1 }, armi: ['Spada lunga', 'Spada corta', 'Arco corto', 'Arco lungo'], velocita: 10.5,
          tratti: [['Addestramento con le Armi Elfiche', 'Competenza con spada lunga, spada corta, arco corto e arco lungo.'], ['Piede Lesto', 'Velocità base di 10,5 m.'], ['Mimetismo Naturale', 'Puoi nasconderti anche solo con foglie, pioggia, neve o simili.']] },
        { id: 'drow', nome: 'Elfo Oscuro (Drow)', bonus: { car: 1 }, incRazza: { car: 'car', lista: [{ id: 'luci-danzanti', liv: 1 }, { id: 'luminescenza', liv: 3, uso: 1 }, { id: 'oscurita', liv: 5, uso: 1 }] }, armi: ['Stocco', 'Spada corta', 'Balestra a mano'], scurovisione: 36,
          tratti: [['Scurovisione Superiore', 'Scurovisione di 36 m.'], ['Sensibilità alla Luce del Sole', 'Svantaggio a tiri per colpire e prove di Percezione basate sulla vista in piena luce solare.'], ['Magia Drow', 'Luci danzanti; dal 3° livello Fuoco fatato; dal 5° Oscurità (1/riposo lungo ciascuno, Carisma).'], ['Addestramento con le Armi Drow', 'Competenza con stocco, spada corta e balestra a mano.']] },
      ],
    },
    {
      id: 'nano', nome: 'Nano', velocita: 7.5, taglia: 'Media', bonus: { cos: 2 }, lingue: ['Comune', 'Nanico'],
      armi: ['Ascia', 'Ascia da battaglia', 'Martello leggero', 'Martello da guerra'],
      tratti: [
        ['Scurovisione', 'Vedi al buio entro 18 m.'],
        ['Resilienza Nanica', 'Vantaggio ai TS contro veleno e resistenza ai danni da veleno.'],
        ['Velocità Costante', 'La velocità non cala se indossi armature pesanti.'],
        ['Addestramento da Combattimento', 'Competenza con ascia, ascia da battaglia, martello leggero e martello da guerra.'],
        ['Competenza negli Strumenti', 'Competenza in uno strumento da artigiano a scelta (fabbro, birraio, scalpellino).'],
        ['Affinità con la Pietra', 'Doppio bonus di competenza nelle prove di Storia sull\'origine di opere in pietra.'],
      ],
      sub: [
        { id: 'colline', nome: 'Nano delle Colline', bonus: { sag: 1 }, pfLivello: 1, tratti: [['Robustezza Nanica', '+1 punto ferita massimo per ogni livello.']] },
        { id: 'montagne', nome: 'Nano delle Montagne', bonus: { for: 2 }, armature: ['leggere', 'medie'], tratti: [['Addestramento con le Armature Nanica', 'Competenza con armature leggere e medie.']] },
      ],
    },
    {
      id: 'halfling', nome: 'Halfling', velocita: 7.5, taglia: 'Piccola', bonus: { des: 2 }, lingue: ['Comune', 'Halfling'],
      tratti: [
        ['Fortunato', 'Quando ottieni 1 naturale su un d20 puoi ritirare il dado.'],
        ['Coraggioso', 'Vantaggio ai TS contro lo stato di spaventato.'],
        ['Agilità Halfling', 'Puoi muoverti attraverso lo spazio di creature più grandi.'],
      ],
      sub: [
        { id: 'piedelesto', nome: 'Halfling Piedelesto', bonus: { car: 1 }, tratti: [['Furtività Naturale', 'Puoi tentare di nasconderti dietro a creature almeno una taglia più grandi.']] },
        { id: 'tozzo', nome: 'Halfling Tozzo', bonus: { cos: 1 }, tratti: [['Resilienza dei Tozzi', 'Vantaggio ai TS contro veleno e resistenza ai danni da veleno.']] },
      ],
    },
    {
      id: 'dragonide', nome: 'Dragonide', velocita: 9, taglia: 'Media', bonus: { for: 2, car: 1 }, lingue: ['Comune', 'Draconico'], drago: true,
      tratti: [
        ['Discendenza Draconica', 'Scegli un drago cromatico o metallico: determina tipo di soffio e resistenza.'],
        ['Arma a Soffio', 'Azione: soffio a cono di 4,5 m o a linea di 1,5×9 m, secondo il drago. TS (Des o Cos) con CD 8 + mod. Cos + competenza; danni 2d6, che salgono a 3d6, 4d6 e 5d6 ai livelli 6, 11 e 16. Si ricarica con un riposo breve o lungo.'],
        ['Resistenza ai Danni', 'Resistenza al tipo di danno legato alla tua discendenza.'],
      ],
    },
    {
      id: 'gnomo', nome: 'Gnomo', velocita: 7.5, taglia: 'Piccola', bonus: { int: 2 }, lingue: ['Comune', 'Gnomesco'],
      tratti: [
        ['Scurovisione', 'Vedi al buio entro 18 m.'],
        ['Astuzia Gnomesca', 'Vantaggio ai TS di Intelligenza, Saggezza e Carisma contro la magia.'],
      ],
      sub: [
        { id: 'rocce', nome: 'Gnomo delle Rocce', bonus: { cos: 1 }, tratti: [['Conoscenza dell\'Artefice', 'Doppio bonus di competenza nelle prove di Storia su oggetti magici, alchemici o tecnologici.'], ['Inventore', 'Competenza negli strumenti da inventore; puoi costruire piccoli congegni.']] },
        { id: 'foreste', nome: 'Gnomo delle Foreste', bonus: { des: 1 }, incRazza: { car: 'int', lista: [{ id: 'illusione-minore', liv: 1 }] }, tratti: [['Illusionista Nato', 'Conosci il trucchetto Illusione minore (Intelligenza).'], ['Parlare con le Piccole Bestie', 'Comunichi concetti semplici a bestie piccole o più piccole.']] },
      ],
    },
    {
      id: 'mezzelfo', nome: 'Mezzelfo', velocita: 9, taglia: 'Media', bonus: { car: 2 }, bonusLiberi: { n: 2, valore: 1, escludi: ['car'] }, abilitaLibere: 2, lingue: ['Comune', 'Elfico', 'una a scelta'],
      tratti: [
        ['Scurovisione', 'Vedi al buio entro 18 m.'],
        ['Retaggio Fatato', 'Vantaggio ai TS contro charme; la magia non può farti addormentare.'],
        ['Versatilità nelle Abilità', 'Competenza in due abilità a tua scelta.'],
      ],
    },
    {
      id: 'mezzorco', nome: 'Mezzorco', velocita: 9, taglia: 'Media', bonus: { for: 2, cos: 1 }, lingue: ['Comune', 'Orchesco'], abilita: ['intimidire'],
      tratti: [
        ['Scurovisione', 'Vedi al buio entro 18 m.'],
        ['Minaccioso', 'Competenza in Intimidire.'],
        ['Resistenza Implacabile', 'Se scendi a 0 PF ma non muori sul colpo, torni a 1 PF (1/riposo lungo).'],
        ['Attacchi Selvaggi', 'Su un colpo critico in mischia tiri un dado di danno dell\'arma in più.'],
      ],
    },
    {
      id: 'tiefling', nome: 'Tiefling', velocita: 9, taglia: 'Media', bonus: { car: 2, int: 1 }, lingue: ['Comune', 'Infernale'],
      tratti: [
        ['Scurovisione', 'Vedi al buio entro 18 m.'],
        ['Resistenza Infernale', 'Resistenza ai danni da fuoco.'],
        ['Retaggio Infernale', 'Conosci Taumaturgia; dal 3° livello Ira infernale (1/riposo lungo, come 2° livello); dal 5° Oscurità. Carisma.'],
      ],
      incRazza: { car: 'car', lista: [{ id: 'taumaturgia', liv: 1 }, { id: 'intimorire-infernale', liv: 3, uso: 1, slot: 2 }, { id: 'oscurita', liv: 5, uso: 1 }] },
    },
  ];

  D.DRAGHI = [
    ['Nero', 'acido'], ['Blu', 'fulmine'], ['Ottone', 'fuoco'], ['Bronzo', 'fulmine'], ['Rame', 'acido'],
    ['Oro', 'fuoco'], ['Verde', 'veleno'], ['Rosso', 'fuoco'], ['Argento', 'freddo'], ['Bianco', 'freddo'],
  ];

  /* ---------- SFONDI ---------- */
  D.SFONDI = [
    { id: 'accolito', nome: 'Accolito', abilita: ['intuizione', 'religione'], altro: '2 lingue a scelta' },
    { id: 'artigiano', nome: 'Artigiano di Gilda', abilita: ['intuizione', 'persuasione'], altro: 'Strumenti da artigiano, 1 lingua' },
    { id: 'ciarlatano', nome: 'Ciarlatano', abilita: ['inganno', 'rapidita'], altro: 'Kit per il travestimento, kit del falsario' },
    { id: 'criminale', nome: 'Criminale', abilita: ['inganno', 'furtivita'], altro: 'Un gioco, strumenti da scasso' },
    { id: 'eremita', nome: 'Eremita', abilita: ['medicina', 'religione'], altro: 'Kit da erborista, 1 lingua' },
    { id: 'eroe', nome: 'Eroe del Popolo', abilita: ['addestrare', 'sopravvivenza'], altro: 'Strumenti da artigiano, veicoli terrestri' },
    { id: 'intrattenitore', nome: 'Intrattenitore', abilita: ['acrobazia', 'intrattenere'], altro: 'Kit per il travestimento, uno strumento musicale' },
    { id: 'marinaio', nome: 'Marinaio', abilita: ['atletica', 'percezione'], altro: 'Strumenti da navigatore, veicoli acquatici' },
    { id: 'nobile', nome: 'Nobile', abilita: ['storia', 'persuasione'], altro: 'Un gioco, 1 lingua' },
    { id: 'soldato', nome: 'Soldato', abilita: ['atletica', 'intimidire'], altro: 'Un gioco, veicoli terrestri' },
    { id: 'straniero', nome: 'Straniero', abilita: ['atletica', 'sopravvivenza'], altro: 'Uno strumento musicale, 1 lingua' },
    { id: 'sapiente', nome: 'Sapiente', abilita: ['arcano', 'storia'], altro: '2 lingue a scelta' },
    { id: 'monello', nome: 'Monello', abilita: ['rapidita', 'furtivita'], altro: 'Kit per il travestimento, strumenti da scasso' },
  ];

  /* ---------- ARMATURE ---------- */
  D.ARMATURE = [
    { id: 'nessuna', nome: 'Nessuna armatura', tipo: '', base: 10, max: 99 },
    { id: 'imbottita', nome: 'Imbottita', tipo: 'leggere', base: 11, max: 99, svant: true },
    { id: 'cuoio', nome: 'Cuoio', tipo: 'leggere', base: 11, max: 99 },
    { id: 'borchiato', nome: 'Cuoio borchiato', tipo: 'leggere', base: 12, max: 99 },
    { id: 'pelle', nome: 'Pelle', tipo: 'medie', base: 12, max: 2 },
    { id: 'giaco', nome: 'Giaco di maglia', tipo: 'medie', base: 13, max: 2 },
    { id: 'scaglie', nome: 'Corazza di scaglie', tipo: 'medie', base: 14, max: 2, svant: true },
    { id: 'pettorale', nome: 'Pettorale', tipo: 'medie', base: 14, max: 2 },
    { id: 'mezza', nome: 'Mezza armatura', tipo: 'medie', base: 15, max: 2, svant: true },
    { id: 'anelli', nome: 'Cotta di anelli', tipo: 'pesanti', base: 14, max: 0, svant: true },
    { id: 'maglia', nome: 'Cotta di maglia', tipo: 'pesanti', base: 16, max: 0, svant: true, forza: 13 },
    { id: 'strisce', nome: 'Corazza a strisce', tipo: 'pesanti', base: 17, max: 0, svant: true, forza: 15 },
    { id: 'piastre', nome: 'Armatura a piastre', tipo: 'pesanti', base: 18, max: 0, svant: true, forza: 15 },
  ];

  /* ---------- ARMI ---------- */
  const W = (id, nome, cat, tipo, dado, dtipo, prop) => ({ id, nome, cat, tipo, dado, dtipo, prop: prop || [] });
  D.ARMI = [
    W('pugno', 'Colpo senz\'armi', 'semplice', 'mischia', '1', 'contundenti'),
    W('bastone', 'Bastone ferrato', 'semplice', 'mischia', '1d6', 'contundenti', ['versatile 1d8']),
    W('clava', 'Clava', 'semplice', 'mischia', '1d4', 'contundenti', ['leggera']),
    W('pugnale', 'Pugnale', 'semplice', 'mischia', '1d4', 'perforanti', ['accurata', 'leggera', 'da lancio']),
    W('giavellotto', 'Giavellotto', 'semplice', 'mischia', '1d6', 'perforanti', ['da lancio']),
    W('ascia', 'Ascia', 'semplice', 'mischia', '1d6', 'taglienti', ['leggera', 'da lancio']),
    W('martello leggero', 'Martello leggero', 'semplice', 'mischia', '1d4', 'contundenti', ['leggera', 'da lancio']),
    W('mazza', 'Mazza', 'semplice', 'mischia', '1d6', 'contundenti'),
    W('lancia', 'Lancia', 'semplice', 'mischia', '1d6', 'perforanti', ['da lancio', 'versatile 1d8']),
    W('falcetto', 'Falcetto', 'semplice', 'mischia', '1d4', 'taglienti', ['leggera']),
    W('arco corto', 'Arco corto', 'semplice', 'distanza', '1d6', 'perforanti', ['munizioni', 'a due mani']),
    W('balestra leggera', 'Balestra leggera', 'semplice', 'distanza', '1d8', 'perforanti', ['munizioni', 'a due mani']),
    W('fionda', 'Fionda', 'semplice', 'distanza', '1d4', 'contundenti', ['munizioni']),
    W('dardo', 'Dardo', 'semplice', 'distanza', '1d4', 'perforanti', ['accurata', 'da lancio']),
    W('ascia da battaglia', 'Ascia da battaglia', 'da guerra', 'mischia', '1d8', 'taglienti', ['versatile 1d10']),
    W('spada corta', 'Spada corta', 'da guerra', 'mischia', '1d6', 'perforanti', ['accurata', 'leggera']),
    W('spada lunga', 'Spada lunga', 'da guerra', 'mischia', '1d8', 'taglienti', ['versatile 1d10']),
    W('stocco', 'Stocco', 'da guerra', 'mischia', '1d8', 'perforanti', ['accurata']),
    W('scimitarra', 'Scimitarra', 'da guerra', 'mischia', '1d6', 'taglienti', ['accurata', 'leggera']),
    W('martello da guerra', 'Martello da guerra', 'da guerra', 'mischia', '1d8', 'contundenti', ['versatile 1d10']),
    W('spadone', 'Spadone', 'da guerra', 'mischia', '2d6', 'taglienti', ['pesante', 'a due mani']),
    W('ascia bipenne', 'Ascia bipenne', 'da guerra', 'mischia', '1d12', 'taglienti', ['pesante', 'a due mani']),
    W('alabarda', 'Alabarda', 'da guerra', 'mischia', '1d10', 'taglienti', ['pesante', 'portata', 'a due mani']),
    W('frusta', 'Frusta', 'da guerra', 'mischia', '1d4', 'taglienti', ['accurata', 'portata']),
    W('arco lungo', 'Arco lungo', 'da guerra', 'distanza', '1d8', 'perforanti', ['munizioni', 'pesante', 'a due mani']),
    W('balestra a mano', 'Balestra a mano', 'da guerra', 'distanza', '1d6', 'perforanti', ['munizioni', 'leggera']),
    W('balestra pesante', 'Balestra pesante', 'da guerra', 'distanza', '1d10', 'perforanti', ['munizioni', 'pesante', 'a due mani']),
  ];

  D.STILI = [
    ['arcieria', 'Tiro con l\'Arco', '+2 ai tiri per colpire con armi a distanza.'],
    ['difesa', 'Difesa', '+1 alla CA mentre indossi un\'armatura.'],
    ['duellare', 'Duellare', '+2 ai danni con un\'arma a una mano se non impugni altro.'],
    ['possenti', 'Combattere con Armi Possenti', 'Ritira 1 e 2 sui dadi di danno con armi a due mani.'],
    ['protezione', 'Protezione', 'Con lo scudo, reazione per imporre svantaggio a chi attacca un alleato vicino.'],
    ['dueArmi', 'Combattere con Due Armi', 'Aggiungi il modificatore ai danni dell\'attacco con la seconda arma.'],
  ];

  D.TALENTI = ['Abile', 'Allerta', 'Atleta', 'Attore', 'Attaccabrighe', 'Combattente con Armi Possenti', 'Combattente con Due Armi', 'Combattente Montato', 'Difensore Doppio', 'Duellante Difensivo', 'Eredità Draconica', 'Esperto con le Balestre', 'Esperto con le Armi da Tiro', 'Fortunato', 'Guaritore', 'Iniziato alla Magia', 'Inseguitore', 'Lottatore', 'Maestro con le Armi Pesanti', 'Maestro d\'Armi', 'Maestro delle Armature Medie', 'Maestro delle Armature Pesanti', 'Maestro degli Scudi', 'Mobile', 'Osservatore', 'Perforante', 'Resiliente', 'Ritualista', 'Robusto', 'Sentinella', 'Seguace Elementale', 'Tiratore Scelto', 'Telecinetico', 'Telepate', 'Tocco Brutale', 'Vigoroso'];

  /* ---------- TABELLE INCANTESIMI ---------- */
  const COMPLETO = [[2], [3], [4, 2], [4, 3], [4, 3, 2], [4, 3, 3], [4, 3, 3, 1], [4, 3, 3, 2], [4, 3, 3, 3, 1], [4, 3, 3, 3, 2], [4, 3, 3, 3, 2, 1], [4, 3, 3, 3, 2, 1], [4, 3, 3, 3, 2, 1, 1], [4, 3, 3, 3, 2, 1, 1], [4, 3, 3, 3, 2, 1, 1, 1], [4, 3, 3, 3, 2, 1, 1, 1], [4, 3, 3, 3, 2, 1, 1, 1, 1], [4, 3, 3, 3, 3, 1, 1, 1, 1], [4, 3, 3, 3, 3, 2, 1, 1, 1], [4, 3, 3, 3, 3, 2, 2, 1, 1]];
  D.SLOT_COMPLETO = COMPLETO;
  D.SLOT_PATTO = [[1, 1], [2, 1], [2, 2], [2, 2], [2, 3], [2, 3], [2, 4], [2, 4], [2, 5], [2, 5], [3, 5], [3, 5], [3, 5], [3, 5], [3, 5], [3, 5], [4, 5], [4, 5], [4, 5], [4, 5]]; // [slot, livello]
  const arr = (...r) => r;
  const T = (rangeArr) => { const out = []; rangeArr.forEach(([da, a, v]) => { for (let l = da; l <= a; l++) out[l - 1] = v; }); return out; };
  D.TRUCCHETTI = {
    bardo: T([[1, 3, 2], [4, 9, 3], [10, 20, 4]]),
    chierico: T([[1, 3, 3], [4, 9, 4], [10, 20, 5]]),
    druido: T([[1, 3, 2], [4, 9, 3], [10, 20, 4]]),
    mago: T([[1, 3, 3], [4, 9, 4], [10, 20, 5]]),
    stregone: T([[1, 3, 4], [4, 9, 5], [10, 20, 6]]),
    warlock: T([[1, 3, 2], [4, 9, 3], [10, 20, 4]]),
    terzo: T([[1, 2, 0], [3, 9, 2], [10, 20, 3]]),
  };
  D.CONOSCIUTI = {
    bardo: arr(4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 15, 16, 18, 19, 19, 20, 22, 22, 22),
    stregone: arr(2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 15, 15),
    warlock: arr(2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 11, 11, 12, 12, 13, 13, 14, 14, 15, 15),
    ranger: arr(0, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11),
    terzo: arr(0, 0, 3, 4, 4, 4, 5, 6, 6, 7, 8, 8, 9, 10, 10, 11, 11, 11, 12, 13),
  };

  /* ---------- CLASSI ---------- */
  const STD_ASI = [4, 8, 12, 16, 19];
  const F = (liv, nome, desc) => [liv, nome, desc];
  const SUB = (id, nome, extra) => Object.assign({ id, nome, tratti: [] }, extra || {});

  D.CLASSI = [
    {
      id: 'barbaro', nome: 'Barbaro', dado: 12, salvezze: ['for', 'cos'], nAbilita: 2,
      abilitaOpz: ['addestrare', 'atletica', 'intimidire', 'natura', 'percezione', 'sopravvivenza'],
      armi: ['semplice', 'da guerra'], armature: ['leggere', 'medie', 'scudi'], asi: STD_ASI,
      priorita: ['for', 'cos', 'des', 'sag', 'car', 'int'],
      consiglio: 'Forza per colpire e fare danni, Costituzione per i PF (senza armatura CA = 10 + Des + Cos). Intelligenza può essere la caratteristica più bassa senza problemi.',
      sottoclasse: { livello: 3, titolo: 'Cammino Primordiale', opzioni: [SUB('berserker', 'Via del Berserker'), SUB('totemico', 'Via del Guerriero Totemico')] },
      tratti: [
        F(1, 'Ira', 'Azione bonus: vantaggio alle prove e ai TS di Forza, bonus ai danni in mischia con Forza, resistenza a contundenti/perforanti/taglienti. Non puoi lanciare incantesimi. Dura 1 minuto.'),
        F(1, 'Difesa Senza Armatura', 'Senza armatura CA = 10 + mod. Des + mod. Cos (lo scudo è permesso).'),
        F(2, 'Attacco Irruento', 'Puoi attaccare con Forza con vantaggio, ma i nemici hanno vantaggio contro di te fino al tuo prossimo turno.'),
        F(2, 'Percezione del Pericolo', 'Vantaggio ai TS su Destrezza contro effetti che puoi vedere (non se accecato, assordato o incapacitato).'),
        F(5, 'Attacco Extra', 'Due attacchi con l\'azione di Attacco.'),
        F(5, 'Movimento Veloce', '+3 m di velocità se non indossi armatura pesante.'),
        F(7, 'Istinto Ferino', 'Vantaggio all\'iniziativa; se sei sorpreso puoi agire entrando in Ira.'),
        F(9, 'Critico Brutale', 'Un dado di danno extra sui critici in mischia (2 a lv 13, 3 a lv 17).'),
        F(11, 'Ira Implacabile', 'Se scendi a 0 PF in Ira, TS Cos CD 10 per restare a 1 PF. Ogni volta dopo la prima la CD sale di 5 (torna a 10 dopo un riposo).'),
        F(15, 'Ira Persistente', 'L\'Ira termina prematuramente solo se sei incosciente o scegli di terminarla.'),
        F(18, 'Forza Indomita', 'Se il totale di una prova di Forza è inferiore al tuo punteggio, usa il punteggio.'),
        F(20, 'Campione Primordiale', 'Forza e Costituzione +4 (massimo 24).'),
      ],
    },
    {
      id: 'bardo', nome: 'Bardo', dado: 8, salvezze: ['des', 'car'], nAbilita: 3, abilitaOpz: 'tutte',
      armi: ['semplice', 'Balestra a mano', 'Spada lunga', 'Stocco', 'Spada corta'], armature: ['leggere'], asi: STD_ASI,
      maestria: { 3: 2, 10: 2 },
      incantatore: { tipo: 'completo', car: 'car', conosciuti: 'bardo', trucchetti: 'bardo' },
      priorita: ['car', 'des', 'cos', 'sag', 'int', 'for'],
      consiglio: 'Carisma è il cuore di tutto (incantesimi e Ispirazione). Destrezza per CA e iniziativa, Costituzione per i PF e per mantenere la concentrazione.',
      sottoclasse: { livello: 3, titolo: 'Collegio Bardico', opzioni: [SUB('sapienza', 'Collegio della Sapienza'), SUB('valore', 'Collegio del Valore')] },
      tratti: [
        F(1, 'Lancio di Incantesimi', 'Incantatore completo con Carisma; conosci un numero fisso di incantesimi.'),
        F(1, 'Ispirazione Bardica', 'Azione bonus: un alleato entro 18 m aggiunge un d6 a una prova, TS o attacco. Usi = mod. Carisma.'),
        F(2, 'Tuttofare', 'Aggiungi metà del bonus di competenza alle prove in cui non sei competente.'),
        F(2, 'Canto di Riposo', 'Gli alleati che spendono Dadi Vita in un riposo breve recuperano un d6 PF in più (cresce con il livello).'),
        F(3, 'Maestria', 'Raddoppi la competenza in due abilità a scelta (altre due al 10°).'),
        F(5, 'Fonte di Ispirazione', 'Recuperi gli usi di Ispirazione con un riposo breve; l\'Ispirazione diventa d8.'),
        F(6, 'Controfascino', 'Azione: vantaggio ai TS contro charme e paura per te e gli alleati vicini.'),
        F(10, 'Segreti Magici', 'Impari incantesimi da qualsiasi lista (altri 2 al 14° e 2 al 18°).'),
        F(20, 'Ispirazione Superiore', 'Se tiri iniziativa senza usi di Ispirazione, ne recuperi uno.'),
      ],
    },
    {
      id: 'chierico', nome: 'Chierico', dado: 8, salvezze: ['sag', 'car'], nAbilita: 2,
      abilitaOpz: ['intuizione', 'medicina', 'persuasione', 'religione', 'storia'],
      armi: ['semplice'], armature: ['leggere', 'medie', 'scudi'], asi: STD_ASI,
      incantatore: { tipo: 'completo', car: 'sag', preparati: true, trucchetti: 'chierico' },
      priorita: ['sag', 'cos', 'for', 'des', 'car', 'int'],
      consiglio: 'Saggezza per CD e incantesimi preparati. Costituzione per i PF e la concentrazione; con armatura media/pesante serve poca Destrezza.',
      sottoclasse: { livello: 1, titolo: 'Dominio Divino', opzioni: [SUB('conoscenza', 'Dominio della Conoscenza'), SUB('vita', 'Dominio della Vita'), SUB('luce', 'Dominio della Luce'), SUB('natura', 'Dominio della Natura'), SUB('tempesta', 'Dominio della Tempesta'), SUB('inganno', 'Dominio dell\'Inganno'), SUB('guerra', 'Dominio della Guerra')] },
      tratti: [
        F(1, 'Lancio di Incantesimi', 'Incantatore completo con Saggezza; prepari incantesimi ogni giorno (Sag + livello).'),
        F(2, 'Incanalare Divinità', 'Usi di energia divina (1 per riposo, 2 dal 6°, 3 dal 18°): Scacciare Non Morti più effetti del dominio.'),
        F(5, 'Distruggere Non Morti', 'I non morti che falliscono contro Scacciare sono distrutti sotto una certa Sfida (cresce col livello).'),
        F(10, 'Intervento Divino', 'Chiedi aiuto alla tua divinità: percentuale pari al livello di riuscire (1/riposo lungo, 7 giorni se riesce).'),
        F(20, 'Intervento Divino Migliorato', 'L\'Intervento Divino riesce automaticamente.'),
      ],
    },
    {
      id: 'druido', nome: 'Druido', dado: 8, salvezze: ['int', 'sag'], nAbilita: 2,
      abilitaOpz: ['arcano', 'addestrare', 'intuizione', 'medicina', 'natura', 'percezione', 'religione', 'sopravvivenza'],
      armi: ['Bastone ferrato', 'Clava', 'Dardo', 'Falcetto', 'Fionda', 'Giavellotto', 'Lancia', 'Mazza', 'Pugnale', 'Scimitarra'], armature: ['leggere', 'medie', 'scudi'], asi: STD_ASI,
      incantatore: { tipo: 'completo', car: 'sag', preparati: true, trucchetti: 'druido' },
      priorita: ['sag', 'cos', 'des', 'int', 'car', 'for'],
      consiglio: 'Saggezza prima di tutto. Costituzione per sopravvivere, Destrezza per CA e iniziativa. Non indossa armature o scudi di metallo.',
      sottoclasse: { livello: 2, titolo: 'Circolo Druidico', opzioni: [SUB('terra', 'Circolo della Terra'), SUB('luna', 'Circolo della Luna')] },
      tratti: [
        F(1, 'Druidico', 'Conosci la lingua segreta dei druidi.'),
        F(1, 'Lancio di Incantesimi', 'Incantatore completo con Saggezza; prepari incantesimi ogni giorno (Sag + livello).'),
        F(2, 'Forma Selvatica', 'Due volte per riposo breve ti trasformi in una bestia (limiti di Sfida/volo/nuoto crescenti col livello).'),
        F(18, 'Corpo Senza Età', 'Invecchi molto più lentamente.'),
        F(18, 'Incantesimi Bestiali', 'Puoi lanciare incantesimi anche in Forma Selvatica.'),
        F(20, 'Arcidruido', 'Usi illimitati di Forma Selvatica; ignori alcune componenti degli incantesimi.'),
      ],
    },
    {
      id: 'guerriero', nome: 'Guerriero', dado: 10, salvezze: ['for', 'cos'], nAbilita: 2,
      abilitaOpz: ['acrobazia', 'addestrare', 'atletica', 'intuizione', 'intimidire', 'percezione', 'sopravvivenza', 'storia'],
      armi: ['semplice', 'da guerra'], armature: ['leggere', 'medie', 'pesanti', 'scudi'], asi: [4, 6, 8, 12, 14, 16, 19],
      stile: true,
      priorita: ['for', 'cos', 'des', 'sag', 'int', 'car'],
      prioritaAlt: { nome: 'Guerriero agile (arcieri, armi accurate)', lista: ['des', 'cos', 'sag', 'for', 'int', 'car'] },
      consiglio: 'Scegli: Forza (armature pesanti, armi pesanti) oppure Destrezza (arco, armi accurate). Costituzione è sempre al secondo posto.',
      sottoclasse: { livello: 3, titolo: 'Archetipo Marziale', opzioni: [SUB('campione', 'Campione'), SUB('maestro', 'Maestro di Battaglia'), SUB('cavaliere', 'Cavaliere Mistico', { incantatore: { tipo: 'terzo', car: 'int', conosciuti: 'terzo', trucchetti: 'terzo' } })] },
      tratti: [
        F(1, 'Stile di Combattimento', 'Scegli uno stile (vedi sotto).'),
        F(1, 'Recuperare Energie', 'Azione bonus: recuperi 1d10 + livello da guerriero PF (1/riposo breve).'),
        F(2, 'Azione Impetuosa', 'Un\'azione aggiuntiva nel tuo turno (1/riposo breve; 2 dal 17°).'),
        F(5, 'Attacco Extra', 'Due attacchi con l\'azione di Attacco (3 all\'11°, 4 al 20°).'),
        F(9, 'Indomito', 'Ritira un TS fallito (1/riposo lungo; 2 al 13°, 3 al 17°).'),
      ],
    },
    {
      id: 'ladro', nome: 'Ladro', dado: 8, salvezze: ['des', 'int'], nAbilita: 4,
      abilitaOpz: ['acrobazia', 'atletica', 'furtivita', 'indagare', 'inganno', 'intimidire', 'intuizione', 'intrattenere', 'percezione', 'persuasione', 'rapidita'],
      armi: ['semplice', 'Balestra a mano', 'Spada lunga', 'Stocco', 'Spada corta'], armature: ['leggere'], asi: [4, 8, 10, 12, 16, 19],
      maestria: { 1: 2, 6: 2 },
      priorita: ['des', 'cos', 'sag', 'int', 'car', 'for'],
      consiglio: 'Destrezza per attacco, CA e abilità. Costituzione e Saggezza (TS e Percezione) vengono dopo; Intelligenza se vuoi Indagare.',
      sottoclasse: { livello: 3, titolo: 'Archetipo Ladresco', opzioni: [SUB('ladro', 'Ladro'), SUB('assassino', 'Assassino'), SUB('mistificatore', 'Mistificatore Arcano', { incantatore: { tipo: 'terzo', car: 'int', conosciuti: 'terzo', trucchetti: 'terzo' } })] },
      tratti: [
        F(1, 'Maestria', 'Raddoppi la competenza in due abilità (altre due al 6°).'),
        F(1, 'Attacco Furtivo', 'Danni extra una volta per turno con vantaggio o con un alleato adiacente al bersaglio (arma accurata o a distanza). Cresce di 1d6 ogni due livelli.'),
        F(1, 'Gergo Ladresco', 'Conosci il linguaggio segreto dei ladri.'),
        F(2, 'Azione Scaltra', 'Azione bonus per Scatto, Disimpegno o Nascondersi.'),
        F(5, 'Schivata Prodigiosa', 'Reazione: dimezzi il danno di un attacco che vedi.'),
        F(7, 'Elusione', 'I TS su Destrezza riusciti annullano il danno, quelli falliti lo dimezzano.'),
        F(11, 'Talento Affidabile', 'Nelle prove in cui sei competente, un d20 sotto 10 vale 10.'),
        F(14, 'Percezione Cieca', 'Percepisci creature nascoste o invisibili entro 3 m.'),
        F(15, 'Mente Sfuggente', 'Competenza ai TS su Saggezza.'),
        F(18, 'Elusivo', 'Nessun attacco ha vantaggio contro di te se non sei incapacitato.'),
        F(20, 'Colpo di Fortuna', 'Se manchi un attacco, trasformalo in un colpo (o un 20 in una prova) 1/riposo.'),
      ],
    },
    {
      id: 'mago', nome: 'Mago', dado: 6, salvezze: ['int', 'sag'], nAbilita: 2,
      abilitaOpz: ['arcano', 'indagare', 'intuizione', 'medicina', 'religione', 'storia'],
      armi: ['Pugnale', 'Dardo', 'Fionda', 'Bastone ferrato', 'Balestra leggera'], armature: [], asi: STD_ASI,
      incantatore: { tipo: 'completo', car: 'int', preparati: true, trucchetti: 'mago', libro: true },
      priorita: ['int', 'cos', 'des', 'sag', 'car', 'for'],
      consiglio: 'Intelligenza è tutto. Destrezza e Costituzione servono a non morire al primo colpo (pochi PF, nessuna armatura).',
      sottoclasse: { livello: 2, titolo: 'Tradizione Arcana', opzioni: [SUB('abiurazione', 'Scuola di Abiurazione'), SUB('ammaliamento', 'Scuola di Ammaliamento'), SUB('divinazione', 'Scuola di Divinazione'), SUB('evocazione', 'Scuola di Evocazione'), SUB('illusione', 'Scuola di Illusione'), SUB('invocazione', 'Scuola di Invocazione'), SUB('necromanzia', 'Scuola di Necromanzia'), SUB('trasmutazione', 'Scuola di Trasmutazione')] },
      tratti: [
        F(1, 'Lancio di Incantesimi', 'Incantatore completo con Intelligenza; libro degli incantesimi (6 al 1°, +2 per livello), prepari Int + livello.'),
        F(1, 'Recupero Arcano', 'Una volta al giorno, in un riposo breve, recuperi slot per un livello totale pari alla metà del tuo livello (max 5° per slot).'),
        F(18, 'Maestria negli Incantesimi', 'Lanci un incantesimo di 1° e uno di 2° a tua scelta senza usare slot.'),
        F(20, 'Incantesimi Firma', 'Due incantesimi di 3° livello che puoi lanciare una volta ciascuno senza slot.'),
      ],
    },
    {
      id: 'monaco', nome: 'Monaco', dado: 8, salvezze: ['for', 'des'], nAbilita: 2,
      abilitaOpz: ['acrobazia', 'atletica', 'furtivita', 'intuizione', 'religione', 'storia'],
      armi: ['semplice', 'Spada corta'], armature: [], asi: STD_ASI, monaco: true,
      priorita: ['des', 'sag', 'cos', 'for', 'int', 'car'],
      consiglio: 'Destrezza (attacco e CA) e Saggezza (CA e CD del Ki) sono entrambe fondamentali. Poi Costituzione per i PF.',
      sottoclasse: { livello: 3, titolo: 'Tradizione Monastica', opzioni: [SUB('manoaperta', 'Via della Mano Aperta'), SUB('ombra', 'Via dell\'Ombra'), SUB('elementi', 'Via dei Quattro Elementi')] },
      tratti: [
        F(1, 'Difesa Senza Armatura', 'Senza armatura né scudo CA = 10 + mod. Des + mod. Sag.'),
        F(1, 'Arti Marziali', 'Dado danno senz\'armi crescente (d4→d10); puoi usare Destrezza; attacco senz\'armi come azione bonus.'),
        F(2, 'Ki', 'Punti ki = livello da monaco: Raffica di Colpi, Difesa Paziente, Passo del Vento (ricarica con riposo breve).'),
        F(2, 'Movimento Senza Armatura', 'Velocità aumentata senza armatura (+3 m, poi crescente); dal 9° corri su pareti e liquidi.'),
        F(3, 'Deviare Proiettili', 'Reazione: riduci il danno di un attacco a distanza di 1d10 + Des + livello.'),
        F(4, 'Caduta Lenta', 'Reazione: riduci il danno da caduta di 5 × livello.'),
        F(5, 'Attacco Extra', 'Due attacchi con l\'azione di Attacco.'),
        F(5, 'Colpo Stordente', 'Spendi 1 ki per tentare di stordire con un colpo (TS Cos).'),
        F(6, 'Colpi Ki Potenziati', 'I tuoi attacchi senz\'armi contano come magici.'),
        F(7, 'Evasione', 'TS su Destrezza: riuscire annulla il danno, fallire lo dimezza.'),
        F(7, 'Quiete Mentale', 'Azione: termini charme o paura su di te.'),
        F(10, 'Purezza del Corpo', 'Immune a malattie e veleno.'),
        F(13, 'Lingua del Sole e della Luna', 'Comprendi ogni lingua parlata.'),
        F(14, 'Anima di Diamante', 'Competenza in tutti i TS; spendi ki per ritirarne uno.'),
        F(15, 'Corpo Senza Tempo', 'Non invecchi più e non hai bisogno di cibo o acqua.'),
        F(18, 'Corpo Vuoto', 'Spendi ki per diventare invisibile e resistente.'),
        F(20, 'Perfezione', 'Se tiri iniziativa senza punti ki, ne recuperi 4.'),
      ],
    },
    {
      id: 'paladino', nome: 'Paladino', dado: 10, salvezze: ['sag', 'car'], nAbilita: 2,
      abilitaOpz: ['atletica', 'intuizione', 'intimidire', 'medicina', 'persuasione', 'religione'],
      armi: ['semplice', 'da guerra'], armature: ['leggere', 'medie', 'pesanti', 'scudi'], asi: STD_ASI, stile: true, stileDa: 2,
      incantatore: { tipo: 'meta', car: 'car', preparati: true, da: 2 },
      priorita: ['for', 'car', 'cos', 'sag', 'des', 'int'],
      consiglio: 'Forza per colpire con armi pesanti, Carisma per Punizione Divina, auree e incantesimi. Costituzione è il terzo pilastro.',
      sottoclasse: { livello: 3, titolo: 'Giuramento Sacro', opzioni: [SUB('devozione', 'Giuramento di Devozione'), SUB('antichi', 'Giuramento degli Antichi'), SUB('vendetta', 'Giuramento di Vendetta')] },
      tratti: [
        F(1, 'Percezione del Divino', 'Avverti celestiali, immondi e non morti entro 18 m (mod. Car volte per riposo lungo).'),
        F(1, 'Imposizione delle Mani', 'Riserva di guarigione pari a 5 × livello; puoi anche curare malattie e veleno.'),
        F(2, 'Stile di Combattimento', 'Scegli uno stile (vedi sotto).'),
        F(2, 'Lancio di Incantesimi', 'Incantatore a metà con Carisma; prepari Car + metà livello.'),
        F(2, 'Punizione Divina', 'Spendi uno slot dopo un colpo in mischia: danni radiosi 2d8 (+1d8 per livello dello slot oltre il 1°).'),
        F(3, 'Salute Divina', 'Immune alle malattie.'),
        F(3, 'Incanalare Divinità', 'Usi di energia divina legati al giuramento (1/riposo breve).'),
        F(5, 'Attacco Extra', 'Due attacchi con l\'azione di Attacco.'),
        F(6, 'Aura di Protezione', 'Tu e gli alleati entro 3 m aggiungete il tuo mod. Carisma ai TS (min +1).'),
        F(10, 'Aura di Coraggio', 'Tu e gli alleati entro 3 m non potete essere spaventati.'),
        F(11, 'Punizioni Divine Migliorate', '+1d8 danni radiosi con tutti i colpi in mischia.'),
        F(14, 'Tocco Purificatore', 'Termina un incantesimo su di te o su una creatura (mod. Car volte per riposo lungo).'),
        F(18, 'Aure Potenziate', 'Il raggio delle aure sale a 9 m.'),
      ],
    },
    {
      id: 'ranger', nome: 'Ranger', dado: 10, salvezze: ['for', 'des'], nAbilita: 3,
      abilitaOpz: ['addestrare', 'atletica', 'intuizione', 'indagare', 'natura', 'percezione', 'furtivita', 'sopravvivenza'],
      armi: ['semplice', 'da guerra'], armature: ['leggere', 'medie', 'scudi'], asi: STD_ASI, stile: true, stileDa: 2,
      incantatore: { tipo: 'meta', car: 'sag', conosciuti: 'ranger', da: 2 },
      priorita: ['des', 'sag', 'cos', 'for', 'int', 'car'],
      consiglio: 'Destrezza per arco e armi accurate, Saggezza per gli incantesimi e per l\'esplorazione, poi Costituzione.',
      sottoclasse: { livello: 3, titolo: 'Archetipo Ranger', opzioni: [SUB('cacciatore', 'Cacciatore'), SUB('bestie', 'Signore delle Bestie')] },
      tratti: [
        F(1, 'Nemico Prescelto', 'Vantaggio a tracciare e ricordare informazioni su un tipo di creature (altri tipi al 6° e al 14°).'),
        F(1, 'Esploratore Nato', 'Competenza e vantaggi di esplorazione in un tipo di terreno (altri al 6° e al 10°).'),
        F(2, 'Stile di Combattimento', 'Scegli uno stile (vedi sotto).'),
        F(2, 'Lancio di Incantesimi', 'Incantatore a metà con Saggezza; conosci un numero fisso di incantesimi.'),
        F(3, 'Consapevolezza Primordiale', 'Con un\'azione e uno slot senti la presenza di certe creature nei dintorni.'),
        F(5, 'Attacco Extra', 'Due attacchi con l\'azione di Attacco.'),
        F(8, 'Passo della Terra', 'Il terreno difficile non ti rallenta e le piante non ti ostacolano.'),
        F(10, 'Mimetismo', 'Puoi usare l\'azione Nascondersi come azione bonus.'),
        F(14, 'Svanire', 'Non puoi essere tracciato se non vuoi; Nascondersi come azione bonus.'),
        F(18, 'Sensi Ferini', 'Avvertire e combattere creature invisibili entro 9 m senza svantaggio.'),
        F(20, 'Nemico Mortale', 'Una volta per turno aggiungi il tuo mod. Saggezza a tiro per colpire o danni contro un nemico.'),
      ],
    },
    {
      id: 'stregone', nome: 'Stregone', dado: 6, salvezze: ['cos', 'car'], nAbilita: 2,
      abilitaOpz: ['arcano', 'inganno', 'intimidire', 'intuizione', 'persuasione', 'religione'],
      armi: ['Pugnale', 'Dardo', 'Fionda', 'Bastone ferrato', 'Balestra leggera'], armature: [], asi: STD_ASI,
      incantatore: { tipo: 'completo', car: 'car', conosciuti: 'stregone', trucchetti: 'stregone' },
      priorita: ['car', 'cos', 'des', 'sag', 'int', 'for'],
      consiglio: 'Carisma per incantesimi e CD. Costituzione per i pochissimi PF (d6) e la concentrazione. Destrezza per la CA.',
      sottoclasse: { livello: 1, titolo: 'Origine Stregonesca', opzioni: [SUB('draconica', 'Discendenza Draconica', { pfLivello: 1, caBase: { base: 13, car: 'des' } }), SUB('selvaggia', 'Magia Selvaggia')] },
      tratti: [
        F(1, 'Lancio di Incantesimi', 'Incantatore completo con Carisma; conosci un numero fisso di incantesimi.'),
        F(2, 'Fonte di Magia', 'Punti stregoneria = livello: li converti in slot o viceversa.'),
        F(3, 'Metamagia', 'Scegli 2 opzioni per modificare gli incantesimi spendendo punti stregoneria (altre al 10° e al 17°).'),
        F(20, 'Ripristino Stregonesco', 'Recuperi 4 punti stregoneria con un riposo breve.'),
      ],
    },
    {
      id: 'warlock', nome: 'Warlock', dado: 8, salvezze: ['sag', 'car'], nAbilita: 2,
      abilitaOpz: ['arcano', 'inganno', 'indagare', 'intimidire', 'natura', 'religione', 'storia'],
      armi: ['semplice'], armature: ['leggere'], asi: STD_ASI,
      incantatore: { tipo: 'patto', car: 'car', conosciuti: 'warlock', trucchetti: 'warlock' },
      priorita: ['car', 'cos', 'des', 'sag', 'int', 'for'],
      consiglio: 'Carisma per Esplosione Occulta e CD. Costituzione e Destrezza per sopravvivere (pochi slot, ma molto potenti).',
      sottoclasse: { livello: 1, titolo: 'Patrono Ultraterreno', opzioni: [SUB('fatato', 'Il Signore Fatato'), SUB('immondo', 'L\'Immondo'), SUB('antico', 'Il Grande Antico')] },
      tratti: [
        F(1, 'Magia del Patto', 'Pochi slot sempre del livello massimo disponibile; si recuperano con un riposo breve.'),
        F(2, 'Suppliche Occulte', 'Impari 2 suppliche (poi 3 al 5°, 4 al 7°, 5 al 9°, 6 al 12°, 7 al 15°, 8 al 18°); a ogni nuovo livello da warlock puoi cambiarne una.'),
        F(3, 'Dono del Patto', 'Scegli Catena, Lama o Tomo (nella scheda Classe).'),
        F(11, 'Arcanum Mistico (6°)', 'Un incantesimo di 6° livello lanciabile 1/riposo lungo (7° al 13°, 8° al 15°, 9° al 17°).'),
        F(20, 'Maestro dell\'Occulto', 'Invocando il patrono per 1 minuto recuperi tutti gli slot di Magia del Patto spesi (1/riposo lungo).'),
      ],
    },
  ];

  D.INVOCAZIONI = [0, 2, 2, 2, 3, 3, 4, 4, 5, 5, 5, 6, 6, 6, 7, 7, 7, 8, 8, 8];

  D.classe = (id) => D.CLASSI.find((c) => c.id === id);
  D.razza = (id) => D.RAZZE.find((r) => r.id === id);
  D.sfondo = (id) => D.SFONDI.find((s) => s.id === id);
  D.arma = (id) => D.ARMI.find((a) => a.id === id);
  D.armatura = (id) => D.ARMATURE.find((a) => a.id === id);
  D.abilita = (id) => D.ABILITA.find((a) => a.id === id);
})(typeof globalThis !== 'undefined' ? globalThis : window);

/* Privilegi di sottoclasse (Manuale del Giocatore) – sintesi originali, formato [livello, nome, descrizione].
   Vengono aggiunti a DND.CLASSI[...].sottoclasse.opzioni[...].tratti. */
(function (G) {
  const D = G.DND;
  const T = {
    'barbaro/berserker': [
      [3, 'Frenesia', 'Mentre sei in Ira puoi fare un attacco in mischia extra come azione bonus a ogni turno. Quando l\'Ira finisce subisci 1 livello di indebolimento.'],
      [6, 'Ira Incontenibile', 'In Ira non puoi essere affascinato né spaventato (se lo eri, l\'effetto si sospende finché dura l\'Ira).'],
      [10, 'Presenza Intimidatoria', 'Azione: una creatura a scelta entro 9 m che ti vede deve superare un TS su Saggezza (CD 8 + competenza + mod. Carisma) o resta spaventata fino alla fine del tuo prossimo turno. Nei turni successivi puoi usare un\'azione per prolungare l\'effetto. Una creatura che supera il TS è immune per 24 ore.'],
      [14, 'Ritorsione', 'Reazione: quando una creatura entro 1,5 m ti ferisce, puoi attaccarla subito in mischia.']
    ],
    'barbaro/totemico': [
      [3, 'Cercatore di Spiriti', 'Puoi lanciare come rituali Parlare con gli Animali e Percezione delle Bestie.'],
      [3, 'Spirito Totemico', 'In Ira scegli: Orso (resistenza a tutti i danni tranne psichico), Aquila (Scatto come azione bonus e nemici svantaggiati negli attacchi di opportunità) o Lupo (gli alleati hanno vantaggio contro i nemici vicini a te).'],
      [6, 'Aspetto della Bestia', 'Dono permanente dell\'animale: Orso (carico doppio e forza nel sollevare), Aquila (vista fino a 1,6 km), Lupo (tracci a passo veloce e ti muovi furtivo a passo normale).'],
      [10, 'Viandante Spirituale', 'Puoi lanciare Comunione con la Natura come rituale.'],
      [14, 'Sintonia Totemica', 'In Ira: Orso (i nemici vicini attaccano gli altri con svantaggio), Aquila (voli alla tua velocità), Lupo (azione bonus per atterrare una creatura Grande o più piccola colpita in mischia).']
    ],
    'bardo/sapienza': [
      [3, 'Competenze Bonus', 'Ottieni competenza in 3 abilità a scelta.'],
      [3, 'Parole Taglienti', 'Reazione: spendi un\'Ispirazione Bardica per sottrarre il dado dal tiro (attacco, danni o prova) di una creatura entro 18 m.'],
      [6, 'Segreti Magici Aggiuntivi', 'Impari 2 incantesimi da qualsiasi lista (contano tra quelli conosciuti).'],
      [14, 'Abilità Impareggiabile', 'Quando fai una prova di caratteristica puoi spendere un\'Ispirazione Bardica e sommare il dado.']
    ],
    'bardo/valore': [
      [3, 'Competenze Bonus', 'Ottieni competenza con armature medie, scudi e armi da guerra.'],
      [3, 'Ispirazione in Combattimento', 'Chi riceve la tua Ispirazione può usare il dado anche per aumentare i danni o la CA contro un attacco.'],
      [6, 'Attacco Extra', 'Due attacchi con l\'azione di Attacco.'],
      [14, 'Magia da Battaglia', 'Dopo aver lanciato un incantesimo con un\'azione puoi fare un attacco con arma come azione bonus.']
    ],
    'chierico/conoscenza': [
      [1, 'Benedizioni della Conoscenza', 'Impari 2 lingue e hai competenza raddoppiata in 2 tra Arcano, Storia, Natura e Religione.'],
      [2, 'Incanalare: Conoscenze Secolari', 'Azione: per 10 minuti hai competenza in un\'abilità o strumento a tua scelta.'],
      [6, 'Incanalare: Lettura del Pensiero', 'Leggi i pensieri di una creatura (TS Sag) e puoi lanciare Suggestione su di essa senza slot.'],
      [8, 'Incantesimi Potenti', 'Aggiungi il mod. Saggezza ai danni dei trucchetti da chierico.'],
      [17, 'Visioni del Passato', 'Meditando 1 minuto su un oggetto o un luogo ricevi visioni degli eventi che lo hanno riguardato (1/riposo breve o lungo).']
    ],
    'chierico/vita': [
      [1, 'Competenza Bonus', 'Ottieni competenza con le armature pesanti.'],
      [1, 'Discepolo della Vita', 'Le tue cure con incantesimi guariscono 2 PF in più + il livello dell\'incantesimo.'],
      [2, 'Incanalare: Preservare Vita', 'Azione: distribuisci PF pari a 5 × livello da chierico tra creature entro 9 m, fino a metà dei loro PF massimi.'],
      [6, 'Guaritore Benedetto', 'Quando curi un\'altra creatura con un incantesimo, anche tu recuperi 2 + livello dell\'incantesimo PF.'],
      [8, 'Colpo Divino', 'Una volta per turno un colpo con arma infligge 1d8 radiosi extra (2d8 dal 14°).'],
      [17, 'Guarigione Suprema', 'Nelle cure con dadi, usi sempre il valore massimo di ogni dado.']
    ],
    'chierico/luce': [
      [1, 'Trucchetto Bonus', 'Conosci il trucchetto Luce.'],
      [1, 'Lampo di Interdizione', 'Reazione: imponi svantaggio all\'attacco di una creatura entro 9 m che ti vede (mod. Saggezza volte per riposo lungo).'],
      [2, 'Incanalare: Fulgore dell\'Alba', 'Azione: col simbolo sacro dissolvi ogni oscurità magica entro 9 m; i nemici entro 9 m fanno un TS su Costituzione e subiscono 2d10 + livello da chierico danni radiosi (la metà se lo superano). Chi ha copertura totale è immune.'],
      [6, 'Lampo Migliorato', 'Puoi usare Lampo Protettivo anche per difendere un alleato.'],
      [8, 'Incantesimi Potenti', 'Aggiungi il mod. Saggezza ai danni dei trucchetti da chierico.'],
      [17, 'Corona di Luce', 'Azione: per 1 minuto emani luce solare in 18 m; i nemici dentro hanno svantaggio ai TS contro i tuoi incantesimi di fuoco e radiosi.']
    ],
    'chierico/natura': [
      [1, 'Accolito della Natura', 'Impari un trucchetto da druido e ottieni competenza in una tra Addestrare Animali, Natura e Sopravvivenza.'],
      [1, 'Competenza Bonus', 'Ottieni competenza con le armature pesanti.'],
      [2, 'Incanalare: Charme su Animali e Vegetali', 'Azione: bestie e creature vegetali entro 9 m che ti vedono devono superare un TS su Saggezza o restano affascinate per 1 minuto o finché subiscono danni; ti obbediscono come amiche.'],
      [6, 'Mitigare Elementi', 'Reazione: dai a te o a un alleato entro 9 m resistenza a acido, freddo, fuoco, fulmine o tuono contro un danno.'],
      [8, 'Colpo Divino', 'Una volta per turno un colpo con arma infligge 1d8 di freddo, fuoco o fulmine extra (2d8 dal 14°).'],
      [17, 'Maestro della Natura', 'Puoi comandare le creature affascinate dal tuo Charme come azione bonus.']
    ],
    'chierico/tempesta': [
      [1, 'Competenze Bonus', 'Ottieni competenza con armi da guerra e armature pesanti.'],
      [1, 'Collera della Tempesta', 'Reazione: quando una creatura entro 1,5 m ti colpisce, subisce 2d8 di fulmine o tuono (TS Des dimezza). Mod. Saggezza volte per riposo lungo.'],
      [2, 'Incanalare: Collera Distruttiva', 'Quando tiri danni da fulmine o tuono puoi renderli massimi.'],
      [6, 'Colpo del Tuono e del Fulmine', 'Quando infliggi danni da fulmine, puoi spingere una creatura Grande o più piccola di 3 m.'],
      [8, 'Colpo Divino', 'Una volta per turno un colpo con arma infligge 1d8 di tuono extra (2d8 dal 14°).'],
      [17, 'Nato dalla Tempesta', 'Hai velocità di volo pari alla tua velocità a terra quando sei all\'aperto.']
    ],
    'chierico/inganno': [
      [1, 'Benedizione dell\'Ingannatore', 'Azione: una creatura consenziente che tocchi ha vantaggio alle prove di Furtività per 1 ora.'],
      [2, 'Incanalare: Invocare Duplicato', 'Azione: crei un duplicato illusorio di te entro 9 m per 1 minuto; puoi lanciare incantesimi come se fossi lì e hai vantaggio agli attacchi se lui e te siete vicini al bersaglio.'],
      [6, 'Incanalare: Manto di Ombre', 'Azione: diventi invisibile fino alla fine del tuo prossimo turno; l\'invisibilità termina prima se attacchi o lanci un incantesimo.'],
      [8, 'Colpo Divino', 'Una volta per turno un colpo con arma infligge 1d8 di veleno extra (2d8 dal 14°).'],
      [17, 'Duplicato Migliorato', 'Puoi creare fino a 4 duplicati con Invocare Duplicato.']
    ],
    'chierico/guerra': [
      [1, 'Competenze Bonus', 'Ottieni competenza con armi da guerra e armature pesanti.'],
      [1, 'Sacerdote di Guerra', 'Quando usi l\'azione Attacco puoi fare un attacco con arma come azione bonus. Usi pari al mod. Saggezza (minimo 1) per riposo lungo.'],
      [2, 'Incanalare: Colpo Guidato', 'Dopo aver tirato per colpire ottieni +10 a quel tiro.'],
      [6, 'Incanalare: Benedizione del Dio della Guerra', 'Reazione: dai +10 a un tiro per colpire di un alleato entro 9 m.'],
      [8, 'Colpo Divino', 'Una volta per turno un colpo con arma infligge 1d8 extra dello stesso tipo dell\'arma (2d8 dal 14°).'],
      [17, 'Avatar della Battaglia', 'Resistenza ai danni contundenti, perforanti e taglienti non magici.']
    ],
    'druido/terra': [
      [2, 'Trucchetto Bonus', 'Impari un trucchetto da druido in più.'],
      [2, 'Recupero Naturale', 'Dopo un riposo breve recuperi slot per un livello totale pari a metà del tuo livello da druido (1/riposo lungo, nessuno sopra il 5°).'],
      [3, 'Incantesimi del Circolo', 'Ottieni incantesimi extra sempre preparati, secondo il terreno scelto (artico, costa, deserto, foresta, montagna, palude, prateria, Underdark).'],
      [6, 'Andatura sul Territorio', 'Il terreno difficile non magico non ti rallenta e hai vantaggio ai TS contro piante magiche che ostacolano.'],
      [10, 'Interdizione della Natura', 'Sei immune a veleno e malattie, e non puoi essere affascinato o spaventato da elementali e folletti.'],
      [14, 'Rifugio della Natura', 'Bestie e creature vegetali che vogliono attaccarti devono superare un TS su Saggezza contro la tua CD incantesimi: se falliscono devono scegliere un altro bersaglio o l\'attacco manca. Chi supera il TS è immune a questo effetto per 24 ore.']
    ],
    'druido/luna': [
      [2, 'Forma Selvatica da Combattimento', 'Ti trasformi come azione bonus e puoi spendere uno slot per curarti di 1d8 PF per livello dello slot, come azione bonus, mentre sei trasformato.'],
      [2, 'Forme del Circolo', 'Puoi trasformarti in bestie fino a Sfida 1 (dal 6° livello: livello da druido ÷ 3, arrotondato per difetto).'],
      [6, 'Colpo Primordiale', 'Gli attacchi delle tue forme di bestia contano come magici.'],
      [10, 'Forma Selvatica Elementale', 'Spendi 2 usi di Forma Selvatica per diventare un elementale dell\'aria, dell\'acqua, del fuoco o della terra.'],
      [14, 'Mille Forme', 'Puoi lanciare Alterare Se Stesso a volontà.']
    ],
    'guerriero/campione': [
      [3, 'Critico Migliorato', 'I tuoi attacchi con arma sono critici con 19 o 20 sul d20.'],
      [7, 'Atleta Straordinario', 'Aggiungi metà del bonus di competenza alle prove di For, Des e Cos in cui non sei già competente; il salto in lungo con rincorsa cresce di 30 cm per punto di modificatore di Forza.'],
      [10, 'Stile di Combattimento Aggiuntivo', 'Scegli un secondo stile di combattimento.'],
      [15, 'Critico Superiore', 'I tuoi attacchi con arma sono critici con 18, 19 o 20.'],
      [18, 'Sopravvissuto', 'All\'inizio di ogni tuo turno, se hai meno della metà dei PF massimi (e almeno 1 PF), recuperi 5 + mod. Costituzione PF.']
    ],
    'guerriero/maestro': [
      [3, 'Superiorità in Combattimento', 'Hai 4 dadi di superiorità (d8; 5 al 7°, 6 al 15°) e impari 3 manovre (2 in più al 7°, 10° e 15°; a ogni nuova scelta puoi cambiarne una). Una manovra per attacco. I dadi tornano con un riposo breve o lungo. CD dei TS = 8 + competenza + For o Des.'],
      [3, 'Studioso di Guerra', 'Ottieni competenza con uno strumento da artigiano a tua scelta.'],
      [7, 'Conosci il Tuo Nemico', 'Studiando una creatura per 1 minuto ne scopri alcune capacità rispetto a te (FOR, DES, COS, CA, PF, livello).'],
      [10, 'Superiorità in Combattimento Migliorata', 'I dadi di superiorità diventano d10 (d12 al 18°).'],
      [15, 'Implacabile', 'Se tiri iniziativa senza dadi di superiorità, ne recuperi 1.']
    ],
    'guerriero/cavaliere': [
      [3, 'Incantesimi', 'Incantatore da mago (Intelligenza), con slot di 1/3 del livello; molti incantesimi sono di abiurazione e invocazione.'],
      [3, 'Arma Vincolata', 'Leghi fino a 2 armi con un rito di 1 ora: non puoi essere disarmato e le richiami in mano come azione bonus.'],
      [7, 'Magia da Guerra', 'Dopo aver lanciato un trucchetto puoi fare un attacco con arma come azione bonus.'],
      [10, 'Colpo Mistico', 'Chi colpisci con un\'arma ha svantaggio al TS contro il tuo prossimo incantesimo.'],
      [15, 'Carica Arcana', 'Quando usi Azione Impetuosa puoi anche teletrasportarti di 9 m.'],
      [18, 'Magia da Guerra Migliorata', 'Dopo aver lanciato un incantesimo (di qualsiasi livello) puoi attaccare con arma come azione bonus.']
    ],
    'ladro/ladro': [
      [3, 'Mani Veloci', 'Con Azione Scaltra puoi anche usare Rapidità di Mano, scassinare o usare un oggetto.'],
      [3, 'Lavoro al Secondo Piano', 'Scalare non costa movimento extra e il salto in lungo con rincorsa cresce di 30 cm per punto di modificatore di Destrezza.'],
      [9, 'Furtività Suprema', 'Hai vantaggio alle prove di Furtività se ti muovi al massimo di metà velocità.'],
      [13, 'Usare Oggetto Magico', 'Ignori i requisiti di classe, razza e livello per usare gli oggetti magici.'],
      [17, 'Riflessi da Furfante', 'Nel primo round di ogni combattimento hai due turni: il normale e un secondo a iniziativa −10. Non funziona se sei sorpreso.']
    ],
    'ladro/assassino': [
      [3, 'Competenze Bonus', 'Ottieni competenza con kit del travestimento e kit da avvelenatore.'],
      [3, 'Assassinare', 'Hai vantaggio contro creature che non hanno ancora agito; ogni colpo a una creatura sorpresa è un critico.'],
      [9, 'Maestro Infiltrato', 'Puoi crearti un\'identità falsa (7 giorni e 25 monete d\'oro).'],
      [13, 'Impostore', 'Dopo aver studiato qualcuno per 3 ore ne imiti voce, scrittura e modi.'],
      [17, 'Colpo Mortale', 'Se colpisci una creatura sorpresa, deve superare un TS su Costituzione o subisce danni raddoppiati.']
    ],
    'ladro/mistificatore': [
      [3, 'Incantesimi', 'Incantatore da mago (Intelligenza), con slot di 1/3 del livello; molti incantesimi sono di ammaliamento e illusione.'],
      [3, 'Gioco di Prestigio della Mano Magica', 'La tua Mano Magica è invisibile e può rubare o riporre oggetti e usare arnesi da ladro.'],
      [9, 'Imboscata Magica', 'Se sei nascosto a una creatura e le lanci un incantesimo, ha svantaggio ai TS contro di esso in quel turno.'],
      [13, 'Ingannatore Versatile', 'Azione bonus: con la Mano Magica distrai una creatura entro 1,5 m dalla mano spettrale; fino a fine turno hai vantaggio ai tiri per colpire contro di essa.'],
      [17, 'Ladro di Incantesimi', 'Reazione, quando sei bersaglio di un incantesimo: la creatura fa un TS usando la sua caratteristica da incantatore contro la tua CD; se fallisce, l\'incantesimo è annullato su di te e tu lo ruba. Per 8 ore lo conosci e puoi lanciarlo con i tuoi slot; il lanciatore non può più usarlo finché dura. 1/riposo lungo.']
    ],
    'mago/abiurazione': [
      [2, 'Abiuratore Sapiente', 'Copiare abiurazioni nel libro degli incantesimi costa metà tempo e denaro.'],
      [2, 'Interdizione Arcana', 'Un\'abiurazione crea uno scudo con PF pari a 2 × livello da mago + mod. Int, che assorbe i tuoi danni.'],
      [6, 'Interdizione Proiettata', 'Reazione: lo scudo assorbe i danni di un alleato entro 9 m.'],
      [10, 'Abiurazione Migliorata', 'Aggiungi la competenza alle prove di caratteristica di Controincantesimo e Dissolvi Magie.'],
      [14, 'Resistenza agli Incantesimi', 'Vantaggio ai TS contro gli incantesimi e resistenza ai loro danni.']
    ],
    'mago/ammaliamento': [
      [2, 'Ammaliatore Sapiente', 'Copiare ammaliamenti nel libro costa metà tempo e denaro.'],
      [2, 'Sguardo Ipnotico', 'Azione: una creatura entro 1,5 m che ti vede e sente deve superare un TS su Saggezza o resta affascinata e incapacitata fino alla fine del tuo prossimo turno.'],
      [6, 'Fascino Istintivo', 'Reazione: quando una creatura entro 9 m ti attacca (prima di sapere se colpisce) puoi costringerla a un TS su Saggezza; se fallisce, l\'attacco è deviato sulla creatura più vicina (tu escluso).'],
      [10, 'Ammaliamento Condiviso', 'Un incantesimo di ammaliamento a bersaglio singolo può colpire anche una seconda creatura.'],
      [14, 'Alterare Ricordi', 'Quando affascini una creatura con un incantesimo di ammaliamento, questa non si accorge di essere stata affascinata; inoltre puoi farle dimenticare 1 + mod. Carisma ore (minimo 1) di tempo, se fallisce un TS su Intelligenza.']
    ],
    'mago/divinazione': [
      [2, 'Divinatore Sapiente', 'Copiare divinazioni nel libro costa metà tempo e denaro.'],
      [2, 'Portento', 'Dopo un riposo lungo tira 2d20 e tienili: puoi sostituire con loro un tiro d20 di qualsiasi creatura (3 dadi dal 14°).'],
      [6, 'Divinazione Esperta', 'Lanciando una divinazione di 2° o più recuperi uno slot inferiore (max 5°).'],
      [10, 'Terzo Occhio', 'Azione: ottieni un beneficio a scelta fino al prossimo riposo breve o lungo: scurovisione 18 m, vista eterea 18 m, lettura di ogni scrittura o vedere l\'invisibilità entro 3 m.']
    ],
    'mago/evocazione': [
      [2, 'Evocatore Sapiente', 'Copiare evocazioni nel libro costa metà tempo e denaro.'],
      [2, 'Evocazione Minore', 'Azione: crei un oggetto inanimato non magico (fino a 90 cm di lato e 5 kg) per 1 ora.'],
      [6, 'Trasposizione Benevola', 'Azione: ti teletrasporti di 9 m o scambi posto con una creatura consenziente (poi serve un\'evocazione o un riposo lungo).'],
      [10, 'Evocazione Focalizzata', 'I danni non interrompono la tua concentrazione sulle evocazioni.'],
      [14, 'Evocazioni Perduranti', 'Le creature che evochi hanno 30 PF temporanei.']
    ],
    'mago/illusione': [
      [2, 'Illusionista Sapiente', 'Copiare illusioni nel libro costa metà tempo e denaro.'],
      [2, 'Illusione Minore Migliorata', 'Impari Illusione Minore (se non l\'hai già) e puoi creare insieme suono e immagine.'],
      [6, 'Illusioni Duttili', 'Quando lanci un\'illusione con durata di almeno 1 minuto puoi usare un\'azione per modificarla finché dura.'],
      [10, 'Sosia Illusorio', 'Reazione: quando una creatura ti attacca crei un doppione illusorio che subisce l\'attacco, che manca automaticamente (1/riposo breve o lungo).'],
      [14, 'Realtà Illusoria', 'Azione bonus: un oggetto inanimato non magico di un\'illusione che stai mantenendo diventa reale per 1 minuto, ma non può infliggere danni né ferire.']
    ],
    'mago/invocazione': [
      [2, 'Invocatore Sapiente', 'Copiare invocazioni nel libro costa metà tempo e denaro.'],
      [2, 'Plasmare Incantesimi', 'Negli incantesimi ad area proteggi alleati (1 + livello dell\'incantesimo): non subiscono danni.'],
      [6, 'Trucchetto Potente', 'Chi supera il TS contro i tuoi trucchetti subisce comunque metà danni.'],
      [10, 'Invocazione Potente', 'Aggiungi il mod. Intelligenza ai danni degli incantesimi da mago di invocazione.'],
      [14, 'Saturazione Magica', 'Quando lanci un incantesimo da mago di 1°–5° puoi infliggere il massimo dei danni. La prima volta nessun contraccolpo; dalle volte successive prima di un riposo lungo subisci 2d12 danni necrotici per livello dell\'incantesimo (+1d12 per ogni uso ulteriore). Non puoi evitarli in alcun modo.']
    ],
    'mago/necromanzia': [
      [2, 'Negromante Sapiente', 'Copiare necromanzie nel libro costa metà tempo e denaro.'],
      [2, 'Raccolto Macabro', 'Una volta per turno, quando uccidi una creatura (non costrutto né non morto) con un incantesimo, recuperi PF pari a 2 × livello dell\'incantesimo (3× se è di necromanzia).'],
      [6, 'Servitori Non Morti', 'Impari Animare Morti; quando lo lanci crei un cadavere in più. I tuoi non morti hanno PF massimi aumentati del tuo livello da mago e aggiungono il bonus di competenza ai danni.'],
      [10, 'Impervio alla Non Morte', 'Resistenza ai danni necrotici; i tuoi PF massimi non possono essere ridotti.'],
      [14, 'Comandare Non Morti', 'Azione: controlli un non morto (TS Carisma; più facile se ha poca Intelligenza).']
    ],
    'mago/trasmutazione': [
      [2, 'Trasmutatore Sapiente', 'Copiare trasmutazioni nel libro costa metà tempo e denaro.'],
      [2, 'Alchimia Minore', 'Ogni 10 minuti puoi trasformare un cubo di 30 cm di legno, pietra (non gemme), ferro, rame o argento in uno degli altri materiali; torna normale dopo 1 ora o se perdi la concentrazione.'],
      [6, 'Pietra del Trasmutatore', 'Crei in 8 ore una pietra che dà a chi la porta un beneficio: scurovisione 18 m, +3 m di velocità, competenza ai TS su Costituzione o resistenza ad acido, freddo, fulmine, fuoco o tuono.'],
      [10, 'Mutaforma', 'Lanci Metamorfosi solo su te stesso (GS massimo 1) senza slot né componenti (1/riposo breve o lungo).'],
      [14, 'Maestro Trasmutatore', 'Azione: consumi la pietra per scegliere un effetto: trasformazione maggiore di un oggetto, panacea (cura malattie, veleni, maledizioni), ringiovanire di 3d10 anni o rianimare un morto da non più di 1 minuto.']
    ],
    'monaco/manoaperta': [
      [3, 'Tecnica della Mano Aperta', 'Con Raffica di Colpi puoi imporre al bersaglio: cadere a terra (TS Des), essere spinto di 4,5 m (TS For) o non poter fare reazioni.'],
      [6, 'Integrità del Corpo', 'Azione: recuperi PF pari a 3 × livello da monaco (1/riposo lungo).'],
      [11, 'Tranquillità', 'A ogni riposo lungo ottieni un effetto simile a Santuario.'],
      [17, 'Palmo Tremante', 'Con 3 ki imprimi vibrazioni in una creatura colpita; per un numero di giorni pari al tuo livello puoi, con un\'azione, attivarle: TS su Costituzione o scende a 0 PF; se supera, subisce 10d10 danni necrotici.']
    ],
    'monaco/ombra': [
      [3, 'Arti dell\'Ombra', 'Con 2 ki lanci Oscurità, Passo Senza Tracce, Silenzio o Scurovisione; conosci anche Illusione Minore.'],
      [6, 'Passo dell\'Ombra', 'Azione bonus: ti teletrasporti di 18 m tra zone in penombra o buio e il primo attacco ha vantaggio.'],
      [11, 'Manto di Ombre', 'Azione: diventi invisibile in penombra o buio finché non attacchi o lanci incantesimi.'],
      [17, 'Opportunista', 'Reazione: quando una creatura entro 1,5 m da te è colpita da un alleato, la attacchi.']
    ],
    'monaco/elementi': [
      [3, 'Discepolo degli Elementi', 'Conosci Sintonia Elementale e una disciplina elementale a scelta (altre al 6°, 11° e 17°; a ogni nuova disciplina puoi cambiarne una già nota). Ogni disciplina costa punti ki. Dal 5° puoi spendere ki extra per potenziare gli incantesimi (massimo ki per incantesimo: 3, poi 4 al 9°, 5 al 13°, 6 al 17°).'],
      [3, 'Sintonia Elementale', 'Azione: entro 9 m produci un effetto minore a scelta: un effetto sensoriale di acqua, aria, fuoco o terra; accendi o spegni una fiamma; raffreddi o scaldi fino a 0,5 kg di materiale per 1 ora; crei un cubo di 30 cm di terra, fuoco, acqua o foschia per 1 minuto.']
    ],
    'paladino/devozione': [
      [3, 'Incanalare: Arma Consacrata', 'Azione: per 1 minuto aggiungi il mod. Carisma ai tiri per colpire con l\'arma impugnata (min +1); l\'arma diventa magica ed emette luce.'],
      [3, 'Incanalare: Scacciare i Sacrileghi', 'Azione: immondi e non morti entro 9 m che ti sentono devono superare un TS su Saggezza o sono scacciati (fuggono) per 1 minuto.'],
      [7, 'Aura di Devozione', 'Tu e gli alleati entro 3 m (9 m dal 18°) non potete essere affascinati.'],
      [15, 'Purezza di Spirito', 'Sei sempre protetto da Protezione dal Bene e dal Male.'],
      [20, 'Nube Sacra', 'Azione: per 1 minuto emani luce, infliggi 10 danni radiosi ai nemici vicini a ogni loro turno e hai vantaggio ai TS contro gli incantesimi di immondi e non morti.']
    ],
    'paladino/antichi': [
      [3, 'Incanalare: Collera della Natura', 'Azione: rampicanti spettrali afferrano una creatura entro 3 m, che resta trattenuta se fallisce un TS su Forza o Destrezza (ripete il TS a fine turno).'],
      [3, 'Incanalare: Scacciare gli Infedeli', 'Azione: fate e immondi entro 9 m che ti sentono devono superare un TS su Saggezza o sono scacciati per 1 minuto.'],
      [7, 'Aura di Interdizione', 'Tu e gli alleati entro 3 m (9 m dal 18°) avete resistenza ai danni da incantesimi.'],
      [15, 'Sentinella Imperitura', 'Se scendi a 0 PF torni a 1 PF (1/riposo lungo) e non invecchi per cause magiche.'],
      [20, 'Campione degli Antichi', 'Azione: per 1 minuto rigeneri 10 PF a turno, lanci incantesimi come azione bonus e i nemici sono svantaggiati ai TS contro i tuoi incantesimi.']
    ],
    'paladino/vendetta': [
      [3, 'Incanalare: Abiurare Nemico', 'Azione: una creatura entro 18 m fa un TS su Saggezza (svantaggio se immonda o non morta): se fallisce è spaventata e con velocità 0 per 1 minuto o finché subisce danni; se supera dimezza la velocità.'],
      [3, 'Incanalare: Giuramento di Inimicizia', 'Azione bonus: giuri inimicizia a una creatura entro 3 m; per 1 minuto (o finché cade a 0 PF) hai vantaggio ai tiri per colpire contro di lei.'],
      [7, 'Vendicatore Implacabile', 'Quando colpisci con un attacco di opportunità puoi muoverti, come parte della reazione, fino a metà della tua velocità, senza provocare altri attacchi di opportunità dal bersaglio.'],
      [15, 'Anima di Vendetta', 'Reazione: attacchi in mischia chi è sotto Giuramento di Inimicizia quando attacca.'],
      [20, 'Angelo Vendicatore', 'Azione: per 1 ora hai ali (volo 18 m) e un\'aura di 9 m; i nemici che entrano o iniziano il turno nell\'aura devono superare un TS su Saggezza o restano spaventati per 1 minuto, e i tiri per colpire contro di loro hanno vantaggio. 1/riposo lungo.']
    ],
    'ranger/cacciatore': [
      [3, 'Preda del Cacciatore', 'Scegli una di queste opzioni: Devastatore dell\'Orda, Sterminatore di Colossi o Uccisore di Giganti.'],
      [7, 'Tattiche Difensive', 'Scegli una di queste opzioni: Difesa dal Multiattacco, Sfuggire all\'Orda o Volontà d\'Acciaio.'],
      [11, 'Multiattacco', 'Scegli una di queste opzioni: Attacco Turbinante o Raffica.'],
      [15, 'Difesa del Cacciatore Superiore', 'Scegli una di queste opzioni: Elusione, Opporsi alla Marea o Schivata Prodigiosa.']
    ],
    'ranger/bestie': [
      [3, 'Compagno del Ranger', 'Ottieni una bestia fedele (taglia Media o minore, Sfida massima 1/4) che agisce su tuo ordine; PF e bonus crescono con il tuo livello.'],
      [7, 'Addestramento Straordinario', 'Azione bonus: ordini al compagno di usare Aiuto, Disimpegno o Scatto; i suoi attacchi contano come magici.'],
      [11, 'Furia Bestiale', 'Il compagno può attaccare due volte, o usa il suo Multiattacco.'],
      [15, 'Condividere Incantesimi', 'Gli incantesimi che lanci su di te hanno effetto anche sul compagno vicino.']
    ],
    'stregone/draconica': [
      [1, 'Antenato Draconico', 'Scegli un drago: impari il Draconico e raddoppi la competenza nelle prove di Carisma con i draghi.'],
      [1, 'Resilienza Draconica', '+1 PF massimo per livello; senza armatura hai CA 13 + mod. Destrezza.'],
      [6, 'Affinità Elementale', 'Aggiungi il mod. Carisma ai danni del tipo del tuo drago; con 1 punto stregoneria ottieni resistenza a quel danno per 1 ora.'],
      [14, 'Ali di Drago', 'Azione bonus: ti spuntano le ali e voli alla tua velocità.'],
      [18, 'Presenza Draconica', 'Con 5 punti stregoneria crei un\'aura di 18 m che affascina o spaventa (concentrazione, 1 minuto).']
    ],
    'stregone/selvaggia': [
      [1, 'Impulso di Magia Selvaggia', 'Dopo un incantesimo di 1° o più il DM può chiederti un d20: con 1 tiri sulla tabella degli effetti casuali.'],
      [1, 'Onde di Caos', 'Ottieni vantaggio a una prova, tiro per colpire o TS (1/riposo lungo, si ricarica quando scatta un\'Ondata).'],
      [6, 'Piegare la Fortuna', 'Reazione: con 2 punti stregoneria aggiungi o sottrai 1d4 a un tiro di un\'altra creatura.'],
      [14, 'Caos Controllato', 'Quando tiri sulla tabella ne tiri due e scegli quale tenere.'],
      [18, 'Bombardamento Magico', 'Se un dado di danno dà il massimo, ne ritiri uno e aggiungi il risultato (1/turno).']
    ],
    'warlock/fatato': [
      [1, 'Lista Ampliata degli Incantesimi', 'Il patrono aggiunge incantesimi alla tua lista (come Sonno e Passo Velato).'],
      [1, 'Presenza Fatata', 'Azione: le creature in un cubo di 3 m da te devono superare un TS su Saggezza o restano affascinate o spaventate (a tua scelta) fino alla fine del tuo prossimo turno (1/riposo breve o lungo).'],
      [6, 'Fuga Velata', 'Reazione quando subisci danni: ti teletrasporti di 18 m in uno spazio libero e diventi invisibile fino all\'inizio del tuo turno successivo o finché attacchi o lanci un incantesimo (1/riposo breve o lungo).'],
      [10, 'Difese Seducenti', 'Sei immune al charme e puoi rimandare l\'effetto al lanciatore.'],
      [14, 'Delirio Oscuro', 'Azione: affascini o spaventi una creatura immergendola in un\'illusione (1/riposo breve).']
    ],
    'warlock/immondo': [
      [1, 'Lista Ampliata degli Incantesimi', 'Il patrono aggiunge incantesimi alla tua lista (come Mani Brucianti e Comando).'],
      [1, 'Benedizione dell\'Oscuro', 'Quando riduci un nemico a 0 PF ottieni PF temporanei pari a mod. Carisma + livello da warlock.'],
      [6, 'Fortuna dell\'Oscuro', 'Aggiungi 1d10 a una prova di caratteristica o TS (1/riposo breve).'],
      [10, 'Resilienza Immonda', 'Dopo ogni riposo scegli un tipo di danno: hai resistenza (tranne magico o argento).'],
      [14, 'Scagliare all\'Inferno', 'Quando colpisci con un attacco con arma puoi mandare il bersaglio nei Nove Inferi fino alla fine del tuo prossimo turno; al ritorno subisce 10d10 danni psichici se non è un immondo (1/riposo lungo).']
    ],
    'warlock/antico': [
      [1, 'Lista Ampliata degli Incantesimi', 'Il patrono aggiunge incantesimi alla tua lista (come Risata Orrenda e Individuazione dei Pensieri).'],
      [1, 'Mente Risvegliata', 'Comunichi telepaticamente con una creatura entro 9 m che conosca almeno una lingua.'],
      [6, 'Interdizione Entropica', 'Reazione: imponi svantaggio a un attacco contro di te; se manca, hai vantaggio al tuo prossimo attacco contro quella creatura fino alla fine del tuo prossimo turno (1/riposo breve o lungo).'],
      [10, 'Scudo del Pensiero', 'I tuoi pensieri non si possono leggere con la telepatia o altri mezzi senza il tuo consenso; hai resistenza ai danni psichici e, quando ne subisci, l\'attaccante subisce lo stesso ammontare di danni psichici.'],
      [14, 'Creare Servitore', 'Azione: trasformi un umanoide incapacitato in un tuo servitore aberrante.']
    ]
  };
  /* Discipline Elementali del Monaco: [id, nome, livello richiesto, ki, descrizione] */
  D.DISC_MONACO = [
    ['cavalcare-vento', 'Cavalcare il Vento', 11, 4, 'Lanci Volare su te stesso.'],
    ['colpo-cenere', 'Colpo della Cenere Turbinante', 3, 2, 'Lanci Mani Brucianti.'],
    ['difesa-montagna', 'Difesa della Montagna Eterna', 17, 5, 'Lanci Pelle di Pietra su te stesso.'],
    ['fiamme-fenice', 'Fiamme della Fenice', 11, 4, 'Lanci Palla di Fuoco.'],
    ['fiume-fiamma', 'Fiume della Fiamma Famelica', 17, 5, 'Lanci Muro di Fuoco.'],
    ['forma-fiume', 'Forma del Fiume Fluente', 3, 1, 'Azione: scegli un\'area di acqua o ghiaccio (max 9 m per lato, entro 36 m) e trasformi acqua in ghiaccio o viceversa; puoi modellare il ghiaccio (cambi al massimo metà dell\'area), senza intrappolare o ferire creature.'],
    ['frusta-acqua', 'Frusta d\'Acqua', 3, 2, 'Azione: una creatura entro 9 m fa un TS su Destrezza; se fallisce subisce 3d10 contundenti (+1d10 per ogni ki extra) e la fai cadere prona o la tiri di 7,5 m verso di te; se lo supera, metà danni e nessun effetto.'],
    ['gong', 'Gong della Sommità', 6, 3, 'Lanci Frantumare.'],
    ['morsa-nord', 'Morsa del Vento del Nord', 6, 3, 'Lanci Blocca Persone.'],
    ['onda-terra', 'Onda della Terra Tumultuosa', 17, 6, 'Lanci Muro di Pietra.'],
    ['postura-nebbia', 'Postura della Nebbia', 11, 4, 'Lanci Forma Gassosa su te stesso.'],
    ['pugno-tuoni', 'Pugno dei Quattro Tuoni', 3, 2, 'Lanci Onda Tonante.'],
    ['pugno-aria', 'Pugno dell\'Aria Inviolabile', 3, 2, 'Azione: una creatura entro 9 m fa un TS su Forza; se fallisce subisce 3d10 contundenti (+1d10 per ogni ki extra), la spingi di 6 m e cade prona; se lo supera, metà danni e nessun effetto.'],
    ['soffio-inverno', 'Soffio dell\'Inverno', 17, 6, 'Lanci Cono di Freddo.'],
    ['spiriti-burrasca', 'Spiriti della Burrasca Impetuosa', 3, 2, 'Lanci Folata di Vento.'],
    ['zanne-serpente', 'Zanne del Serpente di Fuoco', 3, 1, 'Quando usi l\'azione Attacco: i pugni e i calci hanno +3 m di portata per quel turno e infliggono fuoco invece di contundenti; spendendo 1 ki quando un attacco colpisce, fa 1d10 fuoco extra.']
  ];
  D.discMonacoMax = (liv) => 1 + (liv >= 6) + (liv >= 11) + (liv >= 17);
  /* Manovre del Maestro di Battaglia: [id, nome, descrizione] (D = dado di superiorità) */
  D.MANOVRE = [
    ['adescante', 'Attacco Adescante', 'Dopo un colpo: +D ai danni; il bersaglio fa un TS su Saggezza o ha svantaggio ad attaccare chiunque altro fino alla fine del tuo prossimo turno.'],
    ['affondo', 'Attacco con Affondo', 'In un attacco in mischia: +1,5 m di portata; se colpisce, +D ai danni.'],
    ['finta', 'Attacco con Finta', 'Azione bonus: fingi contro una creatura entro 1,5 m; hai vantaggio al prossimo attacco contro di lei in questo turno e, se colpisce, +D ai danni.'],
    ['manovra', 'Attacco con Manovra', 'Dopo un colpo: +D ai danni; un alleato che ti vede o sente può usare la reazione per muoversi fino a metà velocità senza provocare attacchi di opportunità dal bersaglio.'],
    ['spazzata', 'Attacco con Spazzata', 'Dopo un colpo in mischia: un\'altra creatura entro 1,5 m dal bersaglio e alla tua portata subisce danni pari al dado (se il tiro per colpire la colpirebbe).'],
    ['spinta', 'Attacco con Spinta', 'Dopo un colpo: +D ai danni; se il bersaglio è Grande o più piccolo fa un TS su Forza o è spinto fino a 4,5 m.'],
    ['disarmante', 'Attacco Disarmante', 'Dopo un colpo: +D ai danni; il bersaglio fa un TS su Forza o lascia cadere un oggetto che scegli tu.'],
    ['minaccioso', 'Attacco Minaccioso', 'Dopo un colpo: +D ai danni; il bersaglio fa un TS su Saggezza o è spaventato fino alla fine del tuo prossimo turno.'],
    ['preciso', 'Attacco Preciso', 'Aggiungi D a un tuo tiro per colpire, prima o dopo averlo tirato (ma prima degli effetti).'],
    ['sbilanciante', 'Attacco Sbilanciante', 'Dopo un colpo: +D ai danni; se il bersaglio è Grande o più piccolo fa un TS su Forza o cade prono.'],
    ['comandante', 'Colpo del Comandante', 'Rinunci a un attacco e usi un\'azione bonus: un alleato che ti vede o sente usa la reazione per attaccare con +D ai danni.'],
    ['distraente', 'Colpo Distraente', 'Dopo un colpo: +D ai danni; il prossimo attacco di un altro contro il bersaglio ha vantaggio, se avviene prima del tuo prossimo turno.'],
    ['incoraggiamento', 'Incoraggiamento', 'Azione bonus: un alleato che ti vede o sente ottiene PF temporanei pari al dado + il tuo mod. Carisma.'],
    ['parata', 'Parata', 'Reazione quando una creatura ti ferisce con un attacco in mischia: riduci i danni del dado + il tuo mod. Destrezza.'],
    ['replica', 'Replica', 'Reazione quando una creatura ti manca in mischia: la attacchi in mischia e, se colpisci, aggiungi D ai danni.'],
    ['scarto', 'Scarto Elusivo', 'Quando ti muovi, tira il dado e aggiungi il risultato alla CA finché non smetti di muoverti.']
  ];
  D.manovreMax = (liv) => 3 + 2 * ((liv >= 7) + (liv >= 10) + (liv >= 15));
  D.TRATTI_SUB = T;
  D.CLASSI.forEach((c) => {
    if (!c.sottoclasse) return;
    c.sottoclasse.opzioni.forEach((o) => {
      const k = c.id + '/' + o.id;
      if (T[k]) o.tratti = T[k];
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* Scelte guidate di classe e sottoclasse + incantesimi automatici di dominio, giuramento, circolo e patrono.
   Testi in parole nostre; i nomi sono quelli del Manuale del Giocatore. */
(function (G) {
  const D = G.DND;
  /* Incantesimi extra: per chierico/paladino/druido (Terra) sono sempre preparati e non contano nel limite;
     per il warlock sono aggiunti alla lista da cui scegliere. Chiavi: 'classe/sottoclasse' oppure 'terreno/<terreno>'. */
  D.INC_SUB = {"chierico/conoscenza": [["comando", "identificare"], ["presagio", "suggestione"], ["anti-individuazione", "parlare-con-i-morti"], ["confusione", "occhio-arcano"], ["conoscenza-delle-leggende", "scrutare"]], "chierico/guerra": [["favore-divino", "scudo-della-fede"], ["arma-magica", "arma-spirituale"], ["guardiani-spirituali", "manto-del-crociato"], ["liberta-di-movimento", "pelle-di-pietra"], ["blocca-mostri", "colpo-infuocato"]], "chierico/inganno": [["camuffare-se-stesso", "charme-su-persone"], ["immagine-speculare", "passare-senza-tracce"], ["dissolvi-magie", "intermittenza"], ["metamorfosi", "porta-dimensionale"], ["dominare-persone", "modificare-memoria"]], "chierico/luce": [["luminescenza", "mani-brucianti"], ["raggio-rovente", "sfera-infuocata"], ["luce-diurna", "palla-di-fuoco"], ["guardiano-della-fede", "muro-di-fuoco"], ["colpo-infuocato", "scrutare"]], "chierico/natura": [["amicizia-con-gli-animali", "parlare-con-gli-animali"], ["crescita-di-spuntoni", "pelle-di-corteccia"], ["crescita-vegetale", "muro-di-vento"], ["dominare-bestie", "rampicante-afferrante"], ["piaga-degli-insetti", "traslazione-arborea"]], "chierico/tempesta": [["nube-di-nebbia", "onda-tonante"], ["folata-di-vento", "frantumare"], ["invocare-il-fulmine", "tempesta-di-nevischio"], ["controllare-acqua", "tempesta-di-ghiaccio"], ["ondata-distruttiva", "piaga-degli-insetti"]], "chierico/vita": [["benedizione", "cura-ferite"], ["arma-spirituale", "ristorare-inferiore"], ["faro-di-speranza", "rinascita"], ["guardiano-della-fede", "interdizione-alla-morte"], ["cura-ferite-di-massa", "rianimare-morti"]], "paladino/devozione": [["protezione-dal-bene-e-dal-male", "santuario"], ["ristorare-inferiore", "zona-di-verita"], ["dissolvi-magie", "faro-di-speranza"], ["guardiano-della-fede", "liberta-di-movimento"], ["colpo-infuocato", "comunione"]], "paladino/antichi": [["colpo-intrappolante", "parlare-con-gli-animali"], ["bagliore-lunare", "passo-velato"], ["crescita-vegetale", "protezione-dallenergia"], ["pelle-di-pietra", "tempesta-di-ghiaccio"], ["comunione-con-la-natura", "traslazione-arborea"]], "paladino/vendetta": [["anatema", "marchio-del-cacciatore"], ["blocca-persone", "passo-velato"], ["protezione-dallenergia", "velocita"], ["esilio", "porta-dimensionale"], ["blocca-mostri", "scrutare"]], "terreno/artico": [["blocca-persone", "crescita-di-spuntoni"], ["lentezza", "tempesta-di-nevischio"], ["liberta-di-movimento", "tempesta-di-ghiaccio"], ["comunione-con-la-natura", "cono-di-freddo"]], "terreno/costa": [["immagine-speculare", "passo-velato"], ["camminare-sullacqua", "respirare-sottacqua"], ["controllare-acqua", "liberta-di-movimento"], ["evoca-elementale", "scrutare"]], "terreno/deserto": [["sfocatura", "silenzio"], ["creare-cibo-e-acqua", "protezione-dallenergia"], ["inaridire", "terreno-illusorio"], ["muro-di-pietra", "piaga-degli-insetti"]], "terreno/foresta": [["movimenti-del-ragno", "pelle-di-corteccia"], ["crescita-vegetale", "invocare-il-fulmine"], ["divinazione", "liberta-di-movimento"], ["comunione-con-la-natura", "traslazione-arborea"]], "terreno/montagna": [["crescita-di-spuntoni", "movimenti-del-ragno"], ["fondersi-nella-pietra", "fulmine"], ["pelle-di-pietra", "scolpire-pietra"], ["muro-di-pietra", "passapareti"]], "terreno/palude": [["freccia-acida", "oscurita"], ["camminare-sullacqua", "nube-maleodorante"], ["liberta-di-movimento", "localizza-creatura"], ["piaga-degli-insetti", "scrutare"]], "terreno/prateria": [["invisibilita", "passare-senza-tracce"], ["luce-diurna", "velocita"], ["divinazione", "liberta-di-movimento"], ["piaga-degli-insetti", "sogno"]], "terreno/underdark": [["movimenti-del-ragno", "ragnatela"], ["forma-gassosa", "nube-maleodorante"], ["invisibilita-superiore", "scolpire-pietra"], ["nube-mortale", "piaga-degli-insetti"]], "warlock/fatato": [["luminescenza", "sonno"], ["allucinazione-di-forza", "calmare-emozioni"], ["crescita-vegetale", "intermittenza"], ["dominare-bestie", "invisibilita-superiore"], ["dominare-persone", "sembrare"]], "warlock/immondo": [["comando", "mani-brucianti"], ["cecita-sordita", "raggio-rovente"], ["nube-maleodorante", "palla-di-fuoco"], ["muro-di-fuoco", "scudo-di-fuoco"], ["colpo-infuocato", "santificare"]], "warlock/antico": [["risata-incontenibile", "sussurri-dissonanti"], ["allucinazione-di-forza", "individuazione-dei-pensieri"], ["chiaroveggenza", "inviare"], ["dominare-bestie", "tentacoli-neri"], ["dominare-persone", "telecinesi"]]};
  D.INC_SUB_LIV = { chierico: [1, 3, 5, 7, 9], paladino: [3, 5, 9, 13, 17], druido: [3, 5, 7, 9] };
  D.TERRENI = [['artico', 'Artico'], ['costa', 'Costa'], ['deserto', 'Deserto'], ['foresta', 'Foresta'], ['montagna', 'Montagna'], ['palude', 'Palude'], ['prateria', 'Prateria'], ['underdark', 'Underdark']];

  /* Scelte guidate. Ogni gruppo: id, cl (classe), sub (sottoclasse, opzionale), nome, nota, da (livello di classe), n(liv) = quante opzioni,
     opz = [id, nome, descrizione, (livello minimo), (patto richiesto)] */
  const S = (id, cl, sub, nome, da, n, nota, opz) => ({ id, cl, sub, nome, da, n, nota, opz });
  D.SCELTE = [
    S('preda', 'ranger', 'cacciatore', 'Preda del Cacciatore', 3, () => 1, '', [
      ['devastatore', 'Devastatore dell\'Orda', 'Una volta per turno, dopo aver attaccato una creatura con un\'arma, puoi attaccare con la stessa arma un\'altra creatura entro 1,5 m dalla prima (e alla portata dell\'arma).'],
      ['colossi', 'Sterminatore di Colossi', 'Una volta per turno, se colpisci una creatura che ha già subito danni (ha meno PF del massimo), infliggi 1d8 danni extra.'],
      ['giganti', 'Uccisore di Giganti', 'Reazione: quando una creatura Grande o più grande entro 1,5 m ti attacca (colpisca o meno), puoi attaccarla subito dopo, se la vedi.']
    ]),
    S('tattiche', 'ranger', 'cacciatore', 'Tattiche Difensive', 7, () => 1, '', [
      ['orda', 'Sfuggire all\'Orda', 'Gli attacchi di opportunità contro di te hanno svantaggio.'],
      ['multi', 'Difesa dal Multiattacco', 'Quando una creatura ti colpisce con un attacco, ottieni +4 alla CA contro tutti i suoi attacchi successivi per il resto del turno.'],
      ['volonta', 'Volontà d\'Acciaio', 'Hai vantaggio ai tiri salvezza contro l\'essere spaventato.']
    ]),
    S('multiatt', 'ranger', 'cacciatore', 'Multiattacco', 11, () => 1, '', [
      ['turbinante', 'Attacco Turbinante', 'Azione: fai un attacco in mischia contro ogni creatura entro 1,5 m da te (tiro per colpire separato per ciascuna).'],
      ['raffica', 'Raffica', 'Azione: fai un attacco a distanza contro ogni creatura entro 3 m da un punto a gittata, con un tiro per colpire separato per ciascuna (serve una munizione per attacco).']
    ]),
    S('difesa', 'ranger', 'cacciatore', 'Difesa del Cacciatore Superiore', 15, () => 1, '', [
      ['elusione', 'Elusione', 'Se superi un TS su Destrezza che dimezzerebbe i danni, non ne subisci; se lo fallisci ne subisci la metà (serve non essere incapacitato).'],
      ['marea', 'Opporsi alla Marea', 'Reazione: quando una creatura Grande o più piccola ti manca con un attacco in mischia, la costringi a ripeterlo contro un\'altra creatura a tua scelta.'],
      ['schivata', 'Schivata Prodigiosa', 'Reazione: dimezzi i danni di un attacco che ti colpisce e che puoi vedere.']
    ]),
    S('tot3', 'barbaro', 'totemico', 'Spirito Totemico (3°)', 3, () => 1, 'Vale mentre sei in Ira.', [
      ['orso', 'Orso', 'In Ira hai resistenza a tutti i danni tranne quelli psichici.'],
      ['aquila', 'Aquila', 'In Ira puoi usare Scatto come azione bonus e gli attacchi di opportunità contro di te hanno svantaggio.'],
      ['lupo', 'Lupo', 'In Ira i tuoi alleati hanno vantaggio ai tiri per colpire contro i nemici entro 1,5 m da te.']
    ]),
    S('tot6', 'barbaro', 'totemico', 'Aspetto della Bestia (6°)', 6, () => 1, 'Può essere un animale diverso da quello del 3° livello.', [
      ['orso', 'Orso', 'La tua capacità di carico e di sollevamento raddoppia e hai vantaggio alle prove di Forza per spingere, trascinare, sollevare o spezzare oggetti.'],
      ['aquila', 'Aquila', 'Vedi fino a 1,5 km senza difficoltà, discernendo i dettagli come a 30 m, e la luce fioca non ti dà svantaggio alle prove di Percezione.'],
      ['lupo', 'Lupo', 'Segui tracce a passo veloce e ti muovi furtivo a passo normale.']
    ]),
    S('tot14', 'barbaro', 'totemico', 'Sintonia Totemica (14°)', 14, () => 1, 'Vale mentre sei in Ira.', [
      ['orso', 'Orso', 'Ogni nemico entro 1,5 m da te ha svantaggio ai tiri per colpire contro chiunque non sia tu (o un altro con questa Sintonia); è immune se non ti vede né sente o non può essere spaventato.'],
      ['aquila', 'Aquila', 'Hai velocità di volo pari alla velocità base a terra, solo per brevi tratti: cadi se finisci il turno in aria senza sostegno.'],
      ['lupo', 'Lupo', 'Azione bonus: quando colpisci una creatura Grande o più piccola con un\'arma da mischia, puoi buttarla a terra prona.']
    ]),
    S('metamagia', 'stregone', null, 'Metamagia', 3, (L) => 2 + (L >= 10) + (L >= 17), 'Si spendono punti stregoneria; in genere si usa una sola Metamagia per incantesimo.', [
      ['celato', 'Incantesimo Celato', 'Costo 1: lanci l\'incantesimo senza componenti somatiche né verbali.'],
      ['distante', 'Incantesimo Distante', 'Costo 1: raddoppi la gittata (se almeno 1,5 m); un incantesimo a contatto passa a 9 m.'],
      ['esteso', 'Incantesimo Esteso', 'Costo 1: raddoppi la durata di un incantesimo di 1 minuto o più, fino a un massimo di 24 ore.'],
      ['intensificato', 'Incantesimo Intensificato', 'Costo 3: se l\'incantesimo prevede un TS, un bersaglio ha svantaggio al primo TS contro di esso.'],
      ['potenziato', 'Incantesimo Potenziato', 'Costo 1: ritiri fino a mod. Carisma dadi di danno (minimo 1) e usi i nuovi risultati; si combina con un\'altra Metamagia.'],
      ['preciso', 'Incantesimo Preciso', 'Costo 1: se l\'incantesimo prevede un TS, fino a mod. Carisma creature (minimo 1) lo superano automaticamente.'],
      ['raddoppiato', 'Incantesimo Raddoppiato', 'Costo pari al livello dell\'incantesimo (1 per un trucchetto): un incantesimo che bersaglia una sola creatura (e non ha gittata Personale) può colpire anche una seconda creatura entro gittata.'],
      ['rapido', 'Incantesimo Rapido', 'Costo 2: un incantesimo con tempo di lancio di 1 azione si lancia con un\'azione bonus.']
    ]),
    S('patto', 'warlock', null, 'Dono del Patto', 3, () => 1, 'Il tuo patrono ti fa un dono.', [
      ['catena', 'Patto della Catena', 'Impari Trova Famiglio e puoi lanciarlo come rituale (non conta tra gli incantesimi conosciuti). Il famiglio può avere una forma speciale: imp, pseudodrago, quasit o spiritello. Quando usi l\'azione Attacco puoi rinunciare a uno dei tuoi attacchi per lasciare che il famiglio ne faccia uno con la sua reazione.'],
      ['lama', 'Patto della Lama', 'Con un\'azione fai apparire nella mano vuota un\'arma da mischia del patto, della forma che vuoi a ogni evocazione: sei competente, è magica per superare resistenze e immunità, e scompare se resta per 1 minuto a più di 1,5 m da te, se la congedi o se muori. Con un rituale di 1 ora (anche durante un riposo breve) puoi legare al patto un\'arma magica che impugni (non artefatti né armi senzienti) e tenerla in uno spazio extradimensionale quando la congedi.'],
      ['tomo', 'Patto del Tomo', 'Ricevi il Libro delle Ombre: scegli 3 trucchetti da qualsiasi lista di classe. Finché porti con te il libro li lanci a volontà; non contano tra i trucchetti conosciuti e valgono come trucchetti da warlock. Se perdi il libro, un cerimoniale di 1 ora (in un riposo) ne richiama uno nuovo dal patrono.']
    ]),
    S('suppliche', 'warlock', null, 'Suppliche Occulte', 2, (L) => D.INVOCAZIONI[L - 1], 'Alcune richiedono un livello da warlock, un Dono del Patto o di conoscere il trucchetto Deflagrazione Occulta.', [
      ['armatura-ombre', 'Armatura delle Ombre', 'Lanci Armatura Magica su te stesso a volontà, senza slot né componenti.'],
      ['balzo', 'Balzo Ultraterreno', 'Lanci Saltare su te stesso a volontà, senza slot né componenti.', 9],
      ['catene', 'Catene di Carceri', 'Lanci Blocca Mostri a volontà (solo su un celestiale, immondo o elementale), senza slot né componenti; devi fare un riposo lungo prima di usarla di nuovo sulla stessa creatura.', 15, 'catena'],
      ['defl-agonizzante', 'Deflagrazione Agonizzante', 'Quando lanci Deflagrazione Occulta aggiungi il tuo mod. Carisma ai danni che infliggi quando colpisci il bersaglio.', 0, '', 'deflagrazione-occulta'],
      ['defl-respingente', 'Deflagrazione Respingente', 'Quando colpisci una creatura con Deflagrazione Occulta puoi spingerla fino a 3 m via da te, in linea retta.', 0, '', 'deflagrazione-occulta'],
      ['fardello', 'Fardello Mentale', 'Lanci Lentezza una volta per riposo lungo con uno slot di Magia del Patto.', 5],
      ['influenza', 'Influenza Seducente', 'Ottieni competenza in Inganno e Persuasione.'],
      ['cinque-fati', 'Ladro dei Cinque Fati', 'Lanci Anatema una volta per riposo lungo con uno slot di Magia del Patto.'],
      ['lama-assetata', 'Lama Assetata', 'Con l\'arma del patto fai due attacchi con l\'azione Attacco.', 5, 'lama'],
      ['lancia', 'Lancia Occulta', 'Quando lanci Deflagrazione Occulta la sua gittata è di 90 m.', 0, '', 'deflagrazione-occulta'],
      ['libro-segreti', 'Libro degli Antichi Segreti', 'Scegli due incantesimi di 1° livello con il descrittore rituale da qualsiasi lista di classe: restano nel Libro delle Ombre (non contano tra i conosciuti) e li lanci come rituali finché impugni il libro. Puoi aggiungerne altri trovati: livello fino a metà del tuo livello da warlock (per eccesso), 2 ore e 50 mo per livello.', 1, 'tomo'],
      ['lingue-bestie', 'Lingue delle Bestie', 'Lanci Parlare con gli Animali a volontà, senza slot.'],
      ['mille-forme', 'Maestro di Mille Forme', 'Lanci Alterare Se Stesso a volontà, senza slot.', 15],
      ['maschera', 'Maschera dei Molti Volti', 'Lanci Camuffare Se Stesso a volontà, senza slot.'],
      ['occhi-rune', 'Occhi del Custode delle Rune', 'Leggi qualsiasi scrittura.'],
      ['parola', 'Parola Temibile', 'Lanci Confusione una volta per riposo lungo con uno slot di Magia del Patto.', 7],
      ['passo', 'Passo Ascendente', 'Lanci Levitazione su te stesso a volontà, senza slot.', 9],
      ['presagio', 'Presagio di Sventura', 'Lanci Scagliare Maledizione una volta per riposo lungo con uno slot di Magia del Patto.', 5],
      ['scultore', 'Scultore della Carne', 'Lanci Metamorfosi una volta per riposo lungo con uno slot di Magia del Patto.', 7],
      ['servitori-caos', 'Servitori del Caos', 'Lanci Evoca Elementale una volta per riposo lungo con uno slot di Magia del Patto.', 9],
      ['sguardo', 'Sguardo delle Due Menti', 'Con la tua azione tocchi un umanoide consenziente e percepisci attraverso i suoi sensi fino alla fine del tuo turno successivo; finché è sullo stesso piano di esistenza puoi usare l\'azione nei turni seguenti per prolungare il legame. Ottieni i suoi sensi speciali, ma sei cieco e sordo rispetto a ciò che ti circonda.'],
      ['succhiavita', 'Succhiavita', 'Quando colpisci una creatura con l\'arma del patto, questa subisce danni necrotici extra pari al tuo mod. Carisma (minimo 1).', 12, 'lama'],
      ['sussurri-tomba', 'Sussurri dalla Tomba', 'Lanci Parlare con i Morti a volontà, senza slot.', 9],
      ['sussurri-stregati', 'Sussurri Stregati', 'Lanci Compulsione una volta per riposo lungo con uno slot di Magia del Patto.', 7],
      ['ombre', 'Tutt\'uno con le Ombre', 'In un\'area di luce fioca o di oscurità puoi usare l\'azione per diventare invisibile, finché non ti muovi, compi un\'azione o una reazione.', 5],
      ['vigore', 'Vigore Immondo', 'Lanci Vita Falsata su te stesso a volontà, come incantesimo di 1° livello, senza slot.'],
      ['reami-lontani', 'Visione dei Reami Lontani', 'Lanci Occhio Arcano a volontà, senza slot.', 15],
      ['visioni-velate', 'Visioni Velate', 'Lanci Immagine Silenziosa a volontà, senza slot.'],
      ['vista-diavolo', 'Vista del Diavolo', 'Vedi normalmente nell\'oscurità, anche magica, fino a 36 m.'],
      ['vista-occulto', 'Vista dell\'Occulto', 'Lanci Individuazione del Magico a volontà, senza slot.'],
      ['vista-stregata', 'Vista Stregata', 'Vedi la vera forma di qualsiasi mutaforma o creatura celata da magie di illusione o trasmutazione, se è entro 9 m da te e in linea di vista.', 15],
      ['voce-catene', 'Voce del Signore delle Catene', 'Comunichi telepaticamente col tuo famiglio e percepisci attraverso i suoi sensi (purché siate sullo stesso piano); mentre lo fai puoi parlare con la tua voce attraverso di lui.', 1, 'catena']
    ]),
    S('terreno', 'druido', 'terra', 'Terreno del Circolo', 3, () => 1, 'Ti dà quattro livelli di incantesimi sempre preparati (3°, 5°, 7°, 9°).', D.TERRENI.map((t) => [t[0], t[1], 'Incantesimi del circolo del terreno ' + t[1].toLowerCase() + '.']))
  ];
  const CAMBIO = 'Regola del manuale: a ogni livello guadagnato puoi sostituire una scelta già fatta. L\'app la applica: le scelte fatte al livello attuale si cambiano liberamente, le altre una per livello. Per ignorare la regola attiva "Modifica libera" nella scheda Classe.';
  const avv = (id, t) => { D.SCELTE.find((g) => g.id === id).avviso = t; };
  avv('suppliche', 'Testi e prerequisiti confrontati con il manuale (pp. 118–119). ' + CAMBIO);
  D.AVVISO_CAMBIO = CAMBIO;
  /* gruppi che valgono per i livelli della classe (e sottoclasse) del personaggio */
  D.scelteDi = function (k) {
    return D.SCELTE.filter((g) => g.cl === k.id && k.livello >= g.da && (!g.sub || (k.sottoclasseAttiva && k.sub && k.sub.id === g.sub)));
  };
  /* opzioni selezionabili adesso (livello e patto) */
  D.opzioniScelta = function (g, k, ch) {
    const patto = ((ch.scelte || {}).patto || [])[0];
    const gia = ((ch.scelte || {})[g.id]) || [];
    return g.opz.filter((o) => { const f = D.OPZ_FONTE && D.OPZ_FONTE[g.id + '/' + o[0]]; return !f || D.fonteOk(ch, f) || gia.includes(o[0]); })
      .map((o) => ({ id: o[0], nome: o[1], desc: o[2], liv: o[3] || 0, patto: o[4] || '', truc: o[5] || '' }))
      .map((o) => Object.assign(o, { ok: k.livello >= o.liv && (!o.patto || patto === o.patto) && (!o.truc || (((ch.inc || {})[k.id] || {}).truc || []).includes(o.truc)) }));
  };
})(typeof window !== 'undefined' ? window : globalThis);

/* Descrizioni dei Background (sintesi originali, modificabili) */
(function (G) {
  const D = (G.DND = G.DND || {});
  D.SFONDI_INFO = {
    accolito: { desc: 'Hai passato la vita al servizio di un tempio, tra preghiere, riti e studio dei testi sacri. Fai da tramite tra i fedeli e il divino.', priv: ['Rifugio dei Fedeli', 'Puoi chiedere aiuto, cure e alloggio ai templi della tua fede, e sai dove trovare i suoi fedeli.'], equip: 'Simbolo sacro, libro di preghiere, incenso, vesti, abiti comuni, 15 mo.' },
    artigiano: { desc: 'Hai imparato un mestiere in una bottega e sei iscritto a una gilda. Conosci il valore del lavoro ben fatto e del commercio.', priv: ['Appartenenza alla Gilda', 'La gilda ti offre alloggio, appoggio e contatti utili, a patto di pagare le quote.'], equip: 'Strumenti da artigiano, lettera della gilda, abiti da viaggio, 15 mo.' },
    ciarlatano: { desc: 'Sai leggere le persone e dire ciò che vogliono sentirsi dire. Imbrogli e inganni sono il tuo mestiere.', priv: ['Falsa Identità', 'Hai un\'identità alternativa completa di documenti, e sai falsificare lettere e atti.'], equip: 'Abiti eleganti, kit per il travestimento, attrezzi per il tuo trucco, 15 mo.' },
    criminale: { desc: 'Hai una storia fuori dalla legge e conosci il mondo dei furti, del contrabbando e delle bande.', priv: ['Contatto Criminale', 'Hai un contatto fidato che ti passa messaggi e informazioni dal mondo criminale.'], equip: 'Piede di porco, abiti scuri con cappuccio, 15 mo.' },
    eremita: { desc: 'Hai vissuto isolato per anni, tra meditazione e solitudine, e hai scoperto qualcosa che molti non sanno.', priv: ['Scoperta', 'Nel tuo isolamento hai scoperto una verità importante, da concordare con il Dungeon Master.'], equip: 'Custodia con appunti, coperta invernale, abiti comuni, kit da erborista, 5 mo.' },
    eroe: { desc: 'Vieni dal popolo e ti sei fatto notare per un atto di coraggio che ti ha reso un simbolo per la gente comune.', priv: ['Ospitalità Rustica', 'La gente semplice ti accoglie, nasconde e aiuta volentieri, se non rischia troppo.'], equip: 'Strumenti da artigiano, pala, pentola di ferro, abiti comuni, 10 mo.' },
    intrattenitore: { desc: 'Vivi per il palcoscenico e per il pubblico: canti, balli, racconti o acrobazie fanno parte del tuo lavoro.', priv: ['Su Richiesta del Pubblico', 'Dove ti esibisci trovi alloggio e vitto, e la gente ti riconosce e ti ricorda.'], equip: 'Strumento musicale, un ricordo di ammiratore, costume, 15 mo.' },
    marinaio: { desc: 'Hai navigato per anni sul mare o sui fiumi e conosci porti, venti e tempeste meglio di chiunque.', priv: ['Passaggio in Nave', 'Puoi ottenere passaggi gratuiti su navi, per te e i compagni, in cambio di aiuto a bordo.'], equip: 'Bastone di legno, 15 m di corda di seta, portafortuna, abiti comuni, 10 mo.' },
    nobile: { desc: 'Sei nato in una famiglia di rango, abituato a ricchezza, potere e privilegi.', priv: ['Posizione Privilegiata', 'Il tuo titolo ti fa accogliere con rispetto nell\'alta società e ti apre molte porte.'], equip: 'Abiti raffinati, anello con sigillo, pergamena del lignaggio, 25 mo.' },
    soldato: { desc: 'Hai combattuto in un esercito o in una milizia e conosci la vita militare, la disciplina e la guerra.', priv: ['Grado Militare', 'I soldati della tua ex fazione riconoscono il tuo grado e ti prestano ascolto.'], equip: 'Insegna del grado, trofeo di un nemico, dadi o carte, abiti comuni, 10 mo.' },
    straniero: { desc: 'Sei cresciuto lontano dalla civiltà, nelle terre selvagge, e sai come sopravvivere là dove altri si perderebbero.', priv: ['Viaggiatore', 'Hai un\'ottima memoria per mappe e luoghi, e trovi sempre cibo e acqua per te e fino a 5 compagni.'], equip: 'Bastone, trappola da caccia, trofeo di un animale, abiti da viaggio, 10 mo.' },
    sapiente: { desc: 'Hai passato anni a studiare tra biblioteche e manoscritti. Sai che la conoscenza è la vera forza.', priv: ['Ricercatore', 'Se non conosci un'+'’informazione, sai di solito dove o a chi chiederla.'], equip: 'Inchiostro e penna, coltellino, lettera di un collega, abiti comuni, 10 mo.' },
    monello: { desc: 'Sei cresciuto per strada, povero e solo, e hai imparato a cavartela con rapidità e astuzia.', priv: ['Segreti Cittadini', 'Conosci scorciatoie e passaggi nascosti: attraversi la città al doppio della velocità.'], equip: 'Coltellino, mappa della tua città, topolino addomesticato, ricordo dei genitori, abiti comuni, 10 mo.' },
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);

(function(G){const D=(G.DND=G.DND||{});D.MANUALI=[["mdg","Manuale del Giocatore","Manuale del Giocatore"]];D.INCANTESIMI=[{"id":"aiuto","nome":"Aiuto","liv":2,"scuola":"Abiurazione","rituale":false,"tempo":"1 azione","gittata":"9 metri","comp":"V, S, M (una sottile striscia di tessuto bianco)","durata":"8 ore","conc":false,"classi":["chierico","paladino"],"pag":211,"cons":0,"fonte":"mdg","kid":[["Effetto","Fino a 3 creature: +5 ai PF massimi e ai PF attuali per 8 ore."],["Slot alto","+5 PF per livello sopra il 2°."]],"desc":[]},{"id":"allarme","nome":"Allarme","liv":1,"scuola":"Abiurazione","rituale":true,"tempo":"1 minuto","gittata":"9 metri","comp":"V, S, M (una campanella e un pezzo di pregiato filo d’argento)","durata":"8 ore","conc":false,"classi":["mago","ranger"],"pag":211,"cons":0,"fonte":"mdg","kid":[["Effetto","Ti avvisa se una creatura entra in una porta, finestra o area (cubo di 6 m). Dura 8 ore. Rituale."]],"desc":[]},{"id":"alterare-se-stesso","nome":"Alterare Sé Stesso","liv":2,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"Personale","comp":"V, S","durata":"Concentrazione, massimo 1 ora","conc":true,"classi":["mago","stregone"],"pag":212,"cons":0,"fonte":"mdg","kid":[["Effetto","Scegli una forma: respirare e nuotare in acqua, armi naturali (artigli 1d6, magici) o cambiare aspetto. Un'ora."]],"desc":[]},{"id":"amicizia-con-gli-animali","nome":"Amicizia con gli Animali","liv":1,"scuola":"Ammaliamento","rituale":false,"tempo":"1 azione","gittata":"9 metri","comp":"V, S, M (un po’ di cibo)","durata":"24 ore","conc":false,"classi":["bardo","druido","ranger"],"pag":213,"cons":0,"fonte":"mdg","kid":[["Salvezza","Saggezza: una bestia (Int 3 o meno) fallendo è affascinata per 24 ore."],["Slot alto","+1 bestia per livello sopra il 1°."]],"desc":[]},{"id":"anatema","nome":"Anatema","liv":1,"scuola":"Ammaliamento","rituale":false,"tempo":"1 azione","gittata":"9 metri","comp":"V, S, M (un goccio di sangue)","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["bardo","chierico"],"pag":213,"cons":0,"fonte":"mdg","kid":[["Salvezza","Carisma: fino a 3 creature fallendo sottraggono 1d4 ai tiri per colpire e ai tiri salvezza."],["Slot alto","+1 bersaglio per livello sopra il 1°."]],"desc":[]},{"id":"animale-messaggero","nome":"Animale Messaggero","liv":2,"scuola":"Ammaliamento","rituale":true,"tempo":"1 azione","gittata":"9 metri","comp":"V, S, M (un tocco di cibo)","durata":"24 ore","conc":false,"classi":["bardo","druido","ranger"],"pag":213,"cons":0,"fonte":"mdg","kid":[["Effetto","Una bestia minuscola porta un messaggio a un luogo che conosci entro 24 ore."]],"desc":[]},{"id":"animare-morti","nome":"Animare Morti","liv":3,"scuola":"Necromanzia","rituale":false,"tempo":"1 minuto","gittata":"3 metri","comp":"V, S, M (una goccia di sangue, un pezzo di carne e un pizzico di polvere d’ossa)","durata":"Istantanea","conc":false,"classi":["chierico","mago"],"pag":213,"cons":0,"fonte":"mdg","kid":[["Effetto","Rialzi uno scheletro o uno zombi che ti obbedisce (azione bonus per comandarlo, 24 ore)."],["Slot alto","+2 non morti per ogni livello sopra il 3°."]],"desc":[]},{"id":"anti-individuazione","nome":"Anti-Individuazione","liv":3,"scuola":"Abiurazione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S, M (un pizzico di polvere di diamante del valore di 25 mo sparsa sul bersaglio, che l’incantesimo consuma)","durata":"8 ore","conc":false,"classi":["bardo","mago","ranger"],"pag":214,"cons":1,"fonte":"mdg","kid":[["Effetto","Una creatura a contatto non può essere individuata né spiata con magia di divinazione. 8 ore."]],"desc":[]},{"id":"arma-magica","nome":"Arma Magica","liv":2,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione bonus","gittata":"Contatto","comp":"V, S","durata":"Concentrazione, massimo 1 ora","conc":true,"classi":["mago","paladino"],"pag":215,"cons":0,"fonte":"mdg","kid":[["Effetto","Un'arma a contatto diventa magica: +1 a colpire e ai danni per un'ora."],["Slot alto","+2 con slot di 4°, +3 con slot di 6°."]],"desc":[]},{"id":"arma-spirituale","nome":"Arma Spirituale","liv":2,"scuola":"Invocazione","rituale":false,"tempo":"1 azione bonus","gittata":"18 metri","comp":"V, S","durata":"1 minuto","conc":false,"classi":["chierico"],"pag":215,"cons":0,"fonte":"mdg","kid":[["Colpire","Azione bonus: un'arma spettrale. Tiro per colpire in mischia con incantesimo: 1d8 + mod. forza. Ogni turno la sposti di 6 m e ripeti con un'azione bonus."],["Slot alto","+1d8 ogni due livelli sopra il 2°."]],"desc":[]},{"id":"armatura-magica","nome":"Armatura Magica","liv":1,"scuola":"Abiurazione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S, M (un pezzo di cuoio lavorato)","durata":"8 ore","conc":false,"classi":["mago","stregone"],"pag":215,"cons":0,"fonte":"mdg","kid":[["Effetto","Un alleato senza armatura ha CA 13 + Destrezza per 8 ore."]],"desc":[]},{"id":"artificio-druidico","nome":"Artificio Druidico","liv":0,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"9 metri","comp":"V, S","durata":"Istantanea","conc":false,"classi":["druido"],"pag":215,"cons":0,"fonte":"mdg","kid":[["Effetto","Piccoli trucchi della natura: prevedi il tempo, fai sbocciare un fiore, fai un suono o accendi/spegni una piccola fiamma."]],"desc":[]},{"id":"aura-magica-dellarcanista","nome":"Aura Magica dell’Arcanista","liv":2,"scuola":"Illusione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S, M (un piccolo quadretto di seta)","durata":"24 ore","conc":false,"classi":["mago"],"pag":216,"cons":0,"fonte":"mdg","kid":[["Effetto","Un'illusione fa sembrare magico un oggetto non magico, o viceversa, a chi usa Individuazione del Magico."]],"desc":[]},{"id":"bacche-benefiche","nome":"Bacche Benefiche","liv":1,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S, M (un rametto di vischio)","durata":"Istantanea","conc":false,"classi":["druido","ranger"],"pag":216,"cons":1,"fonte":"mdg","kid":[["Cura","Crei 10 bacche: ognuna cura 1 PF e sfama per un giorno."]],"desc":[]},{"id":"bagliore-lunare","nome":"Bagliore Lunare","liv":2,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"36 metri","comp":"V, S, M (diversi semi di bella di notte e un pezzo di felpato opalescente)","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["druido"],"pag":216,"cons":0,"fonte":"mdg","kid":[["Salvezza","Costituzione: 2d10 radiosi (metà se supera) a chi è nella colonna di luce quando appare o vi entra (concentrazione)."],["Area","Cilindro di 1,5 m di raggio, 12 m di altezza."],["Slot alto","+1d10 per livello sopra il 2°."]],"desc":[]},{"id":"beffa-crudele","nome":"Beffa Crudele","liv":0,"scuola":"Ammaliamento","rituale":false,"tempo":"1 azione","gittata":"18 metri","comp":"V","durata":"Istantanea","conc":false,"classi":["bardo"],"pag":217,"cons":0,"fonte":"mdg","kid":[["Salvezza","Saggezza: se fallisce 1d4 psichici e svantaggio al suo prossimo tiro per colpire."],["Cresce","2d4 al 5° livello, 3d4 all'11°, 4d4 al 17°."]],"desc":[]},{"id":"benedizione","nome":"Benedizione","liv":1,"scuola":"Ammaliamento","rituale":false,"tempo":"1 azione","gittata":"9 metri","comp":"V, S, M (uno spruzzo di acqua sacra)","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["chierico","paladino"],"pag":217,"cons":0,"fonte":"mdg","kid":[["Effetto","Fino a 3 creature aggiungono 1d4 ai tiri per colpire e ai tiri salvezza (concentrazione, un minuto)."],["Slot alto","+1 creatura per livello sopra il 1°."]],"desc":[]},{"id":"blocca-persone","nome":"Blocca Persone","liv":2,"scuola":"Ammaliamento","rituale":false,"tempo":"1 azione","gittata":"18 metri","comp":"V, S, M (un piccolo pezzo dritto di ferro)","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["bardo","chierico","druido","mago","stregone","warlock"],"pag":217,"cons":0,"fonte":"mdg","kid":[["Condizione","Paralizzato. Salvezza Saggezza: se fallisce un umanoide resta paralizzato e ripete la salvezza a ogni turno (concentrazione)."],["Slot alto","+1 bersaglio per livello sopra il 2°."]],"desc":[]},{"id":"bocca-magica","nome":"Bocca Magica","liv":2,"scuola":"Illusione","rituale":true,"tempo":"1 minuto","gittata":"9 metri","comp":"V, S, M (un piccolo pezzo di favo e polvere di giada del valore di almeno 10 mo, che l’incantesimo consuma)","durata":"Fino a che dissolto","conc":false,"classi":["bardo","mago"],"pag":218,"cons":1,"fonte":"mdg","kid":[["Effetto","Una bocca su un oggetto ripete un messaggio che hai scelto quando viene attivata. Rituale."]],"desc":[]},{"id":"caduta-morbida","nome":"Caduta Morbida","liv":1,"scuola":"Trasmutazione","rituale":false,"tempo":"1 reazione, che effettui quando tu o\nuna creatura entro 18 metri da te cadete","gittata":"18 metri","comp":"V, M (una piccola piuma o un pezzo di piuma)","durata":"1 minuto","conc":false,"classi":["bardo","mago","stregone"],"pag":218,"cons":0,"fonte":"mdg","kid":[["Effetto","Reazione: fino a 5 creature in caduta cadono lente e non subiscono danni da caduta."]],"desc":[]},{"id":"calmare-emozioni","nome":"Calmare Emozioni","liv":2,"scuola":"Ammaliamento","rituale":false,"tempo":"1 azione","gittata":"18 metri","comp":"V, S","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["bardo","chierico"],"pag":218,"cons":0,"fonte":"mdg","kid":[["Salvezza","Carisma: gli umanoidi nell'area fallendo non sono più affascinati o spaventati, o diventano indifferenti (concentrazione)."],["Area","Sfera di 6 m."]],"desc":[]},{"id":"camminare-sullacqua","nome":"Camminare sull’Acqua","liv":3,"scuola":"Trasmutazione","rituale":true,"tempo":"1 azione","gittata":"9 metri","comp":"V, S, M (un pezzo di sughero)","durata":"1 ora","conc":false,"classi":["chierico","druido","ranger","stregone"],"pag":218,"cons":0,"fonte":"mdg","kid":[["Effetto","Fino a 10 creature camminano su acqua e altri liquidi come fosse terra. 1 ora."]],"desc":[]},{"id":"charme-su-persone","nome":"Charme su Persone","liv":1,"scuola":"Ammaliamento","rituale":false,"tempo":"1 azione","gittata":"9 metri","comp":"V, S","durata":"1 ora","conc":false,"classi":["bardo","druido","mago","stregone","warlock"],"pag":221,"cons":0,"fonte":"mdg","kid":[["Salvezza","Saggezza: un umanoide fallendo ti considera un amico per un'ora (vantaggio se è in combattimento)."],["Slot alto","+1 bersaglio per livello sopra il 1°."]],"desc":[]},{"id":"camuffare-se-stesso","nome":"Camuffare Sé Stesso","liv":1,"scuola":"Illusione","rituale":false,"tempo":"1 azione","gittata":"Personale","comp":"V, S","durata":"1 ora","conc":false,"classi":["bardo","mago","stregone"],"pag":219,"cons":0,"fonte":"mdg","kid":[["Effetto","Cambi il tuo aspetto (non il corpo) per un'ora."]],"desc":[]},{"id":"capanna","nome":"Capanna","liv":3,"scuola":"Invocazione","rituale":true,"tempo":"1 minuto","gittata":"Personale (semisfera di 3 metri di raggio)","comp":"V, S, M (una piccola biglia di cristallo)","durata":"8 ore","conc":false,"classi":["bardo","mago"],"pag":219,"cons":0,"fonte":"mdg","kid":[["Effetto","Una cupola di forza (raggio 3 m) ripara te e 9 alleati per 8 ore: nessuno entra o esce con attacchi o magie."]],"desc":[]},{"id":"caratteristica-potenziata","nome":"Caratteristica Potenziata","liv":2,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S, M (pelo o piuma di una bestia)","durata":"Concentrazione, massimo 1 ora","conc":true,"classi":["bardo","chierico","druido","stregone"],"pag":220,"cons":0,"fonte":"mdg","kid":[["Effetto","Una creatura ottiene un potenziamento a scelta: vantaggio alle prove di una caratteristica (Forza, Destrezza, Intelligenza, Carisma, Saggezza) o altri vantaggi (concentrazione, un'ora)."],["Slot alto","+1 bersaglio per livello sopra il 2°."]],"desc":[]},{"id":"cecita-sordita","nome":"Cecità/Sordità","liv":2,"scuola":"Necromanzia","rituale":false,"tempo":"1 azione","gittata":"9 metri","comp":"V","durata":"1 minuto","conc":false,"classi":["bardo","chierico","mago","stregone"],"pag":220,"cons":0,"fonte":"mdg","kid":[["Salvezza","Costituzione: se fallisce è accecato o assordato (a tua scelta) per un minuto; ripete la salvezza ogni turno."],["Slot alto","+1 bersaglio per livello sopra il 2°."]],"desc":[]},{"id":"cerchio-magico","nome":"Cerchio Magico","liv":3,"scuola":"Abiurazione","rituale":false,"tempo":"1 minuto","gittata":"3 metri","comp":"V, S, M (acqua sacra o argento e ferro in polvere del valore di almeno 100 mo, che l’incantesimo consuma)","durata":"1 ora","conc":false,"classi":["chierico","mago","paladino","warlock"],"pag":221,"cons":1,"fonte":"mdg","kid":[["Effetto","Un cilindro protegge da celestiali, elementali, fatati, immondi o non morti: non entrano e hanno svantaggio ad attaccare chi è dentro."],["Area","Cilindro di 3 m di raggio, alto 6 m."]],"desc":[]},{"id":"chiaroveggenza","nome":"Chiaroveggenza","liv":3,"scuola":"Divinazione","rituale":false,"tempo":"10 minuti","gittata":"1,5 chilometri","comp":"V, S, M (un focus del valore di almeno 100 mo, che sia un corno ingioiellato per udire o un occhio di vetro per guardare)","durata":"Concentrazione, massimo 10 minuti","conc":true,"classi":["bardo","chierico","mago","stregone"],"pag":221,"cons":0,"fonte":"mdg","kid":[["Effetto","Crei un sensore invisibile (vista o udito) in un luogo noto entro 1,6 km. Concentrazione, 10 minuti."]],"desc":[]},{"id":"colpo-accurato","nome":"Colpo Accurato","liv":0,"scuola":"Divinazione","rituale":false,"tempo":"1 azione","gittata":"9 metri","comp":"S","durata":"Concentrazione, massimo 1 round","conc":true,"classi":["bardo","mago","stregone","warlock"],"pag":222,"cons":0,"fonte":"mdg","kid":[["Effetto","Nel tuo prossimo turno hai vantaggio al primo tiro per colpire contro il bersaglio."]],"desc":[]},{"id":"comando","nome":"Comando","liv":1,"scuola":"Ammaliamento","rituale":false,"tempo":"1 azione","gittata":"18 metri","comp":"V","durata":"1 round","conc":false,"classi":["chierico","paladino"],"pag":222,"cons":0,"fonte":"mdg","kid":[["Salvezza","Saggezza: una creatura fallendo esegue una parola (fuggi, fermati, cadi, vieni) nel suo prossimo turno."],["Slot alto","+1 creatura per livello sopra il 1°."]],"desc":[]},{"id":"comprensione-dei-linguaggi","nome":"Comprensione dei Linguaggi","liv":1,"scuola":"Divinazione","rituale":true,"tempo":"1 azione","gittata":"Personale","comp":"V, S, M (un pizzico di sale e fuliggine)","durata":"1 ora","conc":false,"classi":["bardo","mago","stregone","warlock"],"pag":223,"cons":0,"fonte":"mdg","kid":[["Effetto","Per un'ora capisci ogni lingua parlata e, toccandola, scritta. Rituale."]],"desc":[]},{"id":"controincantesimo","nome":"Controincantesimo","liv":3,"scuola":"Abiurazione","rituale":false,"tempo":"1 reazione, che effettui quando vedi\nuna creatura entro 18 metri da te lanciare un\nincantesimo","gittata":"18 metri","comp":"S","durata":"Istantanea","conc":false,"classi":["mago","stregone","warlock"],"pag":225,"cons":0,"fonte":"mdg","kid":[["Effetto","Reazione: interrompi un incantesimo di livello 3 o meno; se è di livello più alto fai una prova con la caratteristica da incantatore (CD 10 + livello)."]],"desc":[]},{"id":"creare-cibo-e-acqua","nome":"Creare Cibo e Acqua","liv":3,"scuola":"Evocazione","rituale":false,"tempo":"1 azione","gittata":"9 metri","comp":"V, S","durata":"Istantanea","conc":false,"classi":["chierico","paladino"],"pag":226,"cons":1,"fonte":"mdg","kid":[["Effetto","Crei cibo e acqua per 15 umanoidi o 5 cavalcature per un giorno."]],"desc":[]},{"id":"creare-o-distruggere-acqua","nome":"Creare o Distruggere Acqua","liv":1,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"9 metri","comp":"V, S, M (un goccio d’acqua per creare acqua o qualche granello di sale per distruggerla)","durata":"Istantanea","conc":false,"classi":["chierico","druido"],"pag":227,"cons":0,"fonte":"mdg","kid":[["Effetto","Crei fino a 40 litri d'acqua, oppure distruggi nebbia in un cubo di 9 m."]],"desc":[]},{"id":"crescita-di-spuntoni","nome":"Crescita di Spine","liv":2,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"45 metri","comp":"V, S, M (sette spine affilate o sette ramoscelli, ciascuno di esse appuntito ad un’estremità)","durata":"Concentrazione, massimo 10 minuti","conc":true,"classi":["druido","ranger"],"pag":227,"cons":0,"fonte":"mdg","kid":[["Effetto","Il terreno diventa difficile e infligge 2d4 perforanti per ogni 1,5 m percorsi a chi ci cammina (concentrazione)."],["Area","Raggio di 6 m."]],"desc":[]},{"id":"crescita-vegetale","nome":"Crescita Vegetale","liv":3,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione o 8 ore","gittata":"45 metri","comp":"V, S","durata":"Istantanea","conc":false,"classi":["bardo","druido","ranger"],"pag":227,"cons":0,"fonte":"mdg","kid":[["Effetto","Le piante nell'area crescono fitte: il movimento costa il quadruplo. Oppure arricchisce il raccolto di 1 anno."],["Area","Raggio di 30 m."]],"desc":[]},{"id":"cura-ferite","nome":"Cura Ferite","liv":1,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S","durata":"Istantanea","conc":false,"classi":["bardo","chierico","druido","paladino","ranger"],"pag":228,"cons":0,"fonte":"mdg","kid":[["Cura","1d8 + mod. da incantatore a una creatura a contatto (non morti e costrutti esclusi)."],["Slot alto","+1d8 per livello sopra il 1°."]],"desc":[]},{"id":"dardo-di-fuoco","nome":"Dardo di Fuoco","liv":0,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"36 metri","comp":"V, S","durata":"Istantanea","conc":false,"classi":["mago","stregone"],"pag":228,"cons":0,"fonte":"mdg","kid":[["Colpire","Tiro per colpire a distanza: 1d10 fuoco."],["Cresce","2d10 al 5° livello, 3d10 all'11°, 4d10 al 17°."]],"desc":[]},{"id":"dardo-tracciante","nome":"Dardo Tracciante","liv":1,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"36 metri","comp":"V, S","durata":"1 round","conc":false,"classi":["chierico"],"pag":228,"cons":0,"fonte":"mdg","kid":[["Colpire","Tiro per colpire a distanza: 4d6 radiosi. Il prossimo attacco contro il bersaglio ha vantaggio."],["Slot alto","+1d6 per livello sopra il 1°."]],"desc":[]},{"id":"dardo-incantato","nome":"Dardo Incantato","liv":1,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"36 metri","comp":"V, S","durata":"Istantanea","conc":false,"classi":["mago","stregone"],"pag":228,"cons":0,"fonte":"mdg","kid":[["Danni","3 dardi, ciascuno 1d4+1 forza. Colpiscono sempre, anche su bersagli diversi."],["Slot alto","+1 dardo per livello sopra il 1°."]],"desc":[]},{"id":"deflagrazione-occulta","nome":"Deflagrazione Occulta","liv":0,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"36 metri","comp":"V, S","durata":"Istantanea","conc":false,"classi":["warlock"],"pag":211,"cons":0,"fonte":"mdg","kid":[["Colpire","Tiro per colpire a distanza: 1d10 forza per ogni raggio."],["Cresce","2 raggi al 5° livello, 3 all'11°, 4 al 17° (un tiro per colpire ciascuno)."]],"desc":[]},{"id":"destriero-fantomatico","nome":"Destriero Fantomatico","liv":3,"scuola":"Illusione","rituale":true,"tempo":"1 minuto","gittata":"9 metri","comp":"V, S","durata":"1 ora","conc":false,"classi":["mago"],"pag":229,"cons":0,"fonte":"mdg","kid":[["Effetto","Appare un cavallo spettrale (velocità 30 m) che solo tu e chi vuoi cavalcate. 1 ora."]],"desc":[]},{"id":"disco-fluttuante","nome":"Disco Fluttuante","liv":1,"scuola":"Evocazione","rituale":true,"tempo":"1 azione","gittata":"9 metri","comp":"V, S, M (una goccia di mercurio)","durata":"1 ora","conc":false,"classi":["mago"],"pag":229,"cons":0,"fonte":"mdg","kid":[["Effetto","Un disco di forza porta fino a 250 kg e ti segue per un'ora. Rituale."]],"desc":[]},{"id":"dissolvi-magie","nome":"Dissolvi Magie","liv":3,"scuola":"Abiurazione","rituale":false,"tempo":"1 azione","gittata":"36 metri","comp":"V, S","durata":"Istantanea","conc":false,"classi":["bardo","chierico","druido","mago","paladino","stregone","warlock"],"pag":230,"cons":0,"fonte":"mdg","kid":[["Effetto","Termina un incantesimo su una creatura, oggetto o area. Livello 3 o meno: subito; più alto: prova con la caratteristica da incantatore (CD 10 + livello)."]],"desc":[]},{"id":"eroismo","nome":"Eroismo","liv":1,"scuola":"Ammaliamento","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["bardo","paladino"],"pag":232,"cons":0,"fonte":"mdg","kid":[["Effetto","Una creatura è immune alla paura e a ogni turno prende PF temporanei pari al tuo mod. da incantatore (concentrazione)."],["Slot alto","+1 bersaglio per livello sopra il 1°."]],"desc":[]},{"id":"estasiare","nome":"Estasiare","liv":2,"scuola":"Ammaliamento","rituale":false,"tempo":"1 azione","gittata":"18 metri","comp":"V, S","durata":"1 minuto","conc":false,"classi":["bardo","warlock"],"pag":232,"cons":0,"fonte":"mdg","kid":[["Salvezza","Saggezza: le creature che fallendo guardano solo te, con svantaggio alla Percezione verso altri (concentrazione, un minuto)."]],"desc":[]},{"id":"evoca-animali","nome":"Evoca Animali","liv":3,"scuola":"Evocazione","rituale":false,"tempo":"1 azione","gittata":"18 metri","comp":"V, S","durata":"Concentrazione, massimo 1 ora","conc":true,"classi":["druido","ranger"],"pag":232,"cons":0,"fonte":"mdg","kid":[["Effetto","Evochi bestie fatate alleate: 1 (GS 2), 2 (GS 1), 4 (GS 1/2) o 8 (GS 1/4). Concentrazione, 1 ora."],["Slot alto","Con slot più alti ne compaiono di più."]],"desc":[]},{"id":"faro-di-speranza","nome":"Faro di Speranza","liv":3,"scuola":"Abiurazione","rituale":false,"tempo":"1 azione","gittata":"9 metri","comp":"V, S","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["chierico"],"pag":235,"cons":0,"fonte":"mdg","kid":[["Effetto","Più alleati entro 9 m hanno vantaggio ai TS su Saggezza e ai TS contro morte, e ogni cura dà il massimo. Concentrazione."]],"desc":[]},{"id":"favore-divino","nome":"Favore Divino","liv":1,"scuola":"Invocazione","rituale":false,"tempo":"1 azione bonus","gittata":"Personale","comp":"V, S","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["paladino"],"pag":235,"cons":0,"fonte":"mdg","kid":[["Effetto","Azione bonus: per un minuto i tuoi attacchi con arma fanno +1d4 radiosi (concentrazione)."]],"desc":[]},{"id":"fiamma-perenne","nome":"Fiamma Perenne","liv":2,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S, M (polvere di rubino del valore di 50 mo, che l’incantesimo consuma","durata":"Fino a che dissolto","conc":false,"classi":["chierico","mago"],"pag":235,"cons":1,"fonte":"mdg","kid":[["Effetto","Una fiamma senza calore che non si spegne illumina come una torcia. Dura finché non viene dissolta."]],"desc":[]},{"id":"fiamma-sacra","nome":"Fiamma Sacra","liv":0,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"18 metri","comp":"V, S","durata":"Istantanea","conc":false,"classi":["chierico"],"pag":236,"cons":0,"fonte":"mdg","kid":[["Salvezza","Destrezza: 1d8 radiosi (la copertura non aiuta)."],["Cresce","2d8 al 5° livello, 3d8 all'11°, 4d8 al 17°."]],"desc":[]},{"id":"fiotto-acido","nome":"Fiotto Acido","liv":0,"scuola":"Evocazione","rituale":false,"tempo":"1 azione","gittata":"18 metri","comp":"V, S","durata":"Istantanea","conc":false,"classi":["mago","stregone"],"pag":210,"cons":0,"fonte":"mdg","kid":[["Salvezza","Destrezza: 1d6 acido, anche a una seconda creatura vicina."],["Cresce","2d6 al 5° livello, 3d6 all'11°, 4d6 al 17°."]],"desc":[]},{"id":"folata-di-vento","nome":"Folata di Vento","liv":2,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"Personale (linea di 18 metri)","comp":"V, S, M (un seme di legume)","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["druido","mago","stregone"],"pag":236,"cons":0,"fonte":"mdg","kid":[["Salvezza","Forza: chi è nella linea è spinto di 4,5 m e il suo movimento è dimezzato (concentrazione)."],["Area","Linea di 18 m, larga 3 m."]],"desc":[]},{"id":"fondersi-nella-pietra","nome":"Fondersi nella Pietra","liv":3,"scuola":"Trasmutazione","rituale":true,"tempo":"1 azione","gittata":"Contatto","comp":"V, S","durata":"8 ore","conc":false,"classi":["chierico","druido"],"pag":236,"cons":0,"fonte":"mdg","kid":[["Effetto","Entri in una pietra grande abbastanza: nessuno ti vede ma percepisci fuori. 8 ore."]],"desc":[]},{"id":"forma-gassosa","nome":"Forma Gassosa","liv":3,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S, M (un pezzo di garza e un filo di fumo)","durata":"Concentrazione, massimo 1 ora","conc":true,"classi":["mago","stregone","warlock"],"pag":237,"cons":0,"fonte":"mdg","kid":[["Effetto","Diventi una nube di gas: voli lentamente (3 m) e passi dalle fessure, ma non puoi attaccare né lanciare. Concentrazione, 1 ora."]],"desc":[]},{"id":"frantumare","nome":"Frantumare","liv":2,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"18 metri","comp":"V, S, M (un frammento di metallo)","durata":"Istantanea","conc":false,"classi":["bardo","mago","stregone","warlock"],"pag":237,"cons":0,"fonte":"mdg","kid":[["Salvezza","Costituzione: 3d8 tuono (metà se supera). Si sente fino a 90 m."],["Area","Sfera di 3 m."],["Slot alto","+1d8 per livello sopra il 2°."]],"desc":[]},{"id":"freccia-acida","nome":"Freccia Acida","liv":2,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"27 metri","comp":"V, S, M (una foglia di rabarbaro in polvere e uno stomaco di pitone)","durata":"Istantanea","conc":false,"classi":["mago"],"pag":237,"cons":0,"fonte":"mdg","kid":[["Colpire","Tiro per colpire a distanza: 4d4 acido subito e 2d4 acido alla fine del suo prossimo turno (se manchi, metà danni subito)."],["Slot alto","+1d4 per livello sopra il 2°."]],"desc":[]},{"id":"fulmine","nome":"Fulmine","liv":3,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"Personale (linea di 30 metri)","comp":"V, S, M (un pezzo di pelliccia e una verga d’ambra, cristallo o vetro)","durata":"Istantanea","conc":false,"classi":["mago","stregone"],"pag":238,"cons":0,"fonte":"mdg","kid":[["Salvezza","Destrezza (contro la tua CD): se fallisce 8d6 danni da fulmine; metà se supera."],["Area","Linea di 30 m."],["Slot alto","+1d6 per ogni livello dello slot sopra il 3°."]],"desc":[]},{"id":"glifo-di-interdizione","nome":"Glifo di Interdizione","liv":3,"scuola":"Abiurazione","rituale":false,"tempo":"1 ora","gittata":"Contatto","comp":"V. S, M (incenso e diamante in polvere del valore di almeno 200 mo, che l’incantesimo consuma)","durata":"Fino a che dissolto o attivato","conc":false,"classi":["bardo","chierico","mago"],"pag":239,"cons":1,"fonte":"mdg","kid":[["Salvezza","Destrezza: 5d8 danni (acido, freddo, fuoco, fulmine o tuono) a chi attiva il glifo (metà se supera)."],["Area","Sfera di 6 m."],["Slot alto","+1d8 per livello sopra il 3°."]],"desc":[]},{"id":"guardiani-spirituali","nome":"Guardiani Spirituali","liv":3,"scuola":"Evocazione","rituale":false,"tempo":"1 azione","gittata":"Personale (raggio di 4,5 metri)","comp":"V, S, M (un simbolo sacro)","durata":"Concentrazione, massimo 10 minuti","conc":true,"classi":["chierico"],"pag":240,"cons":0,"fonte":"mdg","kid":[["Salvezza","Saggezza: chi entra nell'aura (4,5 m) o vi inizia il turno subisce 3d8 radiosi o necrotici (metà se supera) e va a metà velocità."],["Slot alto","+1d8 per livello sopra il 3°."]],"desc":[]},{"id":"guida","nome":"Guida","liv":0,"scuola":"Divinazione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["chierico","druido"],"pag":240,"cons":0,"fonte":"mdg","kid":[["Effetto","Un alleato a contatto aggiunge 1d4 a una prova di caratteristica (una volta, entro un minuto)."]],"desc":[]},{"id":"identificare","nome":"Identificare","liv":1,"scuola":"Divinazione","rituale":true,"tempo":"1 minuto","gittata":"Contatto","comp":"V, S, M (una perla del valore di almeno 100 mo e una piuma di gufo)","durata":"Istantanea","conc":false,"classi":["bardo","mago"],"pag":240,"cons":0,"fonte":"mdg","kid":[["Effetto","Scopri le proprietà di un oggetto magico (un minuto, a contatto). Rituale."]],"desc":[]},{"id":"illusione-minore","nome":"Illusione Minore","liv":0,"scuola":"Illusione","rituale":false,"tempo":"1 azione","gittata":"9 metri","comp":"S, M (un pezzo di vello)","durata":"1 minuto","conc":false,"classi":["bardo","mago","stregone","warlock"],"pag":242,"cons":0,"fonte":"mdg","kid":[["Effetto","Crei un suono o l'immagine di un oggetto (max cubo di 1,5 m) per un minuto."]],"desc":[]},{"id":"immagine-maggiore","nome":"Immagine Maggiore","liv":3,"scuola":"Illusione","rituale":false,"tempo":"1 azione","gittata":"36 metri","comp":"V, S, M (un pezzo di vello)","durata":"Concentrazione, massimo 10 minuti","conc":true,"classi":["bardo","mago","stregone","warlock"],"pag":242,"cons":0,"fonte":"mdg","kid":[["Effetto","Crei un'illusione di suoni e immagini (cubo di 6 m) che puoi muovere. Concentrazione, 10 minuti."]],"desc":[]},{"id":"immagine-silenziosa","nome":"Immagine Silenziosa","liv":1,"scuola":"Illusione","rituale":false,"tempo":"1 azione","gittata":"18 metri","comp":"V, S, M (un pezzo di vello)","durata":"Concentrazione, massimo 10 minuti","conc":true,"classi":["bardo","mago","stregone"],"pag":243,"cons":0,"fonte":"mdg","kid":[["Effetto","Crei un'immagine illusoria (cubo di 4,5 m), senza suono né odore, per 10 minuti."]],"desc":[]},{"id":"immagine-speculare","nome":"Immagine Speculare","liv":2,"scuola":"Illusione","rituale":false,"tempo":"1 azione","gittata":"Personale","comp":"V, S","durata":"1 minuto","conc":false,"classi":["mago","stregone","warlock"],"pag":243,"cons":0,"fonte":"mdg","kid":[["Effetto","3 copie illusorie ti circondano: gli attacchi contro di te possono colpire una copia, che sparisce. Dura un minuto."]],"desc":[]},{"id":"individuazione-del-bene-e-del-male","nome":"Individuazione del Bene e del Male","liv":1,"scuola":"Divinazione","rituale":false,"tempo":"1 azione","gittata":"Personale","comp":"V, S","durata":"Concentrazione, massimo 10 minuti","conc":true,"classi":["chierico","paladino"],"pag":244,"cons":0,"fonte":"mdg","kid":[["Effetto","Per 10 minuti senti entro 9 m aberrazioni, celestiali, elementali, folletti, immondi e non morti (concentrazione)."]],"desc":[]},{"id":"individuazione-del-magico","nome":"Individuazione del Magico","liv":1,"scuola":"Divinazione","rituale":true,"tempo":"1 azione","gittata":"Personale","comp":"V, S","durata":"Concentrazione, massimo 10 minuti","conc":true,"classi":["bardo","chierico","druido","mago","paladino","ranger","stregone"],"pag":244,"cons":0,"fonte":"mdg","kid":[["Effetto","Per 10 minuti senti la magia entro 9 m (concentrazione). Rituale."]],"desc":[]},{"id":"individuazione-delle-malattie-e-dei-veleni","nome":"Individuazione delle Malattie e dei Veleni","liv":1,"scuola":"Divinazione","rituale":true,"tempo":"1 azione","gittata":"Personale","comp":"V, S, M (una foglia di tasso)","durata":"Concentrazione, massimo 10 minuti","conc":true,"classi":["chierico","druido","ranger"],"pag":244,"cons":0,"fonte":"mdg","kid":[["Effetto","Per 10 minuti senti veleni, creature velenose e malattie entro 9 m (concentrazione). Rituale."]],"desc":[]},{"id":"individuazione-dei-pensieri","nome":"Individuazione dei Pensieri","liv":2,"scuola":"Divinazione","rituale":false,"tempo":"1 azione","gittata":"Personale","comp":"V, S, M (un pezzo di rame)","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["bardo","mago","stregone"],"pag":244,"cons":0,"fonte":"mdg","kid":[["Effetto","Leggi i pensieri superficiali di una creatura entro 9 m. Se non vuole, Saggezza per resistere (concentrazione)."]],"desc":[]},{"id":"infliggi-ferite","nome":"Infliggi Ferite","liv":1,"scuola":"Necromanzia","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S","durata":"Istantanea","conc":false,"classi":["chierico"],"pag":245,"cons":0,"fonte":"mdg","kid":[["Colpire","Tiro per colpire in mischia: 3d10 necrotici."],["Slot alto","+1d10 per livello sopra il 1°."]],"desc":[]},{"id":"ingrandire-ridurre","nome":"Ingrandire/Ridurre","liv":2,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"9 metri","comp":"V, S, M (un pizzico di ferro in polvere)","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["mago","stregone"],"pag":245,"cons":0,"fonte":"mdg","kid":[["Salvezza","Costituzione (se non consenziente): una creatura diventa Grande (+1d4 ai danni, vantaggio alla Forza) o Piccola (-1d4, svantaggio alla Forza)."]],"desc":[]},{"id":"intermittenza","nome":"Intermittenza","liv":3,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"Personale","comp":"V, S","durata":"1 minuto","conc":false,"classi":["mago","stregone"],"pag":245,"cons":0,"fonte":"mdg","kid":[["Effetto","A fine turno tira d20: con 11+ sparisci nel Piano Etereo fino al turno dopo (nessuno ti colpisce). 1 minuto."]],"desc":[]},{"id":"intimorire-infernale","nome":"Intimorire Infernale","liv":1,"scuola":"Invocazione","rituale":false,"tempo":"1 reazione, che puoi effettuare in\nrisposta al danno arrecatoti da una creatura entro 18\nmetri da te che puoi vedere","gittata":"18 metri","comp":"V, S","durata":"Istantanea","conc":false,"classi":["warlock"],"pag":246,"cons":0,"fonte":"mdg","kid":[["Salvezza","Reazione, dopo aver subìto danno: Destrezza, 2d10 fuoco a chi ti ha colpito (metà se supera)."],["Slot alto","+1d10 per livello sopra il 1°."]],"desc":[]},{"id":"intralciare","nome":"Intralciare","liv":1,"scuola":"Evocazione","rituale":false,"tempo":"1 azione","gittata":"27 metri","comp":"V, S","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["druido"],"pag":246,"cons":0,"fonte":"mdg","kid":[["Salvezza","Forza: chi è nell'area fallendo è trattenuto dai rampicanti; il terreno diventa difficile (concentrazione)."],["Area","Quadrato di 6 m."]],"desc":[]},{"id":"inviare","nome":"Inviare","liv":3,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"Illimitata","comp":"V, S, M (un piccolo pezzo di cavo di rame)","durata":"1 round","conc":false,"classi":["bardo","chierico","mago"],"pag":246,"cons":0,"fonte":"mdg","kid":[["Effetto","Mandi un messaggio di 25 parole a una creatura che conosci, e lei può rispondere."]],"desc":[]},{"id":"invisibilita","nome":"Invisibilità","liv":2,"scuola":"Illusione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S, M (un ciglio avvolto nella gomma arabica)","durata":"Concentrazione, massimo 1 ora","conc":true,"classi":["bardo","mago","stregone","warlock"],"pag":246,"cons":0,"fonte":"mdg","kid":[["Condizione","Invisibile: una creatura a contatto non si vede finché non attacca o lancia un incantesimo (concentrazione, un'ora)."],["Slot alto","+1 bersaglio per livello sopra il 2°."]],"desc":[]},{"id":"invocare-il-fulmine","nome":"Invocare il Fulmine","liv":3,"scuola":"Evocazione","rituale":false,"tempo":"1 azione","gittata":"36 metri","comp":"V, S","durata":"Concentrazione, massimo 10 minuti","conc":true,"classi":["druido"],"pag":246,"cons":0,"fonte":"mdg","kid":[["Salvezza","Destrezza (contro la tua CD): se fallisce 3d10 danni da fulmine; metà se supera."],["Area","Cilindro di 3 m."],["Slot alto","+1d10 per ogni livello dello slot sopra il 3°."]],"desc":[]},{"id":"lama-infuocata","nome":"Lama Infuocata","liv":2,"scuola":"Invocazione","rituale":false,"tempo":"1 azione bonus","gittata":"Personale","comp":"V, S, M (una foglia di sommacco)","durata":"Concentrazione, massimo 10 minuti","conc":true,"classi":["druido"],"pag":247,"cons":0,"fonte":"mdg","kid":[["Colpire","Azione bonus: una lama di fuoco. Tiro per colpire in mischia con incantesimo: 3d6 fuoco; luce di 3 m (concentrazione)."],["Slot alto","+1d6 ogni due livelli sopra il 2°."]],"desc":[]},{"id":"lentezza","nome":"Lentezza","liv":3,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"36 metri","comp":"V, S, M (una goccia di melassa)","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["mago","stregone"],"pag":247,"cons":0,"fonte":"mdg","kid":[["Salvezza","Saggezza (fino a 6 creature): metà velocità, -2 a CA e TS Destrezza, niente reazioni, solo un'azione o attacco. Concentrazione."]],"desc":[]},{"id":"levitazione","nome":"Levitazione","liv":2,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"18 metri","comp":"V, S, M (o un piccolo laccio di cuoio oppure un pezzo di cavo d’oro piegato a forma di tazza con un lungo stelo alla fine)","durata":"Concentrazione, massimo 10 minuti","conc":true,"classi":["mago","stregone"],"pag":248,"cons":0,"fonte":"mdg","kid":[["Salvezza","Costituzione (se non consenziente): una creatura o oggetto sale fino a 6 m e resta sospesa; la muovi di 6 m ogni turno (concentrazione)."]],"desc":[]},{"id":"lingue","nome":"Lingue","liv":3,"scuola":"Divinazione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, M (un piccolo modello di argilla di uno ziggurat)","durata":"1 ora","conc":false,"classi":["bardo","chierico","mago","stregone","warlock"],"pag":248,"cons":0,"fonte":"mdg","kid":[["Effetto","Una creatura capisce qualsiasi lingua parlata e viene capita da tutti. 1 ora."]],"desc":[]},{"id":"localizza-animali-e-piante","nome":"Localizza Animali o Vegetali","liv":2,"scuola":"Divinazione","rituale":true,"tempo":"1 azione","gittata":"Personale","comp":"V, S, M (un pezzo di pelo di un segugio)","durata":"Istantanea","conc":false,"classi":["bardo","druido","ranger"],"pag":248,"cons":0,"fonte":"mdg","kid":[["Effetto","Senti la direzione e la distanza della creatura o pianta più vicina di un tipo scelto entro 8 km. Rituale."]],"desc":[]},{"id":"localizza-oggetto","nome":"Localizza Oggetto","liv":2,"scuola":"Divinazione","rituale":false,"tempo":"1 azione","gittata":"Personale","comp":"V, S, M (un ramoscello biforcuto)","durata":"Concentrazione, massimo 10 minuti","conc":true,"classi":["bardo","chierico","druido","mago","paladino","ranger"],"pag":248,"cons":0,"fonte":"mdg","kid":[["Effetto","Senti la direzione di un oggetto che conosci entro 300 m (concentrazione, 10 minuti)."]],"desc":[]},{"id":"luce","nome":"Luce","liv":0,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, M (una lucciola o del muschio fosforescente)","durata":"1 ora","conc":false,"classi":["bardo","chierico","mago","stregone"],"pag":249,"cons":0,"fonte":"mdg","kid":[["Effetto","Un oggetto a contatto fa luce intensa per 6 m (un'ora). Se è di un nemico, tira Destrezza per evitarlo."]],"desc":[]},{"id":"luce-diurna","nome":"Luce Diurna","liv":3,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"18 metri","comp":"V, S","durata":"1 ora","conc":false,"classi":["chierico","druido","paladino","ranger","stregone"],"pag":249,"cons":0,"fonte":"mdg","kid":[["Effetto","Sfera di luce intensa di 18 m (e luce fioca per altri 18 m). Annulla le tenebre magiche. 1 ora."]],"desc":[]},{"id":"luci-danzanti","nome":"Luci Danzanti","liv":0,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"36 metri","comp":"V, S, M (un pezzo di fosforo o legno stregato, o un lombrico)","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["bardo","mago","stregone"],"pag":249,"cons":0,"fonte":"mdg","kid":[["Effetto","Crei fino a 4 piccole luci che muovi di 18 m con un'azione bonus (concentrazione, un minuto)."]],"desc":[]},{"id":"luminescenza","nome":"Luminescenza","liv":1,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"18 metri","comp":"V","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["bardo","druido"],"pag":249,"cons":0,"fonte":"mdg","kid":[["Salvezza","Destrezza: chi fallisce si illumina: gli attacchi contro di lui hanno vantaggio e non può essere invisibile (concentrazione)."],["Area","Cubo di 6 m."]],"desc":[]},{"id":"mani-brucianti","nome":"Mani Brucianti","liv":1,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"Personale (cono di 4,5 metri)","comp":"V, S","durata":"Istantanea","conc":false,"classi":["mago","stregone"],"pag":249,"cons":0,"fonte":"mdg","kid":[["Salvezza","Destrezza: 3d6 fuoco (metà se supera)."],["Area","Cono di 4,5 m."],["Slot alto","+1d6 per livello sopra il 1°."]],"desc":[]},{"id":"mano-magica","nome":"Mano Magica","liv":0,"scuola":"Evocazione","rituale":false,"tempo":"1 azione","gittata":"9 metri","comp":"V, S","durata":"1 minuto","conc":false,"classi":["bardo","mago","stregone","warlock"],"pag":250,"cons":0,"fonte":"mdg","kid":[["Effetto","Una mano spettrale a 9 m apre porte, prende e sposta oggetti (max 5 kg). Non attacca."]],"desc":[]},{"id":"marchio-del-cacciatore","nome":"Marchio del Cacciatore","liv":1,"scuola":"Divinazione","rituale":false,"tempo":"1 azione bonus","gittata":"27 metri","comp":"V","durata":"Concentrazione, massimo 1 ora","conc":true,"classi":["ranger"],"pag":251,"cons":0,"fonte":"mdg","kid":[["Effetto","Azione bonus: segni una creatura; i tuoi attacchi con arma fanno +1d6 contro di lei (concentrazione)."]],"desc":[]},{"id":"messaggio","nome":"Messaggio","liv":0,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"36 metri","comp":"V, S, M (un piccolo pezzo di cavo di rame)","durata":"1 round","conc":false,"classi":["bardo","mago","stregone"],"pag":251,"cons":0,"fonte":"mdg","kid":[["Effetto","Sussurri un messaggio a una creatura entro 36 m: lo sente solo lei e può rispondere."]],"desc":[]},{"id":"movimenti-del-ragno","nome":"Movimenti del Ragno","liv":2,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S, M (una goccia di bitume e un ragno)","durata":"Concentrazione, massimo 1 ora","conc":true,"classi":["mago","stregone","warlock"],"pag":252,"cons":0,"fonte":"mdg","kid":[["Effetto","Una creatura a contatto cammina su pareti e soffitti, senza usare le mani (concentrazione, un'ora)."]],"desc":[]},{"id":"muro-di-vento","nome":"Muro di Vento","liv":3,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"36 metri","comp":"V, S, M (un minuscolo ventaglio e una piuma di origini esotiche)","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["druido","ranger"],"pag":254,"cons":0,"fonte":"mdg","kid":[["Salvezza","Forza: 3d8 contundenti (metà se supera) e spinta di 4,5 m; ferma proiettili e volatili. Concentrazione."]],"desc":[]},{"id":"nube-maleodorante","nome":"Nube Maleodorante","liv":3,"scuola":"Evocazione","rituale":false,"tempo":"1 azione","gittata":"27 metri","comp":"V, S, M (un uovo marcio o foglie di cavolo puzzolente)","durata":"Concentrazione, massimo 1 ora","conc":true,"classi":["bardo","mago","stregone"],"pag":256,"cons":0,"fonte":"mdg","kid":[["Salvezza","Costituzione: chi fallisce perde l'azione (nausea) a ogni turno nella nube. Concentrazione."],["Area","Sfera di 6 m."]],"desc":[]},{"id":"nube-di-nebbia","nome":"Nube di Nebbia","liv":1,"scuola":"Evocazione","rituale":false,"tempo":"1 azione","gittata":"36 metri","comp":"V, S","durata":"Concentrazione, massimo 1 ora","conc":true,"classi":["druido","mago","ranger","stregone"],"pag":255,"cons":0,"fonte":"mdg","kid":[["Effetto","Sfera di nebbia di 6 m di raggio: chi è dentro è pesantemente oscurato (concentrazione, un'ora)."],["Slot alto","+6 m di raggio per livello sopra il 1°."]],"desc":[]},{"id":"onda-tonante","nome":"Onda Tonante","liv":1,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"Personale (cubo di 4,5 metri di spigolo)","comp":"V, S","durata":"Istantanea","conc":false,"classi":["bardo","druido","mago","stregone"],"pag":257,"cons":0,"fonte":"mdg","kid":[["Salvezza","Costituzione: 2d8 tuono e spinto di 3 m (metà danni e niente spinta se supera)."],["Area","Cubo di 4,5 m davanti a te."],["Slot alto","+1d8 per livello sopra il 1°."]],"desc":[]},{"id":"oscurita","nome":"Oscurità","liv":2,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"18 metri","comp":"V, M (pelo di pipistrello e un pizzico di bitume o un pezzo di carbone)","durata":"Concentrazione massimo 10 minuti","conc":true,"classi":["mago","stregone","warlock"],"pag":257,"cons":0,"fonte":"mdg","kid":[["Effetto","Oscurità magica in una sfera di 4,5 m: nemmeno la scurovisione vede dentro (concentrazione, 10 minuti)."]],"desc":[]},{"id":"palla-di-fuoco","nome":"Palla di Fuoco","liv":3,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"45 metri","comp":"V, S, M (una minuscola palla di guano di pipistrello e zolfo)","durata":"Istantanea","conc":false,"classi":["mago","stregone"],"pag":257,"cons":0,"fonte":"mdg","kid":[["Salvezza","Destrezza (contro la tua CD): se fallisce 8d6 danni da fuoco; metà se supera."],["Area","Sfera di 6 m."],["Slot alto","+1d6 per ogni livello dello slot sopra il 3°."]],"desc":[]},{"id":"parlare-con-gli-animali","nome":"Parlare con gli Animali","liv":1,"scuola":"Divinazione","rituale":true,"tempo":"1 azione","gittata":"Personale","comp":"V, S","durata":"10 minuti","conc":false,"classi":["bardo","druido","ranger"],"pag":258,"cons":0,"fonte":"mdg","kid":[["Effetto","Per 10 minuti capisci e parli con le bestie. Rituale."]],"desc":[]},{"id":"parlare-con-i-morti","nome":"Parlare con i Morti","liv":3,"scuola":"Necromanzia","rituale":false,"tempo":"1 azione","gittata":"3 metri","comp":"V, S, M (incenso acceso)","durata":"10 minuti","conc":false,"classi":["bardo","chierico"],"pag":258,"cons":0,"fonte":"mdg","kid":[["Effetto","Un cadavere risponde a 5 domande (solo ciò che sapeva da vivo). 10 minuti."]],"desc":[]},{"id":"parlare-con-le-piante","nome":"Parlare con i Vegetali","liv":3,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"Personale (raggio di 9 metri)","comp":"V, S","durata":"10 minuti","conc":false,"classi":["bardo","druido","ranger"],"pag":258,"cons":0,"fonte":"mdg","kid":[["Effetto","Le piante entro 9 m parlano con te, rispondono alle domande e possono muoversi o liberare un'area. 10 minuti."]],"desc":[]},{"id":"parola-guaritrice","nome":"Parola Guaritrice","liv":1,"scuola":"Invocazione","rituale":false,"tempo":"1 azione bonus","gittata":"18 metri","comp":"V","durata":"Istantanea","conc":false,"classi":["bardo","chierico","druido"],"pag":259,"cons":0,"fonte":"mdg","kid":[["Cura","1d4 + mod. da incantatore a una creatura entro 18 m (azione bonus)."],["Slot alto","+1d4 per livello sopra il 1°."]],"desc":[]},{"id":"parola-guaritrice-di-massa","nome":"Parola Guaritrice di Massa","liv":3,"scuola":"Invocazione","rituale":false,"tempo":"1 azione bonus","gittata":"18 metri","comp":"V","durata":"Istantanea","conc":false,"classi":["chierico"],"pag":259,"cons":0,"fonte":"mdg","kid":[["Cura","1d4 + mod. da incantatore punti ferita fino a 6 creature entro 18 m (azione bonus)."],["Slot alto","+1d4 per livello sopra il 3°."]],"desc":[]},{"id":"passare-senza-tracce","nome":"Passare Senza Tracce","liv":2,"scuola":"Abiurazione","rituale":false,"tempo":"1 azione","gittata":"Personale","comp":"V, S, M (ceneri di una foglia di vischio bruciata e un ramoscello di abete rosso)","durata":"Concentrazione, massimo 1 ora","conc":true,"classi":["druido","ranger"],"pag":259,"cons":0,"fonte":"mdg","kid":[["Effetto","Tu e chi scegli entro 9 m avete +10 alle prove di Furtività e non lasciate tracce (concentrazione, un'ora)."]],"desc":[]},{"id":"passo-velato","nome":"Passo Velato","liv":2,"scuola":"Evocazione","rituale":false,"tempo":"1 azione bonus","gittata":"Personale","comp":"V","durata":"Istantanea","conc":false,"classi":["mago","stregone","warlock"],"pag":260,"cons":0,"fonte":"mdg","kid":[["Effetto","Azione bonus: ti teletrasporti fino a 9 m in uno spazio libero che vedi."]],"desc":[]},{"id":"passo-veloce","nome":"Passo Veloce","liv":1,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S, M (un pizzico di terra)","durata":"1 ora","conc":false,"classi":["bardo","druido","mago","ranger"],"pag":260,"cons":0,"fonte":"mdg","kid":[["Effetto","La velocità di una creatura a contatto aumenta di 3 m per un'ora."],["Slot alto","+1 bersaglio per livello sopra il 1°."]],"desc":[]},{"id":"paura","nome":"Paura","liv":3,"scuola":"Illusione","rituale":false,"tempo":"1 azione","gittata":"Personale (cono di 9 metri)","comp":"V, S, M (una piuma bianca o il cuore di una gallina)","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["bardo","mago","stregone","warlock"],"pag":260,"cons":0,"fonte":"mdg","kid":[["Salvezza","Saggezza: lascia cadere ciò che impugna ed è spaventato (scappa da te). Concentrazione."],["Area","Cono di 9 m."]],"desc":[]},{"id":"pelle-di-corteccia","nome":"Pelle Coriacea","liv":2,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S, M (una manciata di corteccia di quercia)","durata":"Concentrazione, massimo 1 ora","conc":true,"classi":["druido","ranger"],"pag":260,"cons":0,"fonte":"mdg","kid":[["Effetto","Una creatura a contatto ha CA minima 16, quale che sia l'armatura (concentrazione, un'ora)."]],"desc":[]},{"id":"preghiera-di-guarigione","nome":"Preghiera di Guarigione","liv":2,"scuola":"Invocazione","rituale":false,"tempo":"10 minuti","gittata":"9 metri","comp":"V","durata":"Istantanea","conc":false,"classi":["chierico"],"pag":263,"cons":0,"fonte":"mdg","kid":[["Cura","Fino a 6 creature entro 9 m recuperano 2d8 + mod. da incantatore PF. Lancio di 10 minuti."],["Slot alto","+1d8 per livello sopra il 2°."]],"desc":[]},{"id":"presagio","nome":"Presagio","liv":2,"scuola":"Divinazione","rituale":true,"tempo":"1 minuto","gittata":"Personale","comp":"V, S, M (dei bastoncini, ossa o simili oggetti marchiati appositamente e del valore di almeno 25 mo)","durata":"Istantanea","conc":false,"classi":["chierico"],"pag":263,"cons":0,"fonte":"mdg","kid":[["Effetto","Chiedi un presagio (fortuna, sventura o entrambi) sull'esito di un'azione entro 30 minuti. Rituale."]],"desc":[]},{"id":"prestidigitazione","nome":"Prestidigitazione","liv":0,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"3 metri","comp":"V, S","durata":"Massimo 1 ora","conc":false,"classi":["bardo","mago","stregone","warlock"],"pag":263,"cons":0,"fonte":"mdg","kid":[["Effetto","Piccoli trucchi: pulire, sporcare, colorare, scaldare, fare un suono, un odore o un piccolo segno."]],"desc":[]},{"id":"produrre-fiamma","nome":"Produrre Fiamma","liv":0,"scuola":"Evocazione","rituale":false,"tempo":"1 azione","gittata":"Personale","comp":"V, S","durata":"10 minuti","conc":false,"classi":["druido"],"pag":264,"cons":0,"fonte":"mdg","kid":[["Effetto","Una fiamma in mano fa luce (10 m)."],["Colpire","La scagli a 9 m con un tiro per colpire a distanza: 1d8 fuoco."],["Cresce","2d8 al 5° livello, 3d8 all'11°, 4d8 al 17°."]],"desc":[]},{"id":"protezione-dal-bene-e-dal-male","nome":"Protezione dal Bene e dal Male","liv":1,"scuola":"Abiurazione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S, M (acqua sacra o argento e ferro in polvere, che l’incantesimo consuma)","durata":"Concentrazione, massimo 10 minuti","conc":true,"classi":["chierico","mago","paladino","warlock"],"pag":265,"cons":1,"fonte":"mdg","kid":[["Effetto","Una creatura a contatto: aberrazioni, celestiali, elementali, folletti, immondi e non morti hanno svantaggio a colpirla e non possono affascinarla o spaventarla (concentrazione)."]],"desc":[]},{"id":"protezione-dallenergia","nome":"Protezione dall’Energia","liv":3,"scuola":"Abiurazione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S","durata":"Concentrazione, massimo 1 ora","conc":true,"classi":["chierico","druido","mago","ranger","stregone"],"pag":265,"cons":0,"fonte":"mdg","kid":[["Effetto","Una creatura a contatto ha resistenza a un tipo di danno a scelta (acido, freddo, fuoco, fulmine o tuono). Concentrazione, 1 ora."]],"desc":[]},{"id":"protezione-dai-veleni","nome":"Protezione dai Veleni","liv":2,"scuola":"Abiurazione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S","durata":"1 ora","conc":false,"classi":["chierico","druido","paladino","ranger"],"pag":265,"cons":0,"fonte":"mdg","kid":[["Effetto","Neutralizzi un veleno in una creatura a contatto; per un'ora ha vantaggio ai tiri salvezza contro veleni e resistenza al veleno."]],"desc":[]},{"id":"punizione-marchiante","nome":"Punizione Marchiante","liv":2,"scuola":"Invocazione","rituale":false,"tempo":"1 azione bonus","gittata":"Personale","comp":"V","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["paladino"],"pag":266,"cons":0,"fonte":"mdg","kid":[["Effetto","Azione bonus: il prossimo colpo in mischia con arma fa +2d6 radiosi; il bersaglio brilla e non può essere invisibile (concentrazione)."],["Slot alto","+1d6 per livello sopra il 2°."]],"desc":[]},{"id":"purificare-cibo-e-bevande","nome":"Purificare Cibo e Bevande","liv":1,"scuola":"Trasmutazione","rituale":true,"tempo":"1 azione","gittata":"3 metri","comp":"V, S","durata":"Istantanea","conc":false,"classi":["chierico","druido"],"pag":266,"cons":0,"fonte":"mdg","kid":[["Effetto","Rimuovi veleni e malattie da cibo e bevande (sfera di 1,5 m). Rituale."]],"desc":[]},{"id":"raggio-di-gelo","nome":"Raggio di Gelo","liv":0,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"18 metri","comp":"V, S","durata":"Istantanea","conc":false,"classi":["mago","stregone"],"pag":266,"cons":0,"fonte":"mdg","kid":[["Colpire","Tiro per colpire a distanza: 1d8 freddo e velocità ridotta di 3 m fino al tuo prossimo turno."],["Cresce","2d8 al 5° livello, 3d8 all'11°, 4d8 al 17°."]],"desc":[]},{"id":"raggio-di-affaticamento","nome":"Raggio di Affaticamento","liv":2,"scuola":"Necromanzia","rituale":false,"tempo":"1 azione","gittata":"18 metri","comp":"V, S","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["mago","warlock"],"pag":266,"cons":0,"fonte":"mdg","kid":[["Colpire","Tiro per colpire a distanza: il bersaglio infligge metà dei danni con attacchi con arma che usano la Forza. Salvezza Costituzione a ogni suo turno per terminare (concentrazione)."]],"desc":[]},{"id":"raggio-rovente","nome":"Raggio Rovente","liv":2,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"36 metri","comp":"V, S","durata":"Istantanea","conc":false,"classi":["mago","stregone"],"pag":267,"cons":0,"fonte":"mdg","kid":[["Colpire","3 raggi, ciascuno con un tiro per colpire a distanza: 2d6 fuoco ognuno. Puoi mirarli su bersagli diversi."],["Slot alto","+1 raggio per livello sopra il 2°."]],"desc":[]},{"id":"ragnatela","nome":"Ragnatela","liv":2,"scuola":"Evocazione","rituale":false,"tempo":"1 azione","gittata":"18 metri","comp":"V, S, M (un pezzo di tela di ragno)","durata":"Concentrazione, massimo 1 ora","conc":true,"classi":["mago","stregone"],"pag":267,"cons":0,"fonte":"mdg","kid":[["Salvezza","Destrezza: chi fallisce è trattenuto dalle ragnatele; il terreno diventa difficile; il fuoco le brucia (concentrazione)."],["Area","Cubo di 6 m."]],"desc":[]},{"id":"randello-incantato","nome":"Randello Incantato","liv":0,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione bonus","gittata":"Contatto","comp":"V, S, M (vischio, una foglia di quadrifoglio, e una randello o bastone da combattimento)","durata":"1 minuto","conc":false,"classi":["druido"],"pag":269,"cons":0,"fonte":"mdg","kid":[["Effetto","Un bastone o randello diventa magico: colpisce con la tua caratteristica da incantatore e fa 1d8 (un minuto)."]],"desc":[]},{"id":"resistenza","nome":"Resistenza","liv":0,"scuola":"Abiurazione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S, M (un mantello in miniatura)","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["chierico","druido"],"pag":270,"cons":0,"fonte":"mdg","kid":[["Effetto","Un alleato a contatto aggiunge 1d4 a un tiro salvezza (una volta, entro un minuto)."]],"desc":[]},{"id":"respirare-sottacqua","nome":"Respirare Sott’Acqua","liv":3,"scuola":"Trasmutazione","rituale":true,"tempo":"1 azione (rituale)","gittata":"9 metri","comp":"V, S, M (una cannuccia o una pagliuzza)","durata":"24 ore","conc":false,"classi":["druido","mago","ranger","stregone"],"pag":270,"cons":0,"fonte":"mdg","kid":[["Effetto","Fino a 10 creature respirano sott'acqua per 24 ore."]],"desc":[]},{"id":"rimuovi-maledizione","nome":"Rimuovi Maledizione","liv":3,"scuola":"Abiurazione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S","durata":"Istantanea","conc":false,"classi":["chierico","mago","paladino","warlock"],"pag":270,"cons":0,"fonte":"mdg","kid":[["Effetto","Termina tutte le maledizioni su una creatura o un oggetto a contatto."]],"desc":[]},{"id":"rinascita","nome":"Rinascita","liv":3,"scuola":"Necromanzia","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S, M (diamante del valore di 300 mo, che l’incantesimo consuma)","durata":"Istantanea","conc":false,"classi":["chierico","paladino"],"pag":271,"cons":1,"fonte":"mdg","kid":[["Cura","Riporta in vita una creatura morta da non oltre 10 giorni, con 1 PF (malus -4 che cala col riposo)."]],"desc":[]},{"id":"riparare","nome":"Riparare","liv":0,"scuola":"Trasmutazione","rituale":false,"tempo":"1 minuto","gittata":"Contatto","comp":"V, S, M (due calamite)","durata":"Istantanea","conc":false,"classi":["bardo","chierico","druido","mago","stregone"],"pag":271,"cons":0,"fonte":"mdg","kid":[["Effetto","Ripari una rottura o uno strappo (max 30 cm) in un oggetto."]],"desc":[]},{"id":"riposo-inviolato","nome":"Riposo Inviolato","liv":2,"scuola":"Necromanzia","rituale":true,"tempo":"1 azione","gittata":"Contatto","comp":"V, S, M (un pizzico di sale e un pezzo di rame posto su ciascun occhio del cadavere, che devono restare lì per la durata)","durata":"10 giorni","conc":false,"classi":["chierico","mago"],"pag":271,"cons":0,"fonte":"mdg","kid":[["Effetto","Per 10 giorni un cadavere a contatto non si decompone e non diventa non morto."]],"desc":[]},{"id":"risata-incontenibile","nome":"Risata Incontenibile","liv":1,"scuola":"Ammaliamento","rituale":false,"tempo":"1 azione","gittata":"9 metri","comp":"V, S, M (piccole torte e una piuma che viene agitata nell’aria)","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["bardo","mago"],"pag":271,"cons":0,"fonte":"mdg","kid":[["Salvezza","Saggezza: fallendo cade prostrato e incapacitato dalle risate; ripete la salvezza a ogni turno (concentrazione)."]],"desc":[]},{"id":"riscaldare-il-metallo","nome":"Riscaldare il Metallo","liv":2,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"18 metri","comp":"V, S, M (un pezzo di ferro e una fiamma)","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["bardo","druido"],"pag":271,"cons":0,"fonte":"mdg","kid":[["Salvezza","Un oggetto di metallo diventa rovente: chi lo tocca subisce 2d8 fuoco; ripeti con azione bonus. Chi lo regge fa Costituzione o lo lascia cadendo (concentrazione)."],["Slot alto","+1d8 per livello sopra il 2°."]],"desc":[]},{"id":"ristorare-inferiore","nome":"Ristorare Inferiore","liv":2,"scuola":"Abiurazione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S","durata":"Istantanea","conc":false,"classi":["bardo","chierico","druido","paladino","ranger"],"pag":271,"cons":0,"fonte":"mdg","kid":[["Effetto","Elimina da una creatura a contatto una malattia o una condizione: accecato, assordato, avvelenato o paralizzato."]],"desc":[]},{"id":"ritirata-rapida","nome":"Ritirata Rapida","liv":1,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione bonus","gittata":"Personale","comp":"V, S","durata":"Concentrazione, massimo 10 minuti","conc":true,"classi":["mago","stregone","warlock"],"pag":272,"cons":0,"fonte":"mdg","kid":[["Effetto","Per 10 minuti puoi Scattare con un'azione bonus a ogni tuo turno (concentrazione)."]],"desc":[]},{"id":"saltare","nome":"Saltare","liv":1,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S, M (la zampa posteriore di una cavalletta)","durata":"1 minuto","conc":false,"classi":["druido","mago","ranger","stregone"],"pag":272,"cons":0,"fonte":"mdg","kid":[["Effetto","Il salto di una creatura a contatto è triplicato per un minuto."]],"desc":[]},{"id":"salvare-i-morenti","nome":"Salvare i Morenti","liv":0,"scuola":"Necromanzia","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S","durata":"Istantanea","conc":false,"classi":["chierico"],"pag":272,"cons":0,"fonte":"mdg","kid":[["Effetto","Una creatura a 0 PF a contatto diventa stabile (non fa più tiri salvezza contro morte)."]],"desc":[]},{"id":"santuario","nome":"Santuario","liv":1,"scuola":"Abiurazione","rituale":false,"tempo":"1 azione bonus","gittata":"9 metri","comp":"V, S, M (un piccolo specchio d’argento)","durata":"1 minuto","conc":false,"classi":["chierico"],"pag":272,"cons":0,"fonte":"mdg","kid":[["Salvezza","Saggezza: chi vuole attaccare la creatura protetta deve superarla o scegliere un altro bersaglio. Finisce se la creatura attacca."]],"desc":[]},{"id":"scagliare-maledizione","nome":"Scagliare Maledizione","liv":3,"scuola":"Necromanzia","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["bardo","chierico","mago"],"pag":273,"cons":0,"fonte":"mdg","kid":[["Salvezza","Saggezza: il bersaglio è maledetto (svantaggio con una caratteristica, o 1d8 necrotici in più dai tuoi attacchi, ecc.). Concentrazione."]],"desc":[]},{"id":"scassinare","nome":"Scassinare","liv":2,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"18 metri","comp":"V","durata":"Istantanea","conc":false,"classi":["bardo","mago","stregone"],"pag":273,"cons":0,"fonte":"mdg","kid":[["Effetto","Apre serrature, lucchetti e porte sbarrate. Fa un forte rumore udibile fino a 90 m."]],"desc":[]},{"id":"scopri-trappole","nome":"Scopri Trappole","liv":2,"scuola":"Divinazione","rituale":false,"tempo":"1 azione","gittata":"36 metri","comp":"V, S","durata":"Istantanea","conc":false,"classi":["chierico","druido","ranger"],"pag":274,"cons":0,"fonte":"mdg","kid":[["Effetto","Senti se ci sono trappole entro 9 m (non dove sono o cosa fanno)."]],"desc":[]},{"id":"scritto-illusorio","nome":"Scritto Illusorio","liv":1,"scuola":"Illusione","rituale":true,"tempo":"1 minuto","gittata":"Contatto","comp":"S, M (un inchiostro a base di piombo del valore di almeno 10 mo, che l’incantesimo consuma)","durata":"10 giorni","conc":false,"classi":["bardo","mago","warlock"],"pag":274,"cons":1,"fonte":"mdg","kid":[["Effetto","Un testo appare diverso: lo leggono come vuoi solo le creature che indichi. Rituale."]],"desc":[]},{"id":"scudo","nome":"Scudo","liv":1,"scuola":"Abiurazione","rituale":false,"tempo":"1 reazione, che effettui quando sei\ncolpito da un attacco o bersaglio dell’incantesimo dardo\nincantato","gittata":"Personale","comp":"V, S","durata":"1 round","conc":false,"classi":["mago","stregone"],"pag":275,"cons":0,"fonte":"mdg","kid":[["Effetto","Reazione: +5 alla CA fino al tuo prossimo turno (anche contro l'attacco che la innesca). Niente danni da dardo incantato."]],"desc":[]},{"id":"scudo-della-fede","nome":"Scudo della Fede","liv":1,"scuola":"Abiurazione","rituale":false,"tempo":"1 azione bonus","gittata":"18 metri","comp":"V, S, M (una piccola pergamena con su scritto un frammento di testo sacro)","durata":"Concentrazione, massimo 10 minuti","conc":true,"classi":["chierico","paladino"],"pag":275,"cons":0,"fonte":"mdg","kid":[["Effetto","Una creatura a gittata ha +2 alla CA (azione bonus, concentrazione, 10 minuti)."]],"desc":[]},{"id":"scurovisione","nome":"Scurovisione","liv":2,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S, M (o un pizzico di carota o di agata secca)","durata":"8 ore","conc":false,"classi":["druido","mago","ranger","stregone"],"pag":275,"cons":0,"fonte":"mdg","kid":[["Effetto","Una creatura a contatto vede al buio fino a 18 m per 8 ore."]],"desc":[]},{"id":"serratura-arcana","nome":"Serratura Arcana","liv":2,"scuola":"Abiurazione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S, M (polvere d’oro del valore di almeno 25 mo, che viene consumata dall’incantesimo)","durata":"Fino a che dissolto","conc":false,"classi":["mago"],"pag":276,"cons":1,"fonte":"mdg","kid":[["Effetto","Una porta, finestra o scrigno si chiude magicamente; solo chi scegli può aprirlo normalmente."]],"desc":[]},{"id":"servitore-inosservato","nome":"Servitore Inosservato","liv":1,"scuola":"Evocazione","rituale":true,"tempo":"1 azione","gittata":"18 metri","comp":"V, S, M (un pezzo di corda e un pezzo di legno)","durata":"1 ora","conc":false,"classi":["bardo","mago","warlock"],"pag":276,"cons":0,"fonte":"mdg","kid":[["Effetto","Una forza invisibile svolge compiti semplici per un'ora. Rituale."]],"desc":[]},{"id":"sfera-infuocata","nome":"Sfera Infuocata","liv":2,"scuola":"Evocazione","rituale":false,"tempo":"1 azione","gittata":"18 metri","comp":"V, S, M (un po’ di sego, un pizzico di zolfo, e una manciata di ferro in polvere)","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["druido","mago"],"pag":277,"cons":0,"fonte":"mdg","kid":[["Salvezza","Destrezza: chi finisce il turno entro 1,5 m dalla sfera subisce 2d6 fuoco (metà se supera). Con azione bonus la sposti di 9 m e puoi schiantarla su un bersaglio (concentrazione)."],["Slot alto","+1d6 per livello sopra il 2°."]],"desc":[]},{"id":"sfocatura","nome":"Sfocatura","liv":2,"scuola":"Illusione","rituale":false,"tempo":"1 azione","gittata":"Personale","comp":"V","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["mago","stregone"],"pag":277,"cons":0,"fonte":"mdg","kid":[["Effetto","Tutti hanno svantaggio ai tiri per colpire contro di te, se ti vedono (concentrazione, un minuto)."]],"desc":[]},{"id":"silenzio","nome":"Silenzio","liv":2,"scuola":"Illusione","rituale":true,"tempo":"1 azione","gittata":"36 metri","comp":"V, S","durata":"Concentrazione, massimo 10 minuti","conc":true,"classi":["bardo","chierico","ranger"],"pag":243,"cons":0,"fonte":"mdg","kid":[["Effetto","Nessun suono entro 6 m: immune al tuono e non si possono lanciare incantesimi verbali (concentrazione, 10 minuti). Rituale."]],"desc":[]},{"id":"sonno","nome":"Sonno","liv":1,"scuola":"Ammaliamento","rituale":false,"tempo":"1 azione","gittata":"27 metri","comp":"V, S, M (un pizzico di sabbia, petali di rosa o un grillo)","durata":"1 minuto","conc":false,"classi":["bardo","mago","stregone"],"pag":279,"cons":0,"fonte":"mdg","kid":[["Effetto","Tira 5d8: si addormentano le creature entro 6 m dal punto scelto, da quelle con meno PF, finché la somma dei PF non supera il tiro."],["Slot alto","+2d8 per livello sopra il 1°."]],"desc":[]},{"id":"spruzzo-colorato","nome":"Spruzzo Colorato","liv":1,"scuola":"Illusione","rituale":false,"tempo":"1 azione","gittata":"Personale (cono di 4,5 metri)","comp":"V, S, M (un pizzico di polvere o sabbia che sia colorata di rosso, giallo e blu)","durata":"1 round","conc":false,"classi":["mago","stregone"],"pag":281,"cons":0,"fonte":"mdg","kid":[["Effetto","Tira 6d10: accechi le creature in un cono di 4,5 m, da quelle con meno PF, finché la somma dei PF non supera il tiro."],["Slot alto","+2d10 per livello sopra il 1°."]],"desc":[]},{"id":"spruzzo-velenoso","nome":"Spruzzo Velenoso","liv":0,"scuola":"Evocazione","rituale":false,"tempo":"1 azione","gittata":"3 metri","comp":"V, S","durata":"Istantanea","conc":false,"classi":["druido","mago","stregone","warlock"],"pag":282,"cons":0,"fonte":"mdg","kid":[["Salvezza","Costituzione: 1d12 veleno."],["Cresce","2d12 al 5° livello, 3d12 all'11°, 4d12 al 17°."]],"desc":[]},{"id":"stretta-folgorante","nome":"Stretta Folgorante","liv":0,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S","durata":"Istantanea","conc":false,"classi":["mago","stregone"],"pag":282,"cons":0,"fonte":"mdg","kid":[["Colpire","Tiro per colpire in mischia: 1d8 fulmine (vantaggio se ha armatura di metallo). Non può fare reazioni."],["Cresce","2d8 al 5° livello, 3d8 all'11°, 4d8 al 17°."]],"desc":[]},{"id":"suggestione","nome":"Suggestione","liv":2,"scuola":"Ammaliamento","rituale":false,"tempo":"1 azione","gittata":"9 metri","comp":"V, M (la lingua di un serpente e un pezzo di favo o un goccio di olio dolce)","durata":"Concentrazione, massimo 8 ore","conc":true,"classi":["bardo","mago","stregone","warlock"],"pag":282,"cons":0,"fonte":"mdg","kid":[["Salvezza","Saggezza: una creatura fallendo segue un'indicazione ragionevole di 1-2 frasi per 8 ore (concentrazione)."]],"desc":[]},{"id":"taumaturgia","nome":"Taumaturgia","liv":0,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"9 metri","comp":"V","durata":"Massimo 1 minuto","conc":false,"classi":["chierico"],"pag":283,"cons":0,"fonte":"mdg","kid":[["Effetto","Piccoli prodigi per impressionare: voce che rimbomba, fiamme che tremano, tremori, porte che si aprono."]],"desc":[]},{"id":"tempesta-di-nevischio","nome":"Tempesta di Nevischio","liv":3,"scuola":"Evocazione","rituale":false,"tempo":"1 azione","gittata":"45 metri","comp":"V, S, M (un pizzico di polvere e qualche goccia d’acqua)","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["druido","mago","stregone"],"pag":284,"cons":0,"fonte":"mdg","kid":[["Effetto","Cilindro di 12 m: terreno ghiacciato (difficile), area oscurata, fuochi spenti."],["Salvezza","Destrezza: chi entra o inizia lì il turno cade a terra. Concentrazione."]],"desc":[]},{"id":"tocco-gelido","nome":"Tocco Gelido","liv":0,"scuola":"Necromanzia","rituale":false,"tempo":"1 azione","gittata":"36 metri","comp":"V, S","durata":"1 round","conc":false,"classi":["mago","stregone","warlock"],"pag":286,"cons":0,"fonte":"mdg","kid":[["Colpire","Tiro per colpire a distanza: 1d8 necrotici. Non può recuperare PF fino al tuo prossimo turno."],["Cresce","2d8 al 5° livello, 3d8 all'11°, 4d8 al 17°."]],"desc":[]},{"id":"tocco-vampirico","nome":"Tocco del Vampiro","liv":3,"scuola":"Necromanzia","rituale":false,"tempo":"1 azione","gittata":"Personale","comp":"V, S","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["mago","warlock"],"pag":285,"cons":0,"fonte":"mdg","kid":[["Colpire","Tiro per colpire in mischia → 3d6 necrotici; ti curi della metà. Ripetibile ogni turno (concentrazione)."],["Slot alto","+1d6 per livello sopra il 3°."]],"desc":[]},{"id":"trama-ipnotica","nome":"Trama Ipnotica","liv":3,"scuola":"Illusione","rituale":false,"tempo":"1 azione","gittata":"36 metri","comp":"S, M (un bastoncino luminoso di incenso o una fiala di cristallo piena di materiale fosforescente)","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["bardo","mago","stregone","warlock"],"pag":286,"cons":0,"fonte":"mdg","kid":[["Salvezza","Saggezza: chi vede la trama è affascinato, incapacitato e fermo. Concentrazione."],["Area","Cubo di 9 m."]],"desc":[]},{"id":"trova-cavalcatura","nome":"Trova Cavalcatura","liv":2,"scuola":"Evocazione","rituale":false,"tempo":"10 minuti","gittata":"9 metri","comp":"V, S","durata":"Istantanea","conc":false,"classi":["paladino"],"pag":287,"cons":0,"fonte":"mdg","kid":[["Effetto","Un destriero spirituale (cavallo, pony, cammello...) ti obbedisce come cavalcatura. Lancio di 10 minuti."]],"desc":[]},{"id":"trova-famiglio","nome":"Trova Famiglio","liv":1,"scuola":"Evocazione","rituale":true,"tempo":"1 ora","gittata":"3 metri","comp":"V, S, M (10 mo di carbone, incenso e erbe che devono essere consumate dal fuoco in un braciere d’ottone)","durata":"Istantanea","conc":false,"classi":["mago"],"pag":287,"cons":1,"fonte":"mdg","kid":[["Effetto","Ottieni un famiglio (spirito in forma di animale) che ti aiuta e porta incantesimi a contatto. Rituale."]],"desc":[]},{"id":"trucco-della-corda","nome":"Trucco della Corda","liv":2,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S, M (estratto di grano in polvere e un laccio di pergamena)","durata":"1 ora","conc":false,"classi":["mago"],"pag":287,"cons":0,"fonte":"mdg","kid":[["Effetto","Una corda sale in aria fino a 18 m e crea uno spazio extradimensionale dove nascondersi (8 persone)."]],"desc":[]},{"id":"unto","nome":"Unto","liv":1,"scuola":"Evocazione","rituale":false,"tempo":"1 azione","gittata":"18 metri","comp":"V, S, M (un pezzo di cotenna di maiale o burro)","durata":"1 minuto","conc":false,"classi":["mago"],"pag":288,"cons":0,"fonte":"mdg","kid":[["Salvezza","Destrezza: chi fallisce cade prostrato; il terreno diventa difficile."],["Area","Quadrato di 3 m."]],"desc":[]},{"id":"vedere-invisibilita","nome":"Vedere Invisibilità","liv":2,"scuola":"Divinazione","rituale":false,"tempo":"1 azione","gittata":"Personale","comp":"V, S, M (un pizzico di talco e una manciata di polvere d’argento)","durata":"1 ora","conc":false,"classi":["bardo","mago","stregone"],"pag":288,"cons":0,"fonte":"mdg","kid":[["Effetto","Per un'ora vedi le creature e gli oggetti invisibili, e puoi vedere nell'Etereo."]],"desc":[]},{"id":"velocita","nome":"Velocità","liv":3,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"9 metri","comp":"V, S, M (una grattata di radice di liquirizia)","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["mago","stregone"],"pag":288,"cons":0,"fonte":"mdg","kid":[["Effetto","Una creatura ha velocità doppia, +2 alla CA, vantaggio ai TS su Destrezza e un'azione in più per turno. Concentrazione, 1 minuto."]],"desc":[]},{"id":"vincolo-di-interdizione","nome":"Vincolo di Interdizione","liv":2,"scuola":"Abiurazione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S, M (una coppia di anelli di platino del valore di 50 mo l’uno, che tu e il bersaglio dovete indossare per la durata)","durata":"1 ora","conc":false,"classi":["chierico"],"pag":289,"cons":0,"fonte":"mdg","kid":[["Effetto","Una creatura a contatto ha +1 CA e ai tiri salvezza, resistenza a tutti i danni, ma tu subisci i suoi danni (un'ora)."]],"desc":[]},{"id":"vita-falsata","nome":"Vita Falsata","liv":1,"scuola":"Necromanzia","rituale":false,"tempo":"1 azione","gittata":"Personale","comp":"V, S, M (un piccolo ammontare di alcool o spirito distillato)","durata":"1 ora","conc":false,"classi":["mago","stregone"],"pag":289,"cons":0,"fonte":"mdg","kid":[["Effetto","Ottieni 1d4 + 4 PF temporanei per un'ora."],["Slot alto","+5 PF temporanei per livello sopra il 1°."]],"desc":[]},{"id":"volare","nome":"Volare","liv":3,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S, M (una piuma dell’ala di qualsiasi volatile)","durata":"Concentrazione, massimo 10 minuti","conc":true,"classi":["mago","stregone","warlock"],"pag":289,"cons":0,"fonte":"mdg","kid":[["Effetto","Una creatura ottiene volo 18 m. Concentrazione, 10 minuti."],["Slot alto","+1 creatura per livello sopra il 3°."]],"desc":[]},{"id":"zona-di-verita","nome":"Zona di Verità","liv":2,"scuola":"Ammaliamento","rituale":false,"tempo":"1 azione","gittata":"18 metri","comp":"V, S","durata":"10 minuti","conc":false,"classi":["bardo","chierico","paladino"],"pag":289,"cons":0,"fonte":"mdg","kid":[["Salvezza","Carisma: chi fallisce non può mentire nell'area ma può restare in silenzio (10 minuti)."],["Area","Sfera di 4,5 m."]],"desc":[]},{"id":"amicizia","nome":"Amicizia","liv":0,"scuola":"Ammaliamento","rituale":false,"tempo":"1 azione","gittata":"Personale","comp":"S, M (un po' di trucco da applicare al viso)","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["bardo","mago","stregone","warlock"],"pag":213,"cons":0,"fonte":"mdg","kid":[["Effetto","Vantaggio alle prove di Carisma verso una creatura non ostile. Quando finisce, capisce di essere stata incantata."]],"desc":[]},{"id":"interdizione-alle-lame","nome":"Interdizione alle Lame","liv":0,"scuola":"Abiurazione","rituale":false,"tempo":"1 azione","gittata":"Personale","comp":"V, S","durata":"1 round","conc":false,"classi":["bardo","mago","stregone","warlock"],"pag":245,"cons":0,"fonte":"mdg","kid":[["Effetto","Fino alla fine del tuo prossimo turno hai resistenza ai danni contundenti, perforanti e taglienti delle armi."]],"desc":[]},{"id":"frusta-di-spine","nome":"Frusta di Spine","liv":0,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"9 metri","comp":"V, S, M (il gambo di una pianta spinosa)","durata":"Istantanea","conc":false,"classi":["druido"],"pag":238,"cons":0,"fonte":"mdg","kid":[["Colpire","Tiro per colpire in mischia (9 m): 1d6 perforanti e il bersaglio è tirato di 3 m verso di te."],["Cresce","2d6 al 5° livello, 3d6 all'11°, 4d6 al 17°."]],"desc":[]},{"id":"allucinazione-di-forza","nome":"Allucinazione di Forza","liv":2,"scuola":"Illusione","rituale":false,"tempo":"1 azione","gittata":"18 metri","comp":"V, S, M (un po' di lana)","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["bardo","mago","stregone"],"pag":212,"cons":0,"fonte":"mdg","kid":[["Salvezza","Intelligenza: il bersaglio vede un'illusione solo sua; se è pericolosa subisce 1d6 psichici per turno (concentrazione)."]],"desc":[]},{"id":"arma-elementale","nome":"Arma Elementale","liv":3,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"Contatto","comp":"V, S","durata":"Concentrazione, massimo 1 ora","conc":true,"classi":["paladino","ranger"],"pag":215,"cons":0,"fonte":"mdg","kid":[["Effetto","Un'arma diventa magica: +1 per colpire e +1d4 danni extra (acido, freddo, fuoco, fulmine o tuono). Concentrazione."],["Slot alto","Slot 5°-6°: +2 e 2d4; slot 7°+: +3 e 3d4."]],"desc":[]},{"id":"armatura-di-agathys","nome":"Armatura di Agathys","liv":1,"scuola":"Abiurazione","rituale":false,"tempo":"1 azione","gittata":"Personale","comp":"V, S, M (una coppa d'acqua)","durata":"1 ora","conc":false,"classi":["warlock"],"pag":215,"cons":0,"fonte":"mdg","kid":[["Effetto","5 PF temporanei; chi ti colpisce in mischia subisce 5 freddo."],["Slot alto","+5 PF e +5 freddo per livello sopra il 1°."]],"desc":[]},{"id":"aura-di-vitalita","nome":"Aura di Vitalità","liv":3,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"Personale (raggio 9 metri)","comp":"V","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["chierico","paladino"],"pag":216,"cons":0,"fonte":"mdg","kid":[["Cura","2d6 punti ferita a una creatura nell'aura (raggio 9 m), ogni turno con azione bonus. Concentrazione, 1 minuto."]],"desc":[]},{"id":"braccia-di-hadar","nome":"Braccia di Hadar","liv":1,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"Personale (raggio 3 metri)","comp":"V, S","durata":"Istantanea","conc":false,"classi":["warlock"],"pag":218,"cons":0,"fonte":"mdg","kid":[["Salvezza","Forza: le creature entro 3 m subiscono 2d6 necrotici (metà se supera) e non possono fare reazioni."],["Slot alto","+1d6 per livello sopra il 1°."]],"desc":[]},{"id":"colpo-intrappolante","nome":"Colpo Intrappolante","liv":1,"scuola":"Invocazione","rituale":false,"tempo":"1 azione bonus","gittata":"Personale","comp":"V","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["ranger"],"pag":222,"cons":0,"fonte":"mdg","kid":[["Salvezza","Forza: il prossimo colpo con arma imprigiona il bersaglio in rampicanti (trattenuto, 1d6 perforanti a turno)."],["Slot alto","+1d6 per livello sopra il 1°."]],"desc":[]},{"id":"cordone-di-frecce","nome":"Cordone di Frecce","liv":2,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione","gittata":"1,5 metri","comp":"V, S, M (quattro o più frecce o dardi)","durata":"8 ore","conc":false,"classi":["ranger"],"pag":226,"cons":0,"fonte":"mdg","kid":[["Salvezza","4 munizioni piantate a terra: chi entra nell'area fa Destrezza o subisce 1d6 perforanti. Dura 8 ore."]],"desc":[]},{"id":"corona-di-follia","nome":"Corona di Follia","liv":2,"scuola":"Ammaliamento","rituale":false,"tempo":"1 azione","gittata":"36 metri","comp":"V, S","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["bardo","mago","stregone","warlock"],"pag":226,"cons":0,"fonte":"mdg","kid":[["Salvezza","Saggezza: un umanoide fallendo è affascinato e attacca la creatura che scegli tu. Mantieni con un'azione ogni turno (concentrazione)."]],"desc":[]},{"id":"dardo-stregato","nome":"Dardo Stregato","liv":1,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"9 metri","comp":"V, S, M (un ramoscello di un albero colpito da un fulmine)","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["mago","stregone","warlock"],"pag":228,"cons":0,"fonte":"mdg","kid":[["Colpire","Tiro per colpire a distanza: 1d12 fulmine; ogni turno con un'azione infliggi altri 1d12 (concentrazione)."],["Slot alto","+1d12 per livello sopra il 1°."]],"desc":[]},{"id":"duello-obbligato","nome":"Duello Obbligato","liv":1,"scuola":"Ammaliamento","rituale":false,"tempo":"1 azione bonus","gittata":"9 metri","comp":"V","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["paladino"],"pag":231,"cons":0,"fonte":"mdg","kid":[["Salvezza","Saggezza: il bersaglio fallendo ha svantaggio contro altri e non può allontanarsi facilmente da te (concentrazione)."]],"desc":[]},{"id":"fame-di-hadar","nome":"Fame di Hadar","liv":3,"scuola":"Evocazione","rituale":false,"tempo":"1 azione","gittata":"45 metri","comp":"V, S, M (un tentacolo di piovra in salamoia)","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["warlock"],"pag":234,"cons":0,"fonte":"mdg","kid":[["Danni","Sfera di oscurità di 6 m: 2d6 freddo a chi inizia il turno dentro."],["Salvezza","Destrezza a fine turno: se fallisce 2d6 acido."]],"desc":[]},{"id":"freccia-del-fulmine","nome":"Freccia Folgorante","liv":3,"scuola":"Trasmutazione","rituale":false,"tempo":"1 azione bonus","gittata":"Personale","comp":"V, S","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["ranger"],"pag":237,"cons":0,"fonte":"mdg","kid":[["Colpire","Il prossimo attacco a distanza con arma: 4d8 danni da fulmine (metà se manca)."],["Salvezza","Destrezza (entro 3 m): 2d8 fulmine (metà se supera)."],["Slot alto","+1d8 per livello sopra il 3°."]],"desc":[]},{"id":"globo-cromatico","nome":"Globo Cromatico","liv":1,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"27 metri","comp":"V, S, M (un diamante da almeno 50 mo)","durata":"Istantanea","conc":false,"classi":["mago","stregone"],"pag":239,"cons":0,"fonte":"mdg","kid":[["Colpire","Tiro per colpire a distanza: 3d8 (acido, freddo, fuoco, fulmine, tuono o veleno, a tua scelta)."],["Slot alto","+1d8 per livello sopra il 1°."]],"desc":[]},{"id":"gragnola-di-spine","nome":"Raffica di Spine","liv":1,"scuola":"Evocazione","rituale":false,"tempo":"1 azione bonus","gittata":"Personale","comp":"V","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["ranger"],"pag":266,"cons":0,"fonte":"mdg","kid":[["Salvezza","Il prossimo attacco a distanza con arma che colpisce fa esplodere spine: Destrezza per chi è entro 1,5 m, 1d10 perforanti (metà se supera)."],["Slot alto","+1d10 per livello sopra il 1°."]],"desc":[]},{"id":"manto-del-crociato","nome":"Manto del Crociato","liv":3,"scuola":"Invocazione","rituale":false,"tempo":"1 azione","gittata":"Personale (raggio 9 metri)","comp":"V","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["paladino"],"pag":250,"cons":0,"fonte":"mdg","kid":[["Effetto","Un'aura di 9 m: tu e gli alleati dentro fate +1d4 danni radiosi con ogni colpo di arma. Concentrazione, 1 minuto."]],"desc":[]},{"id":"morte-apparente","nome":"Morte Apparente","liv":3,"scuola":"Necromanzia","rituale":true,"tempo":"1 azione","gittata":"Contatto","comp":"V, S, M (un pizzico di terra di cimitero)","durata":"1 ora","conc":false,"classi":["bardo","chierico","druido","mago"],"pag":252,"cons":0,"fonte":"mdg","kid":[["Effetto","Una creatura consenziente sembra morta: resistenza a tutti i danni (tranne psichici), immune ad avvelenato e malattie. 1 ora."]],"desc":[]},{"id":"nube-di-pugnali","nome":"Nube di Pugnali","liv":2,"scuola":"Evocazione","rituale":false,"tempo":"1 azione","gittata":"18 metri","comp":"V, S, M (una scheggia di vetro)","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["bardo","mago","stregone","warlock"],"pag":256,"cons":0,"fonte":"mdg","kid":[["Salvezza","Chi entra nel cubo o vi inizia il turno subisce 4d4 taglienti (concentrazione)."],["Area","Cubo di 1,5 m."],["Slot alto","+2d4 per livello sopra il 2°."]],"desc":[]},{"id":"sussurri-dissonanti","nome":"Sussurri Dissonanti","liv":1,"scuola":"Ammaliamento","rituale":false,"tempo":"1 azione","gittata":"18 metri","comp":"V","durata":"Istantanea","conc":false,"classi":["bardo"],"pag":282,"cons":0,"fonte":"mdg","kid":[["Salvezza","Saggezza: 3d6 psichici e il bersaglio fugge usando la reazione (metà danni se supera)."],["Slot alto","+1d6 per livello sopra il 1°."]],"desc":[]},{"id":"sortilegio","nome":"Sortilegio","liv":1,"scuola":"Ammaliamento","rituale":false,"tempo":"1 azione bonus","gittata":"27 metri","comp":"V, S, M (l'occhio di un tritone)","durata":"Concentrazione, massimo 1 ora","conc":true,"classi":["warlock"],"pag":279,"cons":0,"fonte":"mdg","kid":[["Effetto","Azione bonus: il bersaglio subisce +1d6 necrotici dai tuoi attacchi e ha svantaggio alle prove di una caratteristica (concentrazione)."]],"desc":[]},{"id":"punizione-incandescente","nome":"Punizione Incandescente","liv":1,"scuola":"Invocazione","rituale":false,"tempo":"1 azione bonus","gittata":"Personale","comp":"V","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["paladino"],"pag":266,"cons":0,"fonte":"mdg","kid":[["Effetto","Il prossimo colpo con arma fa +1d6 fuoco e il bersaglio brucia (1d6 a turno, Costituzione per spegnere)."],["Slot alto","+1d6 per livello sopra il 1°."]],"desc":[]},{"id":"punizione-iraconda","nome":"Punizione Collerica","liv":1,"scuola":"Invocazione","rituale":false,"tempo":"1 azione bonus","gittata":"Personale","comp":"V","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["paladino"],"pag":265,"cons":0,"fonte":"mdg","kid":[["Effetto","Il prossimo colpo con arma fa +1d6 psichici."],["Salvezza","Saggezza: se fallisce è spaventato (concentrazione)."]],"desc":[]},{"id":"punizione-tonante","nome":"Punizione Tonante","liv":1,"scuola":"Invocazione","rituale":false,"tempo":"1 azione bonus","gittata":"Personale","comp":"V","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["paladino"],"pag":266,"cons":0,"fonte":"mdg","kid":[["Effetto","Il prossimo colpo con arma fa +2d6 tuono."],["Salvezza","Forza: se fallisce è spinto di 3 m e cade prostrato."]],"desc":[]},{"id":"punizione-accecante","nome":"Punizione Accecante","liv":3,"scuola":"Invocazione","rituale":false,"tempo":"1 azione bonus","gittata":"Personale","comp":"V","durata":"Concentrazione, massimo 1 minuto","conc":true,"classi":["paladino"],"pag":265,"cons":0,"fonte":"mdg","kid":[["Colpire","Il prossimo colpo in mischia: +3d8 danni radiosi."],["Salvezza","Costituzione: se fallisce è accecato (ripete a fine turno)."]],"desc":[]},{"id":"raffica-evocata","nome":"Evoca Raffica","liv":3,"scuola":"Evocazione","rituale":false,"tempo":"1 azione","gittata":"Personale (cono di 18 metri)","comp":"V, S, M (una munizione o un'arma da lancio)","durata":"Istantanea","conc":false,"classi":["ranger"],"pag":234,"cons":0,"fonte":"mdg","kid":[["Salvezza","Destrezza: 3d8 danni del tipo dell'arma lanciata (metà se supera)."],["Area","Cono di 18 m."]],"desc":[]},{"id":"raggio-di-infermita","nome":"Raggio di Infermità","liv":1,"scuola":"Necromanzia","rituale":false,"tempo":"1 azione","gittata":"18 metri","comp":"V, S","durata":"Istantanea","conc":false,"classi":["mago","stregone"],"pag":266,"cons":0,"fonte":"mdg","kid":[["Colpire","Tiro per colpire a distanza: 2d8 veleno."],["Salvezza","Costituzione: se fallisce è avvelenato fino alla fine del tuo prossimo turno."],["Slot alto","+1d8 per livello sopra il 1°."]],"desc":[]},{"id":"percezione-delle-bestie","nome":"Percezione delle Bestie","liv":2,"scuola":"Divinazione","rituale":true,"tempo":"1 azione","gittata":"Contatto","comp":"S","durata":"Concentrazione, massimo 1 ora","conc":true,"classi":["druido","ranger"],"pag":261,"cons":0,"fonte":"mdg","kid":[["Effetto","Tocchi una bestia consenziente."]],"desc":[]}];D.INC_PER_ID={};D.INCANTESIMI.forEach(function(s){s.testo="";D.INC_PER_ID[s.id]=s});D.incantesimo=function(id){return D.INC_PER_ID[id]};D.fonteEtichetta=function(s,corta){return corta?"MdG":"Manuale del Giocatore"};D.caricaIncantesimi=function(){};})(window);
/* CONSIGLI SUGLI INCANTESIMI: per ogni classe una nota e le liste in ordine di priorità.
   "Scegli per me" prende i primi che rispettano classe e livello massimo disponibile. */
(function (G) {
  const D = (G.DND = G.DND || {});
  const L = (s) => s.trim().split(/\s+/);
  D.CONSIGLI_INC = {
    bardo: {
      nota: 'Il Bardo conosce pochi incantesimi, quindi scegline di versatili: uno o due di cura (Parola Guaritrice), uno di controllo (Sonno, Charme su Persone) e qualcosa per parlare e ingannare. Beffa Crudele è il trucchetto da bardo per eccellenza.',
      truc: L('beffa-crudele mano-magica illusione-minore luci-danzanti prestidigitazione messaggio'),
      liv: L(`parola-guaritrice sonno charme-su-persone onda-tonante cura-ferite camuffare-se-stesso anatema eroismo caduta-morbida immagine-silenziosa
        blocca-persone invisibilita suggestione frantumare ristorare-inferiore individuazione-dei-pensieri calmare-emozioni
        dissolvi-magie trama-ipnotica immagine-maggiore paura lingue scagliare-maledizione
        porta-dimensionale invisibilita-superiore metamorfosi confusione liberta-di-movimento
        cura-ferite-di-massa blocca-mostri dominare-persone modificare-memoria`),
    },
    chierico: {
      nota: 'Il Chierico prepara gli incantesimi ogni giorno dalla lista completa. Parti con cura (Parola Guaritrice, Cura Ferite), protezione (Benedizione, Scudo della Fede) e un attacco (Dardo Tracciante). Fiamma Sacra è il trucchetto offensivo più usato.',
      truc: L('fiamma-sacra guida luce salvare-i-morenti taumaturgia resistenza riparare'),
      liv: L(`benedizione parola-guaritrice cura-ferite scudo-della-fede dardo-tracciante santuario comando anatema infliggi-ferite
        arma-spirituale ristorare-inferiore preghiera-di-guarigione aiuto blocca-persone silenzio
        guardiani-spirituali rinascita dissolvi-magie parola-guaritrice-di-massa faro-di-speranza creare-cibo-e-acqua
        interdizione-alla-morte guardiano-della-fede esilio
        cura-ferite-di-massa rianimare-morti colpo-infuocato ristorare-superiore`),
    },
    druido: {
      nota: 'Il Druido prepara gli incantesimi dalla lista completa. Per cominciare: cura (Parola Guaritrice), controllo (Intralciare, Nube di Nebbia) e un po\' di danno. Artificio Druidico e Produrre Fiamma sono i trucchetti classici.',
      truc: L('produrre-fiamma artificio-druidico randello-incantato guida resistenza'),
      liv: L(`parola-guaritrice cura-ferite intralciare onda-tonante nube-di-nebbia bacche-benefiche amicizia-con-gli-animali luminescenza passo-veloce charme-su-persone
        pelle-di-corteccia bagliore-lunare crescita-di-spuntoni blocca-persone ristorare-inferiore lama-infuocata sfera-infuocata passare-senza-tracce
        evoca-animali invocare-il-fulmine muro-di-vento tempesta-di-nevischio dissolvi-magie luce-diurna
        pelle-di-pietra metamorfosi dominare-bestie muro-di-fuoco evoca-creature-boschive liberta-di-movimento
        cura-ferite-di-massa ristorare-superiore evoca-elementale`),
    },
    mago: {
      nota: 'Il libro del Mago parte con 6 incantesimi e ne guadagna 2 a ogni livello: sceglili con cura. Scudo e Dardo Incantato sono quasi indispensabili; Sonno è fortissimo ai primi livelli. Tra i trucchetti punta su Dardo di Fuoco e Mano Magica.',
      truc: L('dardo-di-fuoco mano-magica illusione-minore raggio-di-gelo luce messaggio riparare prestidigitazione'),
      liv: L(`dardo-incantato scudo sonno armatura-magica mani-brucianti identificare individuazione-del-magico trova-famiglio charme-su-persone camuffare-se-stesso onda-tonante disco-fluttuante nube-di-nebbia
        immagine-speculare invisibilita passo-velato raggio-rovente ragnatela blocca-persone oscurita frantumare
        palla-di-fuoco fulmine controincantesimo dissolvi-magie volare velocita intermittenza
        porta-dimensionale muro-di-fuoco invisibilita-superiore metamorfosi tempesta-di-ghiaccio
        cono-di-freddo telecinesi muro-di-forza nube-mortale`),
    },
    paladino: {
      nota: 'Il Paladino prepara incantesimi dalla lista, ma ne usa pochi: Favore Divino e Punizione Marchiante rafforzano gli attacchi, Cura Ferite e Benedizione sostengono il gruppo.',
      truc: [],
      liv: L(`benedizione cura-ferite favore-divino scudo-della-fede eroismo comando individuazione-del-bene-e-del-male protezione-dal-bene-e-dal-male
        punizione-marchiante aiuto ristorare-inferiore trova-cavalcatura arma-magica
        luce-diurna rinascita dissolvi-magie
        interdizione-alla-morte esilio`),
    },
    ranger: {
      nota: 'Il Ranger conosce pochi incantesimi: Marchio del Cacciatore è il suo incantesimo simbolo e va quasi sempre scelto per primo. Poi esplorazione e cura.',
      truc: [],
      liv: L(`marchio-del-cacciatore cura-ferite bacche-benefiche nube-di-nebbia passo-veloce saltare allarme parlare-con-gli-animali individuazione-del-magico
        passare-senza-tracce pelle-di-corteccia scurovisione localizza-oggetto silenzio crescita-di-spuntoni scopri-trappole
        evoca-animali crescita-vegetale muro-di-vento camminare-sullacqua luce-diurna parlare-con-le-piante
        pelle-di-pietra liberta-di-movimento localizza-creatura`),
    },
    stregone: {
      nota: 'Lo Stregone conosce pochi incantesimi, quindi niente doppioni: due trucchetti offensivi, uno di utilità e uno per parlare. Dardo Incantato e Scudo sono ottimi al 1° livello; Armatura Magica ti dà una buona CA.',
      truc: L('dardo-di-fuoco raggio-di-gelo stretta-folgorante prestidigitazione illusione-minore colpo-accurato spruzzo-velenoso mano-magica luce messaggio'),
      liv: L(`dardo-incantato scudo armatura-magica sonno mani-brucianti charme-su-persone camuffare-se-stesso onda-tonante ritirata-rapida
        immagine-speculare invisibilita passo-velato raggio-rovente blocca-persone sfocatura
        palla-di-fuoco fulmine controincantesimo volare velocita intermittenza
        porta-dimensionale invisibilita-superiore metamorfosi muro-di-fuoco
        cono-di-freddo telecinesi animare-oggetti blocca-mostri`),
    },
    warlock: {
      nota: 'Il Warlock ha pochi slot ma sempre al livello massimo, quindi conta la qualità. Deflagrazione Occulta è il suo trucchetto d\'attacco insuperabile; con gli slot punta su controllo e difesa.',
      truc: L('deflagrazione-occulta illusione-minore mano-magica tocco-gelido prestidigitazione spruzzo-velenoso colpo-accurato'),
      liv: L(`intimorire-infernale charme-su-persone ritirata-rapida protezione-dal-bene-e-dal-male comprensione-dei-linguaggi servitore-inosservato scritto-illusorio
        blocca-persone invisibilita oscurita passo-velato immagine-speculare movimenti-del-ragno raggio-di-affaticamento
        dissolvi-magie paura volare trama-ipnotica forma-gassosa tocco-vampirico controincantesimo rimuovi-maledizione
        porta-dimensionale inaridire esilio
        scrutare sogno blocca-mostri`),
    },
    terzo: {
      nota: 'Cavaliere Mistico e Mistificatore Arcano usano la lista del Mago e conoscono pochi incantesimi. Il Cavaliere sceglie soprattutto Abiurazione e Invocazione (due incantesimi liberi da qualsiasi scuola); il Mistificatore deve avere Mano Magica come trucchetto.',
      truc: L('mano-magica dardo-di-fuoco stretta-folgorante raggio-di-gelo illusione-minore prestidigitazione'),
      liv: L(`scudo armatura-magica dardo-incantato sonno charme-su-persone camuffare-se-stesso ritirata-rapida onda-tonante
        passo-velato immagine-speculare invisibilita sfocatura raggio-rovente
        controincantesimo velocita intermittenza dissolvi-magie
        porta-dimensionale invisibilita-superiore`),
    },
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);

/* Consigli aggiuntivi dagli altri manuali: usati da "Scegli per me" solo se il manuale è spuntato. */
(function (G) {
  const D = (G.DND = G.DND || {});
  const mago = { truc: ['scheggia-della-mente', 'lama-tonante', 'rombo-di-tuono'], liv: ['assorbire-elementi', 'miscela-caustica-di-tasha', 'coltello-di-ghiaccio', 'vampa-di-aganazzar', 'scudiscio-mentale-di-tasha', 'aculeo-mentale', 'sonnellino', 'fortezza-della-mente', 'minuscole-meteore-di-melf', 'evoca-aberrazione', 'sfera-acquea', 'scossa-sinaptica', 'prigione-mentale'] };
  D.CONSIGLI_EXTRA = {
    bardo: { truc: ['rombo-di-tuono'], liv: ['sonnellino', 'vento-di-interdizione', 'fortezza-della-mente', 'nemici-in-abbondanza', 'abilita-potenziata', 'scossa-sinaptica'] },
    mago, terzo: mago,
    stregone: { truc: ['lama-verdefiamma', 'scheggia-della-mente', 'morsa-del-gelo'], liv: ['assorbire-elementi', 'coltello-di-ghiaccio', 'catapulta', 'vampa-di-aganazzar', 'scudiscio-mentale-di-tasha', 'soffio-del-drago', 'fortezza-della-mente', 'sonnellino', 'sfera-acquea', 'scossa-sinaptica'] },
    warlock: { truc: ['lama-tonante', 'scheggia-della-mente', 'pietra-magica'], liv: ['incuti-paura', 'lama-dombra', 'aculeo-mentale', 'fortezza-della-mente', 'evoca-folletto-spirito-fatato', 'evoca-non-morto', 'sudario-spirituale', 'ombra-di-moil', 'flusso-di-energia-negativa'] },
    druido: { truc: ['pietra-magica', 'morsa-del-gelo', 'ferocia-primordiale'], liv: ['assorbire-elementi', 'legame-con-le-bestie', 'spirito-guaritore', 'evoca-bestia', 'evoca-folletto-spirito-fatato', 'onda-di-marea', 'eruzione-terrestre', 'guardiano-della-natura', 'evoca-elementale-spirito-elementale', 'collera-della-natura'] },
    chierico: { truc: ['parola-radiosa'], liv: ['cerimonia', 'trasferimento-di-vita', 'sudario-spirituale', 'arma-sacra', 'evoca-celestiale-spirito-celestiale'] },
    paladino: { truc: [], liv: ['cerimonia', 'sudario-spirituale', 'arma-sacra', 'evoca-celestiale-spirito-celestiale'] },
    ranger: { truc: [], liv: ['legame-con-le-bestie', 'trabocchetto', 'spirito-guaritore', 'evoca-bestia', 'frecce-infuocate', 'evoca-folletto-spirito-fatato', 'guardiano-della-natura', 'collera-della-natura'] },
  };
  // unisce i consigli base (Manuale del Giocatore) con quelli degli altri manuali spuntati, alternandoli
  D.consigliUniti = function (chiave, ch, man) {
    const b = D.CONSIGLI_INC[chiave] || { nota: '', truc: [], liv: [] }; const e = D.CONSIGLI_EXTRA[chiave];
    if (!e) return b;
    const ok = (id) => { const s = D.incantesimo(id); return s && (s.fonte || 'mdg') !== 'mdg' && man[s.fonte]; };
    const mix = (a, x) => { x = x.filter(ok); const out = []; for (let i = 0; i < Math.max(a.length, x.length); i++) { if (i < a.length) out.push(a[i]); if (i < x.length) out.push(x[i]); } return out; };
    return Object.assign({}, b, { truc: mix(b.truc, e.truc), liv: mix(b.liv, e.liv) });
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);

/* Descrizioni sintetiche (parole nostre) di razze, classi e sottoclassi: "cosa diventa il personaggio" */
(function (G) {
  const D = (G.DND = G.DND || {});
  D.DESC = {
    razza: {
      umano: 'Il più versatile: nessun punto debole e un piccolo bonus a tutte le caratteristiche. Ottimo per chi vuole poter fare qualsiasi cosa e costruire il personaggio come preferisce.',
      elfo: 'Agile, elegante e longevo, con sensi acutissimi e una naturale grazia. Non dorme ma medita, e resiste agli incantesimi che affascinano. Perfetto per arcieri, ladri e maghi.',
      nano: 'Basso ma robusto come la roccia: resiste ai veleni, vede al buio e si muove sicuro anche con armature pesanti. Il compagno ideale per chi vuole stare in prima linea e non mollare mai.',
      halfling: 'Piccolo, fortunato e coraggioso: quando il dado dice 1 può ritirarlo e la paura quasi non lo tocca. Ottimo per ladri furtivi, e per chi ama cavarsela con astuzia e simpatia.',
      dragonide: 'Un guerriero con sangue di drago: soffia un’arma del suo elemento e resiste a quel tipo di danno. Grosso, forte e carismatico, è un eroe nato per la prima linea.',
      gnomo: 'Piccolo, curioso e pieno di idee, è difficile da ingannare con la magia: ha vantaggio ai tiri salvezza su Intelligenza, Saggezza e Carisma contro la magia. Adatto a maghi, inventori e ingegnosi di ogni tipo.',
      mezzelfo: 'Metà umano e metà elfo: carismatico, adattabile e bravo con le persone. Prende un po’ di tutto, ed è perfetto per bardi, stregoni, warlock e chiunque ami parlare e convincere.',
      mezzorco: 'Forza bruta e testa dura: quando arriva a 0 PF può restare in piedi una volta, e i colpi critici fanno più male. Ideale per barbari e guerrieri che amano menare le mani.',
      tiefling: 'Dal sangue infernale, con corna, coda e un fascino un po’ inquietante: resiste al fuoco e conosce piccoli incantesimi infernali. Ottimo per chi ama la magia, il mistero e i personaggi “diversi”.',
    },
    sub: {
      'elfo/alto': 'Elfo studioso e magico: impara un trucchetto da mago e ha un bonus all’Intelligenza. Perfetto per i maghi.',
      'elfo/boschi': 'Elfo della foresta, veloce e silenzioso: si muove più in fretta e si nasconde bene tra la natura. Perfetto per ranger, druidi e ladri.',
      'elfo/drow': 'Elfo oscuro che vive sottoterra: vede al buio più lontano e ha magie innate, ma soffre la luce del sole. Per chi ama personaggi misteriosi e carismatici.',
      'nano/colline': 'Nano saggio e resistente: più punti ferita e Saggezza in più. Ottimo chierico o guerriero tenace.',
      'nano/montagne': 'Nano forte e corazzato: più Forza e competenza con le armature medie. Ottimo per guerrieri e paladini.',
      'halfling/piedelesto': 'Halfling furtivo e simpatico: si nasconde anche dietro creature più grandi. Perfetto per ladri e personaggi d’astuzia.',
      'halfling/tozzo': 'Halfling robusto: resiste ai veleni e ha un bonus alla Costituzione. Pochi lo fermano, anche se piccolo.',
      'gnomo/rocce': 'Gnomo inventore: sa costruire piccoli congegni e conosce bene la storia degli oggetti. Per maghi e per chi ama gli ingranaggi.',
      'gnomo/foreste': 'Gnomo magico della foresta: conosce Illusione Minore e parla con le piccole bestie. Per maghi, druidi e ranger.',
    },
    classe: {
      barbaro: 'Un guerriero che si scatena in una furia selvaggia: resiste ai colpi, fa molto male e ha tantissimi punti ferita. Semplice da giocare: ci si butta in mezzo e si colpisce forte. Ottimo per iniziare.',
      bardo: 'Un artista magico che ispira gli alleati con canto, musica e parole. Sa un po’ di tutto: lancia incantesimi, cura, confonde i nemici ed è il re delle chiacchiere. Versatile ma richiede un po’ di fantasia.',
      chierico: 'Un servitore di una divinità che cura gli amici e scaccia i nemici col potere sacro. Armato e corazzato, è insieme guaritore e combattente. Utilissimo in ogni gruppo.',
      druido: 'Un custode della natura: lancia incantesimi, parla con gli animali e si trasforma in bestie con la Forma Selvatica. Potente e spettacolare, ma più complesso da gestire.',
      guerriero: 'Il combattente per eccellenza: bravo con ogni arma e armatura, con più attacchi e tanta resistenza. Il più facile da imparare, ideale per chi comincia a giocare.',
      ladro: 'Un maestro di furtività e astuzia: colpisce di sorpresa con l’Attacco Furtivo, scassina e nasconde. Fragile in battaglia ma decisivo se gioca d’astuzia.',
      mago: 'Uno studioso di magia con il più vasto libro di incantesimi del gioco: fa danni enormi e risolve problemi con la mente. Fragile all’inizio, potentissimo con il tempo.',
      monaco: 'Un artista marziale rapido come il vento: colpisce a mani nude con raffiche di pugni e usa l’energia ki per imprese incredibili. Agile e veloce, difficile da colpire.',
      paladino: 'Un cavaliere sacro legato a un giuramento: corazzato, con la Punizione Divina che fa danni enormi, e capace di curare e proteggere. Eroe da prima linea con un cuore nobile.',
      ranger: 'Un esploratore e cacciatore: ottimo con l’arco, conosce i luoghi selvaggi e la sua preda non scappa. Agile, adatto a chi ama le avventure all’aperto, con un po’ di magia della natura.',
      stregone: 'Un mago “di nascita”: la magia gli scorre nel sangue e la plasma con la Metamagia. Conosce pochi incantesimi ma li usa in modo creativo. Carismatico e potente, ma poco robusto.',
      warlock: 'Ha stretto un patto con un essere potente che gli dona poteri: pochi incantesimi, ma sempre al massimo livello e che si recuperano in fretta. Misterioso, con attacchi a distanza sempre pronti.',
    },
    sottoclasse: {
      'barbaro/berserker': 'Furia pura: attacchi in più mentre sei infuriato. Fa tantissimi danni, ma ti stanca.',
      'barbaro/totemico': 'Furia collegata a uno spirito animale (orso, aquila, lupo): più resistenza e doti speciali.',
      'bardo/sapienza': 'Bardo studioso: impara incantesimi extra da qualunque lista e disturba i nemici con le parole.',
      'bardo/valore': 'Bardo guerriero: usa armature medie e armi da guerra, ispira i compagni in battaglia.',
      'chierico/conoscenza': 'Chierico del sapere: impara lingue e abilità, legge nelle menti e sa tantissime cose.',
      'chierico/vita': 'Il guaritore per eccellenza: le sue cure sono più potenti e ha armatura pesante.',
      'chierico/luce': 'Chierico del fuoco e della luce: scaccia le tenebre e scatena fiamme e radiosità.',
      'chierico/natura': 'Chierico legato alla natura: parla con animali e piante e ha un’armatura robusta.',
      'chierico/tempesta': 'Chierico di tuono e fulmini: colpisce forte in mischia e punisce chi lo attacca.',
      'chierico/inganno': 'Chierico trickster: inganna, si sdoppia e usa magie di furtività e travestimento.',
      'chierico/guerra': 'Chierico guerriero: ottimo in battaglia, con attacchi extra e benedizioni di guerra.',
      'druido/terra': 'Druido legato al territorio: ottiene incantesimi extra del luogo scelto e magie da campo.',
      'druido/luna': 'Druido bestia: si trasforma in animali molto più forti e combatte in prima linea.',
      'guerriero/campione': 'Il guerriero semplice e forte: colpi critici più frequenti e tanta resistenza. Facile da giocare.',
      'guerriero/maestro': 'Guerriero tattico: usa manovre di battaglia per colpire, disarmare, spaventare e proteggere.',
      'guerriero/cavaliere': 'Guerriero con un po’ di magia arcana: lancia incantesimi da mago e lega a sé un’arma.',
      'ladro/ladro': 'Ladro classico: veloce, ottimo per scassinare, scalare e rubare. Il più “da ladro” di tutti.',
      'ladro/assassino': 'Ladro killer: colpisce di sorpresa con danni enormi e conosce veleni e travestimenti.',
      'ladro/mistificatore': 'Ladro magico: lancia incantesimi da mago, ha una mano magica e inganna in modi creativi.',
      'mago/abiurazione': 'Mago protettore: crea scudi magici che assorbono i danni e neutralizza magie nemiche.',
      'mago/ammaliamento': 'Mago incantatore di menti: affascina i nemici e li induce a fare ciò che vuole.',
      'mago/divinazione': 'Mago veggente: prevede il futuro e può sostituire due tiri di dado della giornata con risultati già noti.',
      'mago/evocazione': 'Mago evocatore: crea mostri e oggetti dal nulla e li rende più resistenti.',
      'mago/illusione': 'Mago illusionista: crea immagini e inganni che ingannano i sensi.',
      'mago/invocazione': 'Mago dei danni a distanza: palle di fuoco e fulmini potenti, che sa non colpire gli amici.',
      'mago/necromanzia': 'Mago della morte: assorbe vita dai nemici e anima scheletri e zombi.',
      'mago/trasmutazione': 'Mago trasformista: cambia la materia, si trasforma e crea la Pietra del Mago.',
      'monaco/manoaperta': 'Il monaco classico: colpi speciali che fanno cadere, spingere o stordire e cura se stesso.',
      'monaco/ombra': 'Monaco ninja: si teletrasporta tra le ombre e colpisce da dietro.',
      'monaco/elementi': 'Monaco elementale: usa fuoco, acqua, aria e terra con il suo ki.',
      'paladino/devozione': 'Paladino ideale: protegge i buoni, scaccia il male e brilla di luce sacra.',
      'paladino/antichi': 'Paladino della natura: usa magia della luce, resiste agli incantesimi e protegge la vita.',
      'paladino/vendetta': 'Paladino implacabile: giura vendetta contro i malvagi e insegue un nemico alla volta senza lasciarlo scappare.',
      'ranger/cacciatore': 'Ranger killer di mostri: ottimo contro creature grosse e gruppi, con tattiche di caccia.',
      'ranger/bestie': 'Ranger con compagno animale: un orso, un lupo o un cinghiale combatte al suo fianco.',
      'stregone/draconica': 'Stregone con sangue di drago: più PF, scaglie protettive e magie legate al suo elemento.',
      'stregone/selvaggia': 'Stregone del caos: la sua magia è imprevedibile, con effetti casuali spettacolari e rischiosi.',
      'warlock/fatato': 'Patto con un fatato: incanta, spaventa e svanisce. Un po’ trickster.',
      'warlock/immondo': 'Patto con un immondo: ottiene PF extra con i nemici uccisi e magie infuocate.',
      'warlock/antico': 'Patto con un Grande Antico: poteri mentali, telepatia e magie dell’orrore.',
    },
  };
    /* Allineamenti: descrizioni in parole mie, per i ragazzi */
  D.DESC.allin = {
    'Legale Buono': 'Fa la cosa giusta rispettando le regole e la parola data. Protegge gli altri con onestà e disciplina, come un cavaliere o un buon capitano. Esempio: un paladino che difende il villaggio.',
    'Neutrale Buono': 'Vuole il bene di tutti e lo fa senza badare troppo alle regole: se serve le segue, se non servono le lascia stare. Esempio: un guaritore che aiuta chiunque ne abbia bisogno.',
    'Caotico Buono': 'Segue il cuore e la libertà. Ha un gran buon cuore ma non sopporta ordini e leggi ingiuste. Esempio: un ladro gentiluomo che ruba ai prepotenti per aiutare i poveri.',
    'Legale Neutrale': 'Per lui contano le regole, la legge e la tradizione, più del bene o del male. Esempio: un giudice che applica la legge sempre allo stesso modo, o un monaco molto disciplinato.',
    'Neutrale': 'Non si schiera: cerca equilibrio e buon senso, e decide caso per caso. Spesso ama la natura più delle faccende di città. Esempio: un druido che protegge il bosco senza fare il tifo per nessuno.',
    'Caotico Neutrale': 'Fa quello che gli passa per la testa: libero e imprevedibile, senza voler né aiutare né far male apposta. Esempio: un bardo girovago che cambia idea a ogni locanda.',
    'Legale Malvagio': 'Usa le regole, i contratti e il potere per ottenere ciò che vuole, anche a danno degli altri. Esempio: un tiranno crudele ma ordinato, o un nobile che sfrutta la legge.',
    'Neutrale Malvagio': 'Pensa solo a sé stesso e prende ciò che gli conviene, con o senza regole. Esempio: un mercenario senza scrupoli che tradisce se gli conviene.',
    'Caotico Malvagio': 'Violento, impulsivo e senza rispetto per nessuno: fa il male per capriccio o per rabbia. Esempio: un bandito feroce che distrugge tutto ciò che incontra.'
  };
  D.descBox = function (testo, titolo) {
    if (!testo) return '';
    const e = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    return '<div class="scelta-info"><b>' + e(titolo) + '</b> ' + e(testo) + '</div>';
  };
})(window);

/* Generatore casuale di aspetto, personalità e storia, coerente con razza, classe, background, allineamento e livello */
(function (G) {
  const D = (G.DND = G.DND || {});
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const mischia = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
  const quanti = (a, n) => mischia(a).slice(0, n);
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const fine = (s) => (/[.!?…]$/.test(s) ? s : s + '.');

  /* ----- fisico per razza: età [min,max], altezza cm, peso kg ----- */
  const FIS = {
    umano: [[18, 80], [150, 192], [50, 110]], elfo: [[100, 650], [152, 188], [45, 80]], nano: [[50, 330], [122, 152], [60, 95]],
    halfling: [[22, 140], [80, 105], [16, 24]], dragonide: [[15, 70], [178, 215], [90, 150]], gnomo: [[40, 420], [90, 123], [16, 27]],
    mezzelfo: [[20, 170], [150, 188], [50, 90]], mezzorco: [[14, 70], [170, 205], [80, 130]], tiefling: [[18, 95], [150, 192], [50, 100]],
  };
  const OCCHI = {
    umano: ['castani', 'neri', 'verdi', 'azzurri', 'grigi', 'nocciola', 'ambra'],
    elfo: ['verde bosco', 'argento', 'viola chiaro', 'dorati', 'blu notte', 'verde smeraldo', 'grigio tempesta'],
    nano: ['castano scuro', 'nero carbone', 'grigio ferro', 'ambra', 'verde muschio'],
    halfling: ['castani', 'nocciola', 'verdi', 'azzurri', 'scuri e vivaci'],
    dragonide: ['rosso brace', 'oro', 'argento', 'blu elettrico', 'verde acido', 'bianchi'],
    gnomo: ['blu vivace', 'verde acqua', 'ambra', 'viola', 'castani e curiosi'],
    mezzelfo: ['verdi', 'castani con riflessi dorati', 'grigio-azzurri', 'nocciola', 'ambra'],
    mezzorco: ['gialli', 'neri', 'castano scuro', 'rossi', 'grigio acciaio'],
    tiefling: ['neri senza pupille visibili', 'rosso rubino', 'oro lucente', 'bianchi', 'viola', 'argento'],
  };
  const PELLE = {
    umano: ['chiara', 'olivastra', 'ambrata', 'bruna', 'scura', 'lentigginosa', 'abbronzata'],
    elfo: ['pallida', 'color avorio', 'bronzo chiaro', 'bruna', 'argentea'],
    nano: ['rosea e segnata dal sole', 'bruna', 'color terra', 'chiara', 'olivastra'],
    halfling: ['rosea', 'chiara con lentiggini', 'abbronzata', 'olivastra'],
    dragonide: ['squame rosse', 'squame blu', 'squame dorate', 'squame verdi', 'squame bianche', 'squame argentee', 'squame nere', 'squame di bronzo', 'squame di rame', 'squame d’ottone'],
    gnomo: ['rosea', 'abbronzata', 'color nocciola', 'chiara'],
    mezzelfo: ['chiara', 'olivastra', 'dorata', 'bruna'],
    mezzorco: ['grigio-verde', 'verde oliva', 'grigio scuro', 'bruna con riflessi verdastri'],
    tiefling: ['rosso scuro', 'viola', 'blu notte', 'grigio cenere', 'rosa intenso', 'bruna con riflessi rossi'],
  };
  const CAPELLI = {
    umano: ['neri e corti', 'castani e ricci', 'biondi e lisci', 'rossi e ribelli', 'grigi', 'rasati', 'lunghi e intrecciati', 'brizzolati'],
    elfo: ['argentei e lunghissimi', 'neri e lisci', 'biondi dorati', 'castano scuro intrecciati', 'bianchi', 'verde pallido'],
    nano: ['neri con barba intrecciata', 'rossi con barba folta', 'grigi con lunga barba', 'castani con baffi enormi', 'biondi in due trecce'],
    halfling: ['ricci e castani', 'biondi e spettinati', 'neri e lisci', 'rossi e arruffati'],
    dragonide: ['nessuno: testa liscia e squamata', 'una cresta di scaglie', 'nessuno: piccole spine sul capo'],
    gnomo: ['bianchi e cotonosi', 'rossi e arruffati', 'blu per un esperimento', 'castani ben pettinati', 'verdi per un esperimento'],
    mezzelfo: ['castano rame', 'neri e ondulati', 'biondi scuri', 'argentei', 'castani con una ciocca chiara'],
    mezzorco: ['neri e radi', 'rasati ai lati', 'una lunga treccia scura', 'rossicci e ispidi'],
    tiefling: ['neri come l’inchiostro', 'viola scuro', 'rossi come brace', 'bianchi', 'blu notte', 'argento'],
  };
  const NOTE_RAZZA = {
    umano: ['Ha lo sguardo di chi non si ferma mai.', 'Il suo viso racconta una vita di viaggi.'],
    elfo: ['Ha orecchie lunghe e appuntite e si muove senza fare rumore.', 'La sua figura è slanciata e quasi sempre silenziosa.'],
    nano: ['È largo di spalle e sembra scolpito nella roccia.', 'Cammina con passo pesante e sicuro.'],
    halfling: ['Piccolo e rapido, ha i piedi grandi e pelosi e un sorriso contagioso.', 'È basso ma ha una presenza sorprendente.'],
    dragonide: ['Una coda possente e un muso da drago lo rendono impossibile da ignorare.', 'Dalle narici esce a volte un filo di fumo.'],
    gnomo: ['È minuscolo, con un naso grande e mani sempre sporche d’inchiostro o di olio.', 'Gli occhi sembrano non stare mai fermi.'],
    mezzelfo: ['Ha i tratti eleganti dell’elfo e la robustezza dell’umano.', 'Le orecchie sono appena a punta.'],
    mezzorco: ['Due zanne spuntano dalla mascella inferiore e i muscoli sono imponenti.', 'È alto e massiccio, con cicatrici di vecchie battaglie.'],
    tiefling: ['Due corna curve spuntano dalla fronte e una coda sottile si muove dietro la schiena.', 'Le corna sono lunghe e decorate; la coda si muove quando è nervoso.'],
  };
  const NOTE_CLASSE = {
    barbaro: ['Indossa pellicce e porta con sé una grossa ascia.', 'Ha tatuaggi tribali sulle braccia e cicatrici sul petto.'],
    bardo: ['Porta a tracolla il suo strumento e un mantello colorato.', 'Veste abiti vistosi con piume e nastri tintinnanti.'],
    chierico: ['Porta ben in vista il simbolo sacro della sua divinità.', 'Indossa una veste robusta e una mazza sempre a portata di mano.'],
    druido: ['Porta amuleti di legno e foglie e va spesso scalzo.', 'Ha un bastone nodoso e il mantello coperto di muschio.'],
    guerriero: ['Indossa un’armatura ben tenuta e un’arma lucidata ogni sera.', 'Ha il portamento dritto e lo sguardo vigile di un soldato.'],
    ladro: ['Veste di scuro, con un cappuccio e molte tasche nascoste.', 'Si muove senza rumore e ha dita agili.'],
    mago: ['Porta una veste lunga, un grosso libro e le mani macchiate d’inchiostro.', 'Ha un cappello a punta e un bastone con una piccola gemma.'],
    monaco: ['Veste in modo semplice ed è sempre scalzo o con sandali.', 'Il suo sguardo è calmo e il corpo è asciutto e allenato.'],
    paladino: ['Indossa un’armatura lucida con il simbolo del suo giuramento.', 'Porta con sé un mantello bianco e una spada benedetta.'],
    ranger: ['Indossa un mantello verde e porta un arco sempre pronto.', 'Ha i vestiti di cuoio consumati dai viaggi nei boschi.'],
    stregone: ['Ha segni o bagliori strani legati alla sua magia innata.', 'I suoi occhi scintillano quando perde il controllo.'],
    warlock: ['Porta simboli misteriosi del suo patto e un ghigno furbo.', 'Ha un’ombra che a volte sembra muoversi per conto suo.'],
  };
  const ASPETTO_GEN = ['I capelli sono sempre spettinati.', 'Ha una piccola cicatrice sul sopracciglio.', 'Sorride spesso e ha un’espressione amichevole.', 'Ha lo sguardo serio e osservatore.', 'Porta un anello di cui non parla mai.', 'Ha un odore di fumo e di viaggio.', 'Cammina con una leggera zoppia.', 'Ha una voce profonda e calda.', 'Parla a bassa voce e ride poco.', 'Si muove con grande sicurezza.', 'Porta una sciarpa colorata ogni giorno.', 'Ha le mani callose di chi lavora.', 'È sempre in movimento e non sta mai fermo.', 'Ha un tatuaggio piccolo ma significativo.', 'Si pettina e si cura con attenzione maniacale.'];
  const VESTI_BG = {
    accolito: 'Veste con semplicità e porta un simbolo sacro.', artigiano: 'Ha un grembiule e strumenti da lavoro nelle tasche.', ciarlatano: 'Indossa abiti appariscenti e un po’ ridicoli.',
    criminale: 'Porta abiti scuri e passa spesso inosservato.', eremita: 'Ha vesti rattoppate e una lunga barba o capelli incolti.', eroe: 'Veste abiti semplici ma rispettati dal villaggio.',
    intrattenitore: 'Porta costumi vistosi con nastri e campanelle.', marinaio: 'Ha pelle bruciata dal sole e un cappello logoro.', nobile: 'Veste con eleganza e tessuti pregiati.',
    soldato: 'Porta un’uniforme logora con un distintivo di reparto.', straniero: 'Ha abiti di fattura diversa da quelli locali.', sapiente: 'Ha occhiali o lenti e molti taccuini.', monello: 'Ha vestiti rattoppati e due occhi attenti.',
  };

  /* ----- personalità per background ----- */
  const BG = {
    accolito: { t: ['Cito spesso preghiere e proverbi sacri.', 'Vedo un segno degli dei in ogni cosa.', 'Sono molto paziente con chi non capisce.', 'Provo curiosità per i riti e le usanze di ogni popolo.'], i: ['Fede. Credo che gli dei guidino i miei passi.', 'Carità. Aiuto chi ha bisogno, senza chiedere nulla in cambio.', 'Tradizione. Le antiche usanze meritano di essere rispettate.'], l: ['Devo recuperare una reliquia perduta del mio tempio.', 'Proteggo il piccolo santuario della mia infanzia.', 'Un vecchio maestro del tempio mi ha affidato una missione.'], d: ['Mi fido troppo di chi ha un’autorità religiosa.', 'Giudico in fretta chi non condivide la mia fede.', 'Ho paura di deludere i miei maestri.'] },
    artigiano: { t: ['Sistemo volentieri ciò che è rotto.', 'Mi piace il lavoro ben fatto e lo dico a tutti.', 'Parlo molto dei miei attrezzi come fossero amici.', 'Giudico le persone da come trattano gli oggetti.'], i: ['Maestria. Voglio creare qualcosa che duri nei secoli.', 'Comunità. Siamo più forti quando lavoriamo insieme.', 'Onestà. Un buon prezzo e un lavoro pulito.'], l: ['Devo dimostrare il valore della mia gilda.', 'Mio fratello ha ereditato la nostra bottega e io devo aiutarlo.', 'Un mio capolavoro è andato perduto e voglio ritrovarlo.'], d: ['Per un buon affare faccio quasi tutto.', 'Mi arrabbio se qualcuno critica il mio lavoro.', 'Ho l’ossessione della perfezione.'] },
    ciarlatano: { t: ['Mi invento una storia diversa ogni volta che mi presento.', 'Ho sempre un trucco nascosto nella manica.', 'Sorrido tanto: è la mia arma preferita.', 'Cambio idea e amici con grande facilità.'], i: ['Libertà. Le catene sono fatte per essere spezzate.', 'Divertimento. Se non ridiamo, che senso ha?', 'Creatività. Un buon inganno è un’opera d’arte.'], l: ['Devo restituire un favore a chi mi ha salvato da un guaio.', 'Qualcuno che ho imbrogliato mi cerca ancora.', 'Ho un vecchio complice che non vedo da anni.'], d: ['Non resisto a un’occasione di guadagno facile.', 'Mento anche quando non serve.', 'Scappo ogni volta che le cose si fanno serie.'] },
    criminale: { t: ['Mi siedo sempre vicino alla porta, per scappare.', 'Parlo poco e osservo tutto.', 'Ho sempre un piano di riserva.', 'Quando sono nervoso, faccio scherzi e battute.'], i: ['Libertà. Nessuno può dirmi cosa fare.', 'Lealtà. Non tradisco chi mi ha aiutato.', 'Riscatto. Posso essere migliore del mio passato.'], l: ['Devo ripagare un vecchio debito con chi mi ha protetto.', 'Un amico è finito in prigione per colpa mia.', 'Voglio ritrovare un oggetto che ho dovuto abbandonare.'], d: ['Quando vedo qualcosa di prezioso, devo prenderlo.', 'Mi fido davvero di poche persone.', 'Se i guai sono grossi, scappo.'] },
    eremita: { t: ['Mi perdo spesso nei miei pensieri e parlo da solo.', 'Faccio domande strane e inattese.', 'Parlo poco, ma quando lo faccio ne vale la pena.', 'Amo il silenzio e la natura più della compagnia.'], i: ['Scoperta. Cerco una grande verità che nessuno ha ancora visto.', 'Pace. La serenità vale più dell’oro.', 'Saggezza. Si impara molto ascoltando.'], l: ['Devo trovare un luogo sacro che ho visto in sogno.', 'Proteggo il mio segreto, che potrebbe cambiare il mondo.', 'Voglio rivedere la mia vecchia capanna nel bosco.'], d: ['Faccio fatica a capire le convenzioni sociali.', 'Mi arrabbio se qualcuno disturba la mia pace.', 'Ho l’ossessione di una grande scoperta.'] },
    eroe: { t: ['Do sempre una mano volentieri, anche agli sconosciuti.', 'Gli elogi mi imbarazzano: faccio il possibile senza mettermi in mostra.', 'Ricordo il nome di chiunque mi abbia aiutato.', 'Ho molta determinazione quando ho un’idea in testa.'], i: ['Giustizia. Nessuno deve subire soprusi.', 'Coraggio. Si deve agire, anche con paura.', 'Speranza. Voglio ispirare gli altri.'], l: ['Proteggo la gente del mio villaggio a ogni costo.', 'Qualcuno mi ha insegnato a combattere: gli devo tutto.', 'Un mio caro è in pericolo e devo salvarlo.'], d: ['Mi fido troppo di chi mi sembra in difficoltà.', 'Non so dire di no a chi chiede aiuto.', 'Ho un nemico che non dimentica.'] },
    intrattenitore: { t: ['Mi esibisco in ogni occasione, anche quando nessuno lo chiede.', 'Racconto storie e le abbellisco sempre un po’.', 'Faccio amicizia con tutti con una battuta.', 'Canto o canticchio quando sono nervoso.'], i: ['Bellezza. L’arte rende il mondo migliore.', 'Emozione. Voglio far ridere e commuovere.', 'Libertà. Vado dove mi porta il cuore.'], l: ['Il mio strumento è un regalo di una persona speciale.', 'Voglio superare il mio rivale più famoso.', 'Devo ritrovare un vecchio compagno di spettacoli.'], d: ['Ho bisogno di applausi e attenzioni.', 'Mi innamoro troppo in fretta.', 'Esagero con vino e cibo ai banchetti.'] },
    marinaio: { t: ['Dico “capitano” a chiunque comandi.', 'Racconto storie di mari e mostri, forse un po’ gonfiate.', 'Ho sempre voglia di partire.', 'Amo il mare più di ogni altra cosa e ci faccio paragoni continui.'], i: ['Libertà. Il mare è la mia casa.', 'Equipaggio. Ci si salva solo insieme.', 'Avventura. L’orizzonte chiama sempre.'], l: ['Voglio ritrovare la nave che ho perduto.', 'Devo qualcosa al mio capitano.', 'Cerco un porto e una persona che ho lasciato.'], d: ['Bevo troppo quando sono in compagnia.', 'Sono superstizioso e rispetto ogni segno.', 'Quando mi arrabbio, dimentico ogni prudenza.'] },
    nobile: { t: ['La mia educazione si nota in ogni gesto.', 'Parlo con eleganza, a volte con un po’ di superbia.', 'Mi aspetto di essere trattato con rispetto.', 'Sono generoso con chi mi tratta bene.'], i: ['Responsabilità. Chi ha di più deve aiutare gli altri.', 'Onore. Il mio nome vale più dell’oro.', 'Potere. Con l’influenza giusta si può fare tutto.'], l: ['Devo proteggere il buon nome della mia famiglia.', 'Cerco un parente scomparso.', 'Ho giurato fedeltà a una persona che stimo moltissimo.'], d: ['Mi lascio abbindolare dalle adulazioni.', 'Do per scontato che gli altri siano al mio servizio.', 'Faccio fatica nelle situazioni semplici e pratiche.'] },
    soldato: { t: ['Sono sempre cortese con i superiori e brusco con gli altri.', 'Mi alzo all’alba e voglio l’ordine ovunque.', 'Racconto di battaglie come fossero ricordi di famiglia.', 'Conservo la calma sotto pressione.'], i: ['Dovere. Seguo gli ordini giusti fino in fondo.', 'Camerati. Non lascio indietro nessuno.', 'Coraggio. La paura è vinta dall’azione.'], l: ['Il mio vecchio reparto è la mia famiglia.', 'Devo la vita a un compagno che ora è lontano.', 'Cerco di proteggere chi non ha un esercito.'], d: ['Faccio fatica a disobbedire a un ordine, anche sbagliato.', 'Ho incubi di vecchie battaglie.', 'Mi arrabbio se qualcuno disprezza i soldati.'] },
    straniero: { t: ['Ho sempre curiosità di conoscere usanze nuove.', 'Parlo poco la lingua del posto e a volte equivoco.', 'Mi muovo con prudenza in ogni villaggio.', 'Racconto spesso di posti lontani che nessuno conosce.'], i: ['Appartenenza. Cerco un posto che possa chiamare casa.', 'Rispetto. Ogni cultura ha qualcosa da insegnare.', 'Libertà. Il mondo è troppo grande per una sola strada.'], l: ['Voglio tornare alla mia terra, un giorno.', 'Un amico del luogo mi ha accolto e gli devo molto.', 'Cerco una persona che ho perso lungo il cammino.'], d: ['Mi fido poco dei locali.', 'Non so mai quando fermarmi.', 'Mi sento fuori posto ovunque io vada.'] },
    sapiente: { t: ['Uso parole difficili per fare colpo.', 'Ho letto di tutto e lo ricordo, ma non sempre a proposito.', 'Prendo appunti anche nei momenti più strani.', 'Se non conosco una risposta, faccio ricerche finché non la trovo.'], i: ['Conoscenza. Il sapere è la vera ricchezza.', 'Curiosità. Ogni mistero va indagato.', 'Condivisione. Insegnare è più bello che sapere.'], l: ['Cerco un libro leggendario perduto.', 'Il mio vecchio maestro mi ha lasciato un enigma da risolvere.', 'Difendo la mia biblioteca a ogni costo.'], d: ['Perdo il senso del tempo quando studio.', 'Mi fido ciecamente di ciò che leggo.', 'Posso far arrabbiare gli altri con le mie correzioni.'] },
    monello: { t: ['Rubo un biscotto quando nessuno guarda.', 'Ho sempre fame, anche quando ho appena mangiato.', 'Sono veloce a ridere e a scappare.', 'Faccio amicizia con animali randagi in pochi minuti.'], i: ['Gentilezza. Chi ha poco aiuta chi ha meno.', 'Libertà. Nessuno mi dirà più dove dormire.', 'Riscatto. Dimostrerò che anche un monello vale qualcosa.'], l: ['Ho un piccolo amico di strada che ho promesso di rivedere.', 'Voglio ripagare chi mi ha dato un tetto nei giorni peggiori.', 'Cerco la mia vera famiglia.'], d: ['Faccio fatica a fidarmi di un adulto.', 'Accumulo oggetti inutili in ogni tasca.', 'Se la situazione si fa pesante, scappo.'] },
  };
  /* ----- ideali per allineamento ----- */
  const ALL = {
    'Legale Buono': ['Onore. Mantengo sempre la parola data.', 'Giustizia. Le leggi sono il modo di proteggere i deboli.'],
    'Neutrale Buono': ['Bontà. Faccio la cosa giusta, a prescindere dalle regole.', 'Gentilezza. Aiutare gli altri è sempre una buona idea.'],
    'Caotico Buono': ['Libertà. Nessuno merita di essere schiavo.', 'Ribellione. Sfido le regole ingiuste.'],
    'Legale Neutrale': ['Ordine. Una società funziona se ognuno fa la sua parte.', 'Tradizione. Le regole antiche ci tengono uniti.'],
    'Neutrale': ['Equilibrio. Evito gli eccessi e cerco la via di mezzo.', 'Pragmatismo. Faccio quello che serve, senza grandi dichiarazioni.'],
    'Caotico Neutrale': ['Libertà. Seguo solo il mio istinto.', 'Imprevedibilità. La vita è più bella quando non sai cosa accadrà.'],
    'Legale Malvagio': ['Ambizione. Salirò il più in alto possibile, con ogni mezzo legale.', 'Potere. Chi comanda deve saper farsi rispettare.'],
    'Neutrale Malvagio': ['Interesse. Penso a me stesso prima di tutto.', 'Opportunità. Se c’è un vantaggio, lo prendo.'],
    'Caotico Malvagio': ['Sfida. Le regole sono fatte per essere rotte.', 'Audacia. Per ottenere ciò che voglio, rischio tutto.'],
  };
  /* ----- per classe ----- */
  const CL = {
    barbaro: { t: ['Mi arrabbio in fretta ma mi calmo altrettanto presto.', 'Rido a voce alta e abbraccio forte.'], d: ['Quando mi arrabbio, non ascolto più nessuno.', 'Trovo noiose le trattative lunghe.'], s: ['Ho vissuto tra le montagne, in un clan fiero e libero.', 'Ho scoperto la mia furia durante una caccia finita male.', 'Il mio clan mi ha cacciato per aver difeso uno straniero.'] },
    bardo: { t: ['Ho sempre pronta una canzone o un verso.', 'Racconto storie, anche quando non servono.'], d: ['Non so tenere un segreto.', 'Faccio promesse troppo in fretta.'], s: ['Ho imparato a suonare da una vecchia girovaga che mi ha accolto.', 'Ho scoperto che le parole possono aprire ogni porta.', 'Ho studiato al collegio dei bardi e poi ho lasciato la scuola per viaggiare.'] },
    chierico: { t: ['Prego prima di ogni decisione importante.', 'Do sempre un consiglio, anche se non richiesto.'], d: ['Giudico severamente chi non rispetta la mia divinità.', 'Faccio fatica a perdonare chi tradisce la fiducia.'], s: ['Ho sentito la voce della mia divinità durante un periodo difficile.', 'Ho passato l’infanzia in un tempio, tra preghiere e cura dei malati.', 'Un miracolo mi ha salvato la vita e ho giurato di ricambiare.'] },
    druido: { t: ['Mi sento più a casa tra gli alberi che tra le case.', 'Parlo con piante e animali come con vecchi amici.'], d: ['Non sopporto chi rovina la natura.', 'Mi fido troppo degli animali e poco delle persone.'], s: ['Ho passato l’infanzia in un cerchio di antichi alberi.', 'Un cervo bianco mi ha guidato verso la mia vocazione.', 'Ho imparato i segreti della natura da un vecchio custode del bosco.'] },
    guerriero: { t: ['Mi alleno ogni giorno, senza eccezioni.', 'Rispetto un avversario valoroso.'], d: ['Sfido a duello chi mi insulta.', 'Faccio fatica a chiedere aiuto.'], s: ['Ho imparato a combattere nel villaggio, con una vecchia spada trovata nel fienile.', 'Mi sono addestrato in una guarnigione di confine.', 'Ho affrontato una banda di briganti per difendere la mia famiglia.'] },
    ladro: { t: ['Noto subito dove sono le uscite e i punti deboli.', 'Faccio amicizia in fretta, ma con chiunque.'], d: ['Non resisto a una serratura difficile.', 'Quando vedo un guaio, penso a sparire.'], s: ['Ho imparato a muovermi nell’ombra nelle vie della città.', 'Un vecchio maestro di scasso mi ha insegnato tutti i trucchi.', 'Ho rubato per sopravvivere e ora lo faccio solo per i giusti motivi.'] },
    mago: { t: ['Ho sempre un libro sottobraccio.', 'Mi emoziono davanti a un nuovo incantesimo.'], d: ['Disprezzo chi non studia.', 'Mi distraggo e dimentico ciò che mi circonda.'], s: ['Ho studiato in una torre di magia, tra pergamene e polvere.', 'Ho scoperto di avere talento quando ho acceso una candela con il pensiero.', 'Il mio maestro mi ha lasciato il suo libro degli incantesimi.'] },
    monaco: { t: ['Parlo piano e con calma.', 'Mi inchino a ogni avversario prima di combattere.'], d: ['Disprezzo il lusso e le comodità.', 'Sono troppo rigido con le regole che mi sono dato.'], s: ['Ho vissuto in un monastero in cima a una montagna, tra allenamenti e meditazione.', 'Un maestro anziano mi ha insegnato a trasformare il corpo in un’arma.', 'Ho lasciato il monastero per mettere alla prova ciò che ho imparato.'] },
    paladino: { t: ['Dico sempre la verità, anche quando fa male.', 'Aiuto chi è in difficoltà senza esitare.'], d: ['Sono inflessibile con chi infrange il mio giuramento.', 'Mi sento responsabile di tutto ciò che accade.'], s: ['Ho giurato davanti a un altare di difendere i deboli.', 'Un cavaliere errante mi ha preso come scudiero.', 'Ho visto un villaggio bruciare e ho deciso che non sarebbe più successo.'] },
    ranger: { t: ['Mi sveglio all’alba e controllo sempre le tracce.', 'Sono più a mio agio con gli animali che con le persone.'], d: ['Non mi fido degli abitanti delle città.', 'Seguo una pista anche quando sarebbe meglio rinunciare.'], s: ['Ho vissuto da solo ai margini del bosco, sorvegliando i sentieri.', 'Un mostro ha distrutto la mia casa e ho giurato di scovarlo.', 'Ho imparato a cacciare e a orientarmi da una vecchia guida.'] },
    stregone: { t: ['Ho paura di quel che posso fare, ma ne sono anche affascinato.', 'Sono impulsivo e un po’ teatrale.'], d: ['Quando mi emoziono, la magia sfugge al mio controllo.', 'Evito di parlare del mio passato.'], s: ['Da piccolo, la mia magia si è manifestata all’improvviso.', 'Un antenato misterioso mi ha lasciato il suo potere nel sangue.', 'Ho incantato tutta una festa senza accorgermene, e da allora mi guardano diversamente.'] },
    warlock: { t: ['Sono misterioso e non rivelo mai tutto.', 'Faccio ironia sulle cose più cupe.'], d: ['Non so rifiutare un patto vantaggioso.', 'Sento una voce nella testa e a volte la ascolto troppo.'], s: ['Ho fatto un patto con un essere misterioso in un momento disperato.', 'Ho trovato un oggetto antico che mi ha parlato.', 'Una presenza mi ha offerto potere in cambio di un favore.'] },
  };
  /* ----- storia per razza e background ----- */
  const RZ_ORI = {
    umano: ['Vengo da un villaggio di campi e mulini.', 'Ho passato l’infanzia in una grande città piena di mercati.', 'La mia famiglia viaggiava di paese in paese.'],
    elfo: ['Vengo da una radura antica, dove gli alberi sono più vecchi dei ricordi.', 'Ho passato molti anni in una città elfica dalle torri di luce.', 'Ho lasciato la foresta per vedere come vivono le altre razze.'],
    nano: ['Vengo da una grande fortezza scavata nella montagna.', 'La mia famiglia estrae gemme e forgia da generazioni.', 'Ho lasciato la mia gilda per vedere il mondo sopra la roccia.'],
    halfling: ['Vengo da un villaggio tranquillo, fatto di colline e orti.', 'La mia famiglia ha una grande tavola dove c’è sempre posto per un ospite.', 'Ho lasciato la mia contea per cercare avventura.'],
    dragonide: ['Vengo da un clan fiero, dove l’onore conta più di tutto.', 'Il mio clan mi ha insegnato a essere leale e orgoglioso.', 'Ho lasciato le terre del clan per dimostrare il mio valore.'],
    gnomo: ['Vengo da una città di tunnel e officine, piena di strani congegni.', 'La mia famiglia inventa ogni tipo di aggeggio.', 'Ho lasciato la mia casa per cercare ispirazione.'],
    mezzelfo: ['Ho vissuto a metà tra due mondi, senza sentirmi del tutto a casa in nessuno.', 'Mia madre e mio padre mi hanno insegnato due modi di vedere la vita.', 'Ho viaggiato fin da piccolo cercando il mio posto.'],
    mezzorco: ['Ho passato l’infanzia tra due popoli, sempre guardato con sospetto.', 'Ho dovuto dimostrare il mio valore fin da bambino.', 'Mi hanno insegnato che la forza serve a proteggere.'],
    tiefling: ['Ho passato l’infanzia tra sguardi diffidenti, per il mio aspetto.', 'Ho imparato presto che gli altri giudicano dalle apparenze.', 'Una persona gentile mi ha dato un tetto e un nome.'],
  };
  const BG_ST = {
    accolito: 'Per anni ho servito in un tempio, tra preghiere e visite ai malati.', artigiano: 'Ho fatto l’apprendista in una bottega, poi qualcosa mi ha spinto a partire.', ciarlatano: 'Ho imbrogliato mezzo regno, finché qualcuno non mi ha scoperto.',
    criminale: 'Ho vissuto ai margini della legge e ho imparato a cavarmela.', eremita: 'Ho passato anni da solo in un luogo remoto, tra studio e silenzio.', eroe: 'Ho salvato il mio villaggio da una minaccia e da allora tutti mi conoscono.',
    intrattenitore: 'Ho girato per piazze e taverne, facendo ridere e commuovere.', marinaio: 'Ho solcato i mari su una nave, tra tempeste e leggende.', nobile: 'Ho passato l’infanzia in una casa nobile, con privilegi e obblighi.',
    soldato: 'Ho prestato servizio in un esercito e ho visto più di quanto vorrei.', straniero: 'Ho viaggiato per terre lontane, lontano da casa.', sapiente: 'Ho passato la giovinezza tra libri e biblioteche.', monello: 'Ho passato l’infanzia per strada, imparando a sopravvivere.',
  };
  const MOT = {
    buono: ['Ora viaggio per aiutare chi ne ha bisogno.', 'Voglio rendere il mondo un po’ più giusto.', 'Ho giurato di proteggere chi non può difendersi.'],
    neutrale: ['Viaggio per scoprire cosa mi aspetta oltre l’orizzonte.', 'Cerco un modo per guadagnarmi un posto nel mondo.', 'Ho deciso di unirmi a un gruppo di avventurieri per vedere dove mi porta.'],
    malvagio: ['Voglio dimostrare quanto valgo, a ogni costo.', 'Cerco ricchezze e gloria, e non lascio che nessuno me le tolga.', 'Seguo un’ambizione che mi brucia dentro.'],
  };
  const FINE_LV = [
    [1, 4, ['La mia avventura è appena cominciata.', 'Sono ancora all’inizio del mio cammino.']],
    [5, 10, ['Ho già affrontato pericoli e il mio nome comincia a circolare.', 'Dopo molte sfide, comincio a sentirmi parte di qualcosa di grande.']],
    [11, 20, ['Il mio nome è conosciuto in molte terre, nel bene e nel male.', 'Dopo anni di avventure sono ormai una leggenda.']],
  ];
  const ALLY_BG = {
    accolito: ['Il tempio della mia infanzia', 'Un ordine di chierici itineranti'], artigiano: ['La gilda degli artigiani', 'Un vecchio maestro di bottega'], ciarlatano: ['Una compagnia di cantastorie', 'Un vecchio complice'],
    criminale: ['Una banda di strada', 'Un contrabbandiere di fiducia'], eremita: ['Un misterioso saggio della foresta', 'Gli animali del bosco'], eroe: ['Gli abitanti del mio villaggio', 'Un vecchio sindaco riconoscente'],
    intrattenitore: ['Una compagnia teatrale', 'Un oste che mi fa suonare gratis'], marinaio: ['Il mio vecchio equipaggio', 'Un capitano di porto'], nobile: ['La mia famiglia nobile', 'Un maggiordomo fidato'],
    soldato: ['Il mio vecchio reparto', 'Un sergente che mi stima'], straniero: ['Una famiglia che mi ha accolto', 'Un mercante amico'], sapiente: ['La biblioteca dove ho studiato', 'Un maestro anziano'], monello: ['Una banda di ragazzini di strada', 'Un fornaio gentile'],
  };
  const ALLY_CL = {
    barbaro: 'Il mio clan', bardo: 'Il collegio dei bardi', chierico: 'La chiesa della mia divinità', druido: 'Il Circolo dei Druidi', guerriero: 'Una compagnia di mercenari', ladro: 'La gilda dei ladri',
    mago: 'La mia vecchia scuola di magia', monaco: 'Il mio monastero', paladino: 'Il mio ordine di cavalieri', ranger: 'Una guida del bosco', stregone: 'Un misterioso protettore', warlock: 'Il mio patrono misterioso',
  };
  const TES = {
    accolito: ['Un simbolo sacro benedetto', 'Un libro di preghiere'], artigiano: ['Un set di attrezzi ben curati', 'Un pezzo che ho forgiato io'], ciarlatano: ['Un set di dadi truccati', 'Una bottiglia di “elisir”'],
    criminale: ['Un pugnale con un’incisione', 'Un sacchetto di monete nascosto'], eremita: ['Un rotolo di appunti misteriosi', 'Una piccola pietra levigata'], eroe: ['Un medaglione donato dal villaggio', 'Un attrezzo che mi ha salvato'],
    intrattenitore: ['Il mio strumento preferito', 'Una lettera da un ammiratore'], marinaio: ['Un amuleto portafortuna del mare', 'Una vecchia bussola'], nobile: ['Un anello con lo stemma di famiglia', 'Una lettera di presentazione'],
    soldato: ['Un distintivo di reparto', 'Un trofeo di battaglia'], straniero: ['Un ricordo della mia terra', 'Un cappello portafortuna'], sapiente: ['Un taccuino pieno di appunti', 'Una lettera di un vecchio maestro'], monello: ['Un giocattolo di legno', 'Un sassolino fortunato'],
  };

  const gruppoAll = (a) => (/Buono/.test(a) ? 'buono' : /Malvagio/.test(a) ? 'malvagio' : 'neutrale');
  const nascita = (rid, lv) => { // età credibile
    const f = FIS[rid] || FIS.umano; const [mn, mx] = f[0]; const t = Math.min(0.95, 0.12 + lv * 0.015 + Math.random() * 0.35);
    return Math.round(mn + (mx - mn) * t * (rid === 'umano' || rid === 'mezzorco' ? 1 : 0.5));
  };

  D.casuale = {
    genera(ch, gruppo, sovrascrivi) {
      ch.dett = ch.dett || {};
      const rid = ch.razza; const cl = ch.livelli[0]; const bg = ch.sfondo; const lv = ch.livelli.length;
      const b = BG[bg] || BG.eroe; const c = CL[cl] || CL.guerriero; const al = ch.allineamento || 'Neutrale';
      const scrivi = (k, v) => { if (sovrascrivi || !String(ch.dett[k] || '').trim()) ch.dett[k] = v; };
      if (gruppo === 'pers') {
        scrivi('tratti', quanti(b.t.concat(c.t), 3).slice(0, 2).join(' ') );
        scrivi('ideali', pick(Math.random() < 0.5 ? ALL[al] || ALL.Neutrale : b.i));
        scrivi('legami', pick(b.l));
        scrivi('difetti', pick(b.d.concat(c.d)));
      } else {
        const f = FIS[rid] || FIS.umano;
        const t = Math.random();
        const th = Math.min(1, Math.max(0, t + (Math.random() - 0.5) * 0.4));
        scrivi('eta', nascita(rid, lv) + ' anni');
        scrivi('altezza', ((f[1][0] + (f[1][1] - f[1][0]) * t) / 100).toFixed(2).replace('.', ',') + ' m');
        scrivi('peso', Math.round(f[2][0] + (f[2][1] - f[2][0]) * th) + ' kg');
        scrivi('occhi', pick(OCCHI[rid] || OCCHI.umano)); scrivi('pelle', pick(PELLE[rid] || PELLE.umano)); scrivi('capelli', pick(CAPELLI[rid] || CAPELLI.umano));
        scrivi('aspetto', [pick(NOTE_RAZZA[rid] || NOTE_RAZZA.umano), pick(NOTE_CLASSE[cl] || NOTE_CLASSE.guerriero), pick(ASPETTO_GEN), VESTI_BG[bg] || ''].filter(Boolean).join(' '));
        const lvT = FINE_LV.find((x) => lv >= x[0] && lv <= x[1]) || FINE_LV[0];
        scrivi('storia', [pick(RZ_ORI[rid] || RZ_ORI.umano), BG_ST[bg] || '', pick(c.s), pick(MOT[gruppoAll(al)]), pick(lvT[2])].filter(Boolean).join(' '));
        scrivi('alleati', fine(pick((ALLY_BG[bg] || ALLY_BG.eroe))) + ' ' + fine(ALLY_CL[cl] || ''));
        scrivi('tesoro', pick(TES[bg] || TES.eroe) + '. ' + pick(['Qualche moneta d’avanzo.', 'Una mappa dal significato incerto.', 'Una piccola gemma di poco valore.', 'Un portafortuna di famiglia.', 'Una lettera mai consegnata.']));
      }
      return ch;
    },
  };
})(window);

/* Generatore di PG D&D 5e – MOTORE DI CALCOLO
   Nessuna dipendenza dal DOM: si può provare anche da Node. */
(function (G) {
  const D = G.DND;
  const M = (D.M = {});

  M.mod = (s) => Math.floor((s - 10) / 2);
  M.fmt = (n) => (n >= 0 ? '+' : '') + n;
  M.pb = (tot) => Math.ceil(Math.max(1, tot) / 4) + 1;
  M.uid = () => 'pg_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  /* ---------- personaggio vuoto ---------- */
  M.nuovo = function () {
    const ora = new Date().toISOString();
    return {
      id: M.uid(), v: 1, giocatore: { nome: '', cognome: '' }, nome: '', campagna: '', razza: 'umano', sub: '',
      scelteRazza: { bonusLiberi: [], drago: 'Rosso', abilita: [] }, sfondo: 'soldato', allineamento: 'Neutrale', lingue: [],
      metodo: 'array', tiri: [], punteggi: { for: 8, des: 8, cos: 8, int: 8, sag: 8, car: 8 }, variante: '',
      livelli: ['guerriero'], sottoclassi: {}, abilita: [], maestrie: [], stile: '', discipline: [], manovre: [], scelte: {}, asi: {},
      armatura: 'nessuna', scudo: false, armi: [], incantesimi: {}, equip: '', note: '', cestinato: false, creato: ora, aggiornato: ora,
    };
  };

  /* ---------- dadi ---------- */
  M.tira4d6 = function () {
    const d = [0, 0, 0, 0].map(() => 1 + Math.floor(Math.random() * 6)).sort((a, b) => a - b);
    return d[1] + d[2] + d[3];
  };
  M.tiraSet = () => [1, 2, 3, 4, 5, 6].map(M.tira4d6);

  /* ---------- struttura delle classi del PG ---------- */
  M.contaClassi = function (ch) {
    const out = [];
    ch.livelli.forEach((cid) => {
      let e = out.find((x) => x.id === cid);
      if (!e) { e = { id: cid, livello: 0, def: D.classe(cid) }; out.push(e); }
      e.livello++;
    });
    out.forEach((e) => {
      const sc = e.def.sottoclasse;
      e.sottoclasseAttiva = e.livello >= sc.livello;
      e.sub = sc.opzioni.find((o) => o.id === (ch.sottoclassi || {})[e.id]) || null;
      e.incantatore = e.def.incantatore || (e.sottoclasseAttiva && e.sub && e.sub.incantatore) || null;
      if (e.incantatore && e.incantatore.da && e.livello < e.incantatore.da) e.incantatore = null;
      if (e.incantatore && e.incantatore.tipo === 'terzo' && e.livello < 3) e.incantatore = null;
    });
    return out;
  };

  // livelli in cui si ha diritto a un Aumento di Punteggio / Talento
  M.slotAsi = function (ch) {
    const cnt = {}; const out = [];
    ch.livelli.forEach((cid, i) => {
      cnt[cid] = (cnt[cid] || 0) + 1;
      if (D.classe(cid).asi.includes(cnt[cid])) out.push({ liv: i + 1, classe: cid, livClasse: cnt[cid] });
    });
    return out;
  };

  /* valori degli incrementi di caratteristica della razza (per la regola opzionale «incrementi personalizzati») */
  M.valoriIncrementi = function (ch) {
    const r = D.razza(ch.razza); if (!r) return [];
    const v = [];
    const add = (b) => Object.keys(b || {}).forEach((k) => { if (b[k] > 0) v.push(b[k]); });
    add(r.bonus); const s = (r.sub || []).find((x) => x.id === ch.sub); if (s) add(s.bonus);
    if (r.bonusLiberi) for (let i = 0; i < r.bonusLiberi.n; i++) v.push(r.bonusLiberi.valore);
    return v.sort((a, b) => b - a);
  };
  M.persAttiva = () => false; // incrementi personalizzati rimossi (v1.15)
  M.bonusRazza = function (ch) {
    const r = D.razza(ch.razza); const out = {};
    if (!r) return out;
    if (M.persAttiva(ch)) {
      const a = ch.scelteRazza.pers.a || {};
      M.valoriIncrementi(ch).forEach((v, i) => { if (a[i] && !(a[i] in out)) out[a[i]] = v; });
      return out;
    }
    const add = (b) => Object.keys(b || {}).forEach((k) => (out[k] = (out[k] || 0) + b[k]));
    add(r.bonus);
    const s = (r.sub || []).find((x) => x.id === ch.sub);
    if (s) add(s.bonus);
    if (r.bonusLiberi) (ch.scelteRazza.bonusLiberi || []).slice(0, r.bonusLiberi.n).forEach((a) => { out[a] = (out[a] || 0) + r.bonusLiberi.valore; });
    return out;
  };

  M.finali = function (ch) {
    const br = M.bonusRazza(ch); const fin = {};
    D.ABIL.forEach((a) => (fin[a] = (ch.punteggi[a] || 8) + (br[a] || 0)));
    Object.keys(ch.asi || {}).forEach((liv) => {
      if (+liv > ch.livelli.length) return;
      const e = ch.asi[liv];
      if (e.tipo === 'asi') {
        if (e.a) fin[e.a] += 1;
        if (e.b) fin[e.b] += 1; // se a === b vale +2
      } else if (e.tipo === 'talento' && e.bonus) fin[e.bonus] += 1;
    });
    D.ABIL.forEach((a) => (fin[a] = Math.min(20, fin[a])));
    if (ch.livelli.filter((c) => c === 'barbaro').length >= 20) { fin.for = Math.min(24, fin.for + 4); fin.cos = Math.min(24, fin.cos + 4); }
    return fin;
  };

  /* ---------- calcolo completo ---------- */
  const profArmi = (ch, classi, razza, sub, arma) => {
    const lista = [];
    classi.forEach((c) => lista.push(...c.def.armi));
    if (razza && razza.armi) lista.push(...razza.armi);
    if (sub && sub.armi) lista.push(...sub.armi);
    return lista.some((x) => x === arma.cat || x.toLowerCase() === arma.nome.toLowerCase());
  };
  const profArmature = (classi, razza, sub, tipo) => {
    if (!tipo) return true;
    const lista = [];
    classi.forEach((c) => lista.push(...c.def.armature));
    if (sub && sub.armature) lista.push(...sub.armature);
    return lista.includes(tipo);
  };

  M.derive = function (ch) {
    const razza = D.razza(ch.razza); const sub = razza && razza.sub ? razza.sub.find((s) => s.id === ch.sub) || null : null;
    const sfondo = D.sfondo(ch.sfondo);
    const classi = M.contaClassi(ch); const tot = ch.livelli.length; const pb = M.pb(tot);
    const fin = M.finali(ch); const mods = {}; D.ABIL.forEach((a) => (mods[a] = M.mod(fin[a])));
    const prima = classi[0];
    const r = { razza, sub, sfondo, classi, tot, pb, fin, mods };

    // Tiri salvezza
    const sal = new Set(prima ? prima.def.salvezze : []);
    classi.forEach((c) => {
      if (c.id === 'monaco' && c.livello >= 14) D.ABIL.forEach((a) => sal.add(a));
      if (c.id === 'ladro' && c.livello >= 15) sal.add('sag');
    });
    r.salvezze = D.ABIL.map((a) => ({ car: a, comp: sal.has(a), bonus: mods[a] + (sal.has(a) ? pb : 0) }));

    // Abilità
    const comp = new Set();
    if (sfondo) sfondo.abilita.forEach((x) => comp.add(x));
    if (razza && razza.abilita) razza.abilita.forEach((x) => comp.add(x));
    (ch.scelteRazza.abilita || []).forEach((x) => comp.add(x));
    (ch.abilita || []).forEach((x) => comp.add(x));
    const mae = new Set((ch.maestrie || []).filter((x) => comp.has(x)));
    const tuttofare = classi.some((c) => c.id === 'bardo' && c.livello >= 2);
    r.abilita = D.ABILITA.map((s) => {
      const c = comp.has(s.id); const m = mae.has(s.id);
      const b = mods[s.car] + (m ? 2 * pb : c ? pb : tuttofare ? Math.floor(pb / 2) : 0);
      return { id: s.id, nome: s.nome, car: s.car, comp: c, mae: m, bonus: b };
    });
    r.compAbilita = comp;
    r.percezionePassiva = 10 + r.abilita.find((s) => s.id === 'percezione').bonus;

    // Punti ferita
    let pf = 0; const dv = {};
    ch.livelli.forEach((cid, i) => {
      const c = D.classe(cid);
      dv[c.dado] = (dv[c.dado] || 0) + 1;
      const base = i === 0 ? c.dado : Math.floor(c.dado / 2) + 1;
      pf += Math.max(1, base + mods.cos);
    });
    let extra = (sub && sub.pfLivello ? sub.pfLivello : 0);
    classi.forEach((c) => { if (c.sottoclasseAttiva && c.sub && c.sub.pfLivello) extra += c.sub.pfLivello; });
    const robusti = Object.keys(ch.asi || {}).filter((l) => +l <= tot && ch.asi[l].tipo === 'talento' && ch.asi[l].talento === 'Robusto').length;
    extra += robusti * 2;
    r.pfExtraLivello = extra;
    r.pf = pf + extra * tot;
    r.dadiVita = Object.keys(dv).sort((a, b) => b - a).map((d) => dv[d] + 'd' + d).join(' + ');

    // Classe Armatura
    const armor = D.armatura(ch.armatura || 'nessuna') || D.ARMATURE[0];
    const scudo = !!ch.scudo; const avvisi = [];
    let ca;
    if (armor.id === 'nessuna') {
      const opz = [10 + mods.des];
      if (classi.some((c) => c.id === 'barbaro')) opz.push(10 + mods.des + mods.cos);
      if (classi.some((c) => c.id === 'monaco') && !scudo) opz.push(10 + mods.des + mods.sag);
      classi.forEach((c) => { if (c.sottoclasseAttiva && c.sub && c.sub.caBase) opz.push(c.sub.caBase.base + mods[c.sub.caBase.car]); });
      ca = Math.max(...opz);
    } else {
      ca = armor.base + (armor.max === 99 ? mods.des : Math.min(mods.des, armor.max));
      if (!profArmature(classi, razza, sub, armor.tipo)) avvisi.push('Non hai competenza con le armature ' + armor.tipo + ': svantaggio a prove di For/Des, attacchi e niente incantesimi.');
      if (armor.forza && fin.for < armor.forza) avvisi.push('Servirebbe Forza ' + armor.forza + ': velocità −3 m.');
      if (armor.svant) avvisi.push(armor.nome + ' impone svantaggio alle prove di Furtività.');
      if (ch.stile === 'difesa') ca += 1;
    }
    if (scudo) {
      ca += 2;
      if (!profArmature(classi, razza, sub, 'scudi')) avvisi.push('Non hai competenza con gli scudi.');
    }
    r.ca = ca; r.avvisiCA = avvisi; r.armatura = armor;

    // Velocità
    let vel = (sub && sub.velocita) || (razza ? razza.velocita : 9);
    const mon = classi.find((c) => c.id === 'monaco');
    if (mon && armor.id === 'nessuna' && !scudo) vel += mon.livello >= 18 ? 9 : mon.livello >= 14 ? 7.5 : mon.livello >= 10 ? 6 : mon.livello >= 6 ? 4.5 : mon.livello >= 2 ? 3 : 0;
    const bar = classi.find((c) => c.id === 'barbaro');
    if (bar && bar.livello >= 5 && armor.tipo !== 'pesanti') vel += 3;
    r.velocita = vel;
    r.iniziativa = mods.des;

    // Attacchi per azione
    let att = 1;
    classi.forEach((c) => {
      if (['barbaro', 'monaco', 'paladino', 'ranger'].includes(c.id) && c.livello >= 5) att = Math.max(att, 2);
      if (c.id === 'guerriero') att = Math.max(att, c.livello >= 20 ? 4 : c.livello >= 11 ? 3 : c.livello >= 5 ? 2 : 1);
    });
    r.attacchiPerAzione = att;

    // Armi
    const monaco = classi.find((c) => c.id === 'monaco');
    const dadoMonaco = monaco ? (monaco.livello >= 17 ? '1d10' : monaco.livello >= 11 ? '1d8' : monaco.livello >= 5 ? '1d6' : '1d4') : null;
    r.attacchi = (ch.armi || []).map((id) => D.arma(id)).filter(Boolean).map((w) => {
      let car;
      const accurata = w.prop.includes('accurata');
      if (w.tipo === 'distanza') car = 'des';
      else if (accurata || (monaco && (w.cat === 'semplice' || w.id === 'spada corta'))) car = mods.des > mods.for ? 'des' : 'for';
      else car = 'for';
      const prof = profArmi(ch, classi, razza, sub, w);
      let bonusAtt = mods[car] + (prof ? pb : 0) + (ch.stile === 'arcieria' && w.tipo === 'distanza' ? 2 : 0);
      let dado = w.dado; let flat = mods[car];
      if (w.id === 'pugno') { dado = dadoMonaco || '1'; }
      if (ch.stile === 'duellare' && w.tipo === 'mischia' && !w.prop.includes('a due mani') && !w.prop.includes('pesante')) flat += 2;
      const dmg = dado === '1' ? String(Math.max(1, 1 + flat)) : dado + (flat ? M.fmt(flat) : '');
      return { id: w.id, nome: w.nome, bonus: bonusAtt, danno: dmg + ' ' + w.dtipo, prop: w.prop.join(', '), prof };
    });

    // Incantesimi
    r.incantesimi = M.calcolaIncantesimi(ch, classi, mods, pb);
    r.incRazza = M.incantesimiRazza(ch, razza, sub, mods, pb, tot);

    // Risorse e privilegi
    r.risorse = M.risorse(classi, mods, pb, ch);
    r.privilegi = [];
    classi.forEach((c) => {
      c.def.tratti.filter((t) => t[0] <= c.livello).forEach((t) => r.privilegi.push({ fonte: c.def.nome + ' ' + t[0], nome: t[1], desc: t[2] }));
      if (c.sottoclasseAttiva && c.sub) {
        r.privilegi.push({ nascosto: true, fonte: c.def.nome, nome: c.def.sottoclasse.titolo + ': ' + c.sub.nome, desc: (c.sub.tratti || []).filter((t) => t[0] <= c.livello).map((t) => t[1]).join(', ') });
        (c.sub.tratti || []).filter((t) => t[0] <= c.livello).forEach((t) => r.privilegi.push({ fonte: c.sub.nome + ' ' + t[0], nome: t[1], desc: t[2] }));
        if (c.id === 'guerriero' && c.sub.id === 'maestro') (ch.manovre || []).slice(0, D.manovreMax(c.livello)).map((id) => D.MANOVRE.find((x) => x[0] === id)).filter(Boolean).forEach((x) => r.privilegi.push({ fonte: 'Manovra', nome: 'Manovra: ' + x[1], desc: x[2] }));
        if (c.id === 'monaco' && c.sub.id === 'elementi') (ch.discipline || []).slice(0, D.discMonacoMax(c.livello)).map((id) => D.DISC_MONACO.find((x) => x[0] === id)).filter((x) => x && x[2] <= c.livello).forEach((x) => r.privilegi.push({ fonte: 'Disciplina', nome: 'Disciplina: ' + x[1] + ' (' + x[3] + ' ki)', desc: x[4] }));
      }
    });
    classi.forEach((c) => D.scelteDi(c).forEach((g) => M.sceltiValidi(ch, c, g).forEach((o) => {
      let desc = o.desc;
      if (g.id === 'terreno') { const sp = (D.INC_SUB['terreno/' + o.id] || []).map((l) => l.map((id) => (D.incantesimo(id) || {}).nome).join(' e ')); desc = 'Incantesimi del circolo sempre preparati: ' + sp.join('; ') + '.'; }
      r.privilegi.push({ fonte: g.nome, nome: g.nome + ': ' + o.nome, desc });
    })));
    r.incSub = M.incantesimiSub(ch, classi);
    if (ch.opt && D.OPZIONALI) {
      const sost = new Set();
      D.OPZIONALI.filter((o) => ch.opt[o.id] && D.fonteOk(ch, o.fonte)).forEach((o) => {
        const k = classi.find((x) => x.id === o.cl); if (!k || k.livello < o.liv || (o.sub && !(k.sub && k.sub.id === o.sub))) return;
        const p = { fonte: 'Opzionale ' + D.fonteSigla(o.fonte) + ' ' + o.liv, nome: o.nome, desc: o.desc };
        if (o.usi) { const n = o.usi(k.livello, mods, pb); if (n > 0 && n <= 20) p.usi = n; }
        r.privilegi.push(p); (o.sost || []).forEach((n) => sost.add(n));
      });
      if (sost.size) r.privilegi = r.privilegi.filter((p) => !sost.has(p.nome) || (p.fonte || '').indexOf('Opzionale') === 0);
    }
    if (ch.stile) { const s = D.STILI.find((x) => x[0] === ch.stile); if (s) r.privilegi.push({ fonte: 'Stile', nome: 'Stile di Combattimento: ' + s[1], desc: s[2] }); }
    r.tratti = [];
    if (razza) { razza.tratti.forEach((t) => r.tratti.push({ nome: t[0], desc: t[1] })); }
    if (sub) sub.tratti.forEach((t) => r.tratti.push({ nome: t[0], desc: t[1] }));
    if (razza && razza.drago) {
      const d = D.DRAGHI.find((x) => x[0] === ch.scelteRazza.drago) || D.DRAGHI[7];
      r.tratti.push({ nome: 'Discendenza: drago ' + d[0], desc: 'Soffio e resistenza: ' + d[1] + '. CD soffio = ' + (8 + mods.cos + pb) + '.' });
    }
    r.talenti = Object.keys(ch.asi || {}).filter((l) => +l <= tot && ch.asi[l].tipo === 'talento' && ch.asi[l].talento).map((l) => ({ liv: +l, nome: ch.asi[l].talento, desc: (D.TALENTI_DESC || {})[ch.asi[l].talento] || '' }));
    if (razza && razza.talentoLibero && (ch.scelteRazza || {}).talento) r.talenti.unshift({ liv: 1, nome: ch.scelteRazza.talento, desc: (D.TALENTI_DESC || {})[ch.scelteRazza.talento] || '' });

    // Privilegi: valori al livello attuale, voci ridondanti nascoste, usi da segnare
    (function () {
      const dm = (L) => (L >= 17 ? 'd10' : L >= 11 ? 'd8' : L >= 5 ? 'd6' : 'd4');
      const cs = (n) => (n >= 0 ? '+' + n : String(n));
      const agg = {
        'Ira': (L) => 'Azione bonus, dura 1 minuto: vantaggio alle prove e ai TS di Forza, danni in mischia con Forza ' + (L >= 16 ? '+4' : L >= 9 ? '+3' : '+2') + ', resistenza a danni contundenti/perforanti/taglienti. Non puoi lanciare incantesimi. Usi: ' + (L >= 20 ? 'illimitati' : (L >= 17 ? 6 : L >= 12 ? 5 : L >= 6 ? 4 : L >= 3 ? 3 : 2) + ' per riposo lungo') + '.',
        'Critico Brutale': (L) => 'Sui critici in mischia tiri ' + (L >= 17 ? '3 dadi' : L >= 13 ? '2 dadi' : '1 dado') + ' di danno extra.',
        'Ispirazione Bardica': (L) => 'Azione bonus: un alleato entro 18 m aggiunge ' + (L >= 15 ? 'd12' : L >= 10 ? 'd10' : L >= 5 ? 'd8' : 'd6') + ' a una prova, TS o attacco. Usi = mod. Carisma (' + Math.max(1, mods.car) + ')' + (L >= 5 ? ', riposo breve.' : ', riposo lungo.'),
        'Canto di Riposo': (L) => 'Chi spende Dadi Vita nel riposo breve con te recupera ' + (L >= 17 ? 'd12' : L >= 13 ? 'd10' : L >= 9 ? 'd8' : 'd6') + ' PF in più.',
        'Attacco Furtivo': (L) => 'Danni extra ' + Math.ceil(L / 2) + 'd6, una volta per turno, con vantaggio o con un alleato adiacente al bersaglio (arma accurata o a distanza).',
        'Arti Marziali': (L) => 'Attacchi senz’armi e armi da monaco (senza armatura né scudo): usi Destrezza e il danno è 1' + dm(L) + ' (cresce al 5°, 11°, 17°). Dopo l’azione Attacco, un attacco senz’armi come azione bonus.',
        'Ki': (L) => L + ' punti ki (CD ' + (8 + pb + mods.sag) + '), si ricaricano con un riposo breve. Raffica di Colpi: 1 ki, dopo l’azione Attacco fai 2 attacchi senz’armi come azione bonus. Difesa Paziente: 1 ki, Schivata come azione bonus. Passo del Vento: 1 ki, Disimpegno o Scatto come azione bonus e salto raddoppiato.',
        'Deviare Proiettili': (L) => 'Reazione: riduci il danno di un attacco a distanza di 1d10 ' + cs(mods.des + L) + '.',
        'Caduta Lenta': (L) => 'Reazione: riduci il danno da caduta di ' + (5 * L) + '.',
        'Colpo Stordente': () => 'Spendi 1 ki dopo un colpo in mischia: TS Cos (CD ' + (8 + pb + mods.sag) + ') o il bersaglio è stordito fino alla fine del tuo prossimo turno.',
        'Imposizione delle Mani': (L) => 'Riserva di ' + (5 * L) + ' PF per curare (anche malattie e veleno, 5 PF per volta); si ricarica con un riposo lungo.',
        'Recuperare Energie': (L) => 'Azione bonus: recuperi 1d10 + ' + L + ' PF (1/riposo breve).',
        'Fonte di Magia': (L) => L + ' punti stregoneria (riposo lungo): convertili in slot o viceversa.',
        'Attacco Extra': (L, id) => (id === 'guerriero' ? (L >= 20 ? 4 : L >= 11 ? 3 : 2) : 2) + ' attacchi con l’azione di Attacco.',
      };
      const nascondi = /^(Difesa Senza Armatura|Movimento Senza Armatura|Movimento Veloce)$/;
      const usi = {}; (r.risorse || []).forEach((x) => { usi[x[0].split(' – ').pop()] = x[2]; });
      r.privilegi.forEach((p) => {
        const m = /^(.+) (\d+)$/.exec(p.fonte || ''); if (!m) return;
        const cl = classi.find((c) => c.def.nome === m[1]); if (!cl) return;
        if (nascondi.test(p.nome)) { p.nascosto = true; return; }
        if (agg[p.nome]) p.desc = agg[p.nome](cl.livello, cl.id);
        if (p.nome === 'Incanalare Divinità') p.desc = 'Usi di energia divina: ' + (cl.id === 'paladino' ? 1 : (cl.livello >= 18 ? 3 : cl.livello >= 6 ? 2 : 1)) + ' per riposo breve.';
        if (usi[p.nome] > 0 && usi[p.nome] <= 20) p.usi = usi[p.nome];
      });
      r.privilegi.forEach((p) => {
        if (p.usi || !D.RIS_PRIV) return;
        const m = /^(.+) (\d+)$/.exec(p.fonte || ''); if (!m) return;
        const cl = classi.find((c) => c.def.nome === m[1] || (c.sub && c.sub.nome === m[1])); if (!cl) return;
        const rp = D.RIS_PRIV[cl.id + '/' + p.nome]; if (!rp) return;
        const n = rp(cl.livello, mods, pb); if (n > 0 && n <= 20) p.usi = n;
      });
      const mon = classi.find((c) => c.id === 'monaco');
      if (mon && mon.livello >= 9) r.privilegi.push({ fonte: 'Monaco 9', nome: 'Corsa su Pareti e Liquidi', desc: 'Nel tuo movimento puoi correre su superfici verticali e sui liquidi senza cadere o affondare (se termini il turno su una superficie non solida cadi).' });
    })();

    // Lingue e competenze (testo)
    // voci già gestite altrove (abilità, competenze, velocità, incantesimi, lingue): non servono nel riquadro "Privilegi e tratti"
    const RIDONDANTI = /^(Sensi Acuti|Minaccioso|Versatilità|Versatilità nelle Abilità|Piede Lesto|Lingua Extra|Trucchetto|Competenza negli Strumenti|Retaggio Infernale|Magia Drow|Illusionista Nato|Druidico|Gergo Ladresco|Addestramento (con le Armi|da Combattimento|con le Armature))/;
    r.tratti.forEach((t) => { if (RIDONDANTI.test(t.nome)) t.nascosto = true; });
    r.privilegi.forEach((p) => { if (/^(Druidico|Gergo Ladresco|Incantesimi del Circolo|Lista Ampliata degli Incantesimi)$/.test(p.nome)) p.nascosto = true; });
    const lingue = [];
    let slot = 0;
    const agg = (arr) => (arr || []).forEach((x) => { if (/a scelta/i.test(x)) slot++; else lingue.push(x); });
    agg(razza && razza.lingue); agg(sub && sub.lingue);
    if (sfondo && sfondo.altro) { const mm = sfondo.altro.match(/(\d+|un[ao]?|due)\s+lingu/i); if (mm) slot += /^\d+$/.test(mm[1]) ? +mm[1] : /^due$/i.test(mm[1]) ? 2 : 1; }
    if (classi.some((c) => c.id === 'druido')) lingue.push('Druidico');
    if (classi.some((c) => c.id === 'ladro')) lingue.push('Gergo ladresco');
    const sc = (ch.lingue || []).slice(0, slot);
    for (let i = 0; i < slot; i++) if (sc[i] && !lingue.includes(sc[i])) lingue.push(sc[i]);
    r.lingue = lingue; r.lingueSlot = slot; r.lingueFisse = lingue.filter((x) => !(ch.lingue || []).slice(0, slot).includes(x));
    const armiC = new Set(); const armatC = new Set();
    classi.forEach((c) => { c.def.armi.forEach((x) => armiC.add(x === 'semplice' ? 'Armi semplici' : x === 'da guerra' ? 'Armi da guerra' : x)); c.def.armature.forEach((x) => armatC.add(x === 'scudi' ? 'Scudi' : 'Armature ' + x)); });
    if (razza && razza.armi) razza.armi.forEach((x) => armiC.add(x));
    if (sub && sub.armi) sub.armi.forEach((x) => armiC.add(x));
    if (sub && sub.armature) sub.armature.forEach((x) => armatC.add('Armature ' + x));
    r.competenze = { armi: [...armiC], armature: [...armatC], altro: [(sfondo ? sfondo.altro : '').replace(/,?\s*(\d+|un[ao]?|due)\s+lingu\w*( a scelta)?/i, '').replace(/^\s*,\s*/, '').trim(), razza && razza.id === 'nano' ? 'Uno strumento da artigiano a scelta (fabbro, birraio o scalpellino)' : ''].filter(Boolean).join('; ') || '—' };

    return r;
  };

  /* ---------- incantesimi ---------- */
  // incantesimi concessi dalla razza (Tiefling, Drow, Alto Elfo, Gnomo delle Foreste)
  M.incantesimiRazza = function (ch, razza, sub, mods, pb, tot) {
    const def = (sub && sub.incRazza) || (razza && razza.incRazza); if (!def) return null;
    const car = def.car; const out = { car, cd: 8 + pb + mods[car], att: pb + mods[car], voci: [], scelta: null };
    def.lista.forEach((x) => { const sp = D.incantesimo(x.id); if (sp) out.voci.push({ id: x.id, nome: sp.nome, liv: x.liv, spLiv: sp.liv, uso: x.uso || 0, slot: x.slot || sp.liv, disp: tot >= x.liv }); });
    if (def.scelta) {
      const idc = (ch.scelteRazza || {}).trucchetto; const sp = idc && D.incantesimo(idc);
      out.scelta = { cl: def.scelta.cl, liv: def.scelta.liv, id: sp ? idc : '' };
      if (sp) out.voci.push({ id: idc, nome: sp.nome, liv: def.scelta.liv, spLiv: 0, uso: 0, slot: 0, disp: tot >= def.scelta.liv });
    }
    return out;
  };
  /* opzioni scelte (valide per livello e patto) di un gruppo di scelte guidate, nel numero consentito */
  M.sceltiValidi = function (ch, k, g) {
    const sel = ((ch.scelte || {})[g.id]) || [];
    const ok = D.opzioniScelta(g, k, ch).filter((o) => o.ok);
    return sel.map((id) => ok.find((o) => o.id === id)).filter(Boolean).slice(0, g.n(k.livello));
  };
  /* elimina le scelte guidate non più valide (cambio di patto, sottoclasse o classe) */
  M.potaScelte = function (ch) {
    ch.scelte = ch.scelte || {};
    const attivi = new Set();
    M.contaClassi(ch).forEach((k) => D.scelteDi(k).forEach((g) => { attivi.add(g.id); ch.scelte[g.id] = M.sceltiValidi(ch, k, g).map((o) => o.id); }));
    Object.keys(ch.scelte).forEach((id) => { if (!attivi.has(id)) delete ch.scelte[id]; });
  };
  /* incantesimi sempre preparati di dominio, giuramento e circolo (Terra) */
  M.incantesimiSub = function (ch, classi) {
    const voci = [];
    classi.forEach((c) => {
      if (!c.sottoclasseAttiva || !c.sub) return;
      let chiave = c.id + '/' + c.sub.id; let fonte = c.sub.nome;
      if (c.id === 'druido' && c.sub.id === 'terra') { const t = ((ch.scelte || {}).terreno || [])[0]; if (!t) return; chiave = 'terreno/' + t; fonte = 'Circolo della Terra (' + (D.TERRENI.find((x) => x[0] === t) || [0, t])[1] + ')'; }
      const tab = D.INC_SUB[chiave]; const livs = (D.INC_SUB_LIV_KEY && D.INC_SUB_LIV_KEY[chiave]) || D.INC_SUB_LIV[c.id]; if (!tab || !livs) return;
      tab.forEach((par, i) => par.forEach((id) => { const sp = D.incantesimo(id); if (sp) voci.push({ id, nome: sp.nome, spLiv: sp.liv, fonte, liv: livs[i], classe: c.def.nome, disp: c.livello >= livs[i] }); }));
    });
    /* incantesimi che dipendono da una scelta (es. affinità dell'Anima Divina) */
    classi.forEach((c) => {
      if (!c.sottoclasseAttiva || !c.sub) return;
      const sc = D.INC_SUB_SCELTA && D.INC_SUB_SCELTA[c.id + '/' + c.sub.id]; if (!sc) return;
      const t = ((ch.scelte || {})[sc.gruppo] || [])[0]; const lst = t && sc.mappa[t]; if (!lst) return;
      lst.forEach((id) => { const sp = D.incantesimo(id); if (sp) voci.push({ id, nome: sp.nome, spLiv: sp.liv, fonte: c.sub.nome, liv: sc.liv, classe: c.def.nome, disp: c.livello >= sc.liv }); });
    });
    (D.OPZIONALI || []).filter((o) => o.inc && ch.opt && ch.opt[o.id] && D.fonteOk(ch, o.fonte)).forEach((o) => {
      const c = classi.find((x) => x.id === o.cl); if (!c || c.livello < o.liv) return;
      o.inc.forEach((e) => { const id = typeof e[1] === 'string' && D.incantesimo(e[1]) ? e[1] : null; const sp = id && D.incantesimo(id); if (sp) voci.push({ id, nome: sp.nome, spLiv: sp.liv, fonte: o.nome, liv: e[0], classe: c.def.nome, disp: c.livello >= e[0] }); });
    });
    return voci.length ? { voci } : null;
  };
  M.calcolaIncantesimi = function (ch, classi, mods, pb) {
    const lista = []; let contrib = 0; let nCasters = 0; let unico = null;
    classi.forEach((c) => {
      const inc = c.incantatore; if (!inc) return;
      const L = c.livello; const m = mods[inc.car];
      const info = { id: c.id, classe: c.def.nome, car: inc.car, cd: 8 + pb + m, att: pb + m, tipo: inc.tipo };
      info.lista = inc.tipo === 'terzo' ? 'mago' : c.id; // lista incantesimi da cui si sceglie
      info.consigli = inc.tipo === 'terzo' ? 'terzo' : c.id;
      info.livMax = inc.tipo === 'completo' ? Math.min(9, Math.ceil(L / 2))
        : inc.tipo === 'meta' ? Math.min(5, Math.floor((L + 3) / 4))
          : inc.tipo === 'terzo' ? (L < 7 ? 1 : L < 13 ? 2 : L < 19 ? 3 : 4)
            : D.SLOT_PATTO[L - 1][1];
      info.livClasse = L;
      if (c.id === 'warlock' && c.sub && D.INC_SUB['warlock/' + c.sub.id]) info.extra = [].concat(...D.INC_SUB['warlock/' + c.sub.id].slice(0, info.livMax));
      if (D.INC_FONTE) { const lv = (i) => { const sp = D.INCANTESIMI.find((x) => x.id === i); return sp ? sp.liv : 99; }; Object.keys(D.INC_FONTE).forEach((f) => { if (D.fonteOk(ch, f) && D.INC_FONTE[f][c.id]) info.extra = (info.extra || []).concat(D.INC_FONTE[f][c.id].filter((i) => lv(i) <= info.livMax)); }); }
      if (c.id === 'warlock' && c.sub && c.sub.id === 'genio') { const t = ((ch.scelte || {}).tipogenio || [])[0]; const g = D.GENIO_TIPI && D.GENIO_TIPI[t]; if (g) info.extra = (info.extra || []).concat([].concat(...g.inc.slice(0, info.livMax)).filter((i) => !(info.extra || []).includes(i))); }
      if (c.id === 'stregone' && c.sub && c.sub.id === 'divina') info.listaAlt = 'chierico';
      if (c.id === 'ladro' && c.sub && c.sub.id === 'mistificatore') { info.fissi = ['mano-magica']; info.scuole = ['Ammaliamento', 'Illusione']; }
      if (c.id === 'guerriero' && c.sub && c.sub.id === 'cavaliere') { info.scuole = ['Abiurazione', 'Invocazione']; }
      if (info.scuole) info.liberi = 1 + (L >= 8) + (L >= 14) + (L >= 20);
      if (inc.trucchetti) info.trucchetti = (D.TRUCCHETTI[inc.trucchetti] || [])[L - 1] || 0;
      if (inc.conosciuti) info.conosciuti = (D.CONOSCIUTI[inc.conosciuti] || [])[L - 1] || 0;
      if (info.fissi) {
        ch.inc = ch.inc || {}; const se = (ch.inc[c.id] = ch.inc[c.id] || { truc: [], conos: [], libro: [], prep: [] });
        info.fissi.forEach((id) => { if (!se.truc.includes(id)) se.truc.unshift(id); });
        if (info.trucchetti != null && se.truc.length > info.trucchetti) se.truc = se.truc.slice(0, info.trucchetti);
      }
      if (inc.preparati) info.preparati = Math.max(1, m + (inc.tipo === 'meta' ? Math.floor(L / 2) : L));
      if (inc.libro) info.libro = 6 + 2 * (L - 1);
      lista.push(info);
      if (inc.tipo === 'completo') { contrib += L; nCasters++; unico = ['completo', L]; }
      else if (inc.tipo === 'meta') { contrib += inc.su ? Math.ceil(L / 2) : Math.floor(L / 2); nCasters++; unico = ['meta', L]; }
      else if (inc.tipo === 'terzo') { contrib += Math.floor(L / 3); nCasters++; unico = ['terzo', L]; }
      else if (inc.tipo === 'patto') { info.patto = D.SLOT_PATTO[L - 1]; }
    });
    let slot = [];
    if (nCasters === 1) {
      const [t, L] = unico;
      const lv = t === 'completo' ? L : t === 'meta' ? Math.ceil(L / 2) : Math.ceil(L / 3);
      slot = lv > 0 ? D.SLOT_COMPLETO[lv - 1].slice() : [];
    } else if (nCasters > 1) {
      slot = contrib > 0 ? D.SLOT_COMPLETO[Math.min(20, contrib) - 1].slice() : [];
    }
    return { classi: lista, slot, multiclasse: nCasters > 1 };
  };

  /* ---------- risorse di classe ---------- */
  M.risorse = function (classi, mods, pb, ch) {
    const out = [];
    classi.forEach((c) => {
      const L = c.livello; const n = c.def.nome;
      switch (c.id) {
        case 'barbaro': out.push([n + ' – Ira', (L >= 20 ? 'illimitate' : L >= 17 ? 6 : L >= 12 ? 5 : L >= 6 ? 4 : L >= 3 ? 3 : 2) + ' usi/riposo lungo, danni in Ira ' + (L >= 16 ? '+4' : L >= 9 ? '+3' : '+2'), L >= 20 ? 0 : L >= 17 ? 6 : L >= 12 ? 5 : L >= 6 ? 4 : L >= 3 ? 3 : 2]); break;
        case 'bardo': out.push([n + ' – Ispirazione Bardica', Math.max(1, mods.car) + ' usi, ' + (L >= 15 ? 'd12' : L >= 10 ? 'd10' : L >= 5 ? 'd8' : 'd6') + (L >= 5 ? ' (riposo breve)' : ' (riposo lungo)'), Math.max(1, mods.car)]); break;
        case 'chierico': if (L >= 2) out.push([n + ' – Incanalare Divinità', (L >= 18 ? 3 : L >= 6 ? 2 : 1) + ' uso/i per riposo breve', L >= 18 ? 3 : L >= 6 ? 2 : 1]); if (L >= 5) out.push([n + ' – Distruggere Non Morti', 'GS ' + (L >= 17 ? 4 : L >= 14 ? 3 : L >= 11 ? 2 : L >= 8 ? 1 : '1/2')]); break;
        case 'druido': if (L >= 2) out.push([n + ' – Forma Selvatica', '2 usi/riposo breve, GS max ' + (L >= 8 ? '1 (con volo)' : L >= 4 ? '1/2 (no volo)' : '1/4 (no volo né nuoto)'), 2]); break;
        case 'guerriero':
          out.push([n + ' – Recuperare Energie', '1d10 + ' + L + ' PF (1/riposo breve)', 1]);
          if (L >= 2) out.push([n + ' – Azione Impetuosa', (L >= 17 ? 2 : 1) + ' uso/i per riposo breve', L >= 17 ? 2 : 1]);
          if (L >= 9) out.push([n + ' – Indomito', (L >= 17 ? 3 : L >= 13 ? 2 : 1) + ' uso/i per riposo lungo', L >= 17 ? 3 : L >= 13 ? 2 : 1]);
          break;
        case 'ladro': out.push([n + ' – Attacco Furtivo', Math.ceil(L / 2) + 'd6']); break;
        case 'mago': out.push([n + ' – Recupero Arcano', 'slot recuperati fino a livello totale ' + Math.ceil(L / 2) + ' (1/giorno)', 1]); break;
        case 'monaco':
          out.push([n + ' – Arti Marziali', 'dado ' + (L >= 17 ? 'd10' : L >= 11 ? 'd8' : L >= 5 ? 'd6' : 'd4')]);
          if (L >= 2) out.push([n + ' – Ki', L + ' punti, CD ' + (8 + pb + mods.sag) + ' (riposo breve)', L]);
          break;
        case 'paladino':
          out.push([n + ' – Imposizione delle Mani', 5 * L + ' PF di riserva (riposo lungo)']);
          if (L >= 3) out.push([n + ' – Incanalare Divinità', '1 uso/riposo breve', 1]);
          if (L >= 6) out.push([n + ' – Aura di Protezione', '+' + Math.max(1, mods.car) + ' ai TS, raggio ' + (L >= 18 ? '9 m' : '3 m')]);
          break;
        case 'ranger': out.push([n + ' – Nemici/Terreni prescelti', (L >= 14 ? 3 : L >= 6 ? 2 : 1) + ' nemici, ' + (L >= 10 ? 3 : L >= 6 ? 2 : 1) + ' terreni']); break;
        case 'stregone': if (L >= 2) out.push([n + ' – Fonte di Magia', L + ' punti stregoneria (riposo lungo)', L]); if (L >= 3) out.push([n + ' – Metamagia', (L >= 17 ? 4 : L >= 10 ? 3 : 2) + ' opzioni']); break;
        case 'warlock': if (L >= 2) out.push([n + ' – Suppliche Occulte', D.INVOCAZIONI[L - 1] + ' conosciute']); break;
      }
      if (D.RIS_CLASSE && D.RIS_CLASSE[c.id]) D.RIS_CLASSE[c.id](c, mods, pb, ch).forEach((x) => out.push(x));
    });
    return out;
  };

  /* ---------- CONSIGLI: distribuzione dei punteggi ---------- */
  M.prioritaPG = function (ch) {
    const c = D.classe(ch.livelli[0]);
    if (c.prioritaAlt && ch.variante === 'alt') return c.prioritaAlt.lista;
    return c.priorita;
  };

  // bonus liberi consigliati (es. Mezzelfo): i due punteggi più utili per la classe
  M.consigliaBonusLiberi = function (ch) {
    const r = D.razza(ch.razza); if (!r || !r.bonusLiberi) return [];
    return M.prioritaPG(ch).filter((a) => !r.bonusLiberi.escludi.includes(a)).slice(0, r.bonusLiberi.n);
  };

  const COSTO = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 };
  M.COSTO = COSTO;
  const PESI = [10, 7, 5, 3, 2, 1];
  const TESTI = [
    'Caratteristica principale: la usi per attaccare, lanciare incantesimi o per le abilità chiave.',
    'Seconda per importanza: sostiene CA, PF o i tiri salvezza più comuni.',
    'Terza: ti tiene in vita senza rubare punti alle principali.',
    'Intermedia: serve per qualche abilità o salvezza.',
    'Bassa: raramente decisiva per questa classe.',
    'La meno utile per questa classe: qui conviene mettere il valore più basso.',
  ];

  M.consigliaPunteggi = function (ch, metodo) {
    metodo = metodo || ch.metodo;
    const prio = M.prioritaPG(ch);
    const br = M.bonusRazza(ch);
    // se la scelta libera non è ancora fatta, simula quella consigliata
    const r = D.razza(ch.razza);
    if (r && r.bonusLiberi && !M.persAttiva(ch) && (ch.scelteRazza.bonusLiberi || []).length < r.bonusLiberi.n) {
      M.consigliaBonusLiberi(ch).forEach((a) => (br[a] = (br[a] || 0) + r.bonusLiberi.valore));
    }
    const valuta = (vals) => { // vals indicizzati come prio
      let s = 0;
      prio.forEach((a, i) => { const f = vals[i] + (br[a] || 0); s += PESI[i] * (2 * M.mod(f) + f * 0.01); });
      return s;
    };
    let migliore = null; let best = -1e9;
    if (metodo === 'punti') {
      const rec = (i, budget, cur) => {
        if (i === 6) { const s = valuta(cur); if (s > best) { best = s; migliore = cur.slice(); } return; }
        for (let v = 8; v <= 15; v++) {
          if (COSTO[v] > budget) break;
          cur[i] = v; rec(i + 1, budget - COSTO[v], cur);
        }
      };
      rec(0, 27, []);
    } else {
      const base = metodo === 'tiri' && ch.tiri.length === 6 ? ch.tiri.slice() : [15, 14, 13, 12, 10, 8];
      const perm = (arr, cur, usati) => {
        if (cur.length === 6) { const s = valuta(cur); if (s > best) { best = s; migliore = cur.slice(); } return; }
        const visti = new Set();
        for (let i = 0; i < 6; i++) {
          if (usati[i] || visti.has(base[i])) continue;
          visti.add(base[i]); usati[i] = true; cur.push(base[i]);
          perm(arr, cur, usati);
          cur.pop(); usati[i] = false;
        }
      };
      perm(base, [], []);
    }
    const punteggi = {}; const motivi = {};
    prio.forEach((a, i) => {
      punteggi[a] = migliore[i];
      const f = migliore[i] + (br[a] || 0);
      let t = TESTI[i];
      if (br[a]) t += ' Con il bonus razziale ' + M.fmt(br[a]) + ' arriva a ' + f + ' (mod. ' + M.fmt(M.mod(f)) + ').';
      else t += ' Modificatore finale ' + M.fmt(M.mod(f)) + '.';
      motivi[a] = t;
    });
    return { punteggi, motivi, ordine: prio, bonus: br };
  };

  // Consiglio per un Aumento di Punteggio
  M.consigliaAsi = function (fin, prio) {
    const aperti = prio.filter((a) => fin[a] < 20);
    const dispari = aperti.slice(0, 4).filter((a) => fin[a] % 2 === 1);
    if (dispari.length >= 2) return { a: dispari[0], b: dispari[1], perche: 'Due punteggi dispari importanti: +1 a ciascuno porta entrambi a un modificatore più alto.' };
    if (dispari.length === 1) {
      const altro = aperti.find((a) => a !== dispari[0] && fin[a] % 2 === 0);
      return { a: dispari[0], b: altro || dispari[0], perche: 'Il punteggio dispari sale subito di modificatore; l\'altro +1 prepara il prossimo salto.' };
    }
    if (aperti.length) return { a: aperti[0], b: aperti[0], perche: 'Il punteggio principale è pari: +2 vale un intero punto di modificatore.' };
    return { a: null, b: null, perche: 'Tutte le caratteristiche importanti sono già a 20: valuta un talento.' };
  };

  const PREF_ABILITA = {
    barbaro: ['atletica', 'percezione', 'sopravvivenza', 'intimidire', 'natura', 'addestrare'],
    bardo: ['persuasione', 'intrattenere', 'inganno', 'percezione', 'intuizione', 'acrobazia', 'furtivita', 'arcano'],
    chierico: ['intuizione', 'persuasione', 'religione', 'medicina', 'storia'],
    druido: ['percezione', 'natura', 'sopravvivenza', 'medicina', 'intuizione', 'arcano'],
    guerriero: ['percezione', 'atletica', 'intimidire', 'acrobazia', 'sopravvivenza', 'intuizione'],
    ladro: ['furtivita', 'percezione', 'rapidita', 'acrobazia', 'inganno', 'intuizione', 'indagare', 'persuasione'],
    mago: ['arcano', 'indagare', 'intuizione', 'storia', 'medicina'],
    monaco: ['acrobazia', 'furtivita', 'atletica', 'intuizione', 'storia'],
    paladino: ['persuasione', 'atletica', 'intuizione', 'intimidire', 'religione'],
    ranger: ['furtivita', 'percezione', 'sopravvivenza', 'natura', 'indagare', 'atletica'],
    stregone: ['persuasione', 'inganno', 'intuizione', 'arcano', 'intimidire'],
    warlock: ['arcano', 'inganno', 'intimidire', 'indagare', 'storia'],
  };

  M.abilitaOpzioni = function (ch) {
    const c = D.classe(ch.livelli[0]);
    return c.abilitaOpz === 'tutte' ? D.ABILITA.map((s) => s.id) : c.abilitaOpz;
  };

  M.abilitaGia = function (ch) { // abilità già date da razza/background
    const s = new Set(); const r = D.razza(ch.razza); const b = D.sfondo(ch.sfondo);
    if (r && r.abilita) r.abilita.forEach((x) => s.add(x));
    if (b) b.abilita.forEach((x) => s.add(x));
    (ch.scelteRazza.abilita || []).forEach((x) => s.add(x));
    return s;
  };

  M.consigliaAbilita = function (ch) {
    const c = D.classe(ch.livelli[0]); const gia = M.abilitaGia(ch); const opz = M.abilitaOpzioni(ch);
    const pref = (PREF_ABILITA[c.id] || []).filter((x) => opz.includes(x) && !gia.has(x));
    const resto = opz.filter((x) => !gia.has(x) && !pref.includes(x));
    return pref.concat(resto).slice(0, c.nAbilita);
  };

  M.maestrieDovute = function (ch) {
    let n = 0; const cnt = {};
    ch.livelli.forEach((cid) => { cnt[cid] = (cnt[cid] || 0) + 1; const m = D.classe(cid).maestria; if (m && m[cnt[cid]]) n += m[cnt[cid]]; });
    return n;
  };

  D.EQUIP = {
    barbaro: { armatura: 'nessuna', scudo: false, armi: ['ascia bipenne', 'giavellotto', 'ascia'] },
    bardo: { armatura: 'cuoio', scudo: false, armi: ['stocco', 'pugnale'] },
    chierico: { armatura: 'scaglie', scudo: true, armi: ['mazza', 'balestra leggera'] },
    druido: { armatura: 'cuoio', scudo: false, armi: ['scimitarra', 'bastone'] },
    guerriero: { armatura: 'maglia', scudo: true, armi: ['spada lunga', 'balestra leggera', 'ascia'] },
    ladro: { armatura: 'cuoio', scudo: false, armi: ['stocco', 'arco corto', 'pugnale'] },
    mago: { armatura: 'nessuna', scudo: false, armi: ['bastone', 'pugnale'] },
    monaco: { armatura: 'nessuna', scudo: false, armi: ['pugno', 'spada corta', 'dardo'] },
    paladino: { armatura: 'maglia', scudo: true, armi: ['spada lunga', 'giavellotto'] },
    ranger: { armatura: 'scaglie', scudo: false, armi: ['spada corta', 'arco lungo'] },
    stregone: { armatura: 'nessuna', scudo: false, armi: ['balestra leggera', 'pugnale'] },
    warlock: { armatura: 'cuoio', scudo: false, armi: ['balestra leggera', 'pugnale'] },
  };

  /* ---------- controllo di completezza ---------- */
  M.valida = function (ch) {
    const out = []; const c = D.classe(ch.livelli[0]); const tot = ch.livelli.length;
    const pun = D.ABIL.map((a) => ch.punteggi[a]);
    out.push({ ok: !!ch.nome.trim(), t: 'Nome del personaggio' });
    out.push({ ok: !!(ch.giocatore.nome.trim() || ch.giocatore.cognome.trim()), t: 'Nome e cognome del giocatore' });
    if (ch.metodo === 'array') out.push({ ok: [...pun].sort((a, b) => b - a).join() === '15,14,13,12,10,8', t: 'Array standard: ogni valore (15,14,13,12,10,8) usato una volta' });
    if (ch.metodo === 'punti') { const sp = pun.reduce((s, v) => s + (COSTO[v] == null ? 99 : COSTO[v]), 0); out.push({ ok: sp <= 27, t: 'Acquisto a punti: ' + sp + '/27 spesi' }); }
    if (ch.metodo === 'tiri') out.push({ ok: ch.tiri.length === 6 && [...pun].sort().join() === [...ch.tiri].sort().join(), t: 'Tiri: assegna tutti e sei i valori ottenuti' });
    const r = D.razza(ch.razza);
    if (r && r.sub && !ch.sub) out.push({ ok: false, t: 'Scegli la sottorazza' });
    if (r && M.persAttiva(ch)) { const a = (ch.scelteRazza.pers || {}).a || {}; const vals = M.valoriIncrementi(ch); const sc = vals.map((v, i) => a[i]).filter(Boolean); out.push({ ok: sc.length === vals.length && new Set(sc).size === sc.length, t: 'Incrementi personalizzati: assegna ogni bonus a una caratteristica diversa' }); }
    else if (r && r.bonusLiberi) out.push({ ok: (ch.scelteRazza.bonusLiberi || []).length === r.bonusLiberi.n, t: 'Scegli i ' + r.bonusLiberi.n + ' bonus razziali liberi' });
    if (r && r.abilitaLibere) out.push({ ok: (ch.scelteRazza.abilita || []).length === r.abilitaLibere, t: 'Scegli le ' + r.abilitaLibere + ' abilità razziali' });
    out.push({ ok: (ch.abilita || []).length === c.nAbilita, t: 'Abilità di classe: ' + (ch.abilita || []).length + '/' + c.nAbilita });
    const md = M.maestrieDovute(ch);
    if (md) out.push({ ok: (ch.maestrie || []).length === md, t: 'Maestrie: ' + (ch.maestrie || []).length + '/' + md });
    M.contaClassi(ch).forEach((k) => {
      if (k.sottoclasseAttiva && !k.sub) out.push({ ok: false, t: k.def.nome + ': scegli ' + k.def.sottoclasse.titolo });
    });
    M.contaClassi(ch).forEach((k) => { if (k.id === 'monaco' && k.sottoclasseAttiva && k.sub && k.sub.id === 'elementi') { const n = D.discMonacoMax(k.livello); const g = (ch.discipline || []).filter((id) => { const x = D.DISC_MONACO.find((y) => y[0] === id); return x && x[2] <= k.livello; }).length; out.push({ ok: g >= n, t: 'Discipline elementali: ' + g + '/' + n }); } });
    M.contaClassi(ch).forEach((k) => { if (k.id === 'guerriero' && k.sottoclasseAttiva && k.sub && k.sub.id === 'maestro') { const n = D.manovreMax(k.livello); const g = (ch.manovre || []).length; out.push({ ok: g >= n, t: 'Manovre: ' + Math.min(g, n) + '/' + n }); } });
    M.contaClassi(ch).forEach((k) => D.scelteDi(k).forEach((g) => {
      const n = g.n(k.livello); const v = M.sceltiValidi(ch, k, g).length;
      out.push({ ok: v >= n, t: g.nome + ': ' + v + '/' + n });
    }));
    M.derive(ch).incantesimi.classi.filter((k) => k.scuole).forEach((k) => {
      const conos = ((ch.inc || {})[k.id] || {}).conos || [];
      const fuori = conos.filter((id) => { const sp = D.incantesimo(id); return sp && !k.scuole.includes(sp.scuola); }).length;
      out.push({ ok: fuori <= k.liberi, t: k.classe + ': incantesimi di scuola libera ' + fuori + '/' + k.liberi + ' (gli altri devono essere di ' + k.scuole.join(' o ').toLowerCase() + ')' });
    });
    const stileClasse = M.contaClassi(ch).find((k) => k.def.stile && k.livello >= (k.def.stileDa || 1));
    if (stileClasse) out.push({ ok: !!ch.stile, t: 'Stile di Combattimento' });
    M.slotAsi(ch).forEach((s) => {
      const e = ch.asi[s.liv];
      const ok = e && ((e.tipo === 'asi' && e.a && e.b) || (e.tipo === 'talento' && e.talento));
      out.push({ ok: !!ok, t: 'Livello ' + s.liv + ': Aumento di Punteggio o Talento' });
    });
    return out;
  };

  /* ---------- salita di livello ---------- */
  M.aggiungiLivello = function (ch, classeId) { ch.livelli.push(classeId); ch.aggiornato = new Date().toISOString(); };
  M.togliLivello = function (ch) {
    if (ch.livelli.length <= 1) return;
    const liv = ch.livelli.length; ch.livelli.pop(); delete ch.asi[liv];
    const usate = new Set(ch.livelli);
    Object.keys(ch.sottoclassi).forEach((k) => { if (!usate.has(k)) delete ch.sottoclassi[k]; });
    ch.aggiornato = new Date().toISOString();
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);

/* Registro dei manuali opzionali.
   Ogni manuale ha un id (es. 'tce'); gli elementi che ne fanno parte (classi, sottoclassi, stili, manovre,
   opzioni di scelta, privilegi opzionali, talenti, incantesimi) portano la proprietà  fonte: '<id>'  e compaiono
   solo se il personaggio ha quel manuale attivo (ch.fonti[<id>]). Per aggiungere un nuovo manuale basta:
   D.registraManuale('id', {nome, sigla, desc}) e poi caricare un file di dati che usa fonte:'id'. */
(function (G) {
  const D = G.DND;
  D.MANUALI_REG = D.MANUALI_REG || {};
  D.registraManuale = (id, info) => { D.MANUALI_REG[id] = Object.assign({ id, nome: id, sigla: id, desc: '', ordine: Object.keys(D.MANUALI_REG).length + 1, elenco: '' }, info); return D.MANUALI_REG[id]; };
  /* insieme dei manuali attivi del personaggio (migra il vecchio flag ch.tasha) */
  D.fonti = (ch) => {
    if (!ch) return {};
    if (!ch.fonti) { ch.fonti = {}; if (ch.tasha) ch.fonti.tce = true; }
    return ch.fonti;
  };
  D.fonteOk = (ch, f) => !f || !!D.fonti(ch)[f];
  D.fonteSigla = (f) => (f && D.MANUALI_REG[f] ? D.MANUALI_REG[f].sigla : '');
  D.manualiLista = () => Object.keys(D.MANUALI_REG).map((k) => D.MANUALI_REG[k]).sort((a, b) => a.ordine - b.ordine);
  D.registraManuale('tce', {
    nome: 'Calderone Omnicomprensivo di Tasha', sigla: 'Tasha',
    desc: 'classe Artefice, 26 nuove sottoclassi, privilegi di classe opzionali, stili di combattimento, manovre, Metamagie, Suppliche e Patto del Talismano, talenti e incantesimi aggiuntivi (testo italiano con l\'errata 08/2022).',
  });
})(typeof window !== 'undefined' ? window : globalThis);

