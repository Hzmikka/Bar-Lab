/* BarLab · pixel sprites (hand-drawn grids + generators). Every sprite becomes a dataURL drawn crisp. */
const PX = (() => {
  const K = '#2f4a5e';
  const pal = {
    k: K, w: '#ffffff', W: '#fff6e5', s: '#d9d4cc', S: '#a7a19a', m: '#c9ccd1', M: '#8d939b', n: '#5d636b',
    g: '#8fcf63', G: '#5a9e3c', l: '#c8e86a', L: '#9bc44a', y: '#ffd84a', Y: '#e9a92e', o: '#f7a23b', O: '#d9772a',
    r: '#e2463f', R: '#a8282b', p: '#f39ab1', b: '#8b5a35', B: '#5e3a22', c: '#7a4a2a', t: '#f4e2b8', T: '#d7bd8a',
    a: '#bfe6ee', A: '#7fbfd0', v: '#7b4fa3', e: '#e8f6f9', h: '#ffe9a8', i: '#dff3ff', I: '#9ccfe6', f: '#3c8f50', F: '#2a6a3a', u: '#f2c14e'
  };
  const cache = {};
  function grid(rows, extra) {
    const h = rows.length, w = Math.max(...rows.map(r => r.length));
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d');
    const P = Object.assign({}, pal, extra || {});
    rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== '.' && P[ch]) { x.fillStyle = P[ch]; x.fillRect(i, j, 1, 1); } }));
    return c.toDataURL();
  }
  const G = {
    olive: ['................', '..........kk....', '.........k......', '.......kkk......', '.....kkggggk....', '....kggggGGGk...', '...kgglgggGGk...', '...kglrrrgGGk...', '...kggrRrgGGk...', '...kgggrggGGk...', '...kggggggGGk...', '....kgggGGGk....', '.....kkkkkk.....', '................', '................', '................'],
    cherry: ['................', '.........kk.....', '........kGk.....', '.......kGk......', '.......kGk......', '......kGk.......', '....kkkkkkk.....', '...krrrrrrrk....', '..krwrrrrrrRk...', '..krwrrrrrRRk...', '..krrrrrrrRRk...', '..krrrrrrRRRk...', '...krrrrRRRk....', '....kkkkkkk.....', '................', '................'],
    lime: ['................', '................', '................', '.....kkkkkkk....', '...kkGGGGGGGkk..', '..kGlllllllllGk.', '..kGlwlwlwlwlGk.', '..kGllllllllGk..', '...kGlwlwlwlGk..', '....kGllllGGk...', '.....kkGGGkk....', '.......kkk......', '................', '................', '................', '................'],
    limewheel: ['................', '.....kkkkkk.....', '...kkGGGGGGkk...', '..kGGllllllGGk..', '.kGllwlllwllGk..', '.kGlllwlwlllGk..', '.kGwwwwwwwwwGk..', '.kGlllwlwlllGk..', '.kGllwlllwllGk..', '..kGGllllllGGk..', '...kkGGGGGGkk...', '.....kkkkkk.....', '................', '................', '................', '................'],
    orange: ['................', '................', '.......kkkk.....', '.....kkOOOOkk...', '....kOooooooOk..', '...kOoohohoooOk.', '..kOoooohoooooOk', '..kOhhhhhhhhhhOk', '..kkkkkkkkkkkkkk', '................', '................', '................', '................', '................', '................', '................'],
    flag: ['................', '......k.........', '......kk........', '...kkkkkk.......', '..krrrrrRk......', '..krwrrRRk......', '...kRRRRk.......', '....kkkk........', '..kkkkkkkkkk....', '.kOoohohoooOk...', 'kOoooohoooooOk..', 'kOhhhhhhhhhhOk..', 'kkkkkkkkkkkkkk..', '................', '................', '................'],
    twist: ['................', '...........kk...', '..........kyyk..', '.........kyYk...', '........kyYk....', '.......kyyk.....', '......kyYk......', '.....kyYyk......', '....kyyYk.......', '...kyYk.........', '..kyYk..........', '..kyk...........', '...k............', '................', '................', '................'],
    peel: ['................', '...........kk...', '..........kook..', '.........koOk...', '........koOk....', '.......kook.....', '......koOk......', '.....koOok......', '....kooOk.......', '...koOk.........', '..koOk..........', '..kok...........', '...k............', '................', '................', '................'],
    lemon: ['................', '................', '................', '.....kkkkkkk....', '...kkYYYYYYYkk..', '..kYyyyyyyyyyYk.', '..kYywywywywyYk.', '..kYyyyyyyyyYk..', '...kYywywywyYk..', '....kYyyyyYYk...', '.....kkYYYkk....', '.......kkk......', '................', '................', '................', '................'],
    onions: ['................', '......k.........', '......k.........', '.....kWk........', '....kWWWk.......', '...kWWWsWk......', '...kWWWsWk......', '....kWWsk.......', '.....kkk.kk.....', '........kWWk....', '.......kWWWsk...', '.......kWWWsk...', '........kWsk....', '.........kk.....', '................', '................'],
    mint: ['................', '........kk......', '.......kgGk.....', '......kggGGk....', '.....kgggGGk....', '.....kgGgGGk....', '.....kggGGGk....', '......kgGGk.....', '...kk..kGk..kk..', '..kgGk.kGk.kgGk.', '..kggGkkGkkgGGk.', '...kggGGGGgGGk..', '....kkkkGkkkk...', '.......kGk......', '........k.......', '................'],
    nutmeg: ['................', '................', '................', '................', '....kkkkkk......', '...kbbcbbbk.....', '..kbcbbbcbbk....', '..kbbbcbbbbk....', '..kcbbbbcbBk....', '...kbbcbbBk.....', '....kkkkkk......', '..b..b...b..b...', '....b..b...b....', '..b....b..b.....', '................', '................'],
    celery: ['................', '....kk..kk......', '...kgGkkgGk.....', '...kgggggGk.....', '....kgggGk......', '.....klLk.......', '.....klLk.......', '.....klLk.......', '.....klLk.......', '.....klLk.......', '.....klLk.......', '.....klLk.......', '.....klLk.......', '.....kkkk.......', '................', '................'],
    strawberry: ['................', '.....kk.kk......', '....kgGkGgk.....', '...kkGGGGGkk....', '..krrrrrrrrRk...', '..krwryrryrRk...', '..krrrrrrrrRk...', '...kryrryrRk....', '...krrrrrRRk....', '....kryrRRk.....', '.....krRRk......', '......kkk.......', '................', '................', '................', '................'],
    raspberry: ['................', '................', '......kkk.......', '.....kGgGk......', '....kkkkkkk.....', '...kpRpRpRpk....', '...kRpRpRpRk....', '...kpRpRpRpk....', '....kRpRpRk.....', '.....kpRpk......', '......kkk.......', '................', '................', '................', '................', '................'],
    choc: ['................', '................', '...........k....', '....kk....kbk...', '...kbBk..kbBk...', '...kbBk...kk....', '....kk..kk......', '.......kbBk.....', '..kk...kbBk..k..', '.kbBk...kk..kbk.', '.kbBk.......kbk.', '..kk.........k..', '................', '................', '................', '................'],
    apple: ['................', '................', '.........kk.....', '........kGk.....', '.....kkkkkkk....', '....kgglllllk...', '...kglwlllllLk..', '...kgllllllLLk..', '...kglllllLLLk..', '....kgllllLLk...', '.....kkkkkkk....', '................', '................', '................', '................', '................'],
    whip: ['................', '................', '.......kk.......', '......kWWk......', '.....kWWWsk.....', '....kWWWWWsk....', '....kWWWWWsk....', '...kWWWWWWWsk...', '..kWWWWWWWWWsk..', '..kkkkkkkkkkkk..', '................', '................', '................', '................', '................', '................'],
    umbrella: ['................', '................', '.......kk.......', '.....kkrrkk.....', '....krrprrpk....', '...krprrprrpk...', '..kkkkkkkkkkkk..', '.......kk.......', '.......kk.......', '.......kk.......', '.......kk.......', '.......kk.......', '................', '................', '................', '................'],
    /* tools & actions */
    ice: ['................', '................', '....kkkkk.......', '...kiiiiIk......', '...kiwiiIk......', '...kiiiIIk.kkkk.', '...kkkkkkkkiiik.', '.....kkkkk.kwiIk', '....kiiiiIkkiIIk', '....kiwiiIk.kkk.', '....kiiiIIk.....', '....kiiIIIk.....', '.....kkkkk......', '................', '................', '................'],
    tin: ['................', '....kkkkkkkk....', '....kmmmmmMk....', '....kmwmmmMk....', '...kmmwmmmMMk...', '...kmmwmmmMMk...', '...kmmwmmmMMk...', '...kmmmmmmMMk...', '..kmmmwmmmmMMk..', '..kmmmwmmmmMMk..', '..kmmmmmmmmMMk..', '..kmmmmmmmmMMk..', '..kkkkkkkkkkkk..', '................', '................', '................'],
    mg: ['................', '...kkkkkkkkkk...', '...kaaaaaaaaAk..', '...kawaaaaaaAk..', '...kawaaaaaaAk..', '....kawaaaaAk...', '....kawaaaaAk...', '....kaaaaaaAk...', '....kaaaaaaAk...', '.....kaaaaAk....', '.....kaaaaAk....', '.....kkkkkkk....', '................', '................', '................', '................'],
    shake: ['..k.........k...', '.k..kkkkkkk..k..', 'k...kmmmmMk...k.', '.k..kmwmmMk..k..', '..kkkmwmmMkkk...', '...kmmmmmmMk....', '...kmmmmmmMk....', '..kmmwmmmmmMk...', '..kmmwmmmmmMk...', '..kmmmmmmmmMk...', '..kkkkkkkkkkk...', '.k..........k...', 'k............k..', '................', '................', '................'],
    stir: ['............kk..', '...........kmk..', '..........kmk...', '.........kmk....', '...kkkkkkmkkk...', '...kaaaakmaAk...', '...kawaakmaAk...', '...kawakmaaAk...', '....kakmaaAk....', '....kakkaaAk....', '....kaaaaaAk....', '.....kaaaAk.....', '.....kkkkkk.....', '..k..........k..', '...k........k...', '................'],
    strain: ['................', '................', '..kkkkkkk.......', '.kmMmMmMmk......', 'kMk.k.k.kMk.....', 'kmk.k.k.kmkkkkk.', 'kMk.k.k.kMmmmmmk', 'kmk.k.k.kmkkkkk.', '.kmMmMmMmk......', '..kkkkkkk.......', '................', '................', '................', '................', '................', '................'],
    muddle: ['................', '..........kk....', '.........kbBk...', '........kbBk....', '.......kbBk.....', '......kbBk......', '.....kbBk.......', '....kkkBk.......', '...kbbbbk.......', '...kbbbBk.......', '....kkkk........', '..k......k......', '.k.kgk.kok.k....', '..kkkkkkkkkk....', '................', '................'],
    blend: ['................', '....kkkkkkk.....', '....kaaaaaAk....', '....kawaaaAk....', '....kawaaaAk....', '....kaaaaaAk....', '....kaapaaAk....', '....kappppAk....', '.....kkkkkk.....', '....kMMMMMMk....', '....kMnnnnMk....', '....kMnrgnMk....', '....kMMMMMMk....', '....kkkkkkkk....', '................', '................'],
    rimsalt: ['................', '................', '..kkkkkkkkkkk...', '..kw.w.w.w.wk...', '..kawwwwwwwAk...', '...kaaaaaaAk....', '....kaaaaAk.....', '.....kaaAk......', '......kAk.......', '......kAk.......', '......kAk.......', '....kkkkkkk.....', '................', '..w.w..w..w.w...', '...w.w...w.w....', '................'],
    rimsugar: ['................', '................', '..kkkkkkkkkkk...', '..kh.h.h.h.hk...', '..kahhhhhhhAk...', '...kaaaaaaAk....', '....kaaaaAk.....', '.....kaaAk......', '......kAk.......', '......kAk.......', '......kAk.......', '....kkkkkkk.....', '................', '..h.h..h..h.h...', '...h.h...h.h....', '................'],
    rimchili: ['................', '................', '..kkkkkkkkkkk...', '..kr.o.r.o.rk...', '..karororoAAk...', '..kaaaaaaaaAk...', '..kaaaaaaaaAk...', '..kaaaaaaaaAk...', '..kaaaaaaaaAk...', '..kaaaaaaaaAk...', '..kkkkkkkkkkk...', '................', '..r.o..r..o.r...', '...o.r...r.o....', '................', '................'],
    chill: ['................', '.......k........', '.....k.k.k......', '......kkk.......', '..k...kik...k...', '...k..kik..k....', '.kkkkkkikkkkkk..', '.kiiiiiiiiiiik..', '.kkkkkkikkkkkk..', '...k..kik..k....', '..k...kik...k...', '......kkk.......', '.....k.k.k......', '.......k........', '................', '................'],
    dump: ['................', '................', '...kkkkkkkk.....', '...kaaaaaaAk....', '....kaaaaAk.....', '.....kaaAk..k...', '......kAk..kk...', '......kAk.kkkkk.', '....kkkkk..kk...', '............k...', '..kkkkkkkkkkk...', '..kSSSSSSSSSk...', '...kSSSSSSSk....', '....kkkkkkk.....', '................', '................'],
    layer: ['................', '..............k.', '.............kmk', '............kmk.', '...........kmk..', '..kkkkkkkkkmkk..', '..kwwwwwwkmwwk..', '..kyyyyyykyyyk..', '..kbbbbbbbbbbk..', '..kBBBBBBBBBBk..', '...kkkkkkkkkk...', '................', '................', '................', '................', '................'],
    coat: ['................', '.........k......', '........kgk.....', '.......kgggk....', '.......kggGk....', '........kkk.....', '..kkkkkkkkkkk...', '..kaggaaaggAk...', '...kgaaaagAk....', '....kgaaaAk.....', '.....kaaAk......', '......kAk.......', '....kkkkkkk.....', '................', '................', '................'],
    drop: ['................', '......kkkk......', '......kyyk......', '......kYYk......', '......kkkk......', '.......kk.......', '.......kk.......', '...kk.kkkk.kk...', '..kaaaaaaaaaak..', '..kahhhhhhhhak..', '..kayyyyyyyyak..', '..kayyyyyyyyak..', '..kayyyyyyyyak..', '..kkkkkkkkkkkk..', '................', '................'],
    flame: ['................', '.......k........', '......kok.......', '.....koyok......', '.....kyyyok.....', '....koyyyok.....', '....koyhyok.....', '.....koyok......', '......kkk.......', '....kkkkkk......', '....kaaaaAk.....', '....kahhhAk.....', '....kayyyAk.....', '....kkkkkk......', '................', '................'],
    jigger: ['................', '....kkkkkkkk....', '....kmmwmmMk....', '.....kmwmMk.....', '......kmMk......', '.......kk.......', '......kmMk......', '.....kmwmMk.....', '....kmmwmmMk....', '....kkkkkkkk....', '................', '................', '................', '................', '................', '................'],
    /* icons */
    bar: ['................', '...kkkkkkkkkk...', '...kaaaaaaaaAk..', '...kawaaaaaaAk..', '....kawaaaaAk...', '.....kaoooAk....', '......koOAk.....', '.......kAk......', '.......kAk......', '.......kAk......', '.....kkkkkkk....', '................', '................', '................', '................', '................'],
    book: ['................', '................', '..kkkkkk.kkkkk..', '.kWWWWWWkWWWWWk.', '.kWssssWkWsssWk.', '.kWWWWWWkWWWWWk.', '.kWssssWkWsssWk.', '.kWWWWWWkWWWWWk.', '.kWssssWkWsssWk.', '.kWWWWWWkWWWWWk.', '.kooooookoooook.', '..kkkkkkkkkkkk..', '................', '................', '................', '................'],
    shelf: ['................', '..k.k...kk..k...', '.kgkrk.kybk.kak.', '.kgkrk.kybk.kak.', '.kgkrk.kybk.kak.', 'kkkkkkkkkkkkkkkk', 'kbbbbbbbbbbbbbbk', 'kkkkkkkkkkkkkkkk', '..kk..k...kk.k..', '.koOkkak.kyYkkrk', '.koOkkak.kyYkkrk', 'kkkkkkkkkkkkkkkk', 'kbbbbbbbbbbbbbbk', 'kkkkkkkkkkkkkkkk', '................', '................'],
    exam: ['................', '.....kkkkkk.....', '..kkkkMMMMkkkk..', '..kWWkkkkkkWWk..', '..kWWWWWWWWWWk..', '..kWgkWsssssWk..', '..kWkgWWWWWWWk..', '..kWWWWWWWWWWk..', '..kWrkWsssssWk..', '..kWkrWWWWWWWk..', '..kWWWWWWWWWWk..', '..kWgkWsssssWk..', '..kWkgWWWWWWWk..', '..kkkkkkkkkkkk..', '................', '................'],
    star: ['................', '.......kk.......', '......kyyk......', '......kyyk......', '.kkkkkyyyykkkkk.', '.kyyyyyyyyyyyYk.', '..kyyyyyyyyyYk..', '...kyyyyyyyYk...', '...kyyyyyyyYk...', '..kyyyYkkYyyYk..', '..kyyYk..kYyYk..', '..kkkk....kkkk..', '................', '................', '................', '................'],
    bulb: ['................', '.....kkkkk......', '....kyyyyyk.....', '...kywyyyyYk....', '...kywyyyyYk....', '...kyyyyyyYk....', '....kyyyyYk.....', '.....kyyYk......', '.....kkkkk......', '.....kMMMk......', '.....kkkkk......', '......kkk.......', '................', '................', '................', '................'],
    skip: ['................', '................', '...kk....kk.....', '...kok...kok....', '...kook..kook...', '...koook.koook..', '...koooookooook.', '...koooook.ooook', '...koooookooook.', '...koook.koook..', '...kook..kook...', '...kok...kok....', '...kk....kk.....', '................', '................', '................'],
    sound: ['................', '................', '.......k........', '......kk...k....', '.kkkkkWk....k...', '.kWWWWWk.k...k..', '.kWWWWWk..k..k..', '.kWWWWWk..k..k..', '.kWWWWWk.k...k..', '.kkkkkWk....k...', '......kk...k....', '.......k........', '................', '................', '................', '................'],
    check: ['................', '................', '.............kk.', '............kgk.', '...........kgk..', '..kk......kgk...', '..kgk....kgk....', '...kgk..kgk.....', '....kgkkgk......', '.....kggk.......', '......kk........', '................', '................', '................', '................', '................'],
    cross: ['................', '................', '...kk......kk...', '...krk....krk...', '....krk..krk....', '.....krkkrk.....', '......krrk......', '......krrk......', '.....krkkrk.....', '....krk..krk....', '...krk....krk...', '...kk......kk...', '................', '................', '................', '................'],
    heart: ['................', '................', '...kkk...kkk....', '..krrrk.krrrk...', '.krwrrrkrrrRRk..', '.krrrrrrrrrRRk..', '.krrrrrrrrRRRk..', '..krrrrrrRRRk...', '...krrrrRRRk....', '....krrRRRk.....', '.....krRRk......', '......kkk.......', '................', '................', '................', '................']
  };
  function get(name) { if (!cache[name]) cache[name] = G[name] ? grid(G[name]) : ''; return cache[name]; }

  /* Bottle generator: shapes are half-width profiles (top→bottom) on a 16×28 canvas. */
  const SHAPES = {
    t: [1, 1, 1, 1, 2, 2, 2, 3, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5],
    s: [1, 1, 1, 1, 2, 3, 4, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6],
    r: [1, 1, 1, 1, 1, 2, 2, 2, 3, 4, 5, 6, 6, 7, 7, 7, 7, 7, 7, 6, 6, 5],
    q: [2, 2, 2, 2, 3, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6],
    c: [2, 3, 4, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6],
    n: [4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 4]
  };
  function shade(hex, f) {
    const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const m = v => Math.max(0, Math.min(255, Math.round(f > 0 ? v + (255 - v) * f : v * (1 + f))));
    return '#' + [m(r), m(g), m(b)].map(v => v.toString(16).padStart(2, '0')).join('');
  }
  function bottle(shape, color) {
    const key = 'b' + shape + color; if (cache[key]) return cache[key];
    const prof = SHAPES[shape] || SHAPES.t, W = 18, H = prof.length + 4;
    const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    const cx = 9, top = 2, dark = shade(color, -0.35), light = shade(color, 0.45);
    const cap = shape === 'c' ? '#f4f0e6' : shape === 'n' ? shade(color, -0.2) : '#2f4a5e';
    prof.forEach((hw, j) => {
      const y = top + j;
      for (let i = cx - hw; i < cx + hw; i++) {
        let col = color;
        if (i === cx - hw + 1) col = light; if (i >= cx + hw - 2) col = dark;
        if (j < 3 && shape !== 'c' && shape !== 'n') col = cap;
        x.fillStyle = col; x.fillRect(i, y, 1, 1);
      }
      x.fillStyle = K; x.fillRect(cx - hw - 1, y, 1, 1); x.fillRect(cx + hw, y, 1, 1);
    });
    x.fillStyle = K; x.fillRect(cx - prof[0], top - 1, prof[0] * 2, 1);
    x.fillRect(cx - prof[prof.length - 1], top + prof.length, prof[prof.length - 1] * 2, 1);
    for (let j = 1; j < prof.length; j++) {
      const a = prof[j - 1], b = prof[j];
      if (b > a) { x.fillRect(cx - b, top + j - 1, b - a, 1); x.fillRect(cx + a, top + j - 1, b - a, 1); }
      if (a > b) { x.fillRect(cx - a, top + j, a - b, 1); x.fillRect(cx + b, top + j, a - b, 1); }
    }
    /* label band */
    const ly = top + Math.round(prof.length * 0.55), hw = prof[Math.min(prof.length - 1, ly - top)];
    if (shape !== 'n') { x.fillStyle = '#fff6e5'; x.fillRect(cx - hw + 1, ly, hw * 2 - 2, 5); x.fillStyle = shade(color, -0.15); x.fillRect(cx - hw + 1, ly + 5, hw * 2 - 2, 1); }
    else { x.fillStyle = '#fff6e5'; x.fillRect(cx - hw + 1, ly - 2, hw * 2 - 2, 4); }
    return cache[key] = c.toDataURL();
  }
  function labelY(shape) { const p = SHAPES[shape] || SHAPES.t; return 2 + Math.round(p.length * 0.55) + (shape === 'n' ? -2 : 0); }
  return { get, bottle, shade, G, labelY };
})();
