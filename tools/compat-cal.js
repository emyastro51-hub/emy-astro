(async () => {
  const base = location.pathname.replace(/[^/]*$/, '');
  const A = await import(base + 'chart/js/astro.js');
  const S = await import(base + 'chart/js/synastry.js?t=' + Date.now());
  await A.loadEngine();
  let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const one = async (known) => {
    const utcMs = Date.UTC(1965 + Math.floor(rnd() * 45), Math.floor(rnd() * 12), 1 + Math.floor(rnd() * 28), Math.floor(rnd() * 24), Math.floor(rnd() * 60));
    return { chart: await A.computeChart({ utcMs, lat: 33.3, lon: 44.4, hsys: 'P', timeKnown: known }), timeKnown: known };
  };
  const raws = { emotion: [], love: [], mind: [], future: [] }; const overall = []; const nItems = [];
  for (let i = 0; i < 600; i++) {
    const known = i % 3 !== 0;
    const r = S.synastry([await one(known), await one(known)]);
    for (const c of S.CATS) raws[c].push(r.cats[c].raw);
    overall.push(r.overall); nItems.push(S.CATS.reduce((n, c) => n + r.cats[c].items.length, 0));
  }
  const stat = (a) => { const s = a.slice().sort((x, y) => x - y); const m = a.reduce((x, y) => x + y, 0) / a.length; return { mean: +m.toFixed(2), p10: +s[Math.floor(a.length * .1)].toFixed(2), p50: +s[Math.floor(a.length * .5)].toFixed(2), p90: +s[Math.floor(a.length * .9)].toFixed(2), min: +s[0].toFixed(2), max: +s[s.length - 1].toFixed(2) }; };
  const out = { overall: stat(overall), items: stat(nItems) };
  for (const c of S.CATS) out[c] = stat(raws[c]);
  const bands = [0, 0, 0, 0, 0]; overall.forEach((o) => bands[S.overallBand(o)]++); out.bands = bands;
  return out;
})()
