/* Forgia il tuo personaggio - logica (scelte guidate, valori consigliati, controlli). Si appoggia al motore DND/DND.M. */
(function (G) {
  'use strict';
  const D = G.DND, M = D.M;
  const FG = (G.FG = G.FG || {});
  const MAXLIV = 5;
  FG.MAXLIV = MAXLIV;

  const ARRAY = [15, 14, 13, 12, 10, 8];
  FG.ARRAY = ARRAY;
  const STILI_CL = { guerriero: ['arcieria', 'difesa', 'duellare', 'possenti', 'protezione', 'dueArmi'], paladino: ['difesa', 'duellare', 'possenti', 'protezione'], ranger: ['arcieria', 'difesa', 'duellare', 'dueArmi'] };
  FG.stiliDi = (cid) => (STILI_CL[cid] || []).map((id) => D.STILI.find((s) => s[0] === id)).filter(Boolean);
  const STILE_CONS = { guerriero: 'difesa', paladino: 'duellare', ranger: 'arcieria' };

  FG.LINGUE = ['Nanico', 'Elfico', 'Gigante', 'Gnomesco', 'Goblin', 'Halfling', 'Orchesco'];

  FG.nuovo = function () {
    const ch = M.nuovo();
    ch.razza = ''; ch.sub = ''; ch.sfondo = ''; ch.livelli = []; ch.allineamento = ''; ch.metodo = 'array'; ch.genere = 'M';
    ch.punteggi = { for: 15, des: 14, cos: 13, int: 12, sag: 10, car: 8 };
    ch.armatura = 'nessuna'; ch.armi = []; ch.dett = {}; ch.inc = {}; ch.fonti = {};
    return ch;
  };

  /* ---- sicurezza: il PG deve avere razza e classe per poter usare il motore ---- */
  const pronto = (ch) => !!(ch.razza && ch.livelli.length && ch.sfondo !== undefined);
  FG.derive = function (ch) {
    const t = Object.assign({}, ch);
    if (!t.razza) t.razza = 'umano';
    if (!t.livelli.length) t.livelli = ['guerriero'];
    return M.derive(t);
  };
  FG.classe = (ch) => D.classe(ch.livelli[0]);
  FG.livello = (ch) => ch.livelli.length;

  /* ---- scelta razza / classe / livello ---- */
  FG.setRazza = function (ch, id) {
    if (ch.razza === id) return;
    ch.razza = id; ch.sub = ''; ch.scelteRazza = { bonusLiberi: [], drago: '', abilita: [], trucchetto: '' };
    ch.lingue = []; ch.abilita = ch.abilita.filter((x) => !M.abilitaGia(ch).has(x)); ch.maestrie = [];
  };
  FG.setSub = function (ch, id) { ch.sub = id; ch.scelteRazza.trucchetto = ''; ch.lingue = []; };
  FG.setClasse = function (ch, id) {
    const lv = Math.max(1, ch.livelli.length || 1);
    ch.livelli = Array(lv).fill(id);
    ch.sottoclassi = {}; ch.abilita = []; ch.maestrie = []; ch.stile = ''; ch.scelte = {}; ch.discipline = []; ch.manovre = []; ch.asi = {}; ch.inc = {};
    const e = D.EQUIP[id]; if (e) { ch.armatura = e.armatura; ch.scudo = e.scudo; ch.armi = e.armi.slice(); }
    ch.lingue = [];
  };
  FG.setLivello = function (ch, n) {
    const id = ch.livelli[0]; if (!id) return;
    ch.livelli = Array(Math.max(1, Math.min(MAXLIV, n))).fill(id);
    const sc = D.classe(id).sottoclasse;
    if (ch.livelli.length < sc.livello) ch.sottoclassi = {};
    Object.keys(ch.asi || {}).forEach((l) => { if (+l > ch.livelli.length) delete ch.asi[l]; });
    ch.maestrie = []; ch.inc = {}; ch.discipline = []; ch.manovre = [];
    M.potaScelte(ch);
  };
  FG.setSottoclasse = function (ch, sid) {
    ch.sottoclassi = ch.sottoclassi || {}; ch.sottoclassi[ch.livelli[0]] = sid;
    ch.discipline = []; ch.manovre = []; ch.inc = {}; ch.maestrie = [];
    M.potaScelte(ch);
  };

  /* ---- caratteristiche ---- */
  FG.consigliaCaratteristiche = function (ch) {
    const c = M.consigliaPunteggi(ch, 'array'); return c;
  };
  FG.applicaConsigliate = function (ch) {
    const t = Object.assign({}, ch); t.livelli = ch.livelli.length ? ch.livelli : ['guerriero']; t.razza = ch.razza || 'umano';
    const c = M.consigliaPunteggi(t, 'array'); ch.punteggi = Object.assign({}, c.punteggi); return c;
  };
  /* scambia i valori: assegna "val" alla caratteristica "ab"; chi lo aveva riceve il valore precedente */
  FG.assegna = function (ch, ab, val) {
    const vecchio = ch.punteggi[ab]; const altro = D.ABIL.find((a) => a !== ab && ch.punteggi[a] === val);
    ch.punteggi[ab] = val; if (altro) ch.punteggi[altro] = vecchio;
  };
  FG.caratteristicheOk = (ch) => [...D.ABIL.map((a) => ch.punteggi[a])].sort((a, b) => b - a).join() === ARRAY.join();

  /* ---- razza: scelte richieste ---- */
  FG.razzaMancante = function (ch) {
    const r = D.razza(ch.razza); const out = [];
    if (!r) return ['Scegli una razza'];
    if (r.sub && !ch.sub) out.push('Scegli la sottorazza');
    if (r.drago && !ch.scelteRazza.drago) out.push('Scegli il tuo drago antenato');
    if (r.bonusLiberi && (ch.scelteRazza.bonusLiberi || []).length < r.bonusLiberi.n) out.push('Scegli ' + r.bonusLiberi.n + ' caratteristiche da aumentare');
    if (r.abilitaLibere && (ch.scelteRazza.abilita || []).length < r.abilitaLibere) out.push('Scegli ' + r.abilitaLibere + ' abilità');
    const s = r.sub && r.sub.find((x) => x.id === ch.sub);
    if (s && s.incRazza && s.incRazza.scelta && !ch.scelteRazza.trucchetto) out.push('Scegli un trucchetto da mago');
    return out;
  };
  FG.trucchettiMagoRazza = () => D.INCANTESIMI.filter((s) => s.liv === 0 && s.classi.includes('mago'));

  /* ---- classe: sottoclasse richiesta ---- */
  FG.sottoclasseRichiesta = (ch) => ch.livelli.length >= D.classe(ch.livelli[0]).sottoclasse.livello;
  FG.classeMancante = function (ch) {
    const out = [];
    if (!ch.livelli.length) return ['Scegli una classe'];
    if (FG.sottoclasseRichiesta(ch) && !(ch.sottoclassi || {})[ch.livelli[0]]) out.push('Scegli ' + D.classe(ch.livelli[0]).sottoclasse.titolo);
    return out;
  };

  /* ---- abilità, maestrie, lingue ---- */
  FG.abilitaOpzioni = (ch) => M.abilitaOpzioni(ch).filter((x) => !M.abilitaGia(ch).has(x));
  FG.autoAbilita = function (ch) { ch.abilita = M.consigliaAbilita(ch); };
  FG.maestrieNecessarie = (ch) => M.maestrieDovute(ch);
  FG.maestrieOpzioni = function (ch) {
    const d = FG.derive(ch); const comp = [...d.compAbilita];
    return comp;
  };
  FG.autoMaestrie = function (ch) {
    const n = M.maestrieDovute(ch); if (!n) { ch.maestrie = []; return; }
    const prio = D.classe(ch.livelli[0]).priorita || [];
    const comp = FG.maestrieOpzioni(ch);
    comp.sort((a, b) => prio.indexOf(D.abilita(a).car) - prio.indexOf(D.abilita(b).car));
    ch.maestrie = comp.slice(0, n);
  };
  FG.lingueNecessarie = (ch) => FG.derive(ch).lingueSlot;
  FG.lingueOpzioni = function (ch) {
    const d = FG.derive(ch); const gia = new Set(d.lingueFisse);
    return FG.LINGUE.filter((l) => !gia.has(l));
  };
  FG.autoLingue = function (ch) {
    const n = FG.lingueNecessarie(ch); const o = FG.lingueOpzioni(ch);
    const r = D.razza(ch.razza); const pref = [];
    const per = { nano: 'Nanico', elfo: 'Elfico', halfling: 'Halfling', gnomo: 'Gnomesco', mezzorco: 'Orchesco' };
    ch.lingue = o.slice(0, n);
  };

  /* ---- scelte speciali (stile, scelte guidate, discipline, manovre, aumenti) ---- */
  FG.stileRichiesto = function (ch) {
    const k = M.contaClassi(ch)[0]; if (!k) return false;
    return !!(k.def.stile && k.livello >= (k.def.stileDa || 1));
  };
  FG.gruppiScelte = function (ch) {
    const out = []; M.contaClassi(ch).forEach((k) => D.scelteDi(k).forEach((g) => out.push({ g, k, n: g.n(k.livello) })));
    return out;
  };
  FG.discRichieste = function (ch) { const k = M.contaClassi(ch)[0]; return (k && k.id === 'monaco' && k.sottoclasseAttiva && k.sub && k.sub.id === 'elementi') ? D.discMonacoMax(k.livello) : 0; };
  FG.discOpzioni = function (ch) { const k = M.contaClassi(ch)[0]; return D.DISC_MONACO.filter((x) => x[2] <= k.livello); };
  FG.manovreRichieste = function (ch) { const k = M.contaClassi(ch)[0]; return (k && k.id === 'guerriero' && k.sottoclasseAttiva && k.sub && k.sub.id === 'maestro') ? D.manovreMax(k.livello) : 0; };
  FG.slotAsi = (ch) => M.slotAsi(ch);

  FG.autoScelte = function (ch) {
    ch.scelte = ch.scelte || {};
    // ordine: prima patto (serve per le suppliche) e terreno
    const gr = FG.gruppiScelte(ch).sort((a, b) => (a.g.id === 'patto' ? -1 : 0) - (b.g.id === 'patto' ? -1 : 0));
    gr.forEach(({ g, k, n }) => {
      const gia = M.sceltiValidi(ch, k, g).map((o) => o.id);
      const ok = D.opzioniScelta(g, k, ch).filter((o) => o.ok).map((o) => o.id);
      const sel = gia.slice(0, n);
      ok.forEach((id) => { if (sel.length < n && !sel.includes(id)) sel.push(id); });
      ch.scelte[g.id] = sel;
    });
    M.potaScelte(ch);
  };
  FG.autoStile = function (ch) {
    if (!FG.stileRichiesto(ch)) { ch.stile = ''; return; }
    const lista = FG.stiliDi(ch.livelli[0]).map((s) => s[0]);
    if (!lista.includes(ch.stile)) ch.stile = lista.includes(STILE_CONS[ch.livelli[0]]) ? STILE_CONS[ch.livelli[0]] : lista[0];
  };
  FG.autoDiscMan = function (ch) {
    const nd = FG.discRichieste(ch); if (nd) { const ok = FG.discOpzioni(ch).map((x) => x[0]); const sel = (ch.discipline || []).filter((i) => ok.includes(i)); ok.forEach((i) => { if (sel.length < nd && !sel.includes(i)) sel.push(i); }); ch.discipline = sel.slice(0, nd); } else ch.discipline = [];
    const nm = FG.manovreRichieste(ch); if (nm) { const sel = (ch.manovre || []).slice(0, nm); D.MANOVRE.forEach((x) => { if (sel.length < nm && !sel.includes(x[0])) sel.push(x[0]); }); ch.manovre = sel; } else ch.manovre = [];
  };
  FG.autoAsi = function (ch) {
    M.slotAsi(ch).forEach((s) => {
      if (ch.asi[s.liv] && ch.asi[s.liv].tipo === 'asi' && ch.asi[s.liv].a && ch.asi[s.liv].b) return;
      const t = Object.assign({}, ch, { asi: Object.assign({}, ch.asi) }); delete t.asi[s.liv];
      const fin = M.finali(Object.assign({}, t, { asi: Object.fromEntries(Object.entries(t.asi).filter(([l]) => +l < s.liv)) }));
      const c = M.consigliaAsi(fin, M.prioritaPG(ch));
      ch.asi[s.liv] = { tipo: 'asi', a: c.a, b: c.b };
    });
  };

  /* ---- incantesimi ---- */
  FG.listaInc = function (k, liv) {
    return D.INCANTESIMI.filter((s) => (s.classi.includes(k.lista) || (k.listaAlt && s.classi.includes(k.listaAlt)) || (k.extra || []).includes(s.id)) && (liv === 0 ? s.liv === 0 : s.liv >= 1 && s.liv <= k.livMax));
  };
  FG.selInc = function (ch, id) { ch.inc = ch.inc || {}; return (ch.inc[id] = ch.inc[id] || { truc: [], conos: [], libro: [], prep: [] }); };
  FG.liste = function (k) {
    const out = [];
    if (k.trucchetti) out.push(['truc', 'Trucchetti', k.trucchetti, 0]);
    if (k.libro) { out.push(['libro', 'Libro degli incantesimi', k.libro, 1]); out.push(['prep', 'Incantesimi preparati', k.preparati, 'libro']); }
    else if (k.conosciuti) out.push(['conos', 'Incantesimi conosciuti', k.conosciuti, 1]);
    else if (k.preparati) out.push(['prep', 'Incantesimi preparati', k.preparati, 1]);
    return out;
  };
  function consigliati(k, cons, base, n, livMin) {
    const per = {};
    (cons.liv || []).forEach((id) => { const s = D.incantesimo(id); if (s && s.liv >= livMin && s.liv <= k.livMax && s.classi.includes(k.lista) && base.includes(id)) (per[s.liv] = per[s.liv] || []).push(id); });
    const out = []; let giro = true;
    while (out.length < n && giro) {
      giro = false;
      Object.keys(per).map(Number).sort((a, b) => a - b).forEach((l) => { if (out.length < n && per[l].length) { out.push(per[l].shift()); giro = true; } });
    }
    if (out.length < n) FG.listaInc(k, 1).forEach((s) => { if (out.length < n && !out.includes(s.id) && base.includes(s.id)) out.push(s.id); });
    return out;
  }
  FG.autoInc = function (ch) {
    const inc = FG.derive(ch).incantesimi;
    inc.classi.forEach((k) => {
      const sel = FG.selInc(ch, k.id); const cons = (D.CONSIGLI_INC || {})[k.consigli] || { truc: [], liv: [] };
      const tutti = (liv) => FG.listaInc(k, liv).map((s) => s.id);
      if (k.trucchetti) { const t = (cons.truc || []).filter((id) => tutti(0).includes(id)); (k.fissi || []).forEach((id) => { if (!t.includes(id)) t.unshift(id); }); FG.listaInc(k, 0).forEach((s) => { if (!t.includes(s.id)) t.push(s.id); }); sel.truc = t.slice(0, k.trucchetti); }
      const lib = (arr, n, base) => {
        let r = consigliati(k, cons, base, n, 1);
        if (k.scuole && k.liberi != null) { // Cavaliere Mistico / Mistificatore: la maggior parte nelle scuole ammesse
          const dentro = base.filter((id) => k.scuole.includes(D.incantesimo(id).scuola)); const fuori = r.filter((id) => !k.scuole.includes(D.incantesimo(id).scuola));
          r = r.filter((id) => k.scuole.includes(D.incantesimo(id).scuola)); fuori.slice(0, k.liberi); dentro.forEach((id) => { if (r.length < n && !r.includes(id)) r.push(id); });
        }
        return r;
      };
      if (k.libro) { sel.libro = lib(null, k.libro, tutti(1)); sel.prep = consigliati(k, cons, sel.libro, k.preparati, 1); }
      else if (k.conosciuti) sel.conos = lib(null, k.conosciuti, tutti(1));
      else if (k.preparati) sel.prep = consigliati(k, cons, tutti(1), k.preparati, 1);
    });
  };
  FG.incMancanti = function (ch) {
    const out = []; const inc = FG.derive(ch).incantesimi;
    inc.classi.forEach((k) => {
      const sel = FG.selInc(ch, k.id);
      FG.liste(k).forEach(([key, et, max]) => { const n = (sel[key] || []).length; if (n < max) out.push(et + ': ' + n + '/' + max); });
    });
    return out;
  };

  /* ---- equipaggiamento ---- */
  FG.armatureOk = function (ch) {
    const c = D.classe(ch.livelli[0]); const tipi = new Set(c.armature);
    const r = D.razza(ch.razza); const s = r && r.sub && r.sub.find((x) => x.id === ch.sub);
    [r, s].forEach((x) => { if (x && x.armature) x.armature.forEach((t) => tipi.add(t)); });
    return D.ARMATURE.filter((a) => a.id === 'nessuna' || tipi.has(a.tipo));
  };
  FG.scudoOk = function (ch) { const c = D.classe(ch.livelli[0]); return c.armature.includes('scudi'); };
  FG.armiOk = function (ch) {
    return D.ARMI.filter((w) => { const t = Object.assign({}, ch, { armi: [w.id] }); const a = FG.derive(t).attacchi[0]; return a && a.prof; });
  };
  FG.autoEquip = function (ch) {
    const e = D.EQUIP[ch.livelli[0]]; if (!e) return;
    ch.armatura = e.armatura; ch.scudo = e.scudo; ch.armi = e.armi.slice();
    if (!FG.armatureOk(ch).some((a) => a.id === ch.armatura)) ch.armatura = 'nessuna';
  };

  /* ---- tutto automatico (usato da "Sorprendimi" e dai test) ---- */
  FG.autoTutto = function (ch) {
    FG.applicaConsigliate(ch);
    const r = D.razza(ch.razza);
    if (r.sub && !ch.sub) FG.setSub(ch, r.sub[0].id);
    if (r.drago && !ch.scelteRazza.drago) ch.scelteRazza.drago = 'Rosso';
    if (r.bonusLiberi && ch.scelteRazza.bonusLiberi.length < r.bonusLiberi.n) ch.scelteRazza.bonusLiberi = M.consigliaBonusLiberi(ch);
    if (r.abilitaLibere && ch.scelteRazza.abilita.length < r.abilitaLibere) ch.scelteRazza.abilita = ['percezione', 'intuizione', 'persuasione', 'atletica'].filter((x) => !(r.abilita || []).includes(x)).slice(0, r.abilitaLibere);
    const s = r.sub && r.sub.find((x) => x.id === ch.sub);
    if (s && s.incRazza && s.incRazza.scelta && !ch.scelteRazza.trucchetto) ch.scelteRazza.trucchetto = 'dardo-di-fuoco';
    if (FG.sottoclasseRichiesta(ch) && !(ch.sottoclassi || {})[ch.livelli[0]]) FG.setSottoclasse(ch, D.classe(ch.livelli[0]).sottoclasse.opzioni[0].id);
    FG.applicaConsigliate(ch);
    if (!ch.sfondo) ch.sfondo = 'soldato';
    FG.autoAbilita(ch); FG.autoMaestrie(ch); FG.autoLingue(ch);
    FG.autoStile(ch); FG.autoScelte(ch); FG.autoDiscMan(ch); FG.autoAsi(ch);
    FG.autoInc(ch); FG.autoEquip(ch);
    if (!ch.allineamento) ch.allineamento = 'Neutrale Buono';
    return ch;
  };

  /* ---- elenco dei problemi ancora aperti (per il riepilogo finale) ---- */
  FG.problemi = function (ch) {
    const out = [];
    FG.razzaMancante(ch).forEach((x) => out.push(['razza', x]));
    FG.classeMancante(ch).forEach((x) => out.push(['classe', x]));
    if (!FG.caratteristicheOk(ch)) out.push(['carat', 'Assegna tutti e sei i valori']);
    if (!ch.sfondo) out.push(['background', 'Scegli un background']);
    if (!ch.livelli.length) return out;
    const c = D.classe(ch.livelli[0]);
    const nA = FG.abilitaOpzioni(ch).length ? c.nAbilita : c.nAbilita;
    if ((ch.abilita || []).length < c.nAbilita) out.push(['abilita', 'Scegli le abilità: ' + (ch.abilita || []).length + '/' + c.nAbilita]);
    const nm = M.maestrieDovute(ch); if ((ch.maestrie || []).length < nm) out.push(['abilita', 'Scegli le maestrie: ' + (ch.maestrie || []).length + '/' + nm]);
    const nl = FG.lingueNecessarie(ch); if ((ch.lingue || []).slice(0, nl).filter(Boolean).length < nl) out.push(['abilita', 'Scegli le lingue: ' + (ch.lingue || []).length + '/' + nl]);
    if (FG.stileRichiesto(ch) && !ch.stile) out.push(['poteri', 'Scegli lo stile di combattimento']);
    FG.gruppiScelte(ch).forEach(({ g, k, n }) => { const v = M.sceltiValidi(ch, k, g).length; if (v < n) out.push(['poteri', g.nome + ': ' + v + '/' + n]); });
    const nd = FG.discRichieste(ch); if (nd && FG.discOpzioni(ch).filter((x) => (ch.discipline || []).includes(x[0])).length < nd) out.push(['poteri', 'Discipline elementali: scegline ' + nd]);
    const nmv = FG.manovreRichieste(ch); if (nmv && (ch.manovre || []).length < nmv) out.push(['poteri', 'Manovre: ' + (ch.manovre || []).length + '/' + nmv]);
    M.slotAsi(ch).forEach((s) => { const e = ch.asi[s.liv]; if (!(e && e.tipo === 'asi' && e.a && e.b)) out.push(['poteri', 'Livello ' + s.liv + ': scegli come aumentare le caratteristiche']); });
    FG.incMancanti(ch).forEach((x) => out.push(['incantesimi', x]));
    if (!(ch.nome || '').trim()) out.push(['pers', 'Dai un nome al tuo eroe']);
    if (!ch.allineamento) out.push(['pers', 'Scegli l\u2019allineamento']);
    return out;
  };
})(typeof window !== 'undefined' ? window : globalThis);
