/* BarLab · renderizador de vasos en pixel art (lienzo lógico 40×56, se escala con image-rendering:pixelated) */
const GL = (() => {
  const W = 40, H = 56, CX = 20, INK = '#2f4a5e';
  const P = {
    cocktail: { bowl: [[12, 17], [32, 2]], stem: [33, 48, 1], base: [49, 9] },
    flute: { bowl: [[8, 6], [30, 5], [34, 3]], stem: [35, 48, 1], base: [49, 7] },
    wine: { bowl: [[12, 9], [18, 12], [28, 11], [34, 7], [37, 3]], stem: [38, 48, 1], base: [49, 9] },
    snifter: { bowl: [[16, 8], [20, 12], [28, 14], [36, 12], [41, 6]], stem: [42, 47, 1], base: [48, 9] },
    cordial: { bowl: [[20, 6], [26, 6], [34, 3]], stem: [35, 48, 1], base: [49, 7] },
    rocks: { bowl: [[22, 14], [51, 13]], heavy: 7, punt: 1 },
    highball: { bowl: [[14, 11], [51, 11]], heavy: 2 },
    collins: { bowl: [[5, 9], [51, 9]], heavy: 3 },
    shot: { bowl: [[34, 8], [51, 6]], heavy: 4 },
    mug: { bowl: [[12, 11], [30, 11], [36, 9]], stem: [37, 44, 2], base: [45, 9], handle: 1 },
    copper: { bowl: [[18, 14], [51, 13]], heavy: 1, opaque: '#d27c44', handle: 1 },
    tin: { bowl: [[6, 12], [51, 10]], heavy: 1, opaque: '#c9ccd1' },
    mg: { bowl: [[8, 12], [51, 9]], heavy: 3 }
  };
  const spr = {};
  let onload = null;
  function sprite(name) {
    if (!spr[name]) { const im = new Image(); im.onload = () => onload && onload(); im.src = PX.get(name); spr[name] = im; }
    return spr[name];
  }
  function hw(prof, y) {
    const b = prof.bowl;
    if (y < b[0][0] || y > b[b.length - 1][0]) return -1;
    for (let i = 1; i < b.length; i++) {
      const [y0, w0] = b[i - 1], [y1, w1] = b[i];
      if (y <= y1) return Math.round(w0 + (w1 - w0) * (y - y0) / Math.max(1, y1 - y0));
    }
    return b[b.length - 1][1];
  }
  function mix(cols) { /* [{c,v}] → hex */
    let r = 0, g = 0, b = 0, t = 0;
    cols.forEach(({ c, v }) => { const n = parseInt(c.slice(1), 16); r += (n >> 16) * v; g += ((n >> 8) & 255) * v; b += (n & 255) * v; t += v; });
    if (!t) return '#ffffff';
    return '#' + [r, g, b].map(x => Math.round(x / t).toString(16).padStart(2, '0')).join('');
  }
  const sh = (c, f) => PX.shade(c, f);
  function render(cv, s) {
    const prof = P[s.type] || P.highball;
    cv.width = W; cv.height = H;
    const x = cv.getContext('2d'); x.clearRect(0, 0, W, H);
    const M = Array.from({ length: H }, () => new Uint8Array(W));
    const top = prof.bowl[0][0], bot = prof.bowl[prof.bowl.length - 1][0];
    const heavy = prof.heavy || 0, liqBot = bot - heavy;
    for (let y = top; y <= bot; y++) { const w = hw(prof, y); for (let i = CX - w; i < CX + w; i++) M[y][i] = y > liqBot ? 2 : 1; }
    if (prof.stem) { const [a, b, t] = prof.stem; for (let y = a; y <= b; y++) for (let i = CX - t; i < CX + t; i++) M[y][i] = 3; }
    if (prof.base) { const [y0, bw] = prof.base; for (let y = y0; y <= y0 + 1; y++) for (let i = CX - bw; i < CX + bw; i++) M[y][i] = 3; }
    const put = (i, j, c) => { x.fillStyle = c; x.fillRect(i, j, 1, 1); };
    const opaque = prof.opaque;
    /* glass body */
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const m = M[j][i]; if (!m) continue;
      if (opaque) { const w = hw(prof, j); const rel = (i - (CX - w)) / (2 * w || 1); put(i, j, rel < .18 ? sh(opaque, .35) : rel > .78 ? sh(opaque, -.25) : opaque); }
      else put(i, j, m === 1 ? 'rgba(214,240,246,.55)' : 'rgba(190,226,236,.9)');
    }
    /* rocks: base gruesa con hueco (punt) */
    if (prof.punt) {
      for (let j = liqBot + 1; j <= bot; j++) { const w = hw(prof, j); for (let i = CX - w; i < CX + w; i++) put(i, j, 'rgba(170,214,230,.95)'); }
      const pr = [[bot - 1, 9], [bot - 2, 8], [bot - 3, 6], [bot - 4, 3]];
      pr.forEach(([j, w]) => { for (let i = CX - w; i < CX + w; i++) put(i, j, 'rgba(120,170,195,.55)'); put(CX - w - 1, j, 'rgba(90,140,170,.7)'); put(CX + w, j, 'rgba(90,140,170,.7)'); });
      for (let i = CX - 9; i < CX + 9; i++) put(i, bot, 'rgba(90,140,170,.8)');
      for (let i = CX - 12; i < CX + 12; i++) put(i, liqBot + 1, 'rgba(255,255,255,.7)');
    }
    /* liquid */
    const layers = (s.layers || []).filter(l => l.v > 0);
    const total = layers.reduce((a, l) => a + l.v, 0);
    const cap = s.cap || 8;
    let frac = total / cap; if (s.ice) frac = total / (cap * 0.62);
    frac = Math.min(frac, 0.94);
    const rowsW = []; let tw = 0;
    for (let y = liqBot; y >= top + 1; y--) { const w = hw(prof, y); rowsW.push([y, w * w]); tw += w * w; }
    let acc = 0, levelY = liqBot + 1; const target = frac * tw;
    for (const [y, a] of rowsW) { if (acc >= target - 0.01) break; acc += a; levelY = y; }
    if (total > 0 && levelY > liqBot) levelY = liqBot;
    const mixed = s.mixed && layers.length ? [{ c: mix(layers), v: total }] : layers;
    if (total > 0) {
      /* map rows to layers by volume */
      const span = liqBot - levelY + 1; let yv = liqBot, idx = 0, used = 0;
      const rowCol = {};
      const stack = [];
      mixed.forEach(l => stack.push({ c: l.c, rows: Math.max(mixed.length > 1 ? Math.min(3, Math.floor(span / mixed.length)) : 1, Math.round(span * l.v / total)) }));
      let y = liqBot;
      stack.forEach((l, k) => { for (let n = 0; n < l.rows && y >= levelY; n++, y--) rowCol[y] = l.c; });
      while (y >= levelY) { rowCol[y] = stack[stack.length - 1].c; y--; }
      for (let j = levelY; j <= liqBot; j++) {
        const w = hw(prof, j), c = rowCol[j];
        for (let i = CX - w; i < CX + w; i++) {
          let col = c;
          if (i === CX - w) col = sh(c, .35); else if (i >= CX + w - 2) col = sh(c, -.22);
          if (j === levelY) col = sh(c, .3);
          if (!opaque || (j === levelY && s.type !== 'tin')) put(i, j, col);
        }
      }
    }
    /* ice */
    if (s.ice && !opaque) {
      const cubes = [];
      const sz = s.type === 'shot' || s.type === 'cordial' ? 3 : 5;
      for (let y = liqBot - sz; y >= top + 2; y -= sz + 1) {
        const w = hw(prof, y) - 1; const n = Math.max(1, Math.floor((2 * w) / (sz + 2)));
        const off = ((y * 7) % 3);
        for (let k = 0; k < n; k++) { const xx = CX - w + 1 + off + k * (sz + 2); if (xx + sz <= CX + w) cubes.push([xx, y]); }
      }
      cubes.forEach(([cx0, cy0], k) => {
        if (k % 3 === 2 && cy0 < top + 10) return;
        for (let j = 0; j < sz; j++) for (let i = 0; i < sz; i++) {
          const edge = i === 0 || j === 0 || i === sz - 1 || j === sz - 1;
          const inLiq = cy0 + j >= levelY && total > 0;
          put(cx0 + i, cy0 + j, edge ? (inLiq ? 'rgba(255,255,255,.55)' : '#a9d9e8') : (inLiq ? 'rgba(255,255,255,.28)' : 'rgba(240,251,255,.9)'));
        }
        put(cx0 + 1, cy0 + 1, '#ffffff');
      });
    }
    /* highlight */
    if (!opaque) for (let j = top + 2; j < liqBot - 2; j++) { const w = hw(prof, j); if (w > 3) { put(CX - w + 1, j, 'rgba(255,255,255,.75)'); if (j % 5 !== 0 && w > 7) put(CX - w + 3, j, 'rgba(255,255,255,.35)'); } }
    /* frost */
    if (s.chill && !opaque) for (let j = top + 1; j <= liqBot; j += 2) { const w = hw(prof, j); for (let i = CX - w; i < CX + w; i += 3) if ((i * 7 + j * 3) % 5 === 0) put(i, j, 'rgba(255,255,255,.8)'); }
    /* outline */
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      if (M[j][i]) continue;
      const n = (j > 0 && M[j - 1][i]) || (j < H - 1 && M[j + 1][i]) || (i > 0 && M[j][i - 1]) || (i < W - 1 && M[j][i + 1]);
      if (n) put(i, j, j < top ? '#7d9ea8' : INK);
    }
    /* handle */
    if (prof.handle) {
      const w = hw(prof, top + 4); const hx = CX + w + 1, y0 = top + 4, y1 = top + 18;
      for (let j = y0; j <= y1; j++) { put(hx + 4, j, INK); put(hx + 3, j, opaque ? sh(opaque, -.2) : 'rgba(214,240,246,.8)'); }
      for (let i = hx; i <= hx + 4; i++) { put(i, y0, INK); put(i, y1, INK); }
      for (let i = hx; i <= hx + 2; i++) { put(i, y0 + 1, opaque ? opaque : 'rgba(214,240,246,.8)'); put(i, y1 - 1, opaque ? opaque : 'rgba(214,240,246,.8)'); }
    }
    /* rim */
    if (s.rim) {
      const cols = s.rim === 'salt' ? ['#ffffff', '#e9eef0'] : s.rim === 'sugar' ? ['#fff3c9', '#ffffff'] : ['#e2463f', '#f7a23b', '#ffffff'];
      const w0 = hw(prof, top);
      for (let i = CX - w0 - 1; i <= CX + w0; i++) for (let j = top - 1; j <= top + 1; j++) if ((i + j) % 2 === 0 || j === top - 1) put(i, j, cols[(i + j * 3) % cols.length]);
      for (let j = top; j < top + 4; j++) { const w = hw(prof, j); put(CX - w - 1, j, cols[j % cols.length]); put(CX + w, j, cols[(j + 1) % cols.length]); }
    }
    /* garnish on the rim */
    (s.garn || []).forEach((g, k) => {
      const im = sprite(GAR_SPR[g] || g); if (!im.complete) return;
      const w = hw(prof, top);
      const gx = Math.min(W - 16, CX + w - 9 - k * 10), gy = Math.max(0, top - 11);
      x.drawImage(im, gx, gy);
    });
    if (s.empty && !layers.length) return;
  }
  function icon(type) { const c = document.createElement('canvas'); render(c, { type, cap: 8 }); return c.toDataURL(); }
  return { render, icon, mix, P, setOnload: f => onload = f, sprite };
})();
