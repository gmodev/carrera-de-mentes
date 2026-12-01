import { describe, expect, it } from "vitest";
import { loadContent } from "../../src/data/load";
import { EJEMPLOS_MCD, EJEMPLOS_MCM, PAREJAS_DUELO, RETO, resultado } from "../../src/ui/resumen/datos-divisibilidad";
import * as G from "../../src/ui/resumen/datos-geosfera";
import { digitChain, factorize, fmtFactors, gcd, gcdFactors, lcm, lcmFactors, TRUCOS } from "../../src/ui/resumen/mates";

const prod = (ps: number[]) => ps.reduce((a, b) => a * b, 1);

describe("cálculos de la presentación", () => {
  it("mcd y mcm con los ejemplos del libro", () => {
    expect(lcm(4, 6)).toBe(12); // taxis, p. 70
    expect(lcm(20, 30)).toBe(60); // p. 71
    expect(lcm(45, 40)).toBe(360); // palés, p. 71
    expect(gcd(8, 12)).toBe(4); // macetas, p. 73
    expect(gcd(40, 60)).toBe(20); // p. 74
    expect(gcd(200, 260)).toBe(20); // cajones, p. 74
  });

  it("factoriza y escribe con potencias (792 = 2³ · 3² · 11, p. 68)", () => {
    expect(factorize(792)).toEqual([2, 2, 2, 3, 3, 11]);
    expect(fmtFactors(factorize(792))).toBe("2<sup>3</sup> · 3<sup>2</sup> · 11");
    expect(fmtFactors([])).toBe("1");
    for (let n = 2; n <= 2000; n++) expect(prod(factorize(n))).toBe(n);
  });

  it("los factores del mín.c.m. y del máx.c.d. dan el resultado correcto", () => {
    expect(fmtFactors(lcmFactors(20, 30))).toBe("2<sup>2</sup> · 3 · 5");
    expect(fmtFactors(gcdFactors(40, 60))).toBe("2<sup>2</sup> · 5");
    for (let a = 1; a <= 120; a++)
      for (let b = 1; b <= 120; b += 7) {
        expect(prod(lcmFactors(a, b))).toBe(lcm(a, b));
        expect(prod(gcdFactors(a, b))).toBe(gcd(a, b));
      }
  });

  it("la suma de cifras repetida (72 → 9; 7458 → 24 → 6)", () => {
    expect(digitChain(72)).toEqual({ steps: ["7 + 2 = 9"], end: 9 });
    expect(digitChain(7458)).toEqual({ steps: ["7 + 4 + 5 + 8 = 24", "2 + 4 = 6"], end: 6 });
    expect(digitChain(6)).toEqual({ steps: ["6"], end: 6 });
  });
});

describe("trucos de las tablas", () => {
  it("hay trucos del 2, 3, 5, 9, 10 y 11 (libro) y del 4, 6 y 25 (extra)", () => {
    expect(TRUCOS.filter((t) => !t.extra).map((t) => t.d)).toEqual([2, 3, 5, 9, 10, 11]);
    expect(TRUCOS.filter((t) => t.extra).map((t) => t.d)).toEqual([4, 6, 25]);
  });

  it.each(TRUCOS.map((t) => [t.d, t] as const))("el truco del %i acierta siempre (del 1 al 20 000)", (_, t) => {
    for (let n = 1; n <= 20_000; n++) expect(t.aplica(n), `${n}`).toBe(n % t.d === 0);
  });

  it("explican la cuenta como en clase", () => {
    const t = (d: number) => TRUCOS.find((x) => x.d === d)!;
    expect(t(3).explica(72)).toBe("7 + 2 = 9");
    expect(t(11).explica(418)).toBe("(4 + 8) − (1) = 11");
    expect(t(11).explica(7458)).toBe("(4 + 8) − (7 + 5) = 0");
    expect(t(4).explica(316)).toBe("…16 está en la tabla del 4");
    // los ejemplos de cada tarjeta sí están en su tabla
    for (const x of TRUCOS) expect(x.ejemplo % x.d, `${x.d}`).toBe(0);
  });
});

describe("ejemplos y mini-reto", () => {
  it("los ejemplos del mín.c.m. y del máx.c.d. tienen una solución que se ve", () => {
    for (const e of EJEMPLOS_MCM) expect(lcm(e.a, e.b), e.tab).toBeGreaterThan(Math.max(e.a, e.b) - 1);
    for (const e of EJEMPLOS_MCD) {
      // el máx.c.d. está entre los tamaños, y hay al menos uno que no encaja
      expect(e.tamanos, e.tab).toContain(gcd(e.a, e.b));
      expect(e.tamanos.some((d) => e.a % d || e.b % d), e.tab).toBe(true);
    }
    expect(EJEMPLOS_MCM[1].final(lcm(20, 30))).toBe("a las 3:00");
  });

  it("las soluciones del reto (las del libro y las calculadas)", () => {
    expect(RETO).toHaveLength(8);
    expect(RETO.filter((p) => p.tipo === "mcm")).toHaveLength(4);
    const sol = Object.fromEntries(RETO.map((p) => [p.emoji, resultado(p)]));
    expect(sol).toEqual({ "🚌": 60, "📦": 20, "📄": 3, "🏭": 360, "👕": 120, "🫒": 20, "🚚": 24, "🪵": 60 });
    const camisetas = RETO.find((p) => p.emoji === "👕")!;
    expect(camisetas.solucion(120)).toBe("120 €: 15 camisetas, 10 pantalones y 8 sudaderas");
  });

  it("las parejas del duelo incluyen una en la que un número es múltiplo del otro", () => {
    expect(PAREJAS_DUELO.some(([a, b]) => Math.max(a, b) % Math.min(a, b) === 0)).toBe(true);
  });

  it("la presentación es de una unidad que existe y tiene los temas que usa", () => {
    const u3 = loadContent({ quiet: true }).subjects.find((s) => s.id === "matematicas")?.units.find((u) => u.id === "u03-divisibilidad");
    expect(u3?.temas.map((t) => t.id)).toEqual(["relacion", "multiplos", "criterios", "primos", "mcm", "mcd"]);
  });
});

describe("presentación de Biología U2 (La geosfera)", () => {
  it("las capas van seguidas y llegan al centro (6371 km)", () => {
    expect(G.CAPAS.map((c) => c.hasta)).toEqual([50, 2900, 5150, 6371]);
    for (let k = 1; k < G.CAPAS.length; k++) expect(G.CAPAS[k].desde).toBe(G.CAPAS[k - 1].hasta);
    // en el dibujo, cuanto más hondo, más cerca del centro
    for (let km = 0; km < 6371; km += 50) expect(G.radioA(km + 50)).toBeLessThan(G.radioA(km));
    expect(G.radioA(6371)).toBe(0);
  });

  it("Mohs: raya el más duro (la uña raya el talco y el yeso, no la calcita)", () => {
    expect(G.MOHS).toHaveLength(10);
    const una = G.HERRAMIENTAS.find((h) => h.nombre.es === "Uña")!;
    expect([1, 2, 3].map((d) => G.rayar(una.dureza, d))).toEqual(["raya", "raya", "no"]);
    expect(G.rayar(5, 5)).toBe("igual");
    expect(G.HERRAMIENTAS.map((h) => h.dureza)).toEqual([2.5, 3.5, 4, 5, 6, 7, 8]);
  });

  it("densidad del ejercicio 39: la muestra A es la pirita y la B se parece a la goethita", () => {
    const [A, B] = G.MUESTRAS.map((m) => G.densidad(m.masa, m.volumen));
    expect(A).toBe(5);
    expect(G.masParecidos(A).map((f) => f.nombre.es)).toEqual(["Pirita"]);
    expect(G.masParecidos(B).map((f) => f.nombre.es)).toEqual(["Goethita"]);
    expect(G.masParecidos(2.7).map((f) => f.nombre.es)).toEqual(["Mica", "Calcita", "Cuarzo"]);
  });

  it("todo está en castellano y en valenciano", () => {
    const textos: { es: string; va: string }[] = [
      ...G.CAPAS.flatMap((c) => [c.nombre, c.estado, c.composicion]),
      ...G.CANDIDATOS.flatMap((c) => [c.nombre, c.porque]),
      ...G.OBJETOS.flatMap((o) => [o.nombre, o.sale]),
      ...G.MOHS,
      ...G.HERRAMIENTAS.map((h) => h.nombre),
      ...G.FICHAS.map((f) => f.nombre),
      ...Object.values(G.TIPOS).map((x) => x.nombre),
      ...G.PROCESOS.flatMap((p) => [p.boton, p.resultado, ...p.pasos.map(([, x]) => x)]),
      ...G.USOS.flatMap((u) => [u.que, u.roca]),
      ...G.CARBONES.flatMap((c) => [c.nombre, c.nota]),
      ...G.EXPLOTACIONES.flatMap((e) => [e.nombre, e.que, e.ejemplo]),
      ...G.MEDIDAS.flatMap((m) => [m.cuando, m.nombre, m.que]),
      ...G.RETO_ROCAS.flatMap((r) => [r.nombre, r.pista]),
    ];
    for (const x of textos) expect(x.es && x.va, JSON.stringify(x)).toBeTruthy();
  });

  it("el mini-reto tiene 3 rocas de cada tipo y hay un proceso para cada tipo", () => {
    for (const k of Object.keys(G.TIPOS)) {
      expect(G.RETO_ROCAS.filter((r) => r.tipo === k), k).toHaveLength(3);
      expect(G.PROCESOS.some((p) => p.tipo === k), k).toBe(true);
    }
    expect(G.CANDIDATOS.some((c) => c.mineral) && G.CANDIDATOS.some((c) => !c.mineral)).toBe(true);
  });

  it("la presentación es de una unidad que existe y tiene los temas que usa", () => {
    const u2 = loadContent({ quiet: true }).subjects.find((s) => s.id === "biologia")?.units.find((u) => u.id === "u02-geosfera");
    expect(u2?.temas.map((t) => t.id)).toEqual(["capas", "minerales", "propiedades", "tipos", "utiles", "mineria"]);
  });
});
