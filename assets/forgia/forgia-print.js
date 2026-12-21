/* Forgia il tuo personaggio - scheda colorata e carte incantesimo (stampa / PDF) */
(function (G) {
  'use strict';
  const D = G.DND, M = D.M, FG = G.FG, doc = G.document, X = (G.FORGIA_X = G.FORGIA_X || {});
  const BASE = (doc.currentScript && doc.currentScript.dataset.base) || '';
  X.BASE = BASE;
  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const fmt = (n) => (n >= 0 ? '+' : '\u2212') + Math.abs(n);
  const ACOL = { for: '#c8553a', des: '#5b8c3a', cos: '#d9901a', int: '#4f86c6', sag: '#2f8f89', car: '#7a4a8a' };
  const RZ_FILE = { mezzorco: 'mezzo-orco' };
  const ritratto = (ch) => ch.immagine ? ch.immagine : BASE + 'ritratti/' + (RZ_FILE[ch.razza] || ch.razza) + '-' + ch.livelli[0] + '-' + (ch.genere === 'F' ? 'femmina' : 'maschio') + '.webp';
  const CLASSE_COL = { barbaro: '#c8553a', bardo: '#7a4a8a', chierico: '#d9b13a', druido: '#5b8c3a', guerriero: '#8d5d33', ladro: '#46595f', mago: '#4f86c6', monaco: '#2f8f89', paladino: '#e3a22f', ranger: '#3f7d3a', stregone: '#b34485', warlock: '#59326c' };
  const SKILL_AB = (id) => D.abilita(id).car;

  /* ---- elenco incantesimi da stampare ---- */
  function elenco(ch) {
    const ids = []; const add = (id) => { if (id && !ids.includes(id)) ids.push(id); };
    Object.keys(ch.inc || {}).filter((k) => ch.livelli.includes(k)).forEach((k) => { const s = ch.inc[k]; [].concat(s.truc || [], s.conos || [], s.prep || []).forEach(add); });
    const d = FG.derive(ch);
    if (d.incSub) d.incSub.voci.filter((v) => v.disp).forEach((v) => add(v.id));
    if (d.incRazza) d.incRazza.voci.filter((v) => v.disp).forEach((v) => add(v.id));
    return ids.map((id) => D.incantesimo(id)).filter(Boolean).sort((a, b) => a.liv - b.liv || a.nome.localeCompare(b.nome));
  }

  /* ============================== SCHEDA ============================== */
  function blocchi(ch) {
    const d = FG.derive(ch); const cl = d.classi[0].def; const col = CLASSE_COL[cl.id] || '#1b6665'; const dt = ch.dett || {};
    const sottocl = (ch.sottoclassi || {})[cl.id]; const sc = sottocl && cl.sottoclasse.opzioni.find((o) => o.id === sottocl);
    const sub = d.sub; const nomeRazza = d.razza.nome + (sub ? ' (' + sub.nome + ')' : '');
    const stats = (n, v, s) => '<div class="fs-st"><b>' + esc(v) + '</b><span>' + esc(n) + '</span>' + (s ? '<i>' + esc(s) + '</i>' : '') + '</div>';
    const H = {};
    /* intestazione */
    H.head = '<header class="fs-head" style="--cl:' + col + '"><img class="fs-rit" src="' + ritratto(ch) + '" alt="" crossorigin="anonymous" onerror="FG_IMGERR(this)"><div class="fs-id"><h1>' + esc(ch.nome || 'Eroe senza nome') + '</h1><p class="fs-sub">' + esc(nomeRazza) + ' · ' + esc(cl.nome) + (sc ? ' (' + esc(sc.nome.replace(/^(Scuola|Circolo|Dominio|Collegio|Patto|Cammino|Sentiero|Giuramento|Tradizione|Archetipo)( di| del| della| dello| dei| degli)? ?/i, '')) + ')' : '') + ' · livello ' + ch.livelli.length + '</p><p class="fs-meta">Passato: <b>' + esc(d.sfondo ? d.sfondo.nome : '') + '</b> · Carattere: <b>' + esc(ch.allineamento || '') + '</b>' + (ch.giocatore && ch.giocatore.nome ? ' · Giocatore: <b>' + esc(ch.giocatore.nome) + '</b>' : '') + '</p></div></header>';
    H.stats = '<div class="fs-stats">' + stats('Classe Armatura', d.ca, '') + stats('Iniziativa', fmt(d.iniziativa), '') + stats('Velocità', d.velocita + ' m', '') + stats('Punti Ferita', d.pf, 'massimi') + stats('Dadi Vita', d.dadiVita, '') + stats('Competenza', fmt(d.pb), 'bonus') + stats('Percezione passiva', d.percezionePassiva, '') + '</div>';
    H.hp = '<div class="fs-hp"><div><span>Punti Ferita attuali</span><i></i></div><div><span>PF temporanei</span><i></i></div><div class="ds"><span>Tiri salvezza contro la morte</span><p>Successi ○ ○ ○ &nbsp; Fallimenti ○ ○ ○</p></div></div>';
    /* caratteristiche */
    H.abil = '<div class="fs-ab6">' + D.ABIL.map((a) => '<div style="--c:' + ACOL[a] + '"><span>' + esc(D.ABIL_NOME[a]) + '</span><b>' + fmt(d.mods[a]) + '</b><i>' + d.fin[a] + '</i></div>').join('') + '</div>';
    H.salv = '<section class="fs-box" style="--c:#1b6665"><h3>Tiri salvezza</h3><ul class="fs-sk two">' + d.salvezze.map((s) => '<li style="--c:' + ACOL[s.car] + '"><span class="dot' + (s.comp ? ' on' : '') + '"></span><b>' + fmt(s.bonus) + '</b> ' + esc(D.ABIL_NOME[s.car]) + '</li>').join('') + '</ul></section>';
    H.abilita = '<section class="fs-box" style="--c:#1b6665"><h3>Abilità</h3><ul class="fs-sk">' + d.abilita.map((s) => '<li style="--c:' + ACOL[s.car] + '"><span class="dot' + (s.mae ? ' mae' : s.comp ? ' on' : '') + '"></span><b>' + fmt(s.bonus) + '</b> ' + esc(s.nome) + ' <small>' + D.ABIL_SIGLA[s.car] + '</small></li>').join('') + '</ul><p class="fs-leg">● competente &nbsp; ◉ maestria (bonus doppio)</p></section>';
    /* attacchi */
    H.att = '<section class="fs-box" style="--c:#c8553a"><h3>Attacchi</h3><table class="fs-t"><tr><th>Arma</th><th>Colpire</th><th>Danno</th></tr>' + (d.attacchi.length ? d.attacchi.map((a) => '<tr><td><b>' + esc(a.nome) + '</b>' + (a.prop ? '<small>' + esc(a.prop) + '</small>' : '') + '</td><td class="c">' + fmt(a.bonus) + '</td><td>' + esc(a.danno) + '</td></tr>').join('') : '<tr><td colspan="3">Nessuna arma</td></tr>') + '</table><p class="fs-note">Per colpire tira un d20 e aggiungi il bonus. Se arrivi o superi la CA del nemico, hai colpito: tira il dado del danno!</p></section>';
    /* incantesimi: info */
    const inc = d.incantesimi;
    if (inc.classi.length) {
      const k = inc.classi[0];
      H.incinfo = '<section class="fs-box" style="--c:#7a4a8a"><h3>Magia</h3><div class="fs-mag"><div class="fs-st"><b>' + esc(D.ABIL_NOME[k.car]) + '</b><span>caratteristica magica</span></div><div class="fs-st"><b>' + k.cd + '</b><span>CD salvezza</span></div><div class="fs-st"><b>' + fmt(k.att) + '</b><span>bonus per colpire</span></div></div>'
        + (inc.slot.length ? '<p class="fs-slot"><b>Slot incantesimo</b> (ogni magia di 1° livello o più ne usa uno): ' + inc.slot.map((n, i) => '<span>' + (i + 1) + '° ' + '□'.repeat(n) + '</span>').join(' ') + '</p>' : '')
        + (k.patto ? '<p class="fs-slot"><b>Slot del patto</b> (tornano dopo un riposo breve): ' + '□'.repeat(k.patto[0]) + ' di ' + k.patto[1] + '° livello</p>' : '') + '<p class="fs-note">I trucchetti non usano slot: li puoi lanciare quante volte vuoi.</p></section>';
    }
    /* privilegi */
    const pr = [].concat(d.privilegi.filter((p) => !p.nascosto).map((p) => ({ f: p.fonte, n: p.nome, t: p.desc })), d.tratti.filter((t) => !t.nascosto).map((t) => ({ f: d.razza.nome, n: t.nome, t: t.desc })));
    H.priv = pr.map((p) => '<div class="fs-feat"><b>' + esc(p.n) + '</b> <small>' + esc(p.f) + '</small><p>' + esc(p.t) + '</p></div>');
    /* risorse */
    if (d.risorse.length) H.ris = '<section class="fs-box" style="--c:#d9901a"><h3>Poteri da ricordare</h3><ul class="fs-ris">' + d.risorse.map((r) => '<li>' + '□ '.repeat(Math.min(6, r[2] || 1)) + '<b>' + esc(r[0]) + '</b>: ' + esc(r[1]) + '</li>').join('') + '</ul></section>';
    /* equipaggiamento */
    const arm = d.armatura; const I = D.SFONDI_INFO[ch.sfondo] || {}; const eq = [];
    if (arm && arm.id !== 'nessuna') eq.push('Armatura: <b>' + esc(arm.nome) + '</b>'); if (ch.scudo) eq.push('<b>Scudo</b>');
    d.attacchi.forEach((a) => eq.push('<b>' + esc(a.nome) + '</b>'));
    eq.push(esc(({ barbaro: 'Zaino da esploratore', bardo: 'Zaino da intrattenitore e uno strumento musicale', chierico: 'Zaino da sacerdote e simbolo sacro', druido: 'Zaino da esploratore e oggetto druidico', guerriero: 'Zaino da esploratore', ladro: 'Zaino da scassinatore e arnesi da scasso', mago: 'Zaino da studioso, libro degli incantesimi e sacca per componenti', monaco: 'Zaino da esploratore e dardi', paladino: 'Zaino da sacerdote e simbolo sacro', ranger: 'Zaino da esploratore e faretra con frecce', stregone: 'Zaino da esploratore e sacca per componenti', warlock: 'Zaino da studioso e sacca per componenti' })[cl.id] || 'Zaino da avventuriero'));
    if (I.equip) eq.push(esc(I.equip));
    H.equip = '<section class="fs-box" style="--c:#8d5d33"><h3>Equipaggiamento</h3><ul class="fs-eq">' + eq.map((x) => '<li>' + x + '</li>').join('') + '</ul><p class="fs-note">Monete: _____ mo &nbsp; _____ ma &nbsp; _____ mr</p></section>';
    H.comp = '<section class="fs-box" style="--c:#2f8f89"><h3>Competenze e lingue</h3><p><b>Lingue:</b> ' + esc(d.lingue.join(', ')) + '</p><p><b>Armi:</b> ' + esc(d.competenze.armi.join(', ') || 'nessuna') + '</p><p><b>Armature:</b> ' + esc(d.competenze.armature.join(', ') || 'nessuna') + '</p>' + (d.competenze.altro ? '<p><b>Altro:</b> ' + esc(d.competenze.altro) + '</p>' : '') + '</section>';
    /* personalità */
    const campo = (e, v) => v ? '<p><b>' + e + '</b> ' + esc(v) + '</p>' : '';
    H.pers = '<section class="fs-box" style="--c:#7a4a8a"><h3>Il mio eroe</h3>' + campo('Carattere:', dt.tratti) + campo('Ideali:', dt.ideali) + campo('Legami:', dt.legami) + campo('Difetti:', dt.difetti) + '<p class="fs-small">' + esc([dt.eta, dt.altezza, dt.occhi && 'occhi ' + dt.occhi, dt.capelli && 'capelli ' + dt.capelli].filter(Boolean).join(' · ')) + '</p>' + campo('Aspetto:', dt.aspetto) + campo('Storia:', dt.storia) + '</section>';
    H.turno = '<section class="fs-box turno" style="--c:#e3a22f"><h3>Come si gioca il tuo turno</h3><ol><li><b>Muoviti</b> fino a ' + d.velocita + ' metri (puoi spezzare il movimento).</li><li><b>Fai un\u2019azione</b>: attacca, lancia un incantesimo, schiva, scatta, aiuta un amico…</li><li>Se serve, una <b>azione bonus</b> (solo se un potere o un incantesimo la prevede).</li><li>Una <b>reazione</b> a round, anche fuori dal tuo turno.</li></ol><p class="fs-note">Per quasi ogni cosa: <b>tira un d20 + bonus</b> e confronta con la difficoltà decisa dal Dungeon Master.</p></section>';
    /* lista incantesimi */
    const sp = elenco(ch);
    const ord = sp.map((s) => '<tr><td class="c">' + (s.liv === 0 ? 'T' : s.liv) + '</td><td><b>' + esc(s.nome) + '</b></td><td>' + esc((s.kid[0] || [])[1] || '').slice(0, 130) + '</td></tr>').join('');
    H.spells = sp.length ? '<section class="fs-box" style="--c:#4f86c6"><h3>I miei incantesimi (T = trucchetto)</h3><table class="fs-t sp"><tr><th>Lv</th><th>Nome</th><th>Cosa fa</th></tr>' + ord + '</table></section>' : '';
    return H;
  }


  const ZAINO = ({ barbaro: 'Zaino da esploratore', bardo: 'Zaino da intrattenitore e uno strumento musicale', chierico: 'Zaino da sacerdote e simbolo sacro', druido: 'Zaino da esploratore e oggetto druidico', guerriero: 'Zaino da esploratore', ladro: 'Zaino da scassinatore e arnesi da scasso', mago: 'Zaino da studioso, libro degli incantesimi e sacca per componenti', monaco: 'Zaino da esploratore e dardi', paladino: 'Zaino da sacerdote e simbolo sacro', ranger: 'Zaino da esploratore e faretra con frecce', stregone: 'Zaino da esploratore e sacca per componenti', warlock: 'Zaino da studioso e sacca per componenti' });
  function equipTesto(ch) {
    const d = FG.derive(ch); const cl = d.classi[0].def; const I = D.SFONDI_INFO[ch.sfondo] || {};
    const r = d.attacchi.map((a) => '\u2022 ' + a.nome); r.push('\u2022 ' + (ZAINO[cl.id] || 'Zaino da avventuriero'));
    if (I.equip) r.push('\u2022 ' + I.equip);
    return r.join('\n');
  }
  function schedaUff(ch, w) {
    const c = Object.assign({}, ch, { modelloScheda: 'bimbi', equip: equipTesto(ch), dett: Object.assign({}, ch.dett || {}) });
    w.innerHTML = X.foglioUff(c, { fmt, metri: (v) => String(v).replace('.', ',') + ' m' });
  }

  function schedaPagine(ch, stage) {
    const H = blocchi(ch); const pagine = [];
    const nuova = (cls) => { const p = doc.createElement('section'); p.className = 'fs-pag ' + (cls || ''); p.innerHTML = '<div class="fs-in"></div><div class="fs-foot">Argini Ludici · Forgia il tuo eroe · D&amp;D 5ª ed. (Manuale del Giocatore)</div>'; stage.appendChild(p); pagine.push(p); return p.querySelector('.fs-in'); };
    /* pagina 1: griglia a 3 colonne */
    const in1 = nuova('p1');
    in1.innerHTML = H.head + H.stats + H.hp + '<div class="fs-cols"><div class="c1">' + H.abil + H.abilita + '</div><div class="c2">' + H.att + H.salv + (H.incinfo || '') + (H.ris || '') + H.equip + H.comp + '</div></div>';
    /* pagine successive: flusso di blocchi */
    const flusso = [H.pers].concat(H.priv.length ? ['<h3 class="fs-h">I miei poteri</h3>'] : [], H.priv, [H.spells, H.turno]).filter(Boolean);
    let cur = nuova('pn'); let colonna = null;
    const aggiungi = (html) => {
      const t = doc.createElement('div'); t.innerHTML = html; const el = t.firstElementChild; cur.appendChild(el);
      const p = cur.parentElement; if (cur.scrollHeight > cur.clientHeight + 1 && cur.children.length > 1) { cur.removeChild(el); cur = nuova('pn'); cur.appendChild(el); }
    };
    flusso.forEach(aggiungi);
    return pagine;
  }

  /* ============================== CARTE ============================== */
  async function carteDoc(ch, stage, dorsi) {
    const cont = doc.createElement('div'); stage.appendChild(cont);
    ch.carte = { truc: true, prep: true, libro: false, dorso: 'pergamena', testo: 'bimbi' };
    X.riassuntoBimbiHtml = (s) => (s.kid || []).map((r) => '<p><b>' + esc(r[0]) + '</b> ' + esc(r[1]) + '</p>').join('');
    G.FG_BASE = BASE;
    await X.carteDocumento(ch, cont);
    if (!dorsi) [...cont.querySelectorAll('.cartapag')].forEach((p) => { if (p.querySelector('.carta.dorso')) p.remove(); });
    return cont;
  }

  /* ============================== uscite ============================== */
  function radice() { let r = doc.getElementById('fg-stampa'); if (!r) { r = doc.createElement('div'); r.id = 'fg-stampa'; doc.body.appendChild(r); } r.innerHTML = ''; return r; }
  const attendi = (ms) => new Promise((r) => setTimeout(r, ms));
  async function pronte(root) {
    const im = [...root.querySelectorAll('img')].filter((i) => !i.complete);
    if (im.length) await Promise.race([Promise.all(im.map((i) => new Promise((r) => { i.addEventListener('load', r); i.addEventListener('error', r); }))), attendi(6000)]);
    try { await doc.fonts.ready; } catch (e) { /* niente */ }
  }
  async function prepara(ch, opz, dove) {
    const root = dove || radice(); root.innerHTML = '';
    if (opz.scheda) { const w = doc.createElement('div'); w.className = 'fs-wrap'; root.appendChild(w); schedaUff(ch, w); }
    if (opz.carte) { const w = doc.createElement('div'); w.className = 'fs-carte'; root.appendChild(w); await carteDoc(ch, w, !!opz.dorsi); }
    await pronte(root); return root;
  }

  async function stampa(ch, opz) {
    const r = await prepara(ch, opz); doc.body.classList.add('fg-stampando');
    await attendi(150);
    const fine = () => { doc.body.classList.remove('fg-stampando'); G.removeEventListener('afterprint', fine); r.innerHTML = ''; };
    G.addEventListener('afterprint', fine); G.print();
  }

  const carica = (src) => new Promise((ok, ko) => { const s = doc.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => ko(new Error('Libreria non caricata')); doc.head.appendChild(s); });
  async function pdf(ch, opz) {
    const ov = doc.createElement('div'); ov.className = 'fg-ov'; ov.innerHTML = '<div><b>Preparo il PDF…</b><p>Ci vuole qualche secondo.</p></div>'; doc.body.appendChild(ov);
    const stage = doc.createElement('div'); stage.className = 'fg-pdfstage'; doc.body.appendChild(stage);
    try {
      if (!G.html2canvas) await carica(BASE + 'lib/html2canvas.min.js'); if (!(G.jspdf && G.jspdf.jsPDF)) await carica(BASE + 'lib/jspdf.umd.min.js');
      await prepara(ch, opz, stage); await attendi(80);
      const pag = [...stage.querySelectorAll('.fs-pag,.uffpag,.pagina,.cartapag')];
      const P = new G.jspdf.jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait', compress: true });
      for (let i = 0; i < pag.length; i++) {
        const cv = await G.html2canvas(pag[i], { scale: 2, useCORS: true, backgroundColor: '#ffffff', logging: false, onclone: (d) => { const st = d.createElement('style'); st.textContent = '.uf-t{overflow:visible!important;transform:translateY(-.5em)}.uf-b[style*="flex"]{overflow:visible!important}'; d.head.appendChild(st); } });
        if (i) P.addPage('a4', 'portrait'); P.addImage(cv.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, 210, 297, undefined, 'FAST');
      }
      P.save(((ch.nome || 'eroe').replace(/[^\w\-]+/g, '_')) + (opz.carte ? '-carte' : '-scheda') + '.pdf');
    } catch (e) { G.alert('Non sono riuscito a preparare il PDF: usa il pulsante Stampa e scegli «Salva come PDF».'); G.console.error(e); } finally { ov.remove(); stage.remove(); }
  }

  /* anteprima nella pagina (riduce la scheda alla larghezza disponibile) */
  async function mostra(ch, el) {
    el.innerHTML = ''; const w = doc.createElement('div'); w.className = 'fs-wrap fs-anteprima'; el.appendChild(w);
    schedaUff(ch, w); await pronte(w);
    const adatta = () => { const av = el.clientWidth; const k = Math.min(1, av / 794); w.style.setProperty('--k', k); w.style.height = (w.scrollHeight * 0) + 'px'; [...w.children].forEach((p) => { p.style.transform = 'scale(' + k + ')'; p.style.transformOrigin = 'top left'; p.style.marginBottom = (-(1123 * (1 - k))) + 'px'; }); w.style.height = ''; };
    adatta(); G.addEventListener('resize', adatta);
  }

  G.FGP = { elenco, mostra, stampa, pdf, schedaUff };
})(window);
