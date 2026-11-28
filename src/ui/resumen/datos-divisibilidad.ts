/**
 * Ejemplos y problemas de la presentación de Divisibilidad (Matemáticas, unidad 3).
 * Todos salen del libro (págs. 62-75). Las soluciones no se escriben a mano:
 * se calculan con mates.ts (y las pruebas lo comprueban).
 */
import { gcdAll, lcmAll } from "./mates";

/** mín.c.m.: dos cosas que se repiten, ¿cuándo coinciden? */
export interface EjemploMcm {
  tab: string;
  a: number;
  b: number;
  /** Icono de cada fila del calendario. */
  ia: string;
  ib: string;
  pag: string;
  texto: string;
  /** Etiqueta de cada casilla (día, hora…). */
  etiqueta(v: number): string;
  /** Cómo se dice la solución: «el día 12», «a las 3:00»… */
  final(m: number): string;
}

export const EJEMPLOS_MCM: EjemploMcm[] = [
  {
    tab: "🚕 Taxis", a: 4, b: 6, ia: "🧽", ib: "🛢️", pag: "p. 70",
    texto: "Una empresa de taxis <b>lava</b> los coches cada <b>4 días</b> y <b>revisa el aceite</b> cada <b>6 días</b>. ¿Qué día coinciden?",
    etiqueta: (v) => String(v),
    final: (m) => `el día ${m}`,
  },
  {
    tab: "🚌 Autobuses", a: 20, b: 30, ia: "🔴", ib: "🟢", pag: "p. 72",
    texto: "El autobús <b>rojo</b> pasa cada <b>20 min</b> y el <b>verde</b> cada <b>30 min</b>. Pasan juntos a las <b>2:00</b>. ¿Cuándo vuelven a coincidir?",
    etiqueta: (v) => `${2 + Math.floor(v / 60)}:${String(v % 60).padStart(2, "0")}`,
    final: (m) => `a las ${2 + Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`,
  },
  {
    tab: "🚚 Envíos", a: 6, b: 8, ia: "🍊", ib: "💃", pag: "p. 72",
    texto: "Una fábrica envía a <b>Valencia</b> 🍊 cada <b>6 días</b> y a <b>Sevilla</b> 💃 cada <b>8 días</b>. Hoy han coincidido. ¿Cuándo vuelven a coincidir?",
    etiqueta: (v) => String(v),
    final: (m) => `dentro de ${m} días`,
  },
];

/** máx.c.d.: repartir en trozos iguales lo más grandes posible. */
export interface EjemploMcd {
  tab: string;
  tipo: "patio" | "barras";
  a: number;
  b: number;
  u: string;
  /** Tamaños para probar (uno o más no encajan). */
  tamanos: number[];
  pag: string;
  /** Cómo se llaman los trozos: «garrafas», «trozos»… */
  trozo?: string;
  texto: string;
}

export const EJEMPLOS_MCD: EjemploMcd[] = [
  {
    tab: "🪴 Patio", tipo: "patio", a: 8, b: 12, u: "m", tamanos: [1, 2, 3, 4], pag: "p. 73",
    texto: "Hay que poner macetas 🪴 en el borde de un patio de <b>8 × 12 m</b>, a la misma distancia y también en las esquinas. ¿A qué distancia, para gastar lo menos posible?",
  },
  {
    tab: "🫒 Garrafas", tipo: "barras", a: 80, b: 60, u: "L", tamanos: [10, 20, 30, 40], pag: "p. 75", trozo: "garrafas",
    texto: "Un restaurante tiene un bidón de <b>80 L</b> de aceite de oliva y otro de <b>60 L</b> de girasol. Quiere envasarlos en garrafas iguales, <b>lo más grandes posible</b> y sin mezclar.",
  },
  {
    tab: "🪵 Listones", tipo: "barras", a: 180, b: 240, u: "cm", tamanos: [20, 30, 60, 90], pag: "p. 75", trozo: "trozos",
    texto: "Un carpintero tiene dos listones de <b>180 cm</b> y <b>240 cm</b> y quiere cortarlos en trozos iguales, <b>lo más largos posible</b>, sin desperdiciar madera.",
  },
];

/** Parejas del duelo mín.c.m. 🆚 máx.c.d. (todas del libro). */
export const PAREJAS_DUELO: [number, number][] = [[20, 30], [4, 6], [8, 12], [15, 30], [45, 40], [200, 260]];

export interface Problema {
  emoji: string;
  texto: string;
  tipo: "mcm" | "mcd";
  nums: number[];
  pag: string;
  /** Cómo se dice la solución a partir del resultado. */
  solucion(r: number): string;
}

/** Mini-reto: ¿mín.c.m. o máx.c.d.? (mezclados para no seguir un patrón). */
export const RETO: Problema[] = [
  { emoji: "🚌", tipo: "mcm", nums: [20, 30], pag: "p. 72", texto: "El autobús rojo pasa cada 20 minutos y el verde cada 30. Si pasan juntos a las 2, ¿cuándo vuelven a coincidir?", solucion: (r) => `${r} minutos después: ¡a las 3!` },
  { emoji: "📦", tipo: "mcd", nums: [200, 260], pag: "p. 74", texto: "En un almacén quieren envasar 200 kg de manzanas y 260 kg de naranjas en cajones del mismo peso y con la mayor carga posible.", solucion: (r) => `cajones de ${r} kg` },
  { emoji: "📄", tipo: "mcd", nums: [30, 21], pag: "p. 75", texto: "En una hoja de 30 cm × 21 cm quieres dibujar una cuadrícula con los cuadros lo más grandes posible, sin que quede ningún cuadro cortado.", solucion: (r) => `cuadros de ${r} cm` },
  { emoji: "🏭", tipo: "mcm", nums: [45, 40], pag: "p. 71", texto: "Dos palés, uno de lavavajillas de 45 kg y otro de frigoríficos de 40 kg, tienen que pesar lo mismo y lo menos posible.", solucion: (r) => `${r} kg cada palé` },
  { emoji: "👕", tipo: "mcm", nums: [8, 12, 15], pag: "p. 72", texto: "Una caja de camisetas (8 € cada una), una de pantalones (12 €) y una de sudaderas (15 €) valen lo mismo, lo menos posible. ¿Cuánto vale cada caja?", solucion: (r) => `${r} €: ${r / 8} camisetas, ${r / 12} pantalones y ${r / 15} sudaderas` },
  { emoji: "🫒", tipo: "mcd", nums: [80, 60], pag: "p. 75", texto: "Hay un bidón de 80 L de aceite y otro de 60 L. Se quiere envasar en garrafas iguales, lo más grandes posible y sin mezclar.", solucion: (r) => `garrafas de ${r} L` },
  { emoji: "🚚", tipo: "mcm", nums: [6, 8], pag: "p. 72", texto: "Una fábrica envía a Valencia cada 6 días y a Sevilla cada 8. Hoy han coincidido. ¿Cuándo volverán a coincidir?", solucion: (r) => `dentro de ${r} días` },
  { emoji: "🪵", tipo: "mcd", nums: [180, 240], pag: "p. 75", texto: "Un carpintero tiene listones de 180 cm y 240 cm y los quiere cortar en trozos iguales, lo más largos posible, sin desperdiciar.", solucion: (r) => `trozos de ${r} cm` },
];

export const resultado = (p: Problema) => (p.tipo === "mcm" ? lcmAll(p.nums) : gcdAll(p.nums));
export const nombreOp = (t: "mcm" | "mcd") => (t === "mcm" ? "mín.c.m." : "máx.c.d.");
