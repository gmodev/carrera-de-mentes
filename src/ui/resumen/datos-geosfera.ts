/**
 * Datos de la presentación de Biología, unidad 2 (La geosfera). Todo sale del
 * libro (págs. 36-52), salvo lo que se indica de la ficha de repaso del cole.
 * Los textos van en castellano y valenciano.
 */
import type { Texto } from "../../data/schema";

type T = { es: string; va: string };

/* ---------- 1. Capas (p. 37) ---------- */
export interface Capa {
  id: string;
  nombre: T;
  /** Profundidad a la que empieza y acaba (km). */
  desde: number;
  hasta: number;
  estado: T;
  composicion: T;
  temperatura?: string;
  color: string;
}

export const CAPAS: Capa[] = [
  {
    id: "corteza",
    nombre: { es: "Corteza", va: "Escorça" },
    desde: 0,
    hasta: 50,
    estado: { es: "Sólida. Continental: 50 km de grosor; oceánica: 12 km (más densa).", va: "Sòlida. Continental: 50 km de gruix; oceànica: 12 km (més densa)." },
    composicion: { es: "Rocas: <b>granito</b> (claras) en los continentes y <b>basalto</b> (oscuras) en los océanos.", va: "Roques: <b>granit</b> (clares) als continents i <b>basalt</b> (fosques) als oceans." },
    color: "#8a5a3c",
  },
  {
    id: "manto",
    nombre: { es: "Manto", va: "Mantell" },
    desde: 50,
    hasta: 2900,
    estado: { es: "Sólido, pero <b>plástico</b>. Es la capa <b>más voluminosa</b>.", va: "Sòlid, però <b>plàstic</b>. És la capa <b>més voluminosa</b>." },
    composicion: { es: "Sobre todo <b>peridotitas</b>.", va: "Principalment <b>peridotites</b>." },
    temperatura: "1000-3000 °C",
    color: "#E07A3F",
  },
  {
    id: "externo",
    nombre: { es: "Núcleo externo", va: "Nucli extern" },
    desde: 2900,
    hasta: 5150,
    estado: { es: "<b>LÍQUIDO</b>: ¡la única capa líquida!", va: "<b>LÍQUID</b>: l'única capa líquida!" },
    composicion: { es: "Sobre todo <b>hierro</b>, con un poco de níquel y azufre.", va: "Sobretot <b>ferro</b>, amb una mica de níquel i sofre." },
    temperatura: "3000-5000 °C",
    color: "#F7B733",
  },
  {
    id: "interno",
    nombre: { es: "Núcleo interno", va: "Nucli intern" },
    desde: 5150,
    hasta: 6371,
    estado: { es: "Sólido. Llega hasta el centro de la Tierra.", va: "Sòlid. Arriba fins al centre de la Terra." },
    composicion: { es: "Sobre todo <b>hierro</b>, con un poco de níquel y azufre.", va: "Sobretot <b>ferro</b>, amb una mica de níquel i sofre." },
    temperatura: "5000-6000 °C",
    color: "#FFE27A",
  },
];

/** Radio del dibujo del corte de la Tierra. */
export const R = 150;
/** Radio (en el dibujo) a una profundidad dada. La corteza se dibuja más gruesa para que se vea. */
export const radioA = (km: number) => (km <= 50 ? R - (7 * km) / 50 : ((R - 7) * (6371 - km)) / (6371 - 50));

/* ---------- 2. Minerales (p. 38) ---------- */
export interface Candidato {
  emoji: string;
  nombre: T;
  mineral: boolean;
  porque: T;
}

export const CANDIDATOS: Candidato[] = [
  { emoji: "🔷", nombre: { es: "Cuarzo", va: "Quars" }, mineral: true, porque: { es: "Sólido, puro y natural: oxígeno + silicio.", va: "Sòlid, pur i natural: oxigen + silici." } },
  { emoji: "💧", nombre: { es: "Agua mineral", va: "Aigua mineral" }, mineral: false, porque: { es: "Es líquida, y los minerales son sólidos.", va: "És líquida, i els minerals són sòlids." } },
  { emoji: "💎", nombre: { es: "Diamante", va: "Diamant" }, mineral: true, porque: { es: "Mineral de un solo elemento.", va: "Mineral d'un sol element." } },
  { emoji: "🪨", nombre: { es: "Granito", va: "Granit" }, mineral: false, porque: { es: "Es una roca: una mezcla de minerales (cuarzo, feldespato y mica).", va: "És una roca: una mescla de minerals (quars, feldspat i mica)." } },
  { emoji: "🥇", nombre: { es: "Oro nativo", va: "Or natiu" }, mineral: true, porque: { es: "Mineral de un solo elemento.", va: "Mineral d'un sol element." } },
  { emoji: "🧂", nombre: { es: "Halita", va: "Halita" }, mineral: true, porque: { es: "Es un mineral con brillo vítreo.", va: "És un mineral amb lluïssor vítria." } },
  // De la ficha de repaso del cole (ej. 2.3); se comprueba con el libro (origen natural, p. 38)
  { emoji: "🪟", nombre: { es: "Vidrio de una ventana", va: "Vidre d'una finestra" }, mineral: false, porque: { es: "Lo fabrica el ser humano: no tiene origen natural.", va: "El fabrica l'ésser humà: no té origen natural." } },
  { emoji: "🏭", nombre: { es: "Diamante artificial", va: "Diamant artificial" }, mineral: false, porque: { es: "Lo ha fabricado el ser humano: no tiene origen natural.", va: "L'ha fabricat l'ésser humà: no té origen natural." } },
];

export interface Objeto {
  emoji: string;
  nombre: T;
  sale: T;
}

export const OBJETOS: Objeto[] = [
  { emoji: "🔌", nombre: { es: "Cables", va: "Cables" }, sale: { es: "<b>Cobre</b>, que se extrae de la <b>cuprita</b>.", va: "<b>Coure</b>, que s'extrau de la <b>cuprita</b>." } },
  { emoji: "📱", nombre: { es: "Móvil", va: "Mòbil" }, sale: { es: "<b>Niobio y tántalo</b>, que se extraen del <b>coltán</b>.", va: "<b>Niobi i tàntal</b>, que s'extrauen del <b>coltan</b>." } },
  { emoji: "🍳", nombre: { es: "Cocina", va: "Cuina" }, sale: { es: "<b>Hierro</b> (de la <b>hematites</b>) y <b>aluminio</b> (de la <b>bauxita</b>).", va: "<b>Ferro</b> (de l'<b>hematites</b>) i <b>alumini</b> (de la <b>bauxita</b>)." } },
  { emoji: "💍", nombre: { es: "Anillo", va: "Anell" }, sale: { es: "Joyería: <b>zafiro, diamante, oro</b>…", va: "Joieria: <b>safir, diamant, or</b>…" } },
  { emoji: "🏗️", nombre: { es: "Obra", va: "Obra" }, sale: { es: "<b>Yeso</b> y vigas de <b>hierro</b>.", va: "<b>Guix o algeps</b> i bigues de <b>ferro</b>." } },
  { emoji: "🎨", nombre: { es: "Pintura", va: "Pintura" }, sale: { es: "Muchos minerales: también en la <b>cerámica</b> y el <b>vidrio</b>.", va: "Molts minerals: també en la <b>ceràmica</b> i el <b>vidre</b>." } },
];

/* ---------- 3. Propiedades: Mohs y densidad (págs. 39-41, 51) ---------- */
export const MOHS: T[] = [
  { es: "Talco", va: "Talc" },
  { es: "Yeso", va: "Algeps" },
  { es: "Calcita", va: "Calcita" },
  { es: "Fluorita", va: "Fluorita" },
  { es: "Apatito", va: "Apatita" },
  { es: "Ortosa", va: "Ortosa" },
  { es: "Cuarzo", va: "Quars" },
  { es: "Topacio", va: "Topazi" },
  { es: "Corindón", va: "Corindó" },
  { es: "Diamante", va: "Diamant" },
];
/** Dureza de un mineral de la escala (su posición, de 1 a 10). */
export const durezaMohs = (k: number) => k + 1;

export interface Herramienta {
  emoji: string;
  nombre: T;
  dureza: number;
}

export const HERRAMIENTAS: Herramienta[] = [
  { emoji: "💅", nombre: { es: "Uña", va: "Ungla" }, dureza: 2.5 },
  { emoji: "🪙", nombre: { es: "Moneda", va: "Moneda" }, dureza: 3.5 },
  { emoji: "📌", nombre: { es: "Clavo", va: "Clau" }, dureza: 4 },
  { emoji: "🪟", nombre: { es: "Vidrio", va: "Vidre" }, dureza: 5 },
  { emoji: "🔪", nombre: { es: "Navaja", va: "Navalla" }, dureza: 6 },
  { emoji: "🪚", nombre: { es: "Lima de acero", va: "Llima d'acer" }, dureza: 7 },
  { emoji: "📄", nombre: { es: "Papel de lija", va: "Paper de vidre" }, dureza: 8 },
];

/** ¿Qué pasa al frotar algo de dureza `a` contra algo de dureza `b`? Raya el que es más duro. */
export function rayar(a: number, b: number): "raya" | "no" | "igual" {
  return a > b ? "raya" : a < b ? "no" : "igual";
}

export const densidad = (masa: number, volumen: number) => masa / volumen;

/** Fichas de la p. 41: densidad en g/cm³ (mín y máx). */
export const FICHAS: { nombre: T; min: number; max: number }[] = [
  { nombre: { es: "Grafito", va: "Grafit" }, min: 2.2, max: 2.2 },
  { nombre: { es: "Galena", va: "Galena" }, min: 7.5, max: 7.5 },
  { nombre: { es: "Pirita", va: "Pirita" }, min: 5, max: 5 },
  { nombre: { es: "Goethita", va: "Goethita" }, min: 4.4, max: 4.4 },
  { nombre: { es: "Talco", va: "Talc" }, min: 2.8, max: 2.8 },
  { nombre: { es: "Yeso", va: "Algeps" }, min: 2.3, max: 2.3 },
  { nombre: { es: "Mica", va: "Mica" }, min: 2.7, max: 3 },
  { nombre: { es: "Calcita", va: "Calcita" }, min: 2.7, max: 2.7 },
  { nombre: { es: "Cuarzo", va: "Quars" }, min: 2.7, max: 2.7 },
];

/** Las fichas cuya densidad está más cerca de `d` (puede haber empate, p. ej. 2,7). */
export function masParecidos(d: number) {
  const dist = (f: (typeof FICHAS)[number]) => (d < f.min ? f.min - d : d > f.max ? d - f.max : 0);
  const best = Math.min(...FICHAS.map(dist));
  return FICHAS.filter((f) => Math.abs(dist(f) - best) < 1e-9);
}

/** Muestras del ejercicio 39 (p. 51). */
export const MUESTRAS = [
  { id: "A", masa: 100, volumen: 20 },
  { id: "B", masa: 94, volumen: 21.5 },
];

/* ---------- 4. Tipos de rocas (p. 42) ---------- */
export type TipoRoca = "magmatica" | "sedimentaria" | "metamorfica";

export const TIPOS: Record<TipoRoca, { emoji: string; nombre: T; color: string }> = {
  magmatica: { emoji: "🌋", nombre: { es: "Magmática", va: "Magmàtica" }, color: "#FF7A59" },
  sedimentaria: { emoji: "🏖️", nombre: { es: "Sedimentaria", va: "Sedimentària" }, color: "#5BA4FF" },
  metamorfica: { emoji: "🔥", nombre: { es: "Metamórfica", va: "Metamòrfica" }, color: "#B79CFF" },
};

export interface Proceso {
  id: string;
  tipo: TipoRoca;
  boton: T;
  pasos: [string, T][];
  resultado: T;
}

export const PROCESOS: Proceso[] = [
  {
    id: "plutonica",
    tipo: "magmatica",
    boton: { es: "🐢 Magma que se enfría dentro", va: "🐢 Magma que es refreda a dins" },
    pasos: [
      ["🔥", { es: "<b>Magma</b>: roca fundida que viene del <b>manto</b>", va: "<b>Magma</b>: roca fosa que prové del <b>mantell</b>" }],
      ["🐢", { es: "Se solidifica <b>lentamente</b> en el <b>interior</b> de la corteza", va: "Se solidifica <b>lentament</b> a l'<b>interior</b> de l'escorça" }],
    ],
    resultado: { es: "Roca magmática <b>plutónica</b>: el <b>granito</b> (se ven el cuarzo, el feldespato y la mica)", va: "Roca magmàtica <b>plutònica</b>: el <b>granit</b> (es veuen el quars, el feldspat i la mica)" },
  },
  {
    id: "volcanica",
    tipo: "magmatica",
    boton: { es: "🌋 Lava que sale de un volcán", va: "🌋 Lava que ix d'un volcà" },
    pasos: [
      ["🔥", { es: "<b>Magma</b> que viene del <b>manto</b>", va: "<b>Magma</b> que prové del <b>mantell</b>" }],
      ["🌋", { es: "Un volcán lo expulsa: ahora se llama <b>lava</b>", va: "Un volcà l'expulsa: ara s'anomena <b>lava</b>" }],
      ["⚡", { es: "Se solidifica <b>rápido</b>: sin cristales o con cristales muy pequeños", va: "Se solidifica <b>ràpidament</b>: sense cristalls o amb cristalls menuts" }],
    ],
    resultado: { es: "Roca magmática <b>volcánica</b>: <b>basalto</b>, <b>piedra pómez</b>, <b>obsidiana</b>", va: "Roca magmàtica <b>volcànica</b>: <b>basalt</b>, <b>pedra tosca</b>, <b>obsidiana</b>" },
  },
  {
    id: "sedimentaria",
    tipo: "sedimentaria",
    boton: { es: "🌧️ Rocas desgastadas", va: "🌧️ Roques desgastades" },
    pasos: [
      ["🌧️", { es: "El agua, el viento y el hielo <b>desgastan</b> las rocas", va: "L'aigua, el vent i el gel <b>desgasten</b> les roques" }],
      ["🏖️", { es: "Los restos (arena, arcilla…) se acumulan en mares y lagos: <b>sedimentos</b>", va: "Les restes (arena, argila…) s'acumulen en mars i llacs: <b>sediments</b>" }],
      ["🗜️", { es: "<b>Compactación y cementación</b>: se convierten en roca", va: "<b>Compactació i cimentació</b>: es transformen en roca" }],
    ],
    resultado: { es: "Roca <b>sedimentaria</b>: caliza, conglomerado, gres, arcilla… ¡Pueden tener <b>fósiles</b>! 🐚", va: "Roca <b>sedimentària</b>: calcària, conglomerat, gres, argila… Poden incloure <b>fòssils</b>! 🐚" },
  },
  {
    id: "metamorfica",
    tipo: "metamorfica",
    boton: { es: "🔥 Una roca que se transforma", va: "🔥 Una roca que es transforma" },
    pasos: [
      ["🪨", { es: "Una roca que <b>ya existía</b>", va: "Una roca que <b>ja existia</b>" }],
      ["🔥", { es: "<b>Altas temperaturas</b>, <b>presiones elevadas</b> o <b>fluidos calientes</b> la transforman", va: "<b>Altes temperatures</b>, <b>pressions elevades</b> o <b>fluids calents</b> la transformen" }],
    ],
    resultado: { es: "Roca <b>metamórfica</b>: arcilla → <b>pizarra</b>, caliza → <b>mármol</b>, gres → <b>cuarcita</b>", va: "Roca <b>metamòrfica</b>: argila → <b>pissarra</b>, calcària → <b>marbre</b>, gres → <b>quarsita</b>" },
  },
];

/* ---------- 4b. Ficha de repaso del cole: ¿dónde ocurre cada proceso? (ej. 6.1 y 6.2) ----------
 * `libro: false` = el nombre del proceso NO sale en el libro (en la presentación lleva ⚠️). */
export type Donde = "superficie" | "interior";

export interface ProcesoFicha {
  emoji: string;
  nombre: T;
  cambio: T;
  donde: Donde;
  porque: T;
  libro: boolean;
}

export const PROCESOS_FICHA: ProcesoFicha[] = [
  { emoji: "🌧️", nombre: { es: "Meteorización", va: "Meteorització" }, cambio: { es: "roca → sedimento", va: "roca → sediment" }, donde: "superficie", porque: { es: "El agua, el viento y el hielo desgastan las rocas.", va: "L'aigua, el vent i el gel desgasten les roques." }, libro: false },
  { emoji: "🗜️", nombre: { es: "Diagénesis", va: "Diagènesi" }, cambio: { es: "sedimento → roca sedimentaria", va: "sediment → roca sedimentària" }, donde: "interior", porque: { es: "Los sedimentos se compactan y se cementan a gran profundidad.", va: "Els sediments es compacten i es cimenten a grans profunditats." }, libro: false },
  { emoji: "🔥", nombre: { es: "Metamorfismo", va: "Metamorfisme" }, cambio: { es: "roca → roca metamórfica", va: "roca → roca metamòrfica" }, donde: "interior", porque: { es: "Altas temperaturas y presiones elevadas transforman la roca.", va: "Altes temperatures i pressions elevades transformen la roca." }, libro: true },
  { emoji: "🌋", nombre: { es: "Fusión", va: "Fusió" }, cambio: { es: "roca → roca fundida (magma)", va: "roca → roca fosa (magma)" }, donde: "interior", porque: { es: "Si la temperatura sube muchísimo, la roca se funde.", va: "Si la temperatura augmenta moltíssim, la roca es fon." }, libro: true },
];

/* ---------- 5. Rocas útiles y carbón (págs. 44-47) ---------- */
export interface Uso {
  emoji: string;
  que: T;
  roca: T;
  tipo: TipoRoca;
}

export const USOS: Uso[] = [
  { emoji: "🏠", que: { es: "Tejado", va: "Teulada" }, roca: { es: "Pizarra", va: "Pissarra" }, tipo: "metamorfica" },
  { emoji: "🍽️", que: { es: "Encimera de cocina", va: "Banc de cuina" }, roca: { es: "Granito", va: "Granit" }, tipo: "magmatica" },
  { emoji: "🚆", que: { es: "Vías del tren", va: "Vies del tren" }, roca: { es: "Basalto", va: "Basalt" }, tipo: "magmatica" },
  { emoji: "🗿", que: { es: "Escultura", va: "Escultura" }, roca: { es: "Mármol", va: "Marbre" }, tipo: "metamorfica" },
  { emoji: "🛁", que: { es: "Piedra del baño", va: "Pedra del bany" }, roca: { es: "Piedra pómez", va: "Pedra tosca" }, tipo: "magmatica" },
  { emoji: "🧱", que: { es: "Tejas y baldosas", va: "Teules i rajoles" }, roca: { es: "Arcilla", va: "Argila" }, tipo: "sedimentaria" },
  { emoji: "🏗️", que: { es: "Grava del hormigón", va: "Grava del formigó" }, roca: { es: "Conglomerado", va: "Conglomerat" }, tipo: "sedimentaria" },
  { emoji: "🪣", que: { es: "Cemento", va: "Ciment" }, roca: { es: "Caliza (y arcilla)", va: "Calcària (i argila)" }, tipo: "sedimentaria" },
];

export const CARBONES: { nombre: T; nota: T; color: string }[] = [
  { nombre: { es: "Turba", va: "Torba" }, nota: { es: "El más pobre. Aún se forma hoy en zonas húmedas.", va: "El més pobre. Encara es forma hui en zones humides." }, color: "#c9a77c" },
  { nombre: { es: "Lignito", va: "Lignit" }, nota: { es: "Los sedimentos compactan la turba.", va: "Els sediments compacten la torba." }, color: "#9b7b5a" },
  { nombre: { es: "Hulla", va: "Hulla" }, nota: { es: "Se forma más tarde, después del lignito.", va: "Es forma més tard, després del lignit." }, color: "#5e5248" },
  { nombre: { es: "Antracita", va: "Antracita" }, nota: { es: "¡El carbón más energético!", va: "El carbó més energètic!" }, color: "#2b2b2b" },
];

/* ---------- 6. Minería (págs. 48-49) ---------- */
export const EXPLOTACIONES: { emoji: string; nombre: T; que: T; ejemplo: T }[] = [
  { emoji: "☀️", nombre: { es: "Mina a cielo abierto", va: "Mina a cel obert" }, que: { es: "Materiales en la superficie.", va: "Materials a la superfície." }, ejemplo: { es: "Benaguasil (Valencia)", va: "Benaguasil (València)" } },
  { emoji: "🕳️", nombre: { es: "Mina subterránea", va: "Mina subterrània" }, que: { es: "A gran profundidad: túneles o pozos.", va: "A gran profunditat: túnels o pous." }, ejemplo: { es: "Almadén (Ciudad Real)", va: "Almadén (Ciudad Real)" } },
  { emoji: "🧊", nombre: { es: "Cantera", va: "Pedrera" }, que: { es: "Rocas grandes: mármol, granito, gres.", va: "Roques grans: marbres, granit, gres." }, ejemplo: { es: "Granito (Alicante)", va: "Granit (Alacant)" } },
  { emoji: "⏳", nombre: { es: "Gravera", va: "Gravera" }, que: { es: "Fragmentos: arena o grava.", va: "Fragments: arena o grava." }, ejemplo: { es: "Castellón", va: "Castelló" } },
];

export const MEDIDAS: { cuando: T; nombre: T; que: T; escena: string; color: string }[] = [
  { cuando: { es: "ANTES", va: "ABANS" }, nombre: { es: "Preventivas", va: "Preventives" }, que: { es: "Antes de empezar, para <b>prevenir</b> impactos.", va: "Abans de començar, per a <b>previndre</b> impactes." }, escena: "🌳🌳🌾🌳", color: "#B79CFF" },
  { cuando: { es: "DURANTE", va: "DURANT" }, nombre: { es: "Paliativas", va: "Pal·liatives" }, que: { es: "Durante la explotación, para <b>reducir</b> los impactos.", va: "Durant l'explotació, per a <b>reduir</b> els impactes." }, escena: "⛏️🏜️🚜🏜️", color: "#FFD23F" },
  { cuando: { es: "DESPUÉS", va: "DESPRÉS" }, nombre: { es: "Correctoras", va: "Correctores" }, que: { es: "Después, para <b>devolver la zona</b> a como estaba o darle otro uso.", va: "Després, per a <b>retornar la zona</b> a la situació anterior o donar-li un altre ús." }, escena: "🌳💧🌾🦆", color: "#4ADE80" },
];

/* ---------- Mini-reto: ¿qué tipo de roca es? ---------- */
export interface RocaReto {
  emoji: string;
  nombre: T;
  tipo: TipoRoca;
  pista: T;
}

export const RETO_ROCAS: RocaReto[] = [
  { emoji: "🍽️", nombre: { es: "Granito", va: "Granit" }, tipo: "magmatica", pista: { es: "Magma que se enfrió lentamente dentro de la corteza: plutónica.", va: "Magma que es va refredar lentament dins de l'escorça: plutònica." } },
  { emoji: "🐚", nombre: { es: "Caliza", va: "Calcària" }, tipo: "sedimentaria", pista: { es: "Hecha de calcita; puede tener fósiles.", va: "Feta de calcita; pot incloure fòssils." } },
  { emoji: "🏠", nombre: { es: "Pizarra", va: "Pissarra" }, tipo: "metamorfica", pista: { es: "Viene de la arcilla transformada.", va: "Ve de l'argila transformada." } },
  { emoji: "🚆", nombre: { es: "Basalto", va: "Basalt" }, tipo: "magmatica", pista: { es: "La roca volcánica más abundante.", va: "La roca volcànica més abundant." } },
  { emoji: "🗿", nombre: { es: "Mármol", va: "Marbre" }, tipo: "metamorfica", pista: { es: "Viene de la caliza transformada.", va: "Ve de la calcària transformada." } },
  { emoji: "⚫", nombre: { es: "Carbón", va: "Carbó" }, tipo: "sedimentaria", pista: { es: "Combustible fósil: restos de árboles enterrados.", va: "Combustible fòssil: restes d'arbres enterrats." } },
  { emoji: "🛁", nombre: { es: "Piedra pómez", va: "Pedra tosca" }, tipo: "magmatica", pista: { es: "Lava que se enfrió rápido: volcánica y muy porosa.", va: "Lava que es va refredar ràpidament: volcànica i molt porosa." } },
  { emoji: "🧱", nombre: { es: "Cuarcita", va: "Quarsita" }, tipo: "metamorfica", pista: { es: "Viene del gres transformado.", va: "Ve del gres transformat." } },
  { emoji: "🏗️", nombre: { es: "Conglomerado", va: "Conglomerat" }, tipo: "sedimentaria", pista: { es: "Tiene fragmentos de rocas pegados.", va: "Té fragments de roques units." } },
];

/** Texto en el idioma pedido. */
export const L = (x: T | Texto, lang: "es" | "va") => (lang === "va" && x.va) || x.es;
