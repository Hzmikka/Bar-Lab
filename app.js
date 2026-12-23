/* BarLab · app */
{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rnd = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const store = {
  get(k, d) { try { const v = localStorage.getItem('barlab:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('barlab:' + k, JSON.stringify(v)); } catch (e) { } }
};
/* sound */
let AC = null, muted = store.get('muted', false);
function tone(f, d, type = 'square', v = .05, at = 0) {
  if (muted) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(v, AC.currentTime + at); g.gain.exponentialRampToValueAtTime(.0001, AC.currentTime + at + d);
    o.connect(g); g.connect(AC.destination); o.start(AC.currentTime + at); o.stop(AC.currentTime + at + d);
  } catch (e) { }
}
const sfx = { ok: () => { tone(660, .08); tone(880, .1, 'square', .05, .07); }, bad: () => tone(140, .18, 'sawtooth', .05), done: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .12, 'square', .05, i * .09)), tap: () => tone(440, .04, 'triangle', .04) };
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 1800); }

/* ───── cantidades ───── */
const FRAC = { '¼': .25, '½': .5, '¾': .75, '⅓': .33 };
function fmt(n) { const w = Math.floor(n + 1e-6), f = +(n - w).toFixed(2); const fs = { .25: '¼', .5: '½', .75: '¾', .33: '⅓' }[f] || ''; return (w ? w : '') + fs || '0'; }
function amt(a) {
  if (a == null || a === '') return { kind: 'none', label: '', v: 0 };
  const m = /^(\d*)([¼½¾⅓]?)(.*)$/.exec(a); const num = (m[1] ? +m[1] : 0) + (FRAC[m[2]] || 0), rest = m[3], hasN = !!(m[1] || m[2]);
  switch (rest) {
    case '': return { kind: 'oz', n: num, label: fmt(num) + ' oz', v: num };
    case 'fill': return hasN ? { kind: 'fill', part: num, label: fmt(num) + ' fill', v: 0 } : { kind: 'fill', part: 1, label: 'Fill', v: 0 };
    case 'top': return { kind: 'top', label: 'Top', v: 0 };
    case 'float': return { kind: 'float', n: num, label: hasN ? fmt(num) + ' oz float' : 'Float', v: hasN ? num : .3 };
    case 'dash': return { kind: 'small', n: num || 1, label: (num || 1) > 1 ? (num) + ' dashes' : 'Dash', v: .04 * (num || 1) };
    case 'splash': return { kind: 'small', n: num || 1, label: (num || 1) > 1 ? num + ' splashes' : 'Splash', v: .25 * (num || 1) };
    case 'tsp': return { kind: 'small', n: num, label: fmt(num) + ' tsp', v: .125 * num };
    case 'tbsp': return { kind: 'small', n: num, label: fmt(num) + ' tbsp', v: .5 * num };
    case 'cubes': return { kind: 'small', n: num, label: num + ' cubos', v: .15 };
    case 'leaves': return { kind: 'small', n: num, label: hasN ? num + ' hojas' : 'Hojas', v: .02 };
    case 'lime': return { kind: 'small', n: num, label: 'Jugo de ' + fmt(num) + ' lima', v: .5 * num };
    case 'eq': return { kind: 'eq', label: 'Partes iguales', v: .5 };
    default: return { kind: 'oz', n: num, label: a, v: num || .5 };
  }
}
function dblAmt(a) {
  if (!a) return a; const m = /^(\d*)([¼½¾⅓]?)(.*)$/.exec(a); const num = (m[1] ? +m[1] : 0) + (FRAC[m[2]] || 0), rest = m[3];
  if (['fill', 'top', 'eq'].includes(rest) && !(rest === 'fill' && (m[1] || m[2]))) return a;
  if (rest === 'fill') return a;
  const n2 = (num || 1) * 2; return (rest === 'dash' || rest === 'splash' ? String(n2) : fmt(n2)) + rest;
}
function amtChoices(a) {
  const A = amt(a), L = A.label; let pool;
  if (A.kind === 'oz') pool = ['¼ oz', '½ oz', '¾ oz', '1 oz', '1¼ oz', '1½ oz', '2 oz', '3 oz', '4 oz'];
  else if (A.kind === 'fill' || A.kind === 'top') pool = ['Fill', '½ fill', '¼ fill', '¾ fill', 'Top', 'Splash'];
  else if (A.kind === 'float') pool = ['Float', '¼ oz float', '½ oz float', 'Fill', 'Top'];
  else if (A.kind === 'eq') pool = ['Partes iguales', '1 oz', '¼ oz', 'Fill'];
  else pool = ['Dash', '2 dashes', 'Splash', '1 tsp', '2 tsp', '¼ oz', '½ oz'];
  let opts = pool.filter(p => p !== L);
  if (A.kind === 'oz') { const v = A.n; opts.sort((p, q) => Math.abs(amt(p.replace(' oz', '')).v - v) - Math.abs(amt(q.replace(' oz', '')).v - v)); opts = opts.slice(0, 4); }
  return shuffle([L, ...shuffle(opts).slice(0, 3)]);
}

/* ───── recetas → pasos ───── */
const NOICE = ['cocktail', 'flute', 'snifter', 'cordial', 'shot', 'mug', 'wine'];
const isSpirit = id => ING[id] && 'ABLK'.includes(ING[id].g);
function upTokens(rec) {
  /* Straight up del curso: hielo + club soda en la copa (chill), vaso mezclador con hielo, licores, stir (solo alcohol) o shake (con mixer), botar la copa, colar, garnish */
  const t = rec.steps.split(','), lead = [], body = [], gar = [];
  let act = null;
  t.forEach(k => {
    if (/^(rim:|coat$)/.test(k) && !body.length) return lead.push(k);
    if (k.startsWith('g:')) return gar.push(k);
    if (['ice', 'tin', 'mg', 'strain', 'dump'].includes(k)) return;
    if (/^(stir|shake)/.test(k)) { act = k; return; }
    body.push(k);
  });
  const mixer = body.some(k => k.split('+').some(x => { const g = ING[x.split(':')[0].split('|')[0]]; return g && (g.g === 'M' || g.g === 'B' && /^(gren|roses)$/.test(x.split(':')[0])); }));
  const a = act || (mixer ? 'shake' : 'stir');
  return [...lead, 'chill', a.startsWith('shake') ? 'tin' : 'mg', 'ice', ...body, a, 'dump', 'strain', ...gar];
}
function tokens(rec, variant, dbl) {
  let t = rec.alt && variant === 'up' ? upTokens(rec) : rec.steps.split(',');
  if (variant === 'rocks' && !rec.alt) {
    const out = []; let afterMg = false;
    t.forEach((k, ix) => { if (k === 'chill') return; if (k === 'dump' && rec.steps.startsWith('chill') && t[ix + 1] === 'strain') return; if (k === 'mg') { afterMg = true; return; } if (k === 'ice' && afterMg) { afterMg = false; return; } if (['stir', 'strain', 'stir|shake'].includes(k)) return; out.push(k); });
    t = ['ice', ...out];
  }
  /* El trago se prepara en el mixing glass; el tin solo se pone encima para sellar justo antes de agitar */
  if (t.includes('tin') && t.includes('shake') && !t.includes('chill') && !dbl) {
    /* Libro: se sirve con hielo (collins, highball, rocks): se arma en el mismo vaso, el tin va encima del vaso y se agita ahí */
    t = t.filter(k => k !== 'tin' && k !== 'mg' && k !== 'strain');
    t.splice(t.indexOf('shake'), 0, 'tin');
  } else if (t.includes('tin') && t.includes('shake')) {
    t = t.filter(k => k !== 'tin').map(k => k);
    if (!t.includes('mg')) { const iv = rec.steps.split(',').indexOf('tin'), pos = Math.min(iv < 0 ? 0 : iv, t.length); t.splice(rec.alt && variant === 'up' ? t.indexOf('ice', t.indexOf('chill')) : pos, 0, 'mg'); }
    t.splice(t.indexOf('shake'), 0, 'tin');
  }
  if (dbl) {
    const vessel = t.some(k => k === 'tin' || k === 'mg'), special = t.some(k => ['muddle', 'layer', 'drop', 'blend|shake', 'blend'].includes(k));
    t = t.map(k => k.split('+').map(x => { if (x.startsWith('g:') || ACT[x] || x.split('|').every(y => ACT[y])) return x; const [i, a] = x.split(':'); return a ? i + ':' + dblAmt(a) : x; }).join('+'));
    if (!vessel && !special) {
      const firstIng = t.findIndex(k => !(k.startsWith('g:') || k.split('|').every(y => ACT[y.split('+')[0]] || ACT[y])));
      const isTopTok = k => /:(top|.*float)$/.test(k) || k.startsWith('g:');
      let lastPour = -1; t.forEach((k, i) => { if (i >= firstIng && !isTopTok(k) && !k.split('|').every(y => ACT[y])) lastPour = i; });
      if (firstIng >= 0 && lastPour >= firstIng) { t.splice(lastPour + 1, 0, 'stir', 'strain'); t.splice(firstIng, 0, 'tin', 'ice'); }
    }
  }
  return t;
}
function item(tok, choice) {
  if (tok.startsWith('g:')) { const ids = tok.slice(2).split('|'); return { k: 'gar', ids: choice[tok] ? [choice[tok]] : ids, tok }; }
  if (ACT[tok] || tok.split('|').every(x => ACT[x])) return { k: 'act', ids: tok.split('|'), tok };
  const [ip, a] = tok.split(':'); const ids = ip.split('|');
  return { k: 'ing', ids: choice[tok.replace(/:.*/, '')] ? [choice[tok.replace(/:.*/, '')]] : ids, amt: a, tok };
}
function makeTicket(rec, keep) {
  const variant = rec.two || rec.alt ? (keep?.variant || rnd(['up', 'rocks'])) : null;
  const choice = Object.assign({}, keep?.choice || {});
  if (!keep) rec.steps.split(/[,+]/).forEach(tk => {
    if (tk.startsWith('g:')) { const ids = tk.slice(2).split('|'); if (ids.length > 1 && rec.l === '1') choice[tk] = rnd(ids); return; }
    if (ACT[tk] || tk.split('|').every(x => ACT[x])) return;
    const ip = tk.replace(/:.*/, ''), ids = ip.split('|');
    if (ids.length > 1 && ids.every(isSpirit)) choice[ip] = rnd(ids);
  });
  return { variant, choice };
}
function build(rec, ticket, dbl) {
  const glassIds = rec.alt ? (ticket.variant === 'up' ? ['cocktail'] : rec.glass.split('|').filter(g => g !== 'cocktail')) : ticket.variant === 'rocks' ? ['rocks'] : rec.glass.split('|');
  const groups = [[{ k: 'glass', ids: glassIds, tok: 'glass' }]];
  let vessel = false;
  const tks = tokens(rec, ticket.variant, dbl), hasChill = tks.includes('chill'), onGlass = !tks.includes('mg');
  tks.forEach((tk, ix) => {
    if (tk === 'tin' && onGlass) { groups.push([{ k: 'act', ids: ['tin'], tok: 'tin', onGlass: true }]); return; }
    if (tk === 'dump' && hasChill && tks[ix + 1] === 'strain') { groups.push([{ k: 'act', ids: ['dump'], tok: 'chill-dump', chillDump: true }]); return; }
    if (tk === 'chill') { groups.push([{ k: 'act', ids: ['ice'], tok: 'chill-ice', glassIce: true, chill: true }]); groups.push([{ k: 'ing', ids: ['soda'], amt: 'fill', tok: 'chill-soda', chill: true }]); return; }
    const g = tk.split('+').map(x => item(x, ticket.choice));
    g.forEach(it => { if (it.k === 'act' && (it.ids[0] === 'tin' || it.ids[0] === 'mg')) vessel = true; if (it.k === 'act' && it.ids[0] === 'ice' && !vessel) it.glassIce = true; });
    groups.push(g);
  });
  return groups;
}
function itemLabel(it, cur) {
  if (it.k === 'glass') return 'Vaso: ' + it.ids.map(g => GLASS[g][0]).join(' o ') + (cur?.dbl ? ' ×2' : '');
  if (it.k === 'act') { const a = it.ids.map(x => ACT[x][0]).join(' o '); if (it.ids[0] === 'ice') return it.chill ? 'Hielo en el vaso (para enfriarlo)' : it.glassIce ? 'Hielo en el vaso' : 'Hielo al mezclador'; if (it.ids[0] === 'tin') return it.onGlass ? 'Tin encima del vaso (sellar)' : 'Tin encima del mixing glass (sellar)'; if (it.ids[0] === 'strain' && cur?.dbl) return 'Strain / servir en los 2 vasos'; if (it.chillDump) return 'Botar hielo y soda del vaso'; return a; }
  if (it.k === 'gar') return 'Garnish: ' + it.ids.map(g => GAR[g]).join(' o ');
  if (it.chill) return 'Fill soda en el vaso (para enfriarlo)';
  const A = amt(it.amt); return (A.label ? A.label + ' ' : '') + it.ids.map(i => ING[i].n).join(' o ');
}

/* ───── estado ───── */
const S = {
  view: 'bar', lesson: store.get('lesson', '1'), mode: store.get('mode', 'learn'), pickAmt: store.get('pickAmt', true), ptab: 'rack',
  queue: [], qi: 0, cur: null, exam: null, prog: store.get('prog', {})
};
function lessonRecs(l) { return REC.filter(r => r.l === l); }
function newQueue() { S.queue = lessonRecs(S.lesson).map(r => REC.indexOf(r)); S.qi = 0; }

/* ───── motor de la barra ───── */
function startDrink(idx, opts = {}) {
  const rec = REC[idx];
  const ticket = opts.keepTicket || makeTicket(rec);
  const dbl = !!opts.dbl;
  S.cur = { idx, rec, ticket, dbl, groups: build(rec, ticket, dbl), gi: 0, mistakes: 0, hints: 0, t0: Date.now(), done: false, glassType: null, vessel: null, strained: false, layer: false, glass: fresh(), sawRecipe: S.mode === 'learn' };
  $('#finish').innerHTML = ''; $('#recipe').hidden = S.mode !== 'learn';
  advance(); renderAll();
}
const fresh = () => ({ layers: [], ice: false, rim: null, chill: false, garn: [], mixed: false });
function curGroup() { const c = S.cur; return c && c.groups[c.gi]; }
function advance() {
  const c = S.cur; if (!c) return;
  while (c.gi < c.groups.length) {
    const g = c.groups[c.gi];
    g.forEach(it => { if (it.glassIce && !it.chill && c.glassType && NOICE.includes(c.glassType)) it.done = true; });
    if (g.every(it => it.done)) c.gi++; else break;
  }
  if (c.gi >= c.groups.length && !c.done) finish();
}
function capOf(c) { return (GLASS[c.glassType] || GLASS.highball)[1]; }
function vol(ls) { return ls.reduce((a, l) => a + l.v, 0); }
function fillVol(c, toV) {
  const cap = capOf(c), ice = toV ? !NOICE.includes(c.glassType) : c.glass.ice;
  const target = ice ? cap * .62 * .9 : cap * .86;
  return Math.max(.3, target - (toV ? vol(c.vessel.layers) : vol(c.glass.layers)));
}
function apply(it, id, c) {
  const toV = c.vessel && !c.strained;
  const tgt = toV ? c.vessel : c.glass;
  if (it.k === 'glass') { c.glassType = id; return; }
  if (it.k === 'gar') { c.glass.garn.push(id); return; }
  if (it.k === 'act') {
    switch (id) {
      case 'chill': c.glass.chill = true; c.glass.ice = true; c.glass.layers = [{ c: (ING.soda && ING.soda.c) || '#dff3fb', v: (GLASS[c.glassType] ? GLASS[c.glassType][1] : 5) * .7 }]; break;
      case 'tin': if (c.vessel) { c.vessel.kind = 'tin'; break; } if (vol(c.glass.layers) > 0) { anim('.gl', 'wiggle'); break; } /* falls through */
      case 'mg': c.vessel = { kind: id, layers: [], ice: false, mixed: false }; c.strained = false; break;
      case 'ice': if (toV) c.vessel.ice = true; else c.glass.ice = true; break;
      case 'shake': case 'stir': tgt.mixed = true; anim(toV ? '#vsl' : '.gl', id === 'shake' ? 'shake' : 'wiggle'); break;
      case 'blend': c.glass.mixed = true; c.glass.ice = true; anim('.gl', 'shake'); break;
      case 'muddle': c.glass.garn = []; c.glass.mixed = true; anim('.gl', 'wiggle'); break;
      case 'strain': if (c.vessel) { const v = vol(c.vessel.layers); if (v > 0) c.glass.layers.push({ c: GL.mix(c.vessel.layers), v: c.dbl ? v / 2 : v }); c.glass.mixed = false; c.vessel = null; c.strained = true; } break;
      case 'dump': if (toV && c.lastV && vol(c.vessel.layers) < .6) c.vessel.layers = []; else { c.glass.ice = false; c.glass.layers = []; } break;
      case 'coat': c.glass.chill = true; break;
      case 'layer': c.layer = true; break;
      case 'drop': c.glass.mixed = true; anim('.gl', 'pop'); break;
      default: if (id.startsWith('rim:')) c.glass.rim = id.slice(4);
    }
    return;
  }
  /* ingredient */
  if (it.chill) { c.glass.chill = true; c.glass.ice = true; c.glass.layers = [{ c: ING.soda.c, v: (GLASS[c.glassType] ? GLASS[c.glassType][1] : 5) * .7 }]; return; }
  const A = amt(it.amt), color = ING[id].c;
  let v = A.v;
  if (A.kind === 'fill') v = A.part < 1 ? fillVolBase(c, toV) * A.part : fillVol(c, toV);
  if (A.kind === 'top') v = Math.max(.3, fillVol(c, toV) * .9);
  if (A.kind === 'eq') v = c.glassType === 'shot' || c.glassType === 'cordial' ? .45 : 1;
  if (c.dbl && toV && (A.kind === 'fill' || A.kind === 'top')) v *= 1.6;
  if (toV) c.lastV = true;
  const L = { c: color, v, f: A.kind === 'float' };
  if (c.layer || A.kind === 'float') { tgt.layers.push(L); tgt.mixed = false; return; }
  if (!toV && id === 'gren' && tgt.layers.length && A.kind !== 'fill') { tgt.layers.unshift(L); return; }
  if (!toV && (A.kind === 'fill' || A.kind === 'top') && tgt.layers.length) {
    const floats = [], base = tgt.layers.filter(l => { if (l.f) { floats.push(l); return false; } return true; });
    tgt.layers = [{ c: GL.mix([...base, L]), v: vol(base) + v }, ...floats]; return;
  }
  tgt.layers.push(L);
}
function fillVolBase(c, toV) {
  if (!c._fillBase || c._fillBaseGi !== c.gi) { c._fillBase = fillVol(c, toV); c._fillBaseGi = c.gi; }
  return c._fillBase;
}
function anim(sel, cls) { requestAnimationFrame(() => $$(sel === '.gl' ? '#glasses canvas.gl' : sel).forEach(el => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); })); }

function tap(k, id, el) {
  const c = S.cur; if (!c || c.done) return;
  const g = curGroup(); if (!g) return;
  const it = g.find(x => !x.done && x.k === k && x.ids.includes(id));
  if (!it) return wrong(k, id, el);
  if (it.k === 'ing' && !it.chill && it.amt && S.pickAmt && S.mode !== 'learn') return pickAmount(it, id, el);
  right(it, id, el);
}
function right(it, id, el) {
  const c = S.cur; it.done = true; it.used = id;
  if (it.k !== 'ing') c.lastV = c.lastV && it.ids[0] === 'dump';
  apply(it, id, c); sfx.ok();
  if (el) { el.classList.remove('hint'); }
  say(S.mode === 'learn' ? '✓ ' + itemLabel(it, c) : '✓ Bien', 'ok');
  advance(); renderStage(); renderProg(); renderRecipe(); if (!c.done) { renderPalette(true); }
}
function wrong(k, id, el) {
  const c = S.cur; c.mistakes++; sfx.bad();
  if (el) { el.classList.remove('badtap'); void el.offsetWidth; el.classList.add('badtap'); }
  const later = c.groups.slice(c.gi + 1).some(g => g.some(x => !x.done && x.k === k && x.ids.includes(id)));
  const name = k === 'ing' ? ING[id].n : k === 'gar' ? GAR[id] : k === 'glass' ? GLASS[id][0] : ACT[id][0];
  const next = curGroup().filter(x => !x.done);
  let msg;
  if (later) msg = `${name}: va después. ` + (S.mode === 'learn' ? 'Ahora toca: ' + next.map(x => itemLabel(x, c)).join(' / ') : 'Piensa qué va antes.');
  else msg = `${name} no va aquí.` + (S.mode === 'learn' ? ' Ahora toca: ' + next.map(x => itemLabel(x, c)).join(' / ') : ' Usa Pista si te trabas.');
  say(msg, 'bad'); renderProg();
}
function say(t, cls) { const b = $('#bubble'); b.textContent = t; b.className = 'bubble box on ' + cls; clearTimeout(say.t); say.t = setTimeout(() => b.classList.remove('on'), cls === 'bad' ? 3200 : 1400); }
function pickAmount(it, id, el) {
  const ch = amtChoices(it.amt), correct = amt(it.amt).label;
  sheet(`<button class="btn alt sm x" data-close>✕</button><h3>¿Cuánto ${esc(ING[id].n)}?</h3><p class="small muted">Elige la cantidad de la receta${S.cur.dbl ? ' (orden doble)' : ''}.</p><div class="amts">${ch.map(x => `<button class="btn alt" data-a="${esc(x)}">${esc(x)}</button>`).join('')}</div>`);
  $$('#sheetIn [data-a]').forEach(b => b.onclick = () => {
    if (b.dataset.a === correct) { closeSheet(); right(it, id, el); }
    else { S.cur.mistakes++; sfx.bad(); b.style.background = '#f6a39b'; b.disabled = true; renderProg(); }
  });
}
function finish() {
  const c = S.cur; c.done = true; sfx.done();
  const secs = Math.round((Date.now() - c.t0) / 1000);
  const stars = c.mistakes === 0 && c.hints === 0 ? 3 : c.mistakes + c.hints <= 2 ? 2 : 1;
  const key = c.rec.name; const p = S.prog[key] || { n: 0, best: 0 };
  p.n++; p.best = Math.max(p.best, stars); S.prog[key] = p; store.set('prog', S.prog);
  renderStage(); renderProg(); renderRecipe(true);
  if (S.exam) return examNext(c, secs);
  const st = [1, 2, 3].map(i => `<img class="pxi${i > stars ? ' off' : ''}" src="${PX.get('star')}" alt="">`).join('');
  const fx = $('#finish');
  if (!c.dbl) {
    fx.innerHTML = `<div class="box finish"><div class="row" style="justify-content:space-between"><h2 style="margin:0">¡${esc(c.rec.name)} listo!</h2><div class="stars">${st}</div></div>
      <p class="muted" style="margin:4px 0 10px">${c.mistakes} error${c.mistakes === 1 ? '' : 'es'} · ${c.hints} pista${c.hints === 1 ? '' : 's'} · ${secs} s</p>
      <p style="margin:0 0 8px"><b>¿Lo fijamos?</b> Haz el mismo cóctel en <b>orden doble</b>: dos vasos, en el mezclador y con las cantidades al doble.</p>
      <div class="row"><button class="btn mint" id="fDbl">Sí, orden doble</button><button class="btn" id="fNext">Siguiente cóctel</button><button class="btn alt" id="fRep">Repetir</button></div></div>`;
    $('#fDbl').onclick = () => startDrink(c.idx, { dbl: true, keepTicket: c.ticket });
  } else {
    fx.innerHTML = `<div class="box finish"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Orden doble lista</h2><div class="stars">${st}</div></div>
      <p class="muted" style="margin:4px 0 10px">${c.mistakes} error${c.mistakes === 1 ? '' : 'es'} · ${secs} s</p>
      <div class="typebox"><label class="pix" for="typed">Escribe los ingredientes que usaste (opcional)</label><textarea id="typed" placeholder="ej. gin, dry vermouth, olive"></textarea></div>
      <div id="typeRes"></div>
      <div class="row"><button class="btn mint" id="fCheck">Comprobar</button><button class="btn" id="fNext">Siguiente cóctel</button><button class="btn alt" id="fRep">Repetir</button></div></div>`;
    $('#fCheck').onclick = () => checkTyped(c);
  }
  $('#fNext').onclick = nextDrink; $('#fRep').onclick = () => startDrink(c.idx);
  fx.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
const SYN = { oj: ['orange', 'naranja', 'oj'], cran: ['cranberry', 'arandano', 'cran'], pine: ['pineapple', 'pina', 'piña'], grape: ['grapefruit', 'toronja', 'pomelo'], bar: ['bar mix', 'sour', 'barmix'], hh: ['half', 'crema', 'cream'], cream: ['cream', 'crema'], soda: ['soda', 'club'], up: ['7up', 'sprite', 'seven up', '7 up'], coke: ['coke', 'cola', 'coca'], gren: ['grenadine', 'granadina'], roses: ['rose', 'lime juice'], triple: ['triple'], sweet: ['sweet', 'rojo', 'rosso'], dry: ['dry', 'seco'], flime: ['lime', 'lima'], flemon: ['lemon', 'limon'], simple: ['simple', 'syrup', 'jarabe'], sugar: ['sugar', 'azucar'], bitters: ['bitter', 'angostura'], kahlua: ['kahlua'], tequila: ['tequila'], whiskey: ['whiskey', 'whisky'], ginger: ['ginger ale'], gbeer: ['ginger beer'], redbull: ['red bull', 'redbull'], marasch: ['maraschino', 'marrasquino'], violette: ['violet', 'violeta'], chartreuse: ['chartreuse'], olivej: ['olive', 'aceituna'], melon: ['melon', 'midori'], peach: ['peach', 'durazno', 'melocoton'] };
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function checkTyped(c) {
  const txt = norm($('#typed').value || '');
  const ids = [...new Set(c.groups.flat().filter(x => x.k === 'ing' && !x.chill).map(x => x.used || x.ids[0]))];
  const res = ids.map(id => { const al = [ING[id].n, ...(SYN[id] || [])].map(norm); const ok = al.some(a => txt.includes(a) || txt.includes(a.split(' ')[0]) && a.split(' ')[0].length > 3); return [id, ok]; });
  const n = res.filter(r => r[1]).length;
  $('#typeRes').innerHTML = `<ul class="res">${res.map(([id, ok]) => `<li>${ok ? '✅' : '❌'} ${esc(ING[id].n)}</li>`).join('')}</ul><p class="pix">${n}/${res.length} ingredientes</p>`;
  if (n === res.length) sfx.done(); else sfx.bad();
}
function nextDrink() { if (!S.queue.length) newQueue(); S.qi = (S.qi + 1) % S.queue.length; startDrink(S.queue[S.qi]); window.scrollTo({ top: 0, behavior: 'smooth' }); }

/* ───── render barra ───── */
function renderLessonChips() {
  $('#lessonChips').innerHTML = LESSONS.map(l => `<button class="chip" data-l="${l.id}" aria-pressed="${S.lesson === l.id}">${esc(l.n)}<small>${esc(l.t)}</small></button>`).join('');
  $$('#lessonChips .chip').forEach(b => b.onclick = () => { if (S.exam) return toast('Termina o sal del examen primero'); S.lesson = b.dataset.l; store.set('lesson', S.lesson); renderLessonChips(); newQueue(); startDrink(S.queue[0]); barQuiz(); });
}
function renderTicket() {
  const c = S.cur; if (!c) return; const r = c.rec;
  const tags = [];
  if (c.ticket.variant) tags.push(`<span class="tag ${c.ticket.variant === 'up' ? 'blue' : ''}">${c.ticket.variant === 'up' ? 'Straight up' : 'On the rocks'}</span>`);
  Object.entries(c.ticket.choice).forEach(([k, v]) => tags.push(`<span class="tag mint">${esc(k.startsWith('g:') ? GAR[v] : ING[v].n)}</span>`));
  if (c.dbl) tags.push('<span class="tag red">Orden doble ×2</span>');
  const tool = LESSONS.find(l => l.id === r.l)?.tool;
  $('#ticket').innerHTML = `<div><div class="tm pix">Pedido · ${esc(r.fam)}</div><div class="tn">${esc(r.name)}</div><div class="tq">${tags.join('')}</div></div>
    <div class="tcount">${S.exam ? 'Examen ' + (S.exam.i + 1) + '/' + S.exam.list.length : (S.qi + 1) + '/' + S.queue.length}<br><span class="small">${esc(tool || '')}</span></div>`;
}
function renderStage() {
  const c = S.cur; const box = $('#glasses'); if (!c) return;
  const n = c.dbl ? 2 : 1;
  box.className = 'glasses' + (c.dbl ? ' dbl' : '');
  let html = '';
  if (c.vessel) html += `<canvas class="vs" id="vsl" width="40" height="56" aria-label="${esc(ACT[c.vessel.kind][0])}"></canvas>`;
  for (let i = 0; i < n; i++) html += `<canvas class="gl" width="40" height="56" aria-label="vaso"></canvas>`;
  const keepAnim = $$('#glasses canvas.gl').length === n && !!$('#vsl') === !!c.vessel;
  if (!keepAnim) box.innerHTML = html;
  const spec = { type: c.glassType || 'none', cap: capOf(c), ...c.glass };
  $$('#glasses canvas.gl').forEach(cv => { if (!c.glassType) { cv.style.visibility = 'hidden'; return; } cv.style.visibility = 'visible'; GL.render(cv, spec); });
  if (c.vessel) GL.render($('#vsl'), { type: c.vessel.kind, cap: 14, layers: c.vessel.layers, ice: c.vessel.ice, mixed: c.vessel.mixed });
  if (!c.glassType && !c.vessel) box.innerHTML = `<p class="pix" style="background:var(--panel);padding:8px 12px;box-shadow:0 0 0 3px var(--line)">Elige el vaso para empezar</p>`;
}
function renderProg() {
  const c = S.cur; if (!c) return;
  const all = c.groups.flat();
  $('#prog').innerHTML = all.map(it => `<i class="${it.done ? 'd' : c.groups[c.gi]?.includes(it) ? 'c' : ''}" title="${esc(it.done || S.mode === 'learn' ? itemLabel(it, c) : '?')}"></i>`).join('') + `<span class="small pix" style="margin-left:6px">Errores: ${c.mistakes}</span>`;
}
function renderRecipe(force) {
  const c = S.cur, el = $('#recipe'); if (!c) return;
  if (el.hidden && !force) return; el.hidden = false;
  const ings = [...new Map(c.groups.flat().filter(x => x.k === 'ing' && !x.chill).map(x => [x.tok, x])).values()];
  el.innerHTML = `<h3>${esc(c.rec.name)} · receta</h3>
    <div class="ings">${ings.map(x => `<span class="ing"><i>${esc(amt(x.amt).label)}</i>${esc((x.used ? [x.used] : x.ids).map(i => ING[i].n).join(' o '))}</span>`).join('')}</div>
    <div class="mn"><img class="pxi" src="${PX.get('bulb')}" alt=""><div><b class="pix">Mnemotecnia</b><br>${esc(c.rec.mn)}</div></div>
    <ol>${c.groups.flat().map(it => `<li class="${it.done ? 'done' : c.groups[c.gi]?.includes(it) ? 'now' : ''}">${esc(itemLabel(it, c))}</li>`).join('')}</ol>`;
}
const PTABS = [['rack', 'Speed rack'], ['liq', 'Licores'], ['cord', 'Cordials'], ['mix', 'Mixers'], ['gar', 'Garnish'], ['glass', 'Vasos'], ['act', 'Acciones']];
function tabOf(it) { if (it.k === 'glass') return 'glass'; if (it.k === 'act') return 'act'; if (it.k === 'gar') return 'gar'; const g = ING[it.ids[0]].g; return g === 'A' || g === 'B' ? 'rack' : g === 'L' || g === 'K' ? 'liq' : g === 'C' ? 'cord' : 'mix'; }
function bottleTile(id, num) {
  const i = ING[id];
  return `<button class="tile" data-k="ing" data-id="${id}" data-lp="1" aria-label="${esc(num ? 'Botella ' + num : i.n)}">${num ? `<span class="num">${num}</span>` : ''}<img class="bt" src="${PX.bottle(i.sh, i.c)}" alt=""><span class="ini" style="top:${4 + PX.labelY(i.sh) * 2}px">${esc(i.s)}</span>${num ? '' : `<span class="lb">${esc(i.n)}</span>`}</button>`;
}
function renderPalette(auto) {
  const c = S.cur;
  if (auto && S.mode === 'learn' && c && !c.done) { const nx = curGroup()?.find(x => !x.done); if (nx) S.ptab = tabOf(nx); }
  $('#ptabs').innerHTML = PTABS.map(([k, n]) => `<button class="ptab pix" role="tab" data-t="${k}" aria-selected="${S.ptab === k}">${n}</button>`).join('');
  $$('#ptabs .ptab').forEach(b => b.onclick = () => { S.ptab = b.dataset.t; renderPalette(); });
  let h = '';
  const T = S.ptab;
  if (T === 'rack') h = `<div class="rack"><h4>Speed rack A</h4><div class="rackrow">${RACK_A.map((id, i) => bottleTile(id, 'A' + (i + 1))).join('')}</div></div><div class="rack"><h4>Speed rack B</h4><div class="rackrow">${RACK_B.map((id, i) => bottleTile(id, 'B' + (i + 1))).join('')}</div></div>`;
  else if (T === 'liq') h = `<div class="grid">${Object.values(ING).filter(i => i.g === 'L').map(i => bottleTile(i.id)).join('')}</div><h4 class="pix muted" style="margin:12px 0 4px;font-weight:400">Marcas (call)</h4><div class="grid">${Object.values(ING).filter(i => i.g === 'K').map(i => bottleTile(i.id)).join('')}</div>`;
  else if (T === 'cord') h = `<div class="grid">${Object.values(ING).filter(i => i.g === 'C').map(i => bottleTile(i.id)).join('')}</div>`;
  else if (T === 'mix') h = `<div class="grid">${Object.values(ING).filter(i => i.g === 'M' || i.g === 'X').map(i => bottleTile(i.id)).join('')}</div>`;
  else if (T === 'gar') h = `<div class="grid">${Object.entries(GAR).map(([id, n]) => `<button class="tile big" data-k="gar" data-id="${id}"><img class="ic pxi" src="${PX.get(GAR_SPR[id] || id)}" alt=""><span class="lb">${esc(n)}</span></button>`).join('')}</div>`;
  else if (T === 'glass') h = `<div class="grid">${Object.entries(GLASS).map(([id, [n]]) => `<button class="tile big" data-k="glass" data-id="${id}"><img class="ic pxi" style="height:62px;width:auto" src="${GLICON[id]}" alt=""><span class="lb">${esc(n)}</span></button>`).join('')}</div>`;
  else h = `<div class="grid">${Object.entries(ACT).filter(([id]) => id !== 'chill').map(([id, [n, d, s]]) => `<button class="tile big" data-k="act" data-id="${id}" title="${esc(d)}"><img class="ic pxi" src="${PX.get(s)}" alt=""><span class="lb">${esc(n)}</span></button>`).join('')}</div>`;
  $('#palette').innerHTML = h;
  /* hint glow in learn mode */
  if (S.mode === 'learn' && c && !c.done) { curGroup().filter(x => !x.done).forEach(x => x.ids.forEach(id => $$(`#palette .tile[data-k="${x.k}"][data-id="${id}"]`).forEach(t => t.classList.add('hint')))); }
  bindTiles($('#palette'));
}
function bindTiles(root) {
  root.querySelectorAll('.tile').forEach(t => {
    let timer = null, long = false;
    t.addEventListener('pointerdown', () => { long = false; if (!t.dataset.lp) return; timer = setTimeout(() => { long = true; typeSheet(t.dataset.id); }, 480); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(e => t.addEventListener(e, () => clearTimeout(timer)));
    t.addEventListener('contextmenu', e => { if (t.dataset.lp) { e.preventDefault(); } });
    t.addEventListener('click', e => { if (long) { e.preventDefault(); return; } tap(t.dataset.k, t.dataset.id, t); });
  });
}
function renderAll() { renderTicket(); renderStage(); renderProg(); renderRecipe(); renderPalette(true); setMode(); }
function setMode() { $('#mLearn').setAttribute('aria-pressed', S.mode === 'learn'); $('#mPractice').setAttribute('aria-pressed', S.mode !== 'learn'); $('#optAmt').checked = S.pickAmt; }

/* ───── fichas de botellas ───── */
function stickerBtn(bid) { const b = BRANDS[bid]; if (!b) return ''; return `<button class="st" data-b="${bid}">${b.img ? `<img src="img/${b.img}_s.webp" alt="${esc(b.n)}" loading="lazy">` : `<span class="ph"><img class="pxi" src="${PX.bottle('t', '#d9c8a8')}" alt=""></span>`}<span>${esc(b.n)}</span><span class="tier">${esc(b.tier)}</span></button>`; }
function typeKeyOf(id) { const i = ING[id]; return i ? i.t : id; }
function typeSheet(id) {
  const i = ING[id]; const tk = typeKeyOf(id); const T = TYPES[tk];
  const brands = [...new Set([...(T?.b || []), ...Object.keys(BRANDS).filter(k => BRANDS[k].t === tk)])];
  const flav = CORD[tk];
  const rackPos = RACK_A.includes(id) ? 'Speed rack A · posición ' + (RACK_A.indexOf(id) + 1) : RACK_B.includes(id) ? 'Speed rack B · posición ' + (RACK_B.indexOf(id) + 1) : '';
  sheet(`<button class="btn alt sm x" data-close>✕</button>
    <div class="row" style="gap:12px;align-items:center"><img class="pxi" style="width:48px" src="${PX.bottle(i.sh, i.c)}" alt=""><div><h2 style="margin:0">${esc(T ? T.n : i.n)}</h2><div class="small muted pix">${esc(rackPos || i.n)}</div></div></div>
    ${T ? `<p>${esc(T.d)}</p>` : flav ? `<p><b>Sabor:</b> ${esc(flav)}</p>` : `<p class="muted">${esc(i.n)}</p>`}
    ${brands.length ? `<h3>Marcas famosas de este tipo</h3><p class="small muted">Toca una para ver cómo reconocerla.</p><div class="brandgrid">${brands.map(stickerBtn).join('')}</div>` : ''}`);
  $$('#sheetIn [data-b]').forEach(b => b.onclick = () => brandSheet(b.dataset.b, id));
}
function brandSheet(bid, back) {
  const b = BRANDS[bid]; const T = TYPES[b.t];
  const recs = REC.filter(r => r.steps.includes(bid === 'jimbeam' ? 'beam' : bid === 'tanqueray' ? 'tanq' : bid === 'grandmarnier' ? 'grandm' : bid === 'socomfort' ? 'soco' : bid === 'disaronno' ? 'amaretto' : bid)).slice(0, 8);
  sheet(`<button class="btn alt sm x" data-close>✕</button>${back ? `<button class="btn alt sm" data-back>← Volver</button>` : ''}
    <div class="bcard" style="margin-top:8px"><div class="pic">${b.img ? `<img src="img/${b.img}_s.webp" alt="${esc(b.n)}">` : `<img class="pxi" style="height:140px" src="${PX.bottle('t', '#d9c8a8')}" alt="">`}</div>
    <div><h2>${esc(b.n)}</h2><div class="kv"><b>Tipo</b>${esc(T ? T.n : CORD[b.t] ? 'Licor · ' + CORD[b.t] : b.t)}</div><div class="kv"><b>Nivel de precio</b>${esc(b.tier)}</div><div class="kv"><b>Origen</b>${esc(b.o)}</div>
    <div class="kv"><b>Cómo reconocerla</b>${esc(b.id)}</div>${CORD[b.t] ? `<div class="kv"><b>Sabor</b>${esc(CORD[b.t])}</div>` : ''}${b.tip ? `<div class="kv"><b>Truco para recordarla</b>${esc(b.tip)}</div>` : ''}
    ${recs.length ? `<div class="kv"><b>Aparece en</b>${recs.map(r => esc(r.name)).join(', ')}</div>` : ''}</div></div>
    ${b.img ? '<p class="small muted">Foto: Wikimedia Commons (recortada).</p>' : ''}`);
  const bk = $('#sheetIn [data-back]'); if (bk) bk.onclick = () => typeSheet(back);
}
function sheet(html) { $('#sheetIn').innerHTML = html; $('#sheet').classList.add('on'); $$('#sheetIn [data-close]').forEach(b => b.onclick = closeSheet); }
function closeSheet() { $('#sheet').classList.remove('on'); }
$('#sheet').addEventListener('click', e => { if (e.target.id === 'sheet') closeSheet(); });
addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });

/* ───── quiz ───── */
function autoQs(l, n) {
  const recs = l === 'all' ? REC.filter(r => r.l !== 'X') : lessonRecs(l); const out = [];
  if (!recs.length) return out;
  for (let k = 0; k < n * 3 && out.length < n; k++) {
    const r = rnd(recs); const typ = rnd(['glass', 'gar', 'ings', 'amt']);
    const t = makeTicket(r); const items = build(r, t, false).flat();
    if (typ === 'glass') { const g = r.glass.split('|'); const ok = g.map(x => GLASS[x][0]).join(' o '); const wr = shuffle(Object.keys(GLASS).filter(x => !g.includes(x))).slice(0, 3).map(x => GLASS[x][0]); out.push([`¿En qué vaso va un ${r.name}?`, ok, wr]); }
    else if (typ === 'gar') { const gi = items.find(x => x.k === 'gar'); if (!gi) continue; const ok = gi.ids.map(x => GAR[x]).join(' o '); const wr = shuffle(Object.keys(GAR).filter(x => !gi.ids.includes(x))).slice(0, 3).map(x => GAR[x]); out.push([`Garnish del ${r.name}`, ok, wr]); }
    else if (typ === 'ings') { const set = r2s(r); const others = shuffle(recs.filter(o => o !== r && r2s(o) !== set)).slice(0, 3).map(r2s); if (others.length < 3) continue; out.push([`¿Qué lleva un ${r.name}?`, set, others]); }
    else { const ii = items.filter(x => x.k === 'ing' && !x.chill && amt(x.amt).kind === 'oz'); if (!ii.length) continue; const x = rnd(ii); const ok = amt(x.amt).label; const wr = amtChoices(x.amt).filter(a => a !== ok).slice(0, 3); out.push([`${r.name}: ¿cuánto ${x.ids.map(i => ING[i].n).join(' o ')}?`, ok, wr]); }
  }
  return out;
}
function r2s(r) { return [...new Set(r.steps.split(/[,+]/).filter(t => !t.startsWith('g:') && !ACT[t] && !t.split('|').every(x => ACT[x])).map(t => t.replace(/:.*/, '').split('|').map(i => ING[i]?.n).join('/')))].join(', '); }
function makeQs(l, n) {
  const th = QB.filter(q => q[0] === l || (l === 'all') || (q[0] === 'G' && Math.random() < .35)).map(q => [q[1], q[2], q[3]]);
  const a = shuffle(th).slice(0, Math.ceil(n / 2)); const b = autoQs(l, n - a.length);
  return shuffle([...a, ...b]).slice(0, n);
}
function runQuiz(el, qs, onEnd) {
  let i = 0, score = 0;
  const show = () => {
    if (i >= qs.length) { el.innerHTML = `<div class="score">Resultado: ${score}/${qs.length}</div><p>${score === qs.length ? '¡Perfecto! 🍸' : score >= qs.length * .7 ? 'Muy bien. Repite para afianzar.' : 'Repasa la lección y vuelve a intentarlo.'}</p><button class="btn" data-again>Otra ronda</button>`; el.querySelector('[data-again]').onclick = () => onEnd ? onEnd(score) : null; if (onEnd && onEnd.final) onEnd.final(score); return; }
    const [q, ok, wr] = qs[i]; const opts = shuffle([ok, ...wr]);
    el.innerHTML = `<div class="score">Pregunta ${i + 1}/${qs.length} · ${score} ✓</div><div class="qq">${esc(q)}</div><div class="opts">${opts.map(o => `<button class="opt">${esc(o)}</button>`).join('')}</div>`;
    el.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      const good = b.textContent === ok; if (good) { score++; sfx.ok(); } else sfx.bad();
      el.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (x.textContent === ok) x.classList.add('ok'); else if (x === b) x.classList.add('no'); });
      setTimeout(() => { i++; show(); }, good ? 650 : 1500);
    });
  };
  show();
}
function barQuiz() { runQuiz($('#barQuiz'), makeQs(S.lesson, 5), () => barQuiz()); }

/* ───── LECCIONES ───── */
function renderLearn(open) {
  const v = $('#v-learn');
  if (open) return renderLesson(open);
  const pct = l => { const rs = lessonRecs(l); if (!rs.length) return 0; return Math.round(100 * rs.filter(r => S.prog[r.name]).length / rs.length); };
  v.innerHTML = `<h2>Lecciones</h2><p class="muted">Cada lección: teoría del libro, tus tareas, recetas con mnemotecnia y preguntas.</p>
    <div class="lgrid">${LESSONS.map(l => `<button class="box lcard" data-l="${l.id}"><span class="ln">${esc(l.id)}</span><span style="flex:1"><span class="lt">${esc(l.t)}</span><br><span class="small muted">${lessonRecs(l.id).length} cócteles · ${esc(l.tool)}</span><span class="bar-p"><i style="width:${pct(l.id)}%"></i></span></span></button>`).join('')}</div>
    <h2 style="margin-top:22px">Temas generales del libro</h2>
    ${TOPICS.map(t => `<details class="box topic"><summary>${esc(t.t)}</summary><div class="body"><dl class="pts">${t.b.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl></div></details>`).join('')}`;
  $$('#v-learn .lcard').forEach(b => b.onclick = () => { renderLesson(b.dataset.l); window.scrollTo(0, 0); });
}
function renderLesson(l) {
  const L = LESSONS.find(x => x.id === l), T = THEORY[l] || { sum: '', pts: [] }, D = DRILLS[l] || [];
  const v = $('#v-learn');
  v.innerHTML = `<button class="btn alt sm" id="lBack">← Lecciones</button>
    <div class="box hero"><div><div class="pix muted">${esc(L.n)} · herramienta: ${esc(L.tool)}</div><h2 style="font-size:34px">${esc(L.t)}</h2><p style="margin:0">${esc(T.sum)}</p></div>
    <div class="row"><button class="btn" id="lPlay">Practicar en la barra</button><button class="btn mint" id="lQuiz">Preguntas</button></div></div>
    <div class="box" style="padding:12px 14px;margin-top:14px"><h3>Teoría</h3><dl class="pts">${T.pts.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl></div>
    ${D.length ? `<div class="box" style="padding:12px 14px;margin-top:14px"><h3>Tarea (Lesson drills)</h3><p class="small muted">Intenta responder en voz alta o en tu libreta; toca para ver la respuesta.</p>${D.map(([q, a]) => `<div class="drill"><button class="btn alt sm" style="width:100%;justify-content:flex-start;text-align:left">${esc(q)}</button><div class="a">${esc(a)}</div></div>`).join('')}</div>` : ''}
    <div class="box" style="padding:12px 14px;margin-top:14px"><h3>Cócteles de la lección</h3><div class="rlist">${lessonRecs(l).map(r => `<button class="ritem" data-i="${REC.indexOf(r)}"><img src="${GLICON[r.glass.split('|')[0]]}" alt="">${esc(r.name)}${S.prog[r.name] ? ' ⭐'.repeat(S.prog[r.name].best) : ''}</button>`).join('')}</div></div>
    <div class="box quiz" id="lessonQuiz" style="margin-top:14px" hidden></div>`;
  $('#lBack').onclick = () => renderLearn();
  $('#lPlay').onclick = () => { S.lesson = l; store.set('lesson', l); go('bar'); renderLessonChips(); newQueue(); startDrink(S.queue[0]); barQuiz(); };
  $('#lQuiz').onclick = () => { const q = $('#lessonQuiz'); q.hidden = false; const again = () => runQuiz(q, makeQs(l, 8), again); again(); q.scrollIntoView({ behavior: 'smooth' }); };
  $$('#v-learn .drill button').forEach(b => b.onclick = () => b.parentElement.classList.toggle('open'));
  $$('#v-learn .ritem').forEach(b => b.onclick = () => recipeSheet(+b.dataset.i));
}
function recipeSheet(i) {
  const r = REC[i]; const t = makeTicket(r); const g = build(r, { variant: r.two ? 'up' : r.alt ? 'rocks' : null, choice: {} }, false).flat();
  const ings = [...new Map(g.filter(x => x.k === 'ing' && !x.chill).map(x => [x.tok, x])).values()];
  sheet(`<button class="btn alt sm x" data-close>✕</button><div class="pix muted">${esc(LESSONS.find(l => l.id === r.l).n)} · ${esc(r.fam)}</div><h2>${esc(r.name)}</h2>
    <div class="ings">${ings.map(x => `<span class="ing"><i>${esc(amt(x.amt).label)}</i>${esc(x.ids.map(id => ING[id].n).join(' o '))}</span>`).join('')}</div>
    <div class="mn"><img class="pxi" src="${PX.get('bulb')}" alt=""><div><b class="pix">Mnemotecnia</b><br>${esc(r.mn)}</div></div>
    <ol>${g.map(it => `<li>${esc(itemLabel(it))}</li>`).join('')}</ol>${r.two ? '<p class="small muted">También se pide on the rocks: rocks glass con hielo → vermouth → licor → garnish.</p>' : r.alt ? `<p class="small muted">Straight up (copa): ${upTokens(r).map(k => itemLabel(item(k, {}))).join(' → ')}</p>` : ''}
    <button class="btn" id="rsPlay">Prepararlo en la barra</button>`);
  $('#rsPlay').onclick = () => { closeSheet(); S.lesson = r.l; store.set('lesson', r.l); go('bar'); renderLessonChips(); newQueue(); S.qi = Math.max(0, S.queue.indexOf(i)); startDrink(i); barQuiz(); };
}

/* ───── BOTELLAS ───── */
let botSub = 'cat';
function renderBottles() {
  const v = $('#v-bottles');
  v.innerHTML = `<h2>Botellas</h2><div class="sub mode"><button data-s="cat" aria-pressed="${botSub === 'cat'}">Catálogo</button><button data-s="dark" aria-pressed="${botSub === 'dark'}">Estantería a oscuras</button><button data-s="rack" aria-pressed="${botSub === 'rack'}">Speed rack</button><button data-s="flav" aria-pressed="${botSub === 'flav'}">Licores y sabores</button></div><div id="botBody"></div>`;
  $$('#v-bottles .sub button').forEach(b => b.onclick = () => { botSub = b.dataset.s; renderBottles(); });
  ({ cat: botCatalog, dark: botDark, rack: botRack, flav: botFlav })[botSub]();
}
function botCatalog() {
  const order = ['vodka', 'gin', 'rum', 'whiskey', 'bourbon', 'scotch', 'tequila', 'cognac', 'dry', 'sweet', 'gren', 'roses', 'triple'];
  const withImg = Object.keys(BRANDS).filter(k => BRANDS[k].img);
  const cordials = withImg.filter(k => !TYPES[BRANDS[k].t]);
  $('#botBody').innerHTML = `<p class="muted">Fotos reales recortadas. Toca una botella para ver cómo reconocerla, su nivel de precio y su origen.</p><div class="cats">` +
    order.map(t => { const bs = withImg.filter(k => BRANDS[k].t === t); if (!bs.length) return ''; return `<div class="catsec"><h3>${esc(TYPES[t].n)}</h3><div class="brandgrid">${bs.map(stickerBtn).join('')}</div></div>`; }).join('') +
    `<div class="catsec" style="grid-column:1/-1"><h3>Cordials / licores</h3><div class="brandgrid">${cordials.map(stickerBtn).join('')}</div></div></div>`;
  $$('#botBody [data-b]').forEach(b => b.onclick = () => brandSheet(b.dataset.b));
}
const DK = { round: 0, score: 0, mode: 'find', light: 30, blur: 1.5, target: null, picked: null, set: [] };
function botDark() {
  const imgs = Object.keys(BRANDS).filter(k => BRANDS[k].img);
  if (!DK.set.length) DK.set = shuffle(imgs).slice(0, 15);
  if (!DK.target || !DK.set.includes(DK.target)) DK.target = rnd(DK.set);
  const rows = [DK.set.slice(0, 5), DK.set.slice(5, 10), DK.set.slice(10, 15)];
  const f = `brightness(${DK.light / 100}) blur(${DK.blur}px) saturate(.6)`;
  $('#botBody').innerHTML = `<p class="muted">Como la foto opaca del libro: reconoce las botellas por la forma y la etiqueta con poca luz, sin leer.</p>
    <div class="row"><div class="mode"><button data-m="find" aria-pressed="${DK.mode === 'find'}">Encuéntrala</button><button data-m="name" aria-pressed="${DK.mode === 'name'}">¿Cuál es?</button></div><span class="score">Aciertos: ${DK.score}/${DK.round}</span></div>
    <div class="sl"><span class="small pix">Luz</span><input type="range" id="dkL" min="12" max="100" value="${DK.light}"><span class="small pix">Desenfoque</span><input type="range" id="dkB" min="0" max="4" step=".5" value="${DK.blur}"></div>
    <div class="box" style="padding:10px 12px;margin:8px 3px" id="dkQ"></div>
    <div class="dark">${rows.map(r => `<div class="dshelf">${r.map(k => `<button data-b="${k}" aria-label="botella"><img src="img/${BRANDS[k].img}.webp" style="filter:${f}" alt=""></button>`).join('')}</div>`).join('')}<div class="grain"></div></div>
    <div class="row" style="margin-top:8px"><button class="btn alt" id="dkNew">Nueva estantería</button><button class="btn alt" id="dkOn">Encender la luz</button></div>`;
  const q = $('#dkQ');
  if (DK.mode === 'find') q.innerHTML = `<span class="pix" style="font-size:20px">Toca: <b>${esc(BRANDS[DK.target].n)}</b></span>`;
  else { DK.opts = DK.opts && DK.opts.includes(DK.target) ? DK.opts : shuffle([DK.target, ...shuffle(DK.set.filter(k => k !== DK.target)).slice(0, 3)]); q.innerHTML = `<span class="pix">¿Qué botella está marcada?</span><div class="opts" style="margin-top:8px">${DK.opts.map(k => `<button class="opt" data-o="${k}">${esc(BRANDS[k].n)}</button>`).join('')}</div>`; $(`#botBody .dshelf [data-b="${DK.target}"]`)?.classList.add('sel'); }
  $('#dkL').oninput = e => { DK.light = +e.target.value; $$('#botBody .dshelf img').forEach(i => i.style.filter = `brightness(${DK.light / 100}) blur(${DK.blur}px) saturate(.6)`); };
  $('#dkB').oninput = e => { DK.blur = +e.target.value; $$('#botBody .dshelf img').forEach(i => i.style.filter = `brightness(${DK.light / 100}) blur(${DK.blur}px) saturate(.6)`); };
  $$('#v-bottles .mode [data-m]').forEach(b => b.onclick = () => { DK.mode = b.dataset.m; DK.target = rnd(DK.set); DK.opts = null; botDark(); });
  $('#dkNew').onclick = () => { DK.set = []; DK.target = null; DK.opts = null; botDark(); };
  $('#dkOn').onclick = () => $$('#botBody .dshelf img').forEach(i => i.style.filter = 'none');
  const reveal = (ok, k) => { DK.round++; if (ok) { DK.score++; sfx.ok(); } else sfx.bad(); const el = $(`#botBody .dshelf [data-b="${DK.target}"]`); el.classList.add('right'); toast(ok ? '¡Correcto! ' + BRANDS[DK.target].n : 'Era: ' + BRANDS[DK.target].n); setTimeout(() => { DK.target = rnd(DK.set.filter(x => x !== DK.target)); DK.opts = null; botDark(); }, 1300); };
  if (DK.mode === 'find') $$('#botBody .dshelf button').forEach(b => b.onclick = () => reveal(b.dataset.b === DK.target));
  else $$('#botBody [data-o]').forEach(b => b.onclick = () => reveal(b.dataset.o === DK.target));
}
const RQ = { ask: null, ok: 0, n: 0 };
function botRack() {
  const all = [...RACK_A.map((id, i) => ['A', i, id]), ...RACK_B.map((id, i) => ['B', i, id])];
  if (!RQ.ask) RQ.ask = rnd(all)[2];
  const slot = (r, i, id) => `<button class="slot" data-id="${id}"><span class="num">${r}${i + 1}</span><img class="pxi" style="width:28px" src="${PX.bottle(ING[id].sh, ING[id].c)}" alt=""><span class="lbx" hidden>${esc(ING[id].n)}</span></button>`;
  $('#botBody').innerHTML = `<p class="muted">Memoriza el orden del well (SOP del curso). Toca dónde va la botella pedida.</p>
    <div class="box" style="padding:10px 12px;margin:8px 3px"><span class="pix" style="font-size:20px">¿Dónde va <b>${esc(ING[RQ.ask].n)}</b>?</span> <span class="score">· ${RQ.ok}/${RQ.n}</span></div>
    <h3>Speed rack A</h3><div class="rk">${RACK_A.map((id, i) => slot('A', i, id)).join('')}</div><h3 style="margin-top:12px">Speed rack B</h3><div class="rk">${RACK_B.map((id, i) => slot('B', i, id)).join('')}</div>
    <div class="mn" style="margin-top:14px"><img class="pxi" src="${PX.get('bulb')}" alt=""><div><b class="pix">Truco</b><br>A: "Vi Ganar al Ron" (Vodka-Gin-Ron) y los whiskies de claro a ahumado: americano → bourbon → scotch.<br>B: "Dos Señoritas Gritan: ¡Lima, Triple Tequila!" (Dry-Sweet-Grenadine-Lime-Triple-Tequila).</div></div>
    <button class="btn alt" id="rkShow" style="margin-top:8px">Mostrar nombres</button>`;
  $$('#botBody .slot').forEach(b => b.onclick = () => { RQ.n++; const ok = b.dataset.id === RQ.ask; if (ok) RQ.ok++; b.classList.add(ok ? 'ok' : 'no'); b.querySelector('.lbx').hidden = false; ok ? sfx.ok() : sfx.bad(); if (!ok) { const r = $(`#botBody .slot[data-id="${RQ.ask}"]`); r.classList.add('ok'); r.querySelector('.lbx').hidden = false; } setTimeout(() => { RQ.ask = rnd(all.filter(a => a[2] !== RQ.ask))[2]; botRack(); }, ok ? 700 : 1600); });
  $('#rkShow').onclick = () => $$('#botBody .lbx').forEach(x => x.hidden = !x.hidden);
}
function botFlav() {
  const list = Object.values(ING).filter(i => i.g === 'C' || i.id === 'cassis');
  $('#botBody').innerHTML = `<p class="muted">Sabores de los cordials del libro (Popular liqueurs and cordials).</p><div class="box" style="padding:6px 14px"><dl class="pts">${list.map(i => `<dt>${esc(i.n)}</dt><dd>${esc(CORD[i.t] || '')}</dd>`).join('')}</dl></div>
    <div class="box" style="padding:12px 14px;margin-top:12px"><h3>Proprietary vs generic</h3><p style="margin:0">Proprietary: invento de una sola marca (Baileys, Kahlúa, Drambuie). Generic: un tipo que fabrican varias compañías (crème de cacao, crème de menthe, crème de noyaux).</p></div>`;
}

/* ───── JIGGER (free pour count) ───── */
const JG = { target: 4, tempo: store.get('tempo', .5), hist: store.get('jhist', []), pouring: false, t0: 0, raf: 0, last: null, taps: [] };
const JT = [[1, '¼ oz'], [2, '½ oz'], [3, '¾ oz'], [4, '1 oz'], [6, '1½ oz'], [8, '2 oz']];
function renderJigger() {
  const v = $('#v-jigger');
  v.innerHTML = `<h2>Free pour con jigger</h2><p class="muted">Mantén presionado para servir y cuenta en tu cabeza. No hay números en pantalla: el jigger es de metal y no se ve el líquido hasta que sueltas. Regla del curso: <b>4 counts = 1 oz</b>, <b>6 counts = 1½ oz</b>.</p>
    <div class="chips" id="jgT">${JT.map(([c, l]) => `<button class="chip" data-c="${c}" aria-pressed="${JG.target === c}">${l}<small>${c} count${c > 1 ? 's' : ''}</small></button>`).join('')}<button class="chip" data-c="r">Reto<small>al azar</small></button></div>
    <div class="box" style="padding:10px 12px;margin:6px 3px" id="jgAsk"></div>
    <div class="box jig" id="jgStage"><canvas id="jgCv" width="64" height="72"></canvas></div>
    <button class="btn pourbtn" id="jgPour" style="width:calc(100% - 6px);margin-top:10px">Mantén para servir</button>
    <div class="box jres" id="jgRes" hidden></div>
    <div class="box" style="padding:12px 14px;margin-top:12px"><h3>Tu ritmo de cuenta</h3><p class="small muted" style="margin-top:0">Cada count dura ${JG.tempo.toFixed(2)} s (1 oz ≈ ${(JG.tempo * 4).toFixed(1)} s). Ajústalo al ritmo con el que cuenta tu clase: toca el botón 5 veces al ritmo de "uno, dos, tres, cuatro, cinco".</p>
      <div class="row"><button class="btn alt" id="jgTap">Toca al ritmo</button><input type="range" id="jgTempo" min=".25" max=".9" step=".01" value="${JG.tempo}" style="flex:1;accent-color:#e8505b"></div>
      <div class="hist" id="jgHist"></div></div>`;
  $$('#jgT .chip').forEach(b => b.onclick = () => { JG.target = b.dataset.c === 'r' ? rnd(JT)[0] : +b.dataset.c; JG.last = null; renderJigger(); });
  $('#jgAsk').innerHTML = `<span class="pix" style="font-size:20px">Sirve <b>${JT.find(t => t[0] === JG.target)[1]}</b> (${JG.target} count${JG.target > 1 ? 's' : ''})</span>`;
  const btn = $('#jgPour'), st = $('#jgStage');
  const down = e => { e.preventDefault(); if (JG.pouring) return; JG.pouring = true; JG.t0 = performance.now(); JG.last = null; $('#jgRes').hidden = true; loop(); };
  const up = () => { if (!JG.pouring) return; JG.pouring = false; cancelAnimationFrame(JG.raf); const secs = (performance.now() - JG.t0) / 1000; result(secs); };
  [btn, st].forEach(el => { el.addEventListener('pointerdown', down); el.addEventListener('pointerup', up); el.addEventListener('pointerleave', up); el.addEventListener('pointercancel', up); el.addEventListener('contextmenu', e => e.preventDefault()); });
  $('#jgTempo').oninput = e => { JG.tempo = +e.target.value; store.set('tempo', JG.tempo); };
  $('#jgTempo').onchange = () => renderJigger();
  $('#jgTap').onclick = () => { const t = performance.now(); JG.taps = JG.taps.filter(x => t - x < 4000); JG.taps.push(t); if (JG.taps.length >= 5) { const d = (JG.taps[JG.taps.length - 1] - JG.taps[0]) / (JG.taps.length - 1) / 1000; JG.tempo = Math.min(.9, Math.max(.25, d)); store.set('tempo', JG.tempo); JG.taps = []; toast('Ritmo guardado: ' + JG.tempo.toFixed(2) + ' s por count'); renderJigger(); } else { sfx.tap(); $('#jgTap').textContent = 'Toca al ritmo (' + JG.taps.length + '/5)'; } };
  $('#jgHist').innerHTML = JG.hist.slice(-20).map(h => `<i title="${h.d.toFixed(1)} counts" style="background:${Math.abs(h.d) <= .5 ? 'var(--mint)' : Math.abs(h.d) <= 1 ? 'var(--gold)' : '#f6a39b'}"></i>`).join('');
  drawJig(0, false);
}
function loop() { const secs = (performance.now() - JG.t0) / 1000; drawJig(secs, true); JG.raf = requestAnimationFrame(loop); if (Math.floor(secs * 10) % 3 === 0) tone(180 + Math.random() * 40, .03, 'triangle', .015); }
function drawJig(secs, pouring) {
  const cv = $('#jgCv'); if (!cv) return; const x = cv.getContext('2d'); x.clearRect(0, 0, 64, 72);
  const put = (i, j, c) => { x.fillStyle = c; x.fillRect(i, j, 1, 1); };
  const R = (a, b, w, h, c) => { x.fillStyle = c; x.fillRect(a, b, w, h); };
  /* bottle tilted (pixel blocks) */
  const th = pouring ? 1.25 : 0.85;
  x.save(); x.translate(22, 10); x.rotate(th); x.translate(-12, -4);
  R(-1, -1, 30, 10, '#2f4a5e'); R(0, 0, 28, 8, '#cfe6f0'); R(0, 0, 28, 2, '#ffffff'); R(0, 6, 28, 2, '#a7c9d4'); R(8, 0, 10, 8, '#fff6e5'); R(9, 3, 8, 1, '#c96d22');
  R(28, 1, 6, 6, '#2f4a5e'); R(28, 2, 5, 4, '#9aa0a6'); R(33, 2, 6, 4, '#2f4a5e'); R(34, 3, 5, 2, '#c9ccd1');
  x.restore();
  /* stream */
  if (pouring) { const tx = Math.round(22 + 27 * Math.cos(th)), ty = Math.round(10 + 27 * Math.sin(th)); for (let j = ty; j < 50; j++) { const sx = Math.round(tx + (32 - tx) * (j - ty) / Math.max(1, 50 - ty)); put(sx, j, j % 3 ? '#bfe3ef' : '#ffffff'); put(sx + 1, j, '#9fd0e4'); } }
  /* jigger (opaque metal) */
  const jx = 26, jy = 48;
  const prof = [[0, 9], [1, 9], [2, 8], [3, 8], [4, 7], [5, 6], [6, 5], [7, 4], [8, 3], [9, 3], [10, 4], [11, 5], [12, 6], [13, 7], [14, 8], [15, 8], [16, 9]];
  prof.forEach(([j, w]) => { for (let i = -w; i < w; i++) put(jx + 6 + i, jy + j, i === -w || i === w - 1 ? '#2f4a5e' : i < -w + 3 ? '#e4e6ea' : i > w - 4 ? '#8d939b' : '#c9ccd1'); });
  for (let i = -9; i < 9; i++) put(jx + 6 + i, jy, '#2f4a5e');
  if (JG.last) { /* cutaway reveal */
    const oz = JG.last.oz, cap = 1.5, rows = Math.min(8, Math.round(8 * Math.min(oz, cap * 1.3) / cap));
    for (let k = 0; k < rows; k++) { const j = 8 - k; const w = prof[j][1] - 1; for (let i = -w + 1; i < 0; i++) put(jx + 6 + i, jy + j, oz > cap && k > 6 ? '#e2574c' : '#9fd0e4'); }
    const tr = Math.round(8 * Math.min(JG.target * .25, cap) / cap); for (let i = -9; i < 9; i += 2) put(jx + 6 + i, jy + 8 - tr, '#f29b38');
    if (oz > cap) for (let j = 1; j < 16; j += 2) put(jx - 4, jy + j, '#9fd0e4');
  }
}
function result(secs) {
  const counts = secs / JG.tempo, oz = counts * .25, d = counts - JG.target;
  JG.last = { oz }; drawJig(0, false);
  const verdict = Math.abs(d) <= .5 ? ['¡Exacto!', 'var(--mint)'] : Math.abs(d) <= 1 ? ['Cerca', 'var(--gold)'] : [d > 0 ? 'Te pasaste' : 'Te quedaste corto', '#f6a39b'];
  JG.hist.push({ t: JG.target, d }); JG.hist = JG.hist.slice(-40); store.set('jhist', JG.hist);
  const r = $('#jgRes'); r.hidden = false; r.style.background = verdict[1];
  r.innerHTML = `<div class="pix" style="font-size:24px">${verdict[0]}</div><p style="margin:4px 0">Serviste ≈ <b>${fmt(Math.round(oz * 4) / 4) || '0'} oz</b> (${counts.toFixed(1)} counts) · objetivo ${JT.find(t => t[0] === JG.target)[1]} (${JG.target} counts). ${Math.abs(d) <= .5 ? 'Rango perfecto: ±½ count.' : 'Rango perfecto: ±½ count; bien: ±1.'}</p><button class="btn alt sm" id="jgAgain">Otra vez</button>`;
  $('#jgAgain').onclick = () => { if (S.jRandom) JG.target = rnd(JT)[0]; JG.last = null; renderJigger(); };
  Math.abs(d) <= .5 ? sfx.done() : Math.abs(d) <= 1 ? sfx.ok() : sfx.bad();
  $('#jgHist').innerHTML = JG.hist.slice(-20).map(h => `<i style="background:${Math.abs(h.d) <= .5 ? 'var(--mint)' : Math.abs(h.d) <= 1 ? 'var(--gold)' : '#f6a39b'}"></i>`).join('');
}

/* ───── EXAMEN ───── */
const EXC = { lessons: ['1', '2', '3'], drinks: 6, qs: 10 };
function renderExam(res) {
  const v = $('#v-exam');
  if (res) {
    const tot = res.drinks.length, perfect = res.drinks.filter(d => d.m === 0).length, mins = res.secs / 60, dpm = tot / Math.max(mins, .01);
    v.innerHTML = `<h2>Resultado del examen</h2><div class="box hero"><div><div class="big">${Math.round(100 * (perfect / tot * .6 + res.q / res.qn * .4))}%</div><p class="muted" style="margin:4px 0 0">Práctico 60 % · teórico 40 %</p></div>
      <div><p style="margin:0"><b>Práctico:</b> ${perfect}/${tot} cócteles sin errores · ${res.drinks.reduce((a, d) => a + d.m, 0)} errores en total</p><p style="margin:4px 0"><b>Velocidad:</b> ${dpm.toFixed(2)} tragos por minuto (en el libro: un bartender graduado hace 1½–2 por minuto)</p><p style="margin:0"><b>Teórico:</b> ${res.q}/${res.qn}</p></div></div>
      <div class="box" style="padding:12px 14px;margin-top:12px"><h3>Detalle</h3>${res.drinks.map(d => `<div class="row" style="justify-content:space-between;border-bottom:2px dashed var(--paper);padding:6px 0"><span>${esc(d.name)}</span><span class="pix">${d.m} error${d.m === 1 ? '' : 'es'} · ${d.s}s</span></div>`).join('')}</div>
      <button class="btn" id="exAgain" style="margin-top:12px">Nuevo examen</button>`;
    $('#exAgain').onclick = () => renderExam(); return;
  }
  v.innerHTML = `<h2>Simulación de examen</h2><p class="muted">Cócteles al azar de las lecciones que elijas, sin pistas y eligiendo cantidades, con cronómetro. Después, preguntas de teoría.</p>
    <div class="box" style="padding:12px 14px"><h3>Lecciones</h3><div class="check">${LESSONS.map(l => `<label><input type="checkbox" value="${l.id}" ${EXC.lessons.includes(l.id) ? 'checked' : ''}> ${esc(l.id)}</label>`).join('')}</div>
      <h3 style="margin-top:12px">Cócteles</h3><div class="chips" id="exN">${[4, 6, 10, 15].map(n => `<button class="chip" data-n="${n}" aria-pressed="${EXC.drinks === n}">${n}</button>`).join('')}</div>
      <h3>Preguntas de teoría</h3><div class="chips" id="exQ">${[0, 5, 10, 20].map(n => `<button class="chip" data-n="${n}" aria-pressed="${EXC.qs === n}">${n}</button>`).join('')}</div>
      <button class="btn" id="exGo" style="margin-top:8px">Empezar examen</button></div>
    <div class="box" style="padding:12px 14px;margin-top:12px"><h3>Cómo se parece al examen real</h3><p style="margin:0">Pedido → vaso correcto → hielo/mezclador → licores en orden con la cantidad correcta → acción (stir, shake, muddle) → servir → garnish. Practica también el speed rack sin mirar y el free pour en la pestaña Jigger.</p></div>`;
  $$('#v-exam .check input').forEach(c => c.onchange = () => EXC.lessons = $$('#v-exam .check input:checked').map(x => x.value));
  $$('#exN .chip').forEach(b => b.onclick = () => { EXC.drinks = +b.dataset.n; renderExam(); });
  $$('#exQ .chip').forEach(b => b.onclick = () => { EXC.qs = +b.dataset.n; renderExam(); });
  $('#exGo').onclick = startExam;
}
function startExam() {
  const pool = REC.filter(r => EXC.lessons.includes(r.l)); if (!pool.length) return toast('Elige al menos una lección');
  S.exam = { list: shuffle(pool).slice(0, EXC.drinks).map(r => REC.indexOf(r)), i: 0, t0: Date.now(), res: [], prevMode: S.mode, prevAmt: S.pickAmt };
  S.mode = 'practice'; S.pickAmt = true; $('#exbar').hidden = false; go('bar'); startDrink(S.exam.list[0]);
  clearInterval(S.exT); S.exT = setInterval(() => { if (!S.exam) return clearInterval(S.exT); const s = Math.round((Date.now() - S.exam.t0) / 1000); $('#extime').textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }, 500);
  $('#exprog').textContent = '1/' + S.exam.list.length;
}
function examNext(c, secs) {
  const E = S.exam; E.res.push({ name: c.rec.name, m: c.mistakes + c.hints, s: secs }); E.i++;
  if (E.i < E.list.length) { $('#exprog').textContent = (E.i + 1) + '/' + E.list.length; setTimeout(() => startDrink(E.list[E.i]), 900); return; }
  const secsAll = Math.round((Date.now() - E.t0) / 1000); clearInterval(S.exT);
  const end = q => { const res = { drinks: E.res, secs: secsAll, q, qn: EXC.qs || 1 }; endExam(); $('#finish').innerHTML = ''; newQueue(); startDrink(S.queue[0]); go('exam'); renderExam(res); window.scrollTo(0, 0); };
  if (!EXC.qs) return end(0);
  const qs = []; EXC.lessons.forEach(l => qs.push(...makeQs(l, Math.ceil(EXC.qs / EXC.lessons.length) + 1)));
  const el = $('#finish'); el.innerHTML = `<div class="box quiz"><h2>Parte teórica</h2><div id="exQuiz"></div></div>`;
  const fin = () => { }; fin.final = sc => setTimeout(() => end(sc), 900);
  runQuiz($('#exQuiz'), shuffle(qs).slice(0, EXC.qs), fin); el.scrollIntoView({ behavior: 'smooth' });
}
function endExam() { if (!S.exam) return; S.mode = S.exam.prevMode; S.pickAmt = S.exam.prevAmt; S.exam = null; $('#exbar').hidden = true; clearInterval(S.exT); setMode(); }
$('#exquit').onclick = () => { endExam(); newQueue(); startDrink(S.queue[0]); toast('Examen cancelado'); };

/* ───── navegación ───── */
function go(v) {
  S.view = v; $$('section.view').forEach(s => s.classList.toggle('on', s.id === 'v-' + v));
  $$('nav.tabs .tab').forEach(t => { if (t.dataset.v === v) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current'); });
  if (v === 'learn') renderLearn(); if (v === 'bottles') renderBottles(); if (v === 'jigger') renderJigger(); if (v === 'exam' && !S.exam) renderExam();
  if (location.hash.slice(1) !== v) history.replaceState(null, '', '#' + v);
  window.claude?.hot?.snapshot?.(() => ({ view: S.view, lesson: S.lesson }));
}
$$('nav.tabs .tab').forEach(t => t.onclick = () => go(t.dataset.v));
$('#mLearn').onclick = () => { if (S.exam) return; S.mode = 'learn'; store.set('mode', 'learn'); $('#recipe').hidden = false; renderAll(); };
$('#mPractice').onclick = () => { if (S.exam) return; S.mode = 'practice'; store.set('mode', 'practice'); $('#recipe').hidden = true; renderAll(); };
$('#optAmt').onchange = e => { S.pickAmt = e.target.checked; store.set('pickAmt', S.pickAmt); };
$('#bHint').onclick = () => { const c = S.cur; if (!c || c.done) return; if (S.exam) return toast('Sin pistas en el examen'); c.hints++; const nx = curGroup().filter(x => !x.done); say('Pista: ' + nx.map(x => itemLabel(x, c)).join(' / '), 'ok'); S.ptab = tabOf(nx[0]); renderPalette(); nx.forEach(x => x.ids.forEach(id => $$(`#palette .tile[data-k="${x.k}"][data-id="${id}"]`).forEach(t => t.classList.add('hint')))); renderProg(); };
$('#bRecipe').onclick = () => { if (S.exam) return toast('Sin receta en el examen'); const el = $('#recipe'); if (el.hidden) { if (S.mode !== 'learn' && S.cur && !S.cur.sawRecipe && !S.cur.done) { S.cur.hints++; S.cur.sawRecipe = true; } el.hidden = false; renderRecipe(); el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } else el.hidden = true; };
$('#bRedo').onclick = () => S.cur && startDrink(S.cur.idx, { dbl: S.cur.dbl, keepTicket: S.cur.ticket });
$('#bSkip').onclick = () => { if (S.exam) { S.cur.mistakes += 3; S.cur.done = true; return examNext(S.cur, Math.round((Date.now() - S.cur.t0) / 1000)); } nextDrink(); };
$('#mute').onclick = () => { muted = !muted; store.set('muted', muted); $('#muteImg').style.opacity = muted ? .35 : 1; };

/* ───── init ───── */
const GLICON = {}; Object.keys(GLASS).forEach(k => GLICON[k] = GL.icon(k));
$$('img[data-s]').forEach(i => i.src = PX.get(i.dataset.s));
$('#logoImg').src = PX.get('bar'); $('#muteImg').src = PX.get('sound'); $('#muteImg').style.opacity = muted ? .35 : 1;
$('#shelfline').innerHTML = ['tanq', 'kahlua', 'galliano', 'baileys', 'campari', 'jack', 'chambord', 'cointreau'].map(id => `<img class="pxi" src="${PX.bottle(ING[id].sh, ING[id].c)}" alt="">`).join('');
GL.setOnload(() => { if (S.cur) renderStage(); });
Object.keys(GAR).forEach(g => GL.sprite(GAR_SPR[g] || g));
const boot = d => {
  if (d && d.lesson) S.lesson = d.lesson;
  renderLessonChips(); newQueue(); startDrink(S.queue[0]); barQuiz();
  const h = location.hash.slice(1); go(['bar', 'learn', 'bottles', 'jigger', 'exam'].includes(h) ? h : (d && d.view) || 'bar');
};
window.__bl = { start: (i, d) => startDrink(i, d ? { dbl: true } : {}), cur: () => S.cur, sd: startDrink, right, curGroup, tap };
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data ?? {});
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (['bar', 'learn', 'bottles', 'jigger', 'exam'].includes(h) && h !== S.view) go(h); });
}
