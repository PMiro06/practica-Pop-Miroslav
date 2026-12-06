// Nucleul proiectului: solver (backtracking + MRV) și generator cu soluție unică.
// Funcționează și în browser (window.SudokuCore), și în Node (require).
(function (root) {
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Valorile posibile pentru celula i (grila e un vector de 81 de numere, 0 = gol)
  function opts(g, i) {
    const r = (i / 9) | 0, c = i % 9;
    let m = 0;
    for (let k = 0; k < 9; k++) { m |= 1 << g[r * 9 + k]; m |= 1 << g[k * 9 + c]; }
    const br = r - (r % 3), bc = c - (c % 3);
    for (let a = 0; a < 3; a++)
      for (let b = 0; b < 3; b++) m |= 1 << g[(br + a) * 9 + bc + b];
    const o = [];
    for (let v = 1; v <= 9; v++) if (!((m >> v) & 1)) o.push(v);
    return o;
  }

  // Numără soluțiile (maxim lim). Dacă out e dat, primește prima soluție găsită.
  function count(g, lim, rnd, out) {
    let n = 0;
    (function rec() {
      if (n >= lim) return;
      let bi = -1, bo = null;
      for (let i = 0; i < 81; i++) {
        if (!g[i]) {
          const o = opts(g, i);
          if (!bo || o.length < bo.length) { bi = i; bo = o; if (o.length < 2) break; }
        }
      }
      if (bi < 0) { n++; if (out && n === 1) out.push(...g); return; }
      if (rnd) shuffle(bo);
      for (const v of bo) { g[bi] = v; rec(); if (n >= lim) break; }
      g[bi] = 0;
    })();
    return n;
  }

  // Rezolvă o grilă; întoarce soluția sau null dacă nu există
  function solve(grid) {
    const out = [];
    count(grid.slice(), 1, false, out);
    return out.length ? out : null;
  }

  // Generează un puzzle cu soluție unică și aproximativ "clues" cifre date
  function generate(clues) {
    const sol = [];
    count(Array(81).fill(0), 1, true, sol);
    const p = sol.slice();
    let left = 81;
    for (const i of shuffle([...Array(81).keys()])) {
      if (left <= clues) break;
      const b = p[i];
      p[i] = 0;
      if (count(p.slice(), 2) !== 1) p[i] = b; else left--;
    }
    return { p, sol };
  }

  const api = { opts, count, solve, generate };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.SudokuCore = api;
})(typeof window !== "undefined" ? window : globalThis);
