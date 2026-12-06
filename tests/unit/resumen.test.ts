import { describe, expect, it } from "vitest";
import { loadContent } from "../../src/data/load";
import { EJEMPLOS_MCD, EJEMPLOS_MCM, PAREJAS_DUELO, RETO, resultado } from "../../src/ui/resumen/datos-divisibilidad";
import * as C from "../../src/ui/resumen/datos-civilizaciones";
import * as G from "../../src/ui/resumen/datos-geosfera";
import * as M from "../../src/ui/resumen/datos-materiales";
import * as W from "../../src/ui/resumen/datos-myweek";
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
      ...G.PROCESOS_FICHA.flatMap((p) => [p.nombre, p.cambio, p.porque]),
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

  it("ficha del cole: solo la meteorización ocurre en la superficie; diagénesis y meteorización no salen en el libro", () => {
    expect(G.PROCESOS_FICHA.map((p) => p.nombre.es)).toEqual(["Meteorización", "Diagénesis", "Metamorfismo", "Fusión"]);
    expect(G.PROCESOS_FICHA.filter((p) => p.donde === "superficie").map((p) => p.nombre.es)).toEqual(["Meteorización"]);
    expect(G.PROCESOS_FICHA.filter((p) => !p.libro).map((p) => p.nombre.es)).toEqual(["Meteorización", "Diagénesis"]);
    // el vidrio y el diamante artificial no son minerales: no tienen origen natural
    for (const n of ["Vidrio de una ventana", "Diamante artificial"]) expect(G.CANDIDATOS.find((c) => c.nombre.es === n)?.mineral, n).toBe(false);
  });

  it("la presentación es de una unidad que existe y tiene los temas que usa", () => {
    const u2 = loadContent({ quiet: true }).subjects.find((s) => s.id === "biologia")?.units.find((u) => u.id === "u02-geosfera");
    expect(u2?.temas.map((t) => t.id)).toEqual(["capas", "minerales", "propiedades", "tipos", "utiles", "mineria"]);
  });
});

describe("presentación de Inglés U2 (My week)", () => {
  it("la -s de he/she/it con los verbos del libro", () => {
    const casos: Record<string, string> = {
      "get up": "gets up", have: "has", go: "goes", do: "does", watch: "watches",
      "wash up": "washes up", tidy: "tidies", play: "plays", work: "works", "hang out": "hangs out",
    };
    for (const [v, f] of Object.entries(casos)) expect(W.terceraPersona(v), v).toBe(f);
  });

  it("la máquina de frases: afirmativa y negativa", () => {
    const S = (en: string) => W.SUJETOS.find((s) => s.en === en)!;
    const A = (v: string) => W.ACCIONES.find((a) => a.verbo === v)!;
    expect(W.fraseTexto(W.frase(S("She"), A("get up"), false))).toBe("She gets up at 7 a.m.");
    expect(W.fraseTexto(W.frase(S("She"), A("get up"), true))).toBe("She doesn't get up at 7 a.m.");
    expect(W.fraseTexto(W.frase(S("My sister"), A("tidy"), false))).toBe("My sister tidies the room.");
    expect(W.fraseTexto(W.frase(S("They"), A("have"), true))).toBe("They don't have a shower.");
    expect(W.fraseTexto(W.frase(S("I"), A("watch"), false))).toBe("I watch a film.");
  });

  it("preguntas y respuestas cortas de la tabla de Sofia y Jayden (ej. 4)", () => {
    const fila = (txt: string) => W.TABLA.find((f) => f.he.startsWith(txt))!;
    expect(W.preguntaCorta(fila("get up"), "sofia")).toEqual({ pregunta: "Does Sofia get up at 7 a.m.?", respuesta: "No, she doesn't." });
    expect(W.preguntaCorta(fila("hang out"), "jayden")).toEqual({ pregunta: "Does Jayden hang out the washing?", respuesta: "No, he doesn't." });
    expect(W.preguntaCorta(fila("do his"), "sofia")).toEqual({ pregunta: "Does Sofia do her homework in the kitchen?", respuesta: "Yes, she does." });
    expect(W.preguntaCorta(fila("help"), "ambos")).toEqual({ pregunta: "Do Sofia and Jayden help with cooking?", respuesta: "No, they don't." });
    expect(W.preguntaCorta(fila("make"), "ambos")?.respuesta).toBe("Yes, they do.");
    // Si no coinciden, no hay respuesta corta para los dos
    expect(W.preguntaCorta(fila("hang out"), "ambos")).toBeNull();
  });

  it("el diálogo tiene los 5 huecos del ejercicio 7 y cada hueco está entre sus opciones una sola vez", () => {
    const huecos = W.DIALOGO.filter((l) => l.hueco);
    expect(huecos.map((l) => l.hueco)).toEqual(["How about Monday", "Are you free", "What do you", "What about Saturday", "Let's meet"]);
    for (const l of huecos) expect(l.otras, l.hueco).not.toContain(l.hueco);
  });

  it("and/but, el reto y las tarjetas", () => {
    expect(W.ANDBUT.map((x) => x.ok)).toEqual(["but", "but", "and", "but", "and"]);
    expect(W.RETO).toHaveLength(8);
    expect(W.RUTINAS).toHaveLength(10);
    expect(W.TAREAS).toHaveLength(8);
    for (const c of W.CUANDO) expect(W.PREPOS).toContain(c.ok);
    expect(W.DIAS.map((d) => d.en)).toEqual(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]);
  });

  it("no queda nada de comprensión de textos (Summer Camp, Reece, Sparkle…) en las preguntas", () => {
    const u2 = loadContent({ quiet: true }).subjects.find((s) => s.id === "ingles")!.units[0];
    const quitados = [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 36, 59, 66, 67, 71, 72].map((n) => `ing-u02-${String(n).padStart(3, "0")}`);
    expect(u2.preguntas.filter((q) => quitados.includes(q.id))).toEqual([]);
    expect(u2.preguntas.filter((q) => /Summer Camp|BYMT|Ed Sheeran|perfecto de Reece|Reading strategy/.test(q.pregunta.es))).toEqual([]);
    expect(u2.preguntas).toHaveLength(72);
  });

  it("la presentación es de una unidad que existe y tiene los temas que usa", () => {
    const ing = loadContent({ quiet: true }).subjects.find((s) => s.id === "ingles");
    expect(ing?.solo_castellano).toBe(true);
    const u2 = ing?.units.find((u) => u.id === "u02-my-week");
    expect(u2?.temas.map((t) => t.id)).toEqual(["routines", "time", "afirmativa", "chores", "preguntas", "arrangements"]);
  });
});

describe("presentación de Historia U9 (Las primeras civilizaciones)", () => {
  it("las etapas van seguidas: Mesopotamia 3000-539 aC y Egipto 3100-31 aC (libro, pp. 197 y 203)", () => {
    for (const [etapas, inicio, fin] of [[C.ETAPAS_MESO, 3000, 539], [C.ETAPAS_EGIPTO, 3100, 31]] as const) {
      expect(etapas[0].desde).toBe(inicio);
      expect(etapas.at(-1)!.hasta).toBe(fin);
      for (let k = 1; k < etapas.length; k++) expect(etapas[k].desde).toBe(etapas[k - 1].hasta);
      for (const e of etapas) expect(C.anchoEtapa(e)).toBeGreaterThan(0);
    }
    expect(C.ETAPAS_MESO.map((e) => e.nombre.es)).toEqual(["Período sumerio", "Imperio acadio", "Imperio babilónico", "Imperio asirio", "Imperio neobabilónico"]);
  });

  it("las escrituras van de la más antigua a la más reciente y el alfabeto fenicio tiene 22 consonantes", () => {
    const anyos = C.ESCRITURAS.map((e) => e.anyo);
    expect([...anyos].sort((a, b) => b - a)).toEqual(anyos);
    expect(C.ESCRITURAS.find((e) => e.quien.es === "Fenicios")?.como.es).toContain("22 consonantes");
    expect(C.CIVILIZACIONES.map((c) => c.rio.es)).toEqual(["Tigris y Éufrates", "Nilo", "Indo (y Ganges)", "Huang He y Yangtsé"]);
  });

  it("el templo acaba en el santuario, la pirámide social en los esclavos y el reto está equilibrado", () => {
    expect(C.TEMPLO.map((p) => p.nombre.es)).toEqual(["Avenida de esfinges", "Pilono y obeliscos", "Patio con columnas", "Sala cubierta", "Santuario"]);
    expect(C.PIRAMIDE.map((p) => p.nombre.es).at(-1)).toBe("Esclavos");
    expect(C.RETO_CIV.filter((r) => r.civ === "meso")).toHaveLength(6);
    expect(C.RETO_CIV.filter((r) => r.civ === "egipto")).toHaveLength(6);
    expect(C.AFIRMACIONES.some((a) => a.verdad) && C.AFIRMACIONES.some((a) => !a.verdad)).toBe(true);
    expect(C.MOMIA).toHaveLength(4);
    expect(C.TUMBAS.map((x) => x.nombre.es)).toEqual(["Mastaba", "Pirámide", "Hipogeo"]);
  });

  it("todo está en castellano y en valenciano", () => {
    const textos: { es: string; va: string }[] = [
      ...C.ESCRITURAS.flatMap((e) => [e.quien, e.cuando, e.como]),
      ...C.CIVILIZACIONES.flatMap((c) => [c.nombre, c.rio, c.continente, c.dato]),
      ...[...C.ETAPAS_MESO, ...C.ETAPAS_EGIPTO].flatMap((e) => [e.nombre, e.que]),
      ...C.LEYES.flatMap((l) => [l.delito, l.castigo]),
      ...C.GRUPOS_MESO.flatMap((g) => [g.nombre, g.que]),
      ...[...C.ARTE_MESO, ...C.BABILONIA, ...C.AYUDANTES].flatMap((x) => [x.nombre, x.que]),
      ...C.NILO.map(([, x]) => x),
      ...C.ATRIBUTOS.flatMap((a) => [a.nombre, a.significa]),
      ...C.AFIRMACIONES.flatMap((a) => [a.frase, a.porque]),
      ...C.PIRAMIDE.map((p) => p.nombre),
      ...C.DIOSES.flatMap((d) => [d.aspecto, d.que]),
      ...C.MOMIA.map(([, x]) => x),
      ...C.TUMBAS.flatMap((x) => [x.nombre, x.quien, x.como]),
      ...C.TEMPLO.flatMap((p) => [p.nombre, p.que]),
      ...C.RETO_CIV.flatMap((r) => [r.cosa, r.pista]),
    ];
    for (const x of textos) expect(x.es && x.va, JSON.stringify(x)).toBeTruthy();
  });

  it("la presentación es de una unidad que existe y tiene los temas que usa", () => {
    const u9 = loadContent({ quiet: true }).subjects.find((s) => s.id === "historia")?.units.find((u) => u.id === "u09-primeras-civilizaciones");
    expect(u9?.temas.map((t) => t.id)).toEqual(["escritura", "mesopotamia", "vida", "nilo", "sociedad", "dioses"]);
  });
});

describe("presentación de Tecnología U4 (Los materiales tecnológicos)", () => {
  it("la cadena del libro (tronco → madera → mesita) y los 5 grupos de materiales (pp. 116-117)", () => {
    expect(M.CADENA.map(([, x]) => x).join(" ")).toMatch(/tronco[\s\S]*madera[\s\S]*mesita de noche/);
    expect(M.GRUPOS.map((g) => g.nombre)).toEqual(["Maderas", "Metales", "Plásticos", "Textiles", "Construcción"]);
  });

  it("propiedades: 4 parejas mecánicas y conductores/aislantes del libro (p. 119)", () => {
    expect(M.PAREJAS.map((p) => [p.a.nombre, p.b.nombre])).toEqual([["Duro", "Blando"], ["Tenaz", "Frágil"], ["Elástico", "Plástico"], ["Maleable", "Dúctil"]]);
    expect(M.FISICAS.map((f) => [f.conductor, f.aislante])).toEqual([["el cobre", "los plásticos"], ["los metales (se calientan fácilmente)", "la madera"], ["el cristal", "el corcho"]]);
  });

  it("la madera: 7 pasos, de la tala a los acabados; blandas de hoja perenne y duras de hoja caduca (p. 120)", () => {
    expect(M.PASOS_MADERA).toHaveLength(7);
    expect(M.PASOS_MADERA[0][1]).toBe("Tala");
    expect(M.PASOS_MADERA[4][1]).toBe("Secado");
    expect(M.TIPOS_MADERA.map((m) => m.hoja)).toEqual(["hoja perenne", "hoja caduca"]);
  });

  it("derivados de la madera y verdadero o falso con las dos respuestas (p. 121)", () => {
    expect(M.DERIVADOS.map((d) => d.nombre)).toEqual(["Contrachapado", "Aglomerado", "Papel", "Cartón", "Corcho"]);
    expect(M.AFIRMACIONES.some((a) => a.verdad) && M.AFIRMACIONES.some((a) => !a.verdad)).toBe(true);
  });

  it("los no férricos por su color (actividad 17): cobre rojizo, aluminio blanco, cinc blanco azulado, estaño plateado", () => {
    const color = Object.fromEntries(M.NO_FERRICOS.map((m) => [m.nombre, m.color]));
    expect(color).toEqual({ Cobre: "rojizo", Estaño: "plateado", Aluminio: "blanco", Cinc: "blanco azulado" });
  });

  it("férricos según el carbono: hierro < 0,1 %, acero 0,1-2 %, fundición 2-6,67 % (p. 123)", () => {
    expect(M.ferricoDe(0)?.nombre).toBe("Hierro");
    expect(M.ferricoDe(0.05)?.nombre).toBe("Hierro");
    expect(M.ferricoDe(0.1)?.nombre).toBe("Acero");
    expect(M.ferricoDe(1.95)?.nombre).toBe("Acero");
    expect(M.ferricoDe(2)?.nombre).toBe("Acero");
    expect(M.ferricoDe(2.05)?.nombre).toBe("Fundición");
    expect(M.ferricoDe(6.65)?.nombre).toBe("Fundición");
    expect(M.ferricoDe(7)).toBeUndefined();
    for (let k = 1; k < M.FERRICOS.length; k++) expect(M.FERRICOS[k].desde).toBe(M.FERRICOS[k - 1].hasta);
  });

  it("el mini-reto tiene 6 naturales y 6 transformados, sin repetir", () => {
    expect(M.RETO.filter((r) => r.natural)).toHaveLength(6);
    expect(M.RETO.filter((r) => !r.natural)).toHaveLength(6);
    expect(new Set(M.RETO.map((r) => r.cosa)).size).toBe(M.RETO.length);
  });

  it("la presentación es de una unidad que existe y tiene los temas que usa", () => {
    const u4 = loadContent({ quiet: true }).subjects.find((s) => s.id === "tecnologia")?.units.find((u) => u.id === "u04-materiales");
    expect(u4?.temas.map((t) => t.id)).toEqual(["materiales", "propiedades", "madera", "derivados", "nofericos", "fericos"]);
  });
});
