/**
 * Cálculos de la presentación de Divisibilidad. Funciones puras (sin DOM),
 * probadas en tests/unit/resumen.test.ts.
 */

export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
export const lcm = (a: number, b: number): number => (a / gcd(a, b)) * b;
export const gcdAll = (ns: number[]) => ns.reduce(gcd);
export const lcmAll = (ns: number[]) => ns.reduce(lcm);

/** Factores primos en orden: 792 → [2, 2, 2, 3, 3, 11]. */
export function factorize(n: number): number[] {
  const f: number[] = [];
  for (let p = 2; n > 1; p++) {
    while (n % p === 0) {
      f.push(p);
      n /= p;
    }
  }
  return f;
}

const count = (ps: number[], p: number) => ps.filter((x) => x === p).length;
const primesOf = (...lists: number[][]) => [...new Set(lists.flat())].sort((x, y) => x - y);

/** Con potencias y en orden: [2, 2, 3, 5] → "2<sup>2</sup> · 3 · 5". Sin factores (el 1) → "1". */
export function fmtFactors(ps: number[]): string {
  if (!ps.length) return "1";
  return primesOf(ps)
    .map((p) => (count(ps, p) > 1 ? `${p}<sup>${count(ps, p)}</sup>` : String(p)))
    .join(" · ");
}

/** Factores del mín.c.m.: comunes y no comunes, con el mayor exponente. */
export function lcmFactors(a: number, b: number): number[] {
  const fa = factorize(a), fb = factorize(b);
  return primesOf(fa, fb).flatMap((p) => Array(Math.max(count(fa, p), count(fb, p))).fill(p));
}

/** Factores del máx.c.d.: solo los comunes, con el menor exponente. */
export function gcdFactors(a: number, b: number): number[] {
  const fa = factorize(a), fb = factorize(b);
  return primesOf(fa).flatMap((p) => Array(Math.min(count(fa, p), count(fb, p))).fill(p));
}

const digits = (n: number) => String(n).split("").map(Number);

/** Suma de cifras repetida hasta quedar una: 7458 → ["7 + 4 + 5 + 8 = 24", "2 + 4 = 6"], final 6. */
export function digitChain(n: number): { steps: string[]; end: number } {
  if (n < 10) return { steps: [String(n)], end: n };
  const steps: string[] = [];
  let s = n;
  while (s >= 10) {
    const d = digits(s);
    const t = d.reduce((a, c) => a + c, 0);
    steps.push(`${d.join(" + ")} = ${t}`);
    s = t;
  }
  return { steps, end: s };
}

/** Cifras de lugar impar y par contando desde la derecha (criterio del 11). */
function alternating(n: number) {
  const d = digits(n), impar: number[] = [], par: number[] = [];
  d.forEach((c, i) => ((d.length - 1 - i) % 2 === 0 ? impar : par).push(c));
  const si = impar.reduce((a, c) => a + c, 0), sp = par.reduce((a, c) => a + c, 0);
  // Se resta siempre el grupo menor del mayor, para no tener negativos.
  const [x, y, sx, sy] = si >= sp ? [impar, par, si, sp] : [par, impar, sp, si];
  return { texto: `(${x.join(" + ")}) − (${y.join(" + ") || "0"}) = ${sx - sy}`, dif: sx - sy };
}

const lastTwo = (n: number) => (n < 100 ? String(n) : String(n).slice(-2));

export interface Truco {
  /** La tabla: 2, 3, 4… */
  d: number;
  /** true si no está en el libro (se marca con «extra»). */
  extra?: boolean;
  /** La regla, con <b> permitido. */
  regla: string;
  /** Número de ejemplo que se muestra al principio. */
  ejemplo: number;
  /** Aplica el truco tal como lo haría el alumno (sin dividir). */
  aplica(n: number): boolean;
  /** La cuenta que justifica el resultado, p. ej. «7 + 2 = 9». */
  explica(n: number): string;
}

const par = (n: number) => [0, 2, 4, 6, 8].includes(n % 10);
const tabla3 = (n: number) => [3, 6, 9].includes(digitChain(n).end);

/**
 * Trucos para saber si un número está en una tabla. Los del 2, 3, 5, 9, 10 y 11
 * son los criterios del libro (p. 65); los del 4, 6 y 25 son extra.
 */
export const TRUCOS: Truco[] = [
  { d: 2, regla: "Termina en <b>0, 2, 4, 6 u 8</b> (es par).", ejemplo: 516, aplica: par, explica: (n) => `termina en ${n % 10}` },
  {
    d: 3,
    regla: "Suma sus cifras: si da <b>3, 6 o 9</b> (sigue sumando si sale un número grande), está.",
    ejemplo: 72,
    aplica: tabla3,
    explica: (n) => digitChain(n).steps.join(" → "),
  },
  {
    d: 4,
    extra: true,
    regla: "Mira solo las <b>dos últimas cifras</b>: si están en la tabla del 4, está.",
    ejemplo: 316,
    aplica: (n) => (n % 100) % 4 === 0,
    explica: (n) => `${n < 100 ? "" : "…"}${lastTwo(n)} ${(n % 100) % 4 === 0 ? "está" : "no está"} en la tabla del 4`,
  },
  { d: 5, regla: "Termina en <b>0 o 5</b>.", ejemplo: 325, aplica: (n) => [0, 5].includes(n % 10), explica: (n) => `termina en ${n % 10}` },
  {
    d: 6,
    extra: true,
    regla: "Tiene que estar en la tabla del <b>2 y</b> en la del <b>3</b> a la vez.",
    ejemplo: 72,
    aplica: (n) => par(n) && tabla3(n),
    explica: (n) => `del 2: ${par(n) ? "sí" : "no"} · del 3: ${tabla3(n) ? "sí" : "no"}`,
  },
  {
    d: 9,
    regla: "Suma sus cifras: si da <b>9</b> (sigue sumando si sale un número grande), está.",
    ejemplo: 432,
    aplica: (n) => digitChain(n).end === 9,
    explica: (n) => digitChain(n).steps.join(" → "),
  },
  { d: 10, regla: "Termina en <b>0</b>.", ejemplo: 560, aplica: (n) => n % 10 === 0, explica: (n) => `termina en ${n % 10}` },
  {
    d: 11,
    regla: "Suma las cifras saltando una, suma las otras y réstalas: si da <b>0, 11, 22…</b>, está.",
    ejemplo: 418,
    aplica: (n) => alternating(n).dif % 11 === 0,
    explica: (n) => alternating(n).texto,
  },
  {
    d: 25,
    extra: true,
    regla: "Termina en <b>00, 25, 50 o 75</b>.",
    ejemplo: 475,
    aplica: (n) => [0, 25, 50, 75].includes(n % 100) && n >= 25,
    explica: (n) => `termina en ${lastTwo(n)}`,
  },
];
