// Rulare: node teste/run-tests.js
const C = require("../site/sudoku-core.js");
const { cazuri } = require("./date-test.json");
const toGrid = (s) => s.split("").map(Number);
let ok = 0, fail = 0;
function verifica(nume, cond) {
  if (cond) { ok++; console.log("  OK   " + nume); }
  else { fail++; console.log("  FAIL " + nume); }
}

console.log("Solver pe datele de test:");
for (const c of cazuri) {
  const g = toGrid(c.puzzle);
  const nr = C.count(g.slice(), 2);
  if (c.tip === "rezolvabil_unic") {
    const sol = C.solve(g);
    verifica(c.id + ": soluție găsită și corectă", sol && sol.join("") === c.solutie);
    verifica(c.id + ": soluție unică", nr === 1);
  } else if (c.tip === "fara_solutie") {
    verifica(c.id + ": nicio soluție", nr === 0 && C.solve(g) === null);
  } else if (c.tip === "solutii_multiple") {
    verifica(c.id + ": mai multe soluții", nr === 2);
  }
}

console.log("Generator:");
for (const [nume, cl] of [["ușor", 42], ["mediu", 34], ["greu", 27]]) {
  const { p, sol } = C.generate(cl);
  verifica(nume + ": soluție unică", C.count(p.slice(), 2) === 1);
  verifica(nume + ": respectă cifrele date", p.every((v, i) => v === 0 || v === sol[i]));
  verifica(nume + ": solverul regăsește soluția", C.solve(p).join("") === sol.join(""));
}

console.log(`\nRezultat: ${ok} reușite, ${fail} eșuate`);
process.exit(fail ? 1 : 0);
