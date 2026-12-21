/* Forgia il tuo personaggio - interfaccia a passi */
(function (G) {
  'use strict';
  const D = G.DND, M = D.M, FG = G.FG, doc = G.document;
  const BASE = (doc.currentScript && doc.currentScript.dataset.base) || '';
  const LS = 'forgia_eroe_bozza_v1';
  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const $ = (s, r) => (r || doc).querySelector(s);
  const $$ = (s, r) => [...(r || doc).querySelectorAll(s)];
  const sig = (a) => D.ABIL_NOME[a];
  const ACOL = { for: '#c8553a', des: '#5b8c3a', cos: '#d9901a', int: '#4f86c6', sag: '#2f8f89', car: '#7a4a8a' };
  const AB_DESC = {
    for: 'La forza fisica: colpire forte, sollevare, spingere, arrampicarsi.',
    des: 'Agilità e riflessi: schivare, tirare con l’arco, muoversi senza far rumore.',
    cos: 'Robustezza: più punti ferita e più resistenza a fatica e veleni.',
    int: 'Intelligenza: ricordare, studiare, risolvere enigmi. È la magia dei maghi.',
    sag: 'Attenzione e buon senso: notare i pericoli, capire le persone. È la magia di chierici e druidi.',
    car: 'Simpatia e carattere: convincere, ispirare, farsi ascoltare. È la magia di bardi, stregoni e warlock.',
  };
  const SK_DESC = {
    acrobazia: 'Restare in equilibrio, rotolare, saltare fra i tetti.', addestrare: 'Calmare e guidare gli animali.', arcano: 'Sapere cose di magia, incantesimi e creature magiche.',
    atletica: 'Arrampicarsi, nuotare, saltare lontano.', furtivita: 'Muoversi senza farsi vedere né sentire.', indagare: 'Cercare indizi e capire come funzionano le cose.',
    inganno: 'Raccontare bugie convincenti e travestirsi bene.', intimidire: 'Far paura con le parole o con lo sguardo.', intrattenere: 'Cantare, ballare, recitare e far divertire.',
    intuizione: 'Capire se qualcuno mente o cosa sta pensando.', medicina: 'Curare ferite e stabilizzare chi sta male.', natura: 'Conoscere piante, animali e il tempo atmosferico.',
    percezione: 'Notare cose nascoste, rumori e pericoli.', persuasione: 'Convincere gli altri con le parole gentili.', rapidita: 'Scippare, nascondere piccoli oggetti, trucchi di mano.',
    religione: 'Conoscere divinità, riti e simboli sacri.', sopravvivenza: 'Orientarsi, seguire tracce e cavarsela all’aperto.', storia: 'Conoscere il passato, i re e le grandi battaglie.',
  };
  const CL_META = {
    barbaro: { ico: '🪓', ruolo: 'Combattente selvaggio', diff: 1 }, bardo: { ico: '🎻', ruolo: 'Artista magico', diff: 2 }, chierico: { ico: '✨', ruolo: 'Guaritore sacro', diff: 2 },
    druido: { ico: '🌿', ruolo: 'Custode della natura', diff: 3 }, guerriero: { ico: '⚔️', ruolo: 'Maestro delle armi', diff: 1 }, ladro: { ico: '🗝️', ruolo: 'Esperto furtivo', diff: 1 },
    mago: { ico: '📖', ruolo: 'Studioso di magia', diff: 3 }, monaco: { ico: '👊', ruolo: 'Combattente agile', diff: 2 }, paladino: { ico: '🛡️', ruolo: 'Cavaliere sacro', diff: 2 },
    ranger: { ico: '🏹', ruolo: 'Esploratore', diff: 2 }, stregone: { ico: '🔥', ruolo: 'Mago per nascita', diff: 2 }, warlock: { ico: '🌙', ruolo: 'Patto misterioso', diff: 2 },
  };
  const DIFF = ['', 'Facile da giocare', 'Media', 'Più impegnativa'];
  const LIVELLI = ['', 'Si comincia: tutti gli eroi nuovi partono da qui.', 'Hai già un po’ di esperienza e un nuovo potere.', 'Arriva la tua specialità: scegli il tuo cammino.', 'Più forte: puoi aumentare le tue caratteristiche.', 'Grande salto: attacchi e magie molto più potenti.'];
  const RZ_FILE = { mezzorco: 'mezzo-orco' };
  const ritratto = (ch, razza, classe, gen) => ch && ch.immagine ? ch.immagine : BASE + 'ritratti/' + (RZ_FILE[razza] || razza) + '-' + (classe || 'guerriero') + '-' + (gen === 'F' ? 'femmina' : 'maschio') + '.webp';
  const NOMI = {
    umano: ['Marco Bellini', 'Elena Rossi', 'Tommaso', 'Giulia', 'Alessio', 'Chiara', 'Ruggero', 'Lucia', 'Davide', 'Marta'],
    elfo: ['Aelindra', 'Faelar', 'Thalion', 'Sylvara', 'Eldrin', 'Lirael', 'Caelynn', 'Naivara', 'Erevan', 'Ilyana'],
    nano: ['Thorin Pietraferma', 'Brunilde', 'Dorgan', 'Hilda Martelloforte', 'Balin', 'Gerda', 'Rurik', 'Vistra', 'Bruenor', 'Kathra'],
    halfling: ['Pipino', 'Rosmarina', 'Merlo Piedelesto', 'Lavinia', 'Tobia', 'Cora', 'Bilbo', 'Perla', 'Ottone', 'Mirtilla'],
    dragonide: ['Arjhan', 'Kriv', 'Sora', 'Balasar', 'Medrash', 'Akra', 'Torinn', 'Havilar', 'Ghesh', 'Nala'],
    gnomo: ['Fizzwick', 'Nyx Bullone', 'Zook', 'Orla', 'Boddynock', 'Tilly Scintilla', 'Gimble', 'Wrenn', 'Dimble', 'Zanna'],
    mezzelfo: ['Daren', 'Mirella', 'Aramil', 'Selene', 'Corin', 'Lyra', 'Taran', 'Elowen', 'Rian', 'Alissa'],
    mezzorco: ['Grosh', 'Shura', 'Dench', 'Baggi', 'Thokk', 'Yevelda', 'Krusk', 'Ronna', 'Gell', 'Ubada'],
    tiefling: ['Kallista', 'Zeth', 'Morwen', 'Akmenos', 'Rieta', 'Damakos', 'Nemeia', 'Skamos', 'Ordana', 'Lucien'],
  };
  const CL_PACK = { barbaro: 'Zaino da esploratore', bardo: 'Zaino da intrattenitore e uno strumento musicale', chierico: 'Zaino da sacerdote e un simbolo sacro', druido: 'Zaino da esploratore e un oggetto druidico', guerriero: 'Zaino da esploratore', ladro: 'Zaino da scassinatore e gli arnesi da scasso', mago: 'Zaino da studioso, un libro degli incantesimi e una sacca per componenti', monaco: 'Zaino da esploratore e qualche dardo', paladino: 'Zaino da sacerdote e un simbolo sacro', ranger: 'Zaino da esploratore e una faretra con frecce', stregone: 'Zaino da esploratore e una sacca per componenti', warlock: 'Zaino da studioso e una sacca per componenti' };

  /* ============================== stato ============================== */
  G.FG_IMGERR = (el) => { if (!el.dataset.f) { el.dataset.f = 1; el.src = el.src.replace(/-[a-z]+-(maschio|femmina)\.webp/, '-guerriero-$1.webp'); } else el.style.visibility = 'hidden'; };
  const ST = { ch: null, passo: 'inizio', filtroInc: {} };
  const salva = () => { /* il personaggio non viene salvato da nessuna parte */ };
  const carica = () => null;
  const ch = () => ST.ch;
  const kk = () => M.contaClassi(Object.assign({}, ch(), { livelli: ch().livelli.length ? ch().livelli : ['guerriero'] }))[0];

  /* ============================== passi ============================== */
  const bonusTxt = (b) => Object.keys(b || {}).filter((a) => b[a] > 0).map((a) => '+' + b[a] + ' ' + sig(a)).join(', ');
  const chip = (t, c) => '<span class="fg-chip' + (c ? ' ' + c : '') + '">' + esc(t) + '</span>';
  const abChip = (a, t) => '<span class="fg-chip ab" style="--c:' + ACOL[a] + '">' + esc(t || D.ABIL_SIGLA[a]) + '</span>';
  const lista = (arr) => '<ul class="fg-list">' + arr.map((x) => '<li>' + x + '</li>').join('') + '</ul>';

  const PASSI = [
    { id: 'razza', nome: 'Razza', ico: '🧝', quando: () => true },
    { id: 'classe', nome: 'Classe', ico: '⚔️', quando: () => true },
    { id: 'carat', nome: 'Caratteristiche', ico: '💪', quando: () => true },
    { id: 'background', nome: 'Il tuo passato', ico: '📜', quando: () => true },
    { id: 'abilita', nome: 'Abilità', ico: '🎯', quando: () => true },
    { id: 'poteri', nome: 'Poteri speciali', ico: '⭐', quando: () => !!ch().livelli.length && (FG.stileRichiesto(ch()) || FG.gruppiScelte(ch()).length || FG.discRichieste(ch()) || FG.manovreRichieste(ch()) || FG.slotAsi(ch()).length) },
    { id: 'incantesimi', nome: 'Incantesimi', ico: '🔮', quando: () => !!ch().livelli.length && (FG.derive(ch()).incantesimi.classi.length > 0) },
    { id: 'equip', nome: 'Equipaggiamento', ico: '🎒', quando: () => true },
    { id: 'pers', nome: 'Chi sei', ico: '🎭', quando: () => true },
    { id: 'fine', nome: 'Stampa!', ico: '🖨️', quando: () => true },
  ];
  const visibili = () => PASSI.filter((p) => { try { return p.quando(); } catch (e) { return true; } });
  const mancaDi = (id) => { // cosa manca in questo passo
    const c = ch();
    switch (id) {
      case 'razza': return FG.razzaMancante(c);
      case 'classe': return FG.classeMancante(c);
      case 'carat': return FG.caratteristicheOk(c) ? [] : ['Assegna tutti i valori'];
      case 'background': return c.sfondo ? [] : ['Scegli un background'];
      case 'abilita': return FG.problemi(c).filter((p) => p[0] === 'abilita').map((p) => p[1]);
      case 'poteri': return FG.problemi(c).filter((p) => p[0] === 'poteri').map((p) => p[1]);
      case 'incantesimi': return FG.problemi(c).filter((p) => p[0] === 'incantesimi').map((p) => p[1]);
      case 'equip': return (c.armi || []).length ? [] : ['Scegli almeno un’arma'];
      case 'pers': return FG.problemi(c).filter((p) => p[0] === 'pers').map((p) => p[1]);
      default: return [];
    }
  };
  const fatto = (id) => { const c = ch(); if (id === 'razza' || id === 'classe') { if (id === 'classe' && !c.livelli.length) return false; if (id === 'razza' && !c.razza) return false; }
    if ((id === 'carat') && !ST.visti.carat) return false; if (id === 'equip' && !ST.visti.equip) return false;
    return mancaDi(id).length === 0; };

  /* ---------- barra dei passi ---------- */
  function barra() {
    const v = visibili(); const idx = v.findIndex((p) => p.id === ST.passo);
    let h = '<ol class="fg-barra">';
    v.forEach((p, i) => {
      const f = i < idx || (p.id !== 'fine' && fatto(p.id) && i !== idx); const cur = p.id === ST.passo;
      let ok = true; for (let j = 0; j < i; j++) if (!fatto(v[j].id)) { ok = false; break; }
      h += '<li class="' + (cur ? 'cur ' : '') + (f && fatto(p.id) ? 'ok ' : '') + (!ok ? 'blocco' : '') + '"><button type="button" data-az="vai" data-id="' + p.id + '"' + (ok ? '' : ' disabled') + ' title="' + esc(p.nome) + '"><span class="n">' + (f && fatto(p.id) ? '✓' : i + 1) + '</span><span class="t">' + esc(p.nome) + '</span></button></li>';
    });
    return h + '</ol>';
  }

  /* ---------- riepilogo laterale ---------- */
  function riepilogo() {
    const c = ch(); const r = D.razza(c.razza); const cl = c.livelli[0] && D.classe(c.livelli[0]);
    let h = '<div class="fg-riep"><h3>Il tuo eroe</h3>';
    if (r && cl) h += '<img class="fg-rit" src="' + ritratto(c, c.razza, c.livelli[0], c.genere) + '" alt="" onerror="FG_IMGERR(this)">';
    else if (r) h += '<img class="fg-rit" src="' + ritratto(c, c.razza, 'guerriero', c.genere) + '" alt="" onerror="FG_IMGERR(this)">';
    else h += '<div class="fg-rit vuoto">?</div>';
    h += '<p class="nm">' + esc(c.nome || 'Senza nome') + '</p><p class="rc">' + esc(r ? r.nome + (c.sub && r.sub ? ' (' + (r.sub.find((s) => s.id === c.sub) || {}).nome + ')' : '') : 'Razza ?') + ' · ' + esc(cl ? cl.nome + ' ' + c.livelli.length + '°' : 'Classe ?') + '</p>';
    if (r && cl) {
      const d = FG.derive(c);
      h += '<div class="fg-mini"><div><b>' + d.pf + '</b><span>PF</span></div><div><b>' + d.ca + '</b><span>CA</span></div><div><b>' + M.fmt(d.iniziativa) + '</b><span>Iniz.</span></div></div>';
      h += '<div class="fg-ab6">' + D.ABIL.map((a) => '<div style="--c:' + ACOL[a] + '"><span>' + D.ABIL_SIGLA[a] + '</span><b>' + d.fin[a] + '</b><i>' + M.fmt(d.mods[a]) + '</i></div>').join('') + '</div>';
    }
    return h + '<p class="fg-salvato">Non viene salvato: stampa prima di chiudere!</p></div>';
  }

  /* ============================== PASSO: razza ============================== */
  const haMagia = (r) => !!(r.incRazza || (r.sub && r.sub.some((q) => q.incRazza)));
  function passoRazza() {
    const c = ch(); const r = D.razza(c.razza);
    let h = '<div class="fg-grid razze">' + D.RAZZE.map((x, i) => '<button type="button" class="fg-opt' + (c.razza === x.id ? ' sel' : '') + '" data-az="razza" data-id="' + x.id + '"><img src="' + ritratto(Object.assign({}, c, { immagine: '' }), x.id, c.livelli[0] || 'guerriero', i % 2 ? 'F' : 'M') + '" alt="" loading="lazy" onerror="FG_IMGERR(this)">' + (haMagia(x) ? '<i class="fg-magia" title="Ha una piccola magia di razza">✨ magia</i>' : '') + '<b>' + esc(x.nome) + '</b><span class="mini">' + esc(bonusTxt(x.bonus) || '') + '</span></button>').join('') + '</div>';
    if (!r) return h + '<p class="fg-aiuto">👆 Tocca una razza per scoprire che cosa sa fare.</p>';
    const sub = r.sub && r.sub.find((s) => s.id === c.sub);
    h += '<div class="fg-det"><h3>Sei ' + (/^[aeiou]/i.test(r.nome) ? 'un ' : 'un ') + esc(r.nome) + '!</h3><p class="fg-lead">' + esc(D.DESC.razza[r.id] || '') + '</p>';
    h += '<div class="fg-facts">' + chip('Velocità ' + (sub && sub.velocita || r.velocita) + ' m') + chip('Taglia ' + r.taglia.toLowerCase()) + (bonusTxt(r.bonus) ? chip(bonusTxt(r.bonus), 'oro') : '') + chip('Lingue: ' + r.lingue.join(', ')) + '</div>';
    h += '<h4>I tuoi poteri da ' + esc(r.nome.toLowerCase()) + '</h4>' + lista(r.tratti.map((t) => '<b>' + esc(t[0]) + '.</b> ' + esc(t[1])));
    if (haMagia(r)) h += '<p class="fg-nota-magia">✨ <b>Occhio:</b> questa razza ha una piccola magia tutta sua. Ce l\u2019hai anche se scegli una classe senza magie, come il Barbaro. Se vuoi un eroe senza magie, scegli un\u2019altra razza.</p>';
    if (r.sub) {
      h += '<h4>Che tipo di ' + esc(r.nome.toLowerCase()) + ' sei? <small>(scegline uno)</small></h4><div class="fg-grid sotto">' + r.sub.map((s) => '<button type="button" class="fg-opt larga' + (c.sub === s.id ? ' sel' : '') + '" data-az="sub" data-id="' + s.id + '"><b>' + esc(s.nome) + '</b>' + (s.incRazza ? '<i class="fg-magia">✨ magia di razza</i>' : '') + '<span>' + esc(D.DESC.sub[r.id + '/' + s.id] || '') + '</span><span class="mini">' + esc([bonusTxt(s.bonus), s.tratti.map((t) => t[0]).join(', ')].filter(Boolean).join(' · ')) + '</span></button>').join('') + '</div>';
      if (sub && sub.tratti.length) h += lista(sub.tratti.map((t) => '<b>' + esc(t[0]) + '.</b> ' + esc(t[1])));
    }
    if (r.drago) {
      h += '<h4>Scegli il tuo drago antenato</h4><p class="fg-aiuto">Il colore decide che tipo di soffio hai e da quale danno ti difendi.</p><div class="fg-chips">' + D.DRAGHI.map((d) => '<button type="button" class="fg-pill' + (c.scelteRazza.drago === d[0] ? ' sel' : '') + '" data-az="drago" data-id="' + d[0] + '">' + esc(d[0]) + ' · ' + esc(d[1]) + '</button>').join('') + '</div>';
    }
    if (r.bonusLiberi) {
      const sel = c.scelteRazza.bonusLiberi || [];
      h += '<h4>Scegli ' + r.bonusLiberi.n + ' caratteristiche che aumentano di +' + r.bonusLiberi.valore + '</h4><div class="fg-chips">' + D.ABIL.filter((a) => !r.bonusLiberi.escludi.includes(a)).map((a) => '<button type="button" class="fg-pill' + (sel.includes(a) ? ' sel' : '') + '" style="--c:' + ACOL[a] + '" data-az="bonusLib" data-id="' + a + '">' + sig(a) + '</button>').join('') + '</div><p class="fg-cont">' + sel.length + ' / ' + r.bonusLiberi.n + '</p>';
    }
    if (r.abilitaLibere) {
      const sel = c.scelteRazza.abilita || [];
      h += '<h4>Scegli ' + r.abilitaLibere + ' abilità in cui sei bravo</h4><div class="fg-chips">' + D.ABILITA.map((s) => '<button type="button" class="fg-pill' + (sel.includes(s.id) ? ' sel' : '') + '" title="' + esc(SK_DESC[s.id]) + '" data-az="abRazza" data-id="' + s.id + '">' + esc(s.nome) + '</button>').join('') + '</div><p class="fg-cont">' + sel.length + ' / ' + r.abilitaLibere + '</p>';
    }
    if (sub && sub.incRazza && sub.incRazza.scelta) {
      h += '<h4>Scegli un trucchetto da mago</h4><p class="fg-aiuto">Un trucchetto è una piccola magia che puoi lanciare quante volte vuoi. ✨ È un potere della tua <b>razza</b>: lo hai anche se la tua classe non usa magie (come il Barbaro).</p><div class="fg-chips">' + FG.trucchettiMagoRazza().map((s) => '<button type="button" class="fg-pill' + (c.scelteRazza.trucchetto === s.id ? ' sel' : '') + '" data-az="trucRazza" data-id="' + s.id + '">' + esc(s.nome) + '</button>').join('') + '</div>' + (c.scelteRazza.trucchetto ? '<div class="fg-spell-det">' + spellLines(D.incantesimo(c.scelteRazza.trucchetto)) + '</div>' : '');
    }
    return h + '</div>';
  }

  /* ============================== PASSO: classe ============================== */
  function passoClasse() {
    const c = ch(); const cl = c.livelli[0] && D.classe(c.livelli[0]);
    let h = '<div class="fg-grid classi">' + D.CLASSI.map((x) => '<button type="button" class="fg-opt' + (c.livelli[0] === x.id ? ' sel' : '') + '" data-az="classe" data-id="' + x.id + '"><span class="ico">' + CL_META[x.id].ico + '</span><b>' + esc(x.nome) + '</b><span class="mini">' + esc(CL_META[x.id].ruolo) + '</span></button>').join('') + '</div>';
    if (!cl) return h + '<p class="fg-aiuto">👆 Tocca una classe: è il “mestiere” del tuo eroe.</p>';
    const lv = c.livelli.length;
    h += '<div class="fg-det"><h3>' + CL_META[cl.id].ico + ' ' + esc(cl.nome) + '</h3><p class="fg-lead">' + esc(D.DESC.classe[cl.id] || '') + '</p>';
    h += '<div class="fg-facts">' + chip('Dado vita d' + cl.dado + ' (punti ferita)') + chip(DIFF[CL_META[cl.id].diff], 'oro') + chip('Tiri salvezza: ' + cl.salvezze.map((a) => sig(a)).join(' e ')) + '</div>';
    h += '<p><b>💡 Consiglio:</b> ' + esc(cl.consiglio) + '</p>';
    h += '<p class="fg-aiuto">Armi: ' + esc(cl.armi.map((x) => x === 'semplice' ? 'semplici' : x === 'da guerra' ? 'da guerra' : x).join(', ') || 'nessuna') + ' · Armature: ' + esc(cl.armature.map((x) => x === 'scudi' ? 'scudi' : x).join(', ') || 'nessuna') + ' · Abilità da scegliere: ' + cl.nAbilita + '</p>';
    h += '<h4>A che livello parti?</h4><div class="fg-livelli">' + [1, 2, 3, 4, 5].map((n) => '<button type="button" class="fg-liv' + (lv === n ? ' sel' : '') + '" data-az="livello" data-id="' + n + '"><b>' + n + '</b><span>' + esc(LIVELLI[n]) + '</span></button>').join('') + '</div>';
    h += '<h4>Che cosa sai fare fino al livello ' + lv + '</h4>' + lista(cl.tratti.filter((t) => t[0] <= lv).map((t) => '<b>' + esc(t[1]) + '</b> <small>(livello ' + t[0] + ')</small>. ' + esc(t[2])));
    const sc = cl.sottoclasse;
    if (lv >= sc.livello) {
      h += '<h4>Scegli: ' + esc(sc.titolo) + '</h4><div class="fg-grid sotto">' + sc.opzioni.map((o) => '<button type="button" class="fg-opt larga' + ((c.sottoclassi || {})[cl.id] === o.id ? ' sel' : '') + '" data-az="sottoclasse" data-id="' + o.id + '"><b>' + esc(o.nome) + '</b><span>' + esc(D.DESC.sottoclasse[cl.id + '/' + o.id] || '') + '</span></button>').join('') + '</div>';
      const o = sc.opzioni.find((x) => x.id === (c.sottoclassi || {})[cl.id]);
      if (o && (o.tratti || []).filter((t) => t[0] <= lv).length) h += lista(o.tratti.filter((t) => t[0] <= lv).map((t) => '<b>' + esc(t[1]) + '</b> <small>(livello ' + t[0] + ')</small>. ' + esc(t[2])));
    } else h += '<p class="fg-aiuto">🔒 Al livello ' + sc.livello + ' sceglierai ' + esc(sc.titolo.toLowerCase()) + ': una specialità del tuo mestiere.</p>';
    return h + '</div>';
  }

  /* ============================== PASSO: caratteristiche ============================== */
  function passoCarat() {
    const c = ch(); const rec = M.consigliaPunteggi(Object.assign({}, c, { razza: c.razza || 'umano' }), 'array');
    const fin = M.finali(Object.assign({}, c, { razza: c.razza || 'umano' })); const br = M.bonusRazza(Object.assign({}, c, { razza: c.razza || 'umano' }));
    let h = '<p class="fg-lead">Ogni eroe ha sei numeri che dicono in cosa è bravo. Hai a disposizione questi sei valori: <b>' + FG.ARRAY.join(' · ') + '</b>. Assegnali come vuoi, ma ognuno si usa <u>una volta sola</u>. Quelli alti vanno alle cose più importanti per la tua classe!</p>';
    h += '<p><button type="button" class="btn terra" data-az="carConsigliate">✨ Usa i valori consigliati per ' + esc(c.livelli[0] ? D.classe(c.livelli[0]).nome : 'la tua classe') + '</button></p>';
    h += '<div class="fg-carat">' + (rec.ordine).map((a) => {
      const f = fin[a]; const eRec = rec.punteggi[a] === c.punteggi[a];
      return '<div class="fg-car" style="--c:' + ACOL[a] + '"><div class="t"><b>' + sig(a) + '</b>' + (eRec ? '<span class="fg-chip oro">★ consigliato</span>' : '') + '</div><p class="d">' + esc(AB_DESC[a]) + '</p><p class="m">' + esc(rec.motivi[a]) + '</p>'
        + '<div class="v"><label>Valore <select data-az="carSel" data-id="' + a + '">' + FG.ARRAY.map((v) => '<option value="' + v + '"' + (c.punteggi[a] === v ? ' selected' : '') + '>' + v + '</option>').join('') + '</select></label>'
        + (br[a] ? '<span class="plus">+' + br[a] + ' razza</span>' : '') + '<span class="tot"><b>' + f + '</b> <i>(' + M.fmt(M.mod(f)) + ')</i></span></div></div>';
    }).join('') + '</div>';
    return h + '<p class="fg-aiuto">Il numero tra parentesi è il bonus che aggiungi ai dadi: più è alto, meglio è. Il numero in grande è il totale con il bonus della tua razza.</p>';
  }

  /* ============================== PASSO: background ============================== */
  function passoBackground() {
    const c = ch(); const I = D.SFONDI_INFO;
    let h = '<p class="fg-lead">Prima di diventare un avventuriero hai fatto qualcos’altro nella vita. Il tuo passato ti regala due abilità e un piccolo aiuto speciale.</p><div class="fg-grid sfondi">' + D.SFONDI.map((s) => '<button type="button" class="fg-opt larga' + (c.sfondo === s.id ? ' sel' : '') + '" data-az="sfondo" data-id="' + s.id + '"><b>' + esc(s.nome) + '</b><span>' + esc((I[s.id] || {}).desc || '') + '</span></button>').join('') + '</div>';
    const s = D.sfondo(c.sfondo);
    if (s) {
      const i = I[s.id] || {};
      h += '<div class="fg-det"><h3>' + esc(s.nome) + '</h3><p class="fg-lead">' + esc(i.desc || '') + '</p><div class="fg-facts">' + s.abilita.map((a) => chip(D.abilita(a).nome, 'oro')).join('') + (s.altro ? chip(s.altro) : '') + '</div>';
      if (i.priv) h += '<p><b>' + esc(i.priv[0]) + '.</b> ' + esc(i.priv[1]) + '</p>';
      if (i.equip) h += '<p class="fg-aiuto"><b>Equipaggiamento:</b> ' + esc(i.equip) + '</p>';
      h += '</div>';
    }
    return h;
  }

  /* ============================== PASSO: abilità ============================== */
  function passoAbilita() {
    const c = ch(); const cl = FG.classe(c); const gia = M.abilitaGia(c); const opz = FG.abilitaOpzioni(c);
    let h = '<p class="fg-lead">Le abilità sono le cose in cui sei più bravo. Scegli <b>' + cl.nAbilita + '</b> abilità per il tuo ' + esc(cl.nome.toLowerCase()) + '.</p>';
    h += '<p><button type="button" class="btn terra" data-az="abConsigliate">✨ Scegli per me</button></p>';
    h += '<h4>Scegli ' + cl.nAbilita + ' abilità <span class="fg-cont">' + (c.abilita || []).length + ' / ' + cl.nAbilita + '</span></h4><div class="fg-grid abil">' + opz.map((id) => { const s = D.abilita(id); const on = (c.abilita || []).includes(id); return '<button type="button" class="fg-opt larga' + (on ? ' sel' : '') + '" data-az="abClasse" data-id="' + id + '"><b>' + esc(s.nome) + '</b> ' + abChip(s.car) + '<span>' + esc(SK_DESC[id]) + '</span></button>'; }).join('') + '</div>';
    if (gia.size) h += '<h4>Le abilità che hai già</h4><div class="fg-chips">' + [...gia].map((id) => '<span class="fg-pill fisso">' + esc(D.abilita(id).nome) + '</span>').join('') + '</div><p class="fg-aiuto">Vengono dalla tua razza o dal tuo passato.</p>';
    const nm = FG.maestrieNecessarie(c);
    if (nm) {
      h += '<h4>Maestria: scegli ' + nm + ' abilità in cui sei un vero campione <span class="fg-cont">' + (c.maestrie || []).length + ' / ' + nm + '</span></h4><p class="fg-aiuto">Per queste abilità il tuo bonus di competenza vale il doppio.</p><div class="fg-chips">' + FG.maestrieOpzioni(c).map((id) => '<button type="button" class="fg-pill' + ((c.maestrie || []).includes(id) ? ' sel' : '') + '" data-az="maestria" data-id="' + id + '">' + esc(D.abilita(id).nome) + '</button>').join('') + '</div>';
    }
    const nl = FG.lingueNecessarie(c);
    if (nl) {
      h += '<h4>Lingue: scegline ' + nl + ' <span class="fg-cont">' + (c.lingue || []).length + ' / ' + nl + '</span></h4><div class="fg-chips">' + FG.lingueOpzioni(c).map((l) => '<button type="button" class="fg-pill' + ((c.lingue || []).includes(l) ? ' sel' : '') + '" data-az="lingua" data-id="' + l + '">' + esc(l) + '</button>').join('') + '</div>';
    }
    const d = FG.derive(c);
    h += '<div class="fg-det"><h4>Le tue competenze</h4><p>Parli: <b>' + esc(d.lingue.join(', ')) + '</b>.</p></div>';
    return h;
  }

  /* ============================== PASSO: poteri speciali ============================== */
  function passoPoteri() {
    const c = ch(); let h = '<p class="fg-lead">Il tuo eroe ha qualche scelta speciale da fare. Tocca le opzioni per leggere cosa fanno.</p><p><button type="button" class="btn terra" data-az="poteriAuto">✨ Scegli per me</button></p>';
    if (FG.stileRichiesto(c)) {
      h += '<h4>Stile di combattimento</h4><div class="fg-grid sotto">' + FG.stiliDi(c.livelli[0]).map((s) => '<button type="button" class="fg-opt larga' + (c.stile === s[0] ? ' sel' : '') + '" data-az="stile" data-id="' + s[0] + '"><b>' + esc(s[1]) + '</b><span>' + esc(s[2]) + '</span></button>').join('') + '</div>';
    }
    FG.gruppiScelte(c).forEach(({ g, k, n }) => {
      const sel = M.sceltiValidi(c, k, g).map((o) => o.id);
      const opz = D.opzioniScelta(g, k, c);
      h += '<h4>' + esc(g.nome) + ' <span class="fg-cont">' + sel.length + ' / ' + n + '</span></h4>' + (g.nota ? '<p class="fg-aiuto">' + esc(g.nota) + '</p>' : '');
      h += '<div class="fg-grid sotto">' + opz.map((o) => '<button type="button" class="fg-opt larga' + (sel.includes(o.id) ? ' sel' : '') + (o.ok ? '' : ' no') + '" data-az="scelta" data-g="' + g.id + '" data-id="' + o.id + '"' + (o.ok ? '' : ' disabled') + '><b>' + esc(o.nome) + '</b><span>' + esc(o.desc) + (o.ok ? '' : ' (non ancora disponibile)') + '</span></button>').join('') + '</div>';
    });
    const nd = FG.discRichieste(c);
    if (nd) {
      const sel = c.discipline || [];
      h += '<h4>Discipline elementali <span class="fg-cont">' + sel.length + ' / ' + nd + '</span></h4><div class="fg-grid sotto">' + FG.discOpzioni(c).map((x) => '<button type="button" class="fg-opt larga' + (sel.includes(x[0]) ? ' sel' : '') + '" data-az="disc" data-id="' + x[0] + '"><b>' + esc(x[1]) + '</b> <small>(' + x[3] + ' ki)</small><span>' + esc(x[4]) + '</span></button>').join('') + '</div>';
    }
    const nmv = FG.manovreRichieste(c);
    if (nmv) {
      const sel = c.manovre || [];
      h += '<h4>Manovre da combattimento <span class="fg-cont">' + sel.length + ' / ' + nmv + '</span></h4><div class="fg-grid sotto">' + D.MANOVRE.map((x) => '<button type="button" class="fg-opt larga' + (sel.includes(x[0]) ? ' sel' : '') + '" data-az="manovra" data-id="' + x[0] + '"><b>' + esc(x[1]) + '</b><span>' + esc(x[2]) + '</span></button>').join('') + '</div>';
    }
    M.slotAsi(c).forEach((s) => {
      const e = (c.asi || {})[s.liv] || {}; const fin = M.finali(Object.assign({}, c, { asi: Object.fromEntries(Object.entries(c.asi || {}).filter(([l]) => +l !== s.liv)) }));
      const opt = (cur) => '<option value="">— scegli —</option>' + D.ABIL.map((a) => '<option value="' + a + '"' + (cur === a ? ' selected' : '') + (fin[a] >= 20 ? ' disabled' : '') + '>' + sig(a) + ' (' + fin[a] + ')</option>').join('');
      h += '<h4>Livello ' + s.liv + ': fai crescere le tue caratteristiche</h4><p class="fg-aiuto">Hai due punti da distribuire: +1 e +1 a due caratteristiche diverse, oppure +2 alla stessa.</p><div class="fg-riga"><label>Primo +1 <select data-az="asi" data-liv="' + s.liv + '" data-k="a">' + opt(e.a) + '</select></label><label>Secondo +1 <select data-az="asi" data-liv="' + s.liv + '" data-k="b">' + opt(e.b) + '</select></label></div>';
    });
    return h;
  }

  /* ============================== PASSO: incantesimi ============================== */
  const CUR = (liv) => liv === 0 ? 'Trucchetto' : liv + '° livello';
  function spellLines(s) { return (s.kid || []).map((r) => '<p><b>' + esc(r[0]) + '</b> ' + esc(r[1]) + '</p>').join(''); }
  function cardSpell(s, on, dis, extra) {
    return '<button type="button" class="fg-spell' + (on ? ' sel' : '') + '" data-az="incTog" data-id="' + s.id + '" ' + extra + (dis && !on ? ' disabled' : '') + '><div class="h"><b>' + esc(s.nome) + '</b><span class="fg-chip">' + esc(CUR(s.liv)) + '</span><span class="fg-chip sc">' + esc(s.scuola) + '</span>' + (s.conc ? '<span class="fg-chip">conc.</span>' : '') + (s.rituale ? '<span class="fg-chip">rituale</span>' : '') + '</div><div class="st">' + esc(s.tempo) + ' · ' + esc(s.gittata) + ' · ' + esc(s.durata) + '</div><div class="kid">' + spellLines(s) + '</div></button>';
  }
  function passoIncantesimi() {
    const c = ch(); const d = FG.derive(c); let h = '<p class="fg-lead">Gli incantesimi sono le tue magie. Tocca una carta per sceglierla (o toglierla). Le carte che stampi alla fine saranno proprio queste!</p>';
    if (d.incRazza) h += '<div class="fg-det"><h4>Magie della tua razza</h4><p class="fg-aiuto">Le hai già: ' + d.incRazza.voci.map((v) => esc(v.nome) + (v.disp ? '' : ' (dal livello ' + v.liv + ')')).join(', ') + '.</p></div>';
    if (d.incSub) h += '<div class="fg-det"><h4>Magie sempre pronte</h4><p class="fg-aiuto">Il tuo ' + esc(d.classi[0].def.sottoclasse.titolo.toLowerCase()) + ' ti dona queste magie senza doverle scegliere: ' + d.incSub.voci.filter((v) => v.disp).map((v) => esc(v.nome)).join(', ') + '.</p></div>';
    d.incantesimi.classi.forEach((k) => {
      const sel = FG.selInc(c, k.id); const cons = (D.CONSIGLI_INC || {})[k.consigli] || {};
      h += '<div class="fg-det"><h3>' + esc(k.classe) + ': le tue magie</h3>';
      h += '<p class="fg-facts">' + chip('Caratteristica magica: ' + sig(k.car)) + chip('CD dei tuoi incantesimi: ' + k.cd, 'oro') + chip('Bonus per colpire: ' + M.fmt(k.att)) + (d.incantesimi.slot.length ? chip('Slot: ' + d.incantesimi.slot.map((n, i) => n + '×' + (i + 1) + '°').join(' · ')) : '') + (k.patto ? chip('Slot del patto: ' + k.patto[0] + '× di ' + k.patto[1] + '° livello') : '') + '</p>';
      if (cons.nota) h += '<p class="fg-aiuto">💡 ' + esc(cons.nota) + '</p>';
      if (k.scuole) h += '<p class="fg-aiuto">Regola del tuo cammino: quasi tutti gli incantesimi devono essere di ' + esc(k.scuole.join(' o ').toLowerCase()) + '; ' + k.liberi + ' può essere di qualsiasi scuola.</p>';
      h += '<p><button type="button" class="btn terra" data-az="incAuto" data-cl="' + k.id + '">✨ Scegli per me</button> <button type="button" class="btn" data-az="incVuota" data-cl="' + k.id + '">Svuota</button></p>';
      FG.liste(k).forEach(([key, et, max, sorg]) => {
        const n = (sel[key] || []).length; const f = (ST.filtroInc[k.id + key] = ST.filtroInc[k.id + key] || '');
        h += '<h4>' + esc(et) + ' <span class="fg-cont' + (n === max ? ' ok' : '') + '">' + n + ' / ' + max + '</span></h4>';
        if (sorg === 'libro' && !sel.libro.length) { h += '<p class="fg-aiuto">Prima scegli gli incantesimi del libro.</p>'; return; }
        let base = sorg === 'libro' ? D.INCANTESIMI.filter((s) => sel.libro.includes(s.id)) : FG.listaInc(k, sorg);
        if (key !== 'truc' && k.livMax > 1) h += '<div class="fg-chips">' + ['', ...Array.from({ length: k.livMax }, (_, i) => String(i + 1))].map((l) => '<button type="button" class="fg-pill' + (f === l ? ' sel' : '') + '" data-az="incFiltro" data-k="' + k.id + key + '" data-id="' + l + '">' + (l ? l + '° livello' : 'Tutti') + '</button>').join('') + '</div>';
        if (f) base = base.filter((s) => String(s.liv) === f);
        const piena = n >= max;
        h += '<div class="fg-grid spells">' + base.map((s) => cardSpell(s, sel[key].includes(s.id), piena || (k.scuole && key === 'conos' && !k.scuole.includes(s.scuola) && sel.conos.filter((id) => !k.scuole.includes(D.incantesimo(id).scuola)).length >= k.liberi), 'data-cl="' + k.id + '" data-key="' + key + '" data-max="' + max + '"')).join('') + '</div>';
      });
      h += '</div>';
    });
    return h;
  }

  /* ============================== PASSO: equipaggiamento ============================== */
  function passoEquip() {
    const c = ch(); const d = FG.derive(c); const cl = FG.classe(c); const s = D.sfondo(c.sfondo); const I = (D.SFONDI_INFO[c.sfondo] || {});
    let h = '<p class="fg-lead">Ecco cosa porti con te. Abbiamo già preparato l’equipaggiamento giusto per un ' + esc(cl.nome.toLowerCase()) + ': puoi cambiarlo se vuoi.</p><p><button type="button" class="btn terra" data-az="equipAuto">✨ Equipaggiamento consigliato</button></p>';
    h += '<h4>Armatura</h4><div class="fg-grid sotto">' + FG.armatureOk(c).map((a) => '<button type="button" class="fg-opt larga' + (c.armatura === a.id ? ' sel' : '') + '" data-az="armatura" data-id="' + a.id + '"><b>' + esc(a.nome) + '</b><span>' + (a.id === 'nessuna' ? 'Nessuna armatura: CA 10 + Destrezza.' : 'CA ' + a.base + (a.max === 99 ? ' + Destrezza' : a.max ? ' + Destrezza (max ' + a.max + ')' : '') + (a.svant ? ' · svantaggio alla furtività' : '')) + '</span></button>').join('') + '</div>';
    if (FG.scudoOk(c)) h += '<p><label class="fg-check"><input type="checkbox" data-az="scudo"' + (c.scudo ? ' checked' : '') + '> 🛡️ Porto uno scudo (+2 alla CA)</label></p>';
    const ok = FG.armiOk(c); const sel = c.armi || [];
    h += '<h4>Armi <span class="fg-cont">' + sel.length + ' / 4</span></h4><p class="fg-aiuto">Puoi portare fino a quattro armi tra quelle che sai usare.</p><div class="fg-grid armi">' + ok.map((w) => '<button type="button" class="fg-opt' + (sel.includes(w.id) ? ' sel' : '') + '" data-az="arma" data-id="' + w.id + '"' + (!sel.includes(w.id) && sel.length >= 4 ? ' disabled' : '') + '><b>' + esc(w.nome) + '</b><span class="mini">' + esc(w.dado + ' ' + w.dtipo) + ' · ' + esc(w.tipo) + '</span><span class="mini">' + esc(w.prop.join(', ')) + '</span></button>').join('') + '</div>';
    h += '<div class="fg-det"><h4>Il tuo zaino</h4>' + lista([esc(CL_PACK[cl.id] || 'Zaino da avventuriero'), I.equip ? 'Dal tuo passato: ' + esc(I.equip) : '']) + '</div>';
    h += '<p class="fg-facts">' + chip('Classe Armatura: ' + d.ca, 'oro') + '</p>' + (d.avvisiCA.length ? '<p class="fg-aiuto">⚠️ ' + esc(d.avvisiCA.join(' ')) + '</p>' : '');
    return h;
  }

  /* ============================== PASSO: chi sei ============================== */
  function passoPers() {
    const c = ch(); c.dett = c.dett || {}; const t = (k, et, rows) => '<label class="fg-camp">' + esc(et) + '<textarea rows="' + (rows || 2) + '" data-az="dett" data-k="' + k + '">' + esc(c.dett[k] || '') + '</textarea></label>';
    let h = '<div class="fg-riga2"><label class="fg-camp">Come si chiama il tuo eroe?<input type="text" data-az="nome" value="' + esc(c.nome) + '" maxlength="40" placeholder="Scrivi il nome…"></label><button type="button" class="btn" data-az="nomeCaso">🎲 Nome a caso</button></div>';
    h += '<div class="fg-riga2"><label class="fg-camp">Come ti chiami tu? <small>(il giocatore)</small><input type="text" data-az="giocatore" value="' + esc(c.giocatore.nome) + '" maxlength="40" placeholder="Il tuo nome"></label></div>';
    h += '<h4>Com’è il tuo eroe?</h4><div class="fg-chips"><button type="button" class="fg-pill' + (c.genere !== 'F' ? ' sel' : '') + '" data-az="genere" data-id="M">Maschio</button><button type="button" class="fg-pill' + (c.genere === 'F' ? ' sel' : '') + '" data-az="genere" data-id="F">Femmina</button></div><p class="fg-aiuto">Serve a scegliere il ritratto sulla scheda.</p>';
    h += '<h4>L\u2019immagine del tuo eroe</h4><p class="fg-aiuto">Scegli quale immagine mettere sulla scheda. Non viene inviata a nessuno: resta sul tuo dispositivo.</p><div class="fg-grid sotto"><button type="button" class="fg-opt larga' + (!c.immagine ? ' sel' : '') + '" data-az="imgTogli"><img src="' + BASE + 'ritratti/' + (RZ_FILE[c.razza] || c.razza) + '-' + c.livelli[0] + '-' + (c.genere === 'F' ? 'femmina' : 'maschio') + '.webp" alt="" onerror="FG_IMGERR(this)"><b>🧙 Usa l\u2019immagine di default</b><span>Cambia in automatico secondo razza, classe e sesso del tuo eroe.</span></button><label class="fg-opt larga' + (c.immagine ? ' sel' : '') + '" style="cursor:pointer">' + (c.immagine ? '<img src="' + c.immagine + '" alt="">' : '<span class="ico">📷</span>') + '<b>Carica l\u2019immagine del tuo eroe</b><span>' + (c.immagine ? 'Immagine caricata. Tocca per sceglierne un\u2019altra.' : 'Un disegno o una foto che preferisci tu: comparirà sulla scheda.') + '</span><input type="file" accept="image/*" data-az="imgFile" hidden></label></div>';
    h += '<h4>Il carattere (allineamento)</h4><p class="fg-aiuto">Dice come il tuo eroe si comporta: se rispetta le regole o fa di testa sua, se è buono o cattivo. Per giocare con gli amici di solito si scelgono quelli buoni o neutrali.</p><div class="fg-grid allin">' + D.ALLINEAMENTI.map((a) => '<button type="button" class="fg-opt larga' + (c.allineamento === a ? ' sel' : '') + (/Malvagio/.test(a) ? ' malv' : '') + '" data-az="allin" data-id="' + esc(a) + '"><b>' + esc(a) + '</b><span>' + esc(D.DESC.allin[a] || '') + '</span></button>').join('') + '</div>';
    h += '<h4>La tua storia</h4><p><button type="button" class="btn terra" data-az="casuale" data-gr="pers">🎲 Inventa il carattere</button> <button type="button" class="btn terra" data-az="casuale" data-gr="asp">🎲 Inventa aspetto e storia</button> <button type="button" class="btn" data-az="casuale" data-gr="tutto">🔄 Rigenera tutto</button></p>';
    h += '<div class="fg-grid2">' + t('tratti', 'Come sei fatto di carattere', 3) + t('ideali', 'Cosa credi giusto', 3) + t('legami', 'A chi o a cosa tieni', 3) + t('difetti', 'Il tuo punto debole', 3) + t('storia', 'La tua storia (se vuoi)', 4) + '</div>';
    h += '<div class="fg-grid2">' + t('eta', 'Età', 1) + t('altezza', 'Altezza', 1) + t('occhi', 'Occhi', 1) + t('capelli', 'Capelli', 1) + '</div>';
    h += t('aspetto', 'Come sembri', 3) + t('storia', 'La tua storia', 5);
    return h;
  }

  /* ============================== PASSO: fine ============================== */
  function passoFine() {
    const c = ch(); const pr = FG.problemi(c); const d = FG.derive(c);
    let h = '';
    if (pr.length) {
      h += '<div class="fg-avviso"><b>Manca ancora qualcosa:</b>' + lista(pr.map((p) => esc(p[1]) + ' <button type="button" class="fg-link" data-az="vai" data-id="' + p[0] + '">vai al passo →</button>')) + '</div>';
    } else {
      h += '<div class="fg-ok"><b>🎉 Il tuo eroe è pronto!</b> Ora puoi stampare la scheda a colori e le carte degli incantesimi.</div>';
    }
    h += '<div class="fg-riassunto"><img class="fg-rit grande" src="' + ritratto(c, c.razza, c.livelli[0], c.genere) + '" alt="" onerror="FG_IMGERR(this)"><div><h3>' + esc(c.nome || 'Il tuo eroe') + '</h3><p>' + esc(d.razza.nome + (d.sub ? ' (' + d.sub.nome + ')' : '')) + ' · ' + esc(d.classi[0].def.nome) + ' di livello ' + c.livelli.length + ' · ' + esc(d.sfondo ? d.sfondo.nome : '') + '</p><p class="fg-facts">' + chip(d.pf + ' punti ferita') + chip('CA ' + d.ca) + chip('Velocità ' + d.velocita + ' m') + chip('Competenza ' + M.fmt(d.pb)) + '</p></div></div>';
    h += '<div class="fg-stampe"><div class="fg-stampa-box"><h4>📄 La scheda a colori</h4><p>La scheda ufficiale di D&amp;D per bambini, a colori, su fogli A4: tutto quello che serve per giocare.</p><button type="button" class="btn terra" data-az="stampaScheda"' + (pr.length ? ' disabled' : '') + '>🖨️ Stampa la scheda</button> <button type="button" class="btn" data-az="pdfScheda"' + (pr.length ? ' disabled' : '') + '>⬇️ Scarica PDF</button></div>';
    const nCarte = (G.FGP && !pr.length) ? G.FGP.elenco(c).length : 0;
    h += '<div class="fg-stampa-box"><h4>🃏 Le carte incantesimo</h4><p>' + (d.incantesimi.classi.length || d.incRazza ? 'Una carta per ogni magia che conosci' + (nCarte ? ' (' + nCarte + ' carte)' : '') + ', con la spiegazione semplice di cosa fa.' : 'Il tuo eroe non lancia incantesimi: niente carte da stampare.') + '</p>'
      + (d.incantesimi.classi.length || d.incRazza ? '<label class="fg-check"><input type="checkbox" id="fg-dorsi"> Aggiungi anche i dorsi (per stampare fronte-retro)</label><br><button type="button" class="btn terra" data-az="stampaCarte"' + (pr.length ? ' disabled' : '') + '>🖨️ Stampa le carte</button> <button type="button" class="btn" data-az="pdfCarte"' + (pr.length ? ' disabled' : '') + '>⬇️ Scarica PDF</button>' : '') + '</div></div>';
    h += '<div class="fg-avviso"><b>💡 Prima di chiudere:</b> il tuo eroe non viene salvato da nessuna parte. Stampa (o scarica il PDF) la scheda e le carte, poi puoi anche crearne un altro. <button type="button" class="fg-link" data-az="nuovo">Crea un nuovo eroe</button></div>';
    h += '<div id="fg-prev" class="fg-prev"></div>';
    return h;
  }

  /* ============================== intro ============================== */
  function passoInizio() {
    const salv = carica();
    return '<div class="fg-intro"><h2>Forgia il tuo eroe di Dungeons &amp; Dragons!</h2><p class="fg-lead">Con questo percorso a passi crei il tuo personaggio per giocare a D&amp;D 5ª edizione. Ti spieghiamo tutto con parole semplici e alla fine stampi la <b>scheda a colori</b> e le <b>carte degli incantesimi</b>.</p>'
      + lista(['Scegli la <b>razza</b> e la <b>classe</b> del tuo eroe', 'Assegna le sue <b>caratteristiche</b> (i numeri sono già decisi: li sistemi tu!)', 'Scegli il passato, le abilità, gli eventuali poteri speciali e le magie', 'Dai un nome al tuo eroe e <b>stampa</b>'])
      + '<p class="fg-aiuto">Si usano solo le regole del Manuale del Giocatore, dal livello 1 al livello 5. Puoi tornare indietro in qualsiasi momento.</p><p class="fg-avviso"><b>Attenzione:</b> il tuo eroe <u>non viene salvato da nessuna parte</u>. Alla fine <b>stampa la scheda e le carte</b> (o scarica il PDF): se chiudi la pagina prima, lo perdi!</p>'
      + '<p><button type="button" class="btn terra grande" data-az="inizia">🔨 Cominciamo!</button> ' + ' <button type="button" class="btn" data-az="sorprendi">🎲 Sorprendimi: eroe a caso</button></p></div>';
  }

  const TITOLI = {
    razza: ['Scegli la tua razza', 'Chi sei? Elfo, nano, umano… ogni razza ha poteri diversi.'],
    classe: ['Scegli la tua classe', 'È il mestiere del tuo eroe: guerriero, mago, ladro…'],
    carat: ['Assegna le caratteristiche', 'Sei numeri che dicono in cosa sei bravo.'],
    background: ['Il tuo passato', 'Che vita facevi prima di partire all’avventura?'],
    abilita: ['Abilità e lingue', 'Le cose in cui sei più bravo.'],
    poteri: ['Poteri speciali', 'Le scelte particolari della tua classe.'],
    incantesimi: ['Le tue magie', 'Scegli gli incantesimi che conosci.'],
    equip: ['Equipaggiamento', 'Armatura, armi e zaino.'],
    pers: ['Chi sei', 'Nome, carattere e storia del tuo eroe.'],
    fine: ['Il tuo eroe è pronto', 'Controlla e stampa.'],
  };
  const RENDER = { razza: passoRazza, classe: passoClasse, carat: passoCarat, background: passoBackground, abilita: passoAbilita, poteri: passoPoteri, incantesimi: passoIncantesimi, equip: passoEquip, pers: passoPers, fine: passoFine };

  /* ============================== render ============================== */
  function render(scrolla) {
    const root = $('#fg-app'); if (!root) return;
    if (ST.passo === 'inizio') { root.innerHTML = '<div class="fg-wrap solo">' + passoInizio() + '</div>'; if (scrolla) vaiSu(); return; }
    const v = visibili(); if (!v.find((p) => p.id === ST.passo)) ST.passo = v[0].id;
    const i = v.findIndex((p) => p.id === ST.passo); const p = v[i]; const T = TITOLI[p.id];
    const manca = mancaDi(p.id); const ultimo = i === v.length - 1;
    let corpo; try { corpo = RENDER[p.id](); } catch (e) { corpo = '<p>Ops, qualcosa non va: ' + esc(e.message) + '</p>'; G.console.error(e); }
    root.innerHTML = '<div class="fg-wrap">' + barra() + '<div class="fg-cols"><section class="fg-card"><header class="fg-h"><span class="fg-n">PASSO ' + (i + 1) + ' DI ' + v.length + '</span><h2>' + esc(T[0]) + '</h2><p>' + esc(T[1]) + '</p></header><div class="fg-body">' + corpo + '</div>'
      + '<footer class="fg-nav"><button type="button" class="btn" data-az="indietro">← Indietro</button><span class="fg-manca">' + (manca.length && !ultimo ? '👉 ' + esc(manca[0]) : '') + '</span>' + (ultimo ? '' : '<button type="button" class="btn terra" data-az="avanti"' + (manca.length ? ' disabled' : '') + '>Avanti →</button>') + '</footer></section><aside>' + riepilogo() + '</aside></div></div>';
    if (p.id === 'fine') anteprima();
    if (scrolla) vaiSu();
    salva();
  }
  function vaiSu() { const r = $('#fg-app'); if (r) { const y = r.getBoundingClientRect().top + G.scrollY - 90; G.scrollTo({ top: Math.max(0, y), behavior: 'smooth' }); } }
  function tieni() { const y = G.scrollY; render(false); G.scrollTo(0, y); }

  function anteprima() {
    const el = $('#fg-prev'); if (!el || !G.FGP) return;
    if (FG.problemi(ch()).length) { el.innerHTML = ''; return; }
    el.innerHTML = '<h4>Anteprima della scheda</h4><div class="fg-prev-in" id="fg-prev-in"></div>';
    G.FGP.mostra(ch(), $('#fg-prev-in'));
  }

  /* ============================== azioni ============================== */
  const vaiPasso = (id) => { ST.passo = id; render(true); };
  const prossimo = (d) => { const v = visibili(); const i = v.findIndex((p) => p.id === ST.passo); const n = v[Math.max(0, Math.min(v.length - 1, i + d))]; ST.visti = ST.visti || {}; ST.visti[ST.passo] = true; ST.passo = n.id; render(true); };
  const toggleIn = (arr, id, max) => { const i = arr.indexOf(id); if (i >= 0) arr.splice(i, 1); else if (!max || arr.length < max) arr.push(id); return arr; };

  const AZ = {
    inizia() { ST.ch = FG.nuovo(); ST.visti = {}; vaiPasso('razza'); },
    sorprendi() {
      const c = FG.nuovo(); const r = D.RAZZE[Math.floor(Math.random() * D.RAZZE.length)]; const cl = D.CLASSI[Math.floor(Math.random() * D.CLASSI.length)];
      FG.setRazza(c, r.id); FG.setClasse(c, cl.id); FG.setLivello(c, 1);
      c.sfondo = D.SFONDI[Math.floor(Math.random() * D.SFONDI.length)].id; c.genere = Math.random() < 0.5 ? 'M' : 'F';
      ST.ch = c; FG.autoTutto(c); c.sfondo = c.sfondo || 'soldato'; c.allineamento = ['Legale Buono', 'Neutrale Buono', 'Caotico Buono'][Math.floor(Math.random() * 3)];
      const n = NOMI[r.id]; c.nome = n[Math.floor(Math.random() * n.length)]; D.casuale.genera(c, 'pers', true); D.casuale.genera(c, 'asp', true);
      ST.visti = { carat: true, equip: true }; vaiPasso('fine');
    },
    vai(el) { const id = el.dataset.id; const v = visibili(); const t = v.findIndex((p) => p.id === id); if (t < 0) return; for (let j = 0; j < t; j++) if (!fatto(v[j].id) && j < t && ST.passo !== 'fine' && !(ST.visti || {})[v[j].id]) { /* consenti comunque se già visitato */ } vaiPasso(id); },
    avanti() { prossimo(1); }, indietro() { if (visibili()[0].id === ST.passo) { ST.passo = 'inizio'; render(true); } else prossimo(-1); },
    razza(el) { FG.setRazza(ch(), el.dataset.id); const r = D.razza(el.dataset.id); if (r.sub && r.sub.length === 1) ch().sub = r.sub[0].id; tieni(); },
    sub(el) { FG.setSub(ch(), el.dataset.id); tieni(); },
    drago(el) { ch().scelteRazza.drago = el.dataset.id; tieni(); },
    bonusLib(el) { const r = D.razza(ch().razza); toggleIn(ch().scelteRazza.bonusLiberi, el.dataset.id, r.bonusLiberi.n); tieni(); },
    abRazza(el) { const r = D.razza(ch().razza); toggleIn(ch().scelteRazza.abilita, el.dataset.id, r.abilitaLibere); ch().abilita = ch().abilita.filter((x) => !M.abilitaGia(ch()).has(x)); tieni(); },
    trucRazza(el) { ch().scelteRazza.trucchetto = el.dataset.id; tieni(); },
    classe(el) { FG.setClasse(ch(), el.dataset.id); tieni(); },
    livello(el) { FG.setLivello(ch(), +el.dataset.id); tieni(); },
    sottoclasse(el) { FG.setSottoclasse(ch(), el.dataset.id); tieni(); },
    carConsigliate() { FG.applicaConsigliate(ch()); tieni(); },
    carSel(el) { FG.assegna(ch(), el.dataset.id, +el.value); tieni(); },
    sfondo(el) { ch().sfondo = el.dataset.id; ch().abilita = ch().abilita.filter((x) => !M.abilitaGia(ch()).has(x)); ch().lingue = []; tieni(); },
    abConsigliate() { FG.autoAbilita(ch()); FG.autoMaestrie(ch()); FG.autoLingue(ch()); tieni(); },
    abClasse(el) { toggleIn(ch().abilita, el.dataset.id, FG.classe(ch()).nAbilita); ch().maestrie = ch().maestrie.filter((x) => FG.derive(ch()).compAbilita.has(x)); tieni(); },
    maestria(el) { toggleIn(ch().maestrie, el.dataset.id, FG.maestrieNecessarie(ch())); tieni(); },
    lingua(el) { toggleIn(ch().lingue, el.dataset.id, FG.lingueNecessarie(ch())); tieni(); },
    poteriAuto() { FG.autoStile(ch()); FG.autoScelte(ch()); FG.autoDiscMan(ch()); FG.autoAsi(ch()); tieni(); },
    stile(el) { ch().stile = el.dataset.id; tieni(); },
    scelta(el) { const c = ch(); const g = D.SCELTE.find((x) => x.id === el.dataset.g); const k = M.contaClassi(c).find((x) => x.id === g.cl); const arr = (c.scelte[g.id] = c.scelte[g.id] || []); const n = g.n(k.livello);
      if (n === 1) c.scelte[g.id] = [el.dataset.id]; else toggleIn(arr, el.dataset.id, n); M.potaScelte(c); tieni(); },
    disc(el) { toggleIn(ch().discipline, el.dataset.id, FG.discRichieste(ch())); tieni(); },
    manovra(el) { toggleIn(ch().manovre, el.dataset.id, FG.manovreRichieste(ch())); tieni(); },
    asi(el) { const c = ch(); const e = (c.asi[el.dataset.liv] = c.asi[el.dataset.liv] || { tipo: 'asi' }); e.tipo = 'asi'; e[el.dataset.k] = el.value || undefined; tieni(); },
    incTog(el) { const c = ch(); const sel = FG.selInc(c, el.dataset.cl); const key = el.dataset.key; const id = el.dataset.id; const max = +el.dataset.max; const arr = sel[key];
      const i = arr.indexOf(id); if (i >= 0) { arr.splice(i, 1); if (key === 'libro') sel.prep = sel.prep.filter((x) => x !== id); } else if (arr.length < max) arr.push(id); tieni(); },
    incFiltro(el) { ST.filtroInc[el.dataset.k] = el.dataset.id; tieni(); },
    incAuto(el) { const c = ch(); delete c.inc[el.dataset.cl]; FG.autoInc(c); tieni(); },
    incVuota(el) { ch().inc[el.dataset.cl] = { truc: [], conos: [], libro: [], prep: [] }; tieni(); },
    equipAuto() { FG.autoEquip(ch()); tieni(); },
    armatura(el) { ch().armatura = el.dataset.id; tieni(); },
    scudo(el) { ch().scudo = el.checked; tieni(); },
    arma(el) { toggleIn(ch().armi, el.dataset.id, 4); tieni(); },
    imgFile(el) {
      const f = el.files && el.files[0]; if (!f) return; if (!/^image\//.test(f.type)) { G.alert('Scegli un file immagine.'); return; }
      const url = G.URL.createObjectURL(f); const im = new G.Image();
      im.onload = () => { const W = 400, H = 600; const cv = doc.createElement('canvas'); cv.width = W; cv.height = H; const cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, W, H);
        const k = Math.max(W / im.width, H / im.height); const w = im.width * k, h = im.height * k; cx.drawImage(im, (W - w) / 2, (H - h) / 2, w, h);
        ch().immagine = cv.toDataURL('image/jpeg', 0.86); G.URL.revokeObjectURL(url); tieni(); };
      im.onerror = () => { G.alert('Non riesco a leggere questa immagine: prova con un altro file.'); G.URL.revokeObjectURL(url); };
      im.src = url;
    },
    imgTogli() { delete ch().immagine; tieni(); },
    nomeCaso() { const n = NOMI[ch().razza] || NOMI.umano; ch().nome = n[Math.floor(Math.random() * n.length)]; tieni(); },
    nome(el) { ch().nome = el.value; salva(); }, giocatore(el) { ch().giocatore.nome = el.value; salva(); },
    genere(el) { ch().genere = el.dataset.id; tieni(); },
    allin(el) { ch().allineamento = el.dataset.id; tieni(); },
    dett(el) { ch().dett = ch().dett || {}; ch().dett[el.dataset.k] = el.value; salva(); },
    casuale(el) { const g = el.dataset.gr; if (g === 'tutto') { D.casuale.genera(ch(), 'pers', true); D.casuale.genera(ch(), 'asp', true); } else D.casuale.genera(ch(), g, true); tieni(); },
    stampaScheda() { G.FGP.stampa(ch(), { scheda: true }); }, pdfScheda() { G.FGP.pdf(ch(), { scheda: true }); },
    stampaCarte() { G.FGP.stampa(ch(), { carte: true, dorsi: !!($('#fg-dorsi') || {}).checked }); }, pdfCarte() { G.FGP.pdf(ch(), { carte: true, dorsi: !!($('#fg-dorsi') || {}).checked }); },
    nuovo() { if (G.confirm('Vuoi ricominciare con un nuovo eroe? Quello attuale andrà perso: l\u2019hai già stampato?')) { ST.ch = FG.nuovo(); ST.visti = {}; vaiPasso('razza'); } },
  };

  function init() {
    const root = $('#fg-app'); if (!root) return;
    ST.visti = {};
    root.addEventListener('click', (e) => { const el = e.target.closest('[data-az]'); if (!el || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && el.type !== 'checkbox')) return; if (el.disabled) return; const f = AZ[el.dataset.az]; if (f) f(el); });
    root.addEventListener('change', (e) => { const el = e.target; if (!el.dataset || !el.dataset.az) return; if (el.tagName === 'SELECT' || (el.tagName === 'INPUT' && (el.type === 'checkbox' || el.type === 'file'))) { const f = AZ[el.dataset.az]; if (f) f(el); } });
    root.addEventListener('input', (e) => { const el = e.target; if (!el.dataset || !el.dataset.az) return; if ((el.tagName === 'INPUT' && el.type === 'text') || el.tagName === 'TEXTAREA') { const f = AZ[el.dataset.az]; if (f) f(el); } });
    G.addEventListener('beforeunload', (e) => { if (ST.ch && ST.ch.razza && ST.passo !== 'inizio') { e.preventDefault(); e.returnValue = ''; } });
    ST.passo = 'inizio'; render(false);
  }
  G.FGUI = { ST, render };
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init); else init();
})(window);
