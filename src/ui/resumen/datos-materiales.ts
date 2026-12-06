/**
 * Datos de la presentación de Tecnología, unidad 4 (Los materiales tecnológicos y su
 * impacto ambiental). Todo sale del libro (págs. 116-123). Solo en castellano: el
 * libro está en castellano.
 */
export interface Tarjeta {
  emoji: string;
  nombre: string;
  que: string;
}

/* ---------- 1. Materias primas y materiales (págs. 116-117) ---------- */
/** Del ejemplo del libro: tronco de árbol → madera → mesita de noche. */
export const CADENA: [string, string][] = [
  ["🌳", "<b>Materia prima</b>: el tronco del árbol. Se obtiene <b>directamente de la naturaleza</b>."],
  ["🪵", "<b>Material natural</b>: la madera. Se limpian y se cortan los troncos."],
  ["🛏️", "<b>Producto</b>: una mesita de noche."],
];

export interface Grupo {
  emoji: string;
  nombre: string;
  /** Las dos columnas de la tabla del libro (naturales y transformados). */
  izq: [string, string];
  der: [string, string];
}

export const GRUPOS: Grupo[] = [
  { emoji: "🪵", nombre: "Maderas", izq: ["Naturales", "pino, haya, roble, cerezo, ébano"], der: ["Transformados", "contrachapado, aglomerado, papel, corcho, cartón"] },
  { emoji: "🔩", nombre: "Metales", izq: ["Metales", "hierro, plata, aluminio, oro, cobre"], der: ["Aleaciones", "latón, bronce, acero, fundición"] },
  { emoji: "🥤", nombre: "Plásticos", izq: ["Naturales", "caucho, látex"], der: ["Transformados del petróleo", "PVC, melamina, silicona, nailon"] },
  { emoji: "🧦", nombre: "Textiles", izq: ["Naturales", "lana, seda, algodón, cáñamo, lino"], der: ["Transformados", "licra, nailon, rayón, poliéster"] },
  { emoji: "🧱", nombre: "Construcción", izq: ["Naturales", "mármol, pizarra, arcilla, yeso"], der: ["Transformados", "vidrio, cemento, hormigón, ladrillos, azulejos"] },
];

/* ---------- 2. Las propiedades de los materiales (págs. 118-119) ---------- */
export const CONSTRUIR: Tarjeta[] = [
  { emoji: "🌉", nombre: "Una presa, un puente o una cama", que: "Un material <b>resistente</b>" },
  { emoji: "✈️", nombre: "Un avión o un helicóptero", que: "Un material <b>ligero</b>" },
  { emoji: "🗿", nombre: "Una escultura", que: "Un material <b>agradable a la vista</b>" },
  { emoji: "🧸", nombre: "Un juguete", que: "Un material que <b>no sea tóxico</b>" },
];

export interface Lado {
  nombre: string;
  que: string;
  ejemplo: string;
}
export interface Pareja {
  emoji: string;
  nombre: string;
  a: Lado;
  b: Lado;
}

/** Propiedades mecánicas: cómo responden los materiales a las fuerzas. */
export const PAREJAS: Pareja[] = [
  {
    emoji: "💎",
    nombre: "Duro o blando",
    a: { nombre: "Duro", que: "difícil de rayar", ejemplo: "el diamante" },
    b: { nombre: "Blando", que: "se raya fácilmente", ejemplo: "la plastilina" },
  },
  {
    emoji: "🏌️",
    nombre: "Tenaz o frágil",
    a: { nombre: "Tenaz", que: "aguanta fácilmente los golpes", ejemplo: "un palo de golf" },
    b: { nombre: "Frágil", que: "no resiste los golpes", ejemplo: "el diamante o el cristal" },
  },
  {
    emoji: "🔁",
    nombre: "Elástico o plástico",
    a: { nombre: "Elástico", que: "recupera su forma cuando dejamos de estirarlo", ejemplo: "una goma" },
    b: { nombre: "Plástico", que: "sigue deformado después de actuar sobre él", ejemplo: "la arcilla" },
  },
  {
    emoji: "🪙",
    nombre: "Maleable y dúctil",
    a: { nombre: "Maleable", que: "se extiende fácilmente en <b>láminas</b>", ejemplo: "el oro" },
    b: { nombre: "Dúctil", que: "se extiende fácilmente formando <b>hilos</b>", ejemplo: "el nailon" },
  },
];

export const SENSORIALES: Tarjeta[] = [
  { emoji: "🪟", nombre: "El cristal de una ventana", que: "Es <b>transparente</b>: deja pasar la luz." },
  { emoji: "🥄", nombre: "Los cubiertos de bebé", que: "De <b>plástico</b>: más agradables para la boca que los metálicos." },
  { emoji: "💍", nombre: "Las joyas", que: "De oro y plata, por su <b>brillo</b>." },
];

export interface Fisica {
  emoji: string;
  nombre: string;
  conductor: string;
  aislante: string;
}

/** Propiedades físicas: conductores y aislantes (con los ejemplos del libro). */
export const FISICAS: Fisica[] = [
  { emoji: "⚡", nombre: "Electricidad", conductor: "el cobre", aislante: "los plásticos" },
  { emoji: "🔥", nombre: "Calor", conductor: "los metales (se calientan fácilmente)", aislante: "la madera" },
  { emoji: "🔊", nombre: "Sonido", conductor: "el cristal", aislante: "el corcho" },
];

/* ---------- 3. La madera (pág. 120) ---------- */
export const PASOS_MADERA: [string, string][] = [
  ["🪓", "Tala"],
  ["🌿", "Quitar la corteza y las ramas"],
  ["🚚", "Transporte al aserradero"],
  ["🪚", "Aserrado según el uso final"],
  ["☀️", "Secado"],
  ["🧽", "Limpieza, cepillado y lijado"],
  ["🖌️", "Tratamientos y acabados (contra la <b>carcoma</b>, un insecto)"],
];

export interface TipoMadera {
  emoji: string;
  nombre: string;
  hoja: string;
  ejemplos: string;
  como: string;
}

export const TIPOS_MADERA: TipoMadera[] = [
  { emoji: "🌲", nombre: "Blandas", hoja: "hoja perenne", ejemplos: "pino, abeto, chopo", como: "Muy <b>fáciles de trabajar</b>, <b>baratas</b> y de calidad uniforme." },
  { emoji: "🌳", nombre: "Duras", hoja: "hoja caduca", ejemplos: "roble, haya, castaño", como: "Más <b>caras</b> y <b>difíciles de trabajar</b>, pero con <b>acabados de mayor calidad</b>." },
];

/* ---------- 4. Derivados de la madera (pág. 121) ---------- */
export const DERIVADOS: Tarjeta[] = [
  { emoji: "🥞", nombre: "Contrachapado", que: "Chapas finas en <b>número impar</b>, con las vetas en sentidos alternados, pegadas con cola. Resistente y muy uniforme." },
  { emoji: "🟫", nombre: "Aglomerado", que: "<b>Virutas</b> mezcladas con cola y prensadas. A veces lleva una lámina de plástico, como las mesas del instituto." },
  { emoji: "📄", nombre: "Papel", que: "Una pasta de madera y fibras vegetales. Muy poco resistente, pero fácil de cortar, pegar y doblar." },
  { emoji: "📦", nombre: "Cartón", que: "Capas de <b>papel</b> comprimidas <b>en húmedo</b> para darle grosor y consistencia." },
  { emoji: "🍾", nombre: "Corcho", que: "De la <b>corteza del alcornoque</b>. Ligero, impermeable y muy buen aislante de la electricidad, el calor y el sonido." },
];

export interface Afirmacion {
  emoji: string;
  frase: string;
  verdad: boolean;
  porque: string;
}

export const AFIRMACIONES: Afirmacion[] = [
  { emoji: "♻️", frase: "La madera es biodegradable: se descompone en condiciones normales.", verdad: true, porque: "Por eso se considera un material respetuoso con el medio ambiente." },
  { emoji: "🪓", frase: "La tala indiscriminada de árboles produce deforestación.", verdad: true, porque: "Y también erosión de los suelos y desequilibrios en los ecosistemas." },
  { emoji: "🧪", frase: "Fabricar papel no contamina nada.", verdad: false, porque: "Para obtener el papel se usan procesos químicos con productos muy contaminantes." },
  { emoji: "✏️", frase: "Para cuidar el medio ambiente, lo mejor es usar siempre hojas nuevas.", verdad: false, porque: "¡Reutiliza! Usa el papel por las dos caras: borrador, prácticas, dibujar…" },
];

/* ---------- 5. Los metales no férricos (pág. 122) ---------- */
export const MINERAL: Tarjeta[] = [
  { emoji: "⛏️", nombre: "Minería", que: "Sacar los minerales de la corteza terrestre." },
  { emoji: "✅", nombre: "Mena", que: "La parte del mineral que es <b>útil</b> para obtener el metal." },
  { emoji: "🗑️", nombre: "Ganga", que: "El <b>resto</b> del mineral." },
  { emoji: "🧪", nombre: "Aleación", que: "Mezcla de dos o más metales, o de un metal y algo no metálico (carbono…)." },
];

export interface Metal {
  emoji: string;
  nombre: string;
  color: string;
  /** Color de la etiqueta. */
  tono: string;
  que: string;
  uso: string;
}

export const NO_FERRICOS: Metal[] = [
  { emoji: "🔌", nombre: "Cobre", color: "rojizo", tono: "#E08A52", que: "Brillante y muy buen conductor del calor y de la electricidad.", uso: "Cables, tuberías de agua y gas, bobinados de motores. Antes: adornos, monedas y armas." },
  { emoji: "🧵", nombre: "Estaño", color: "plateado", tono: "#C9CED6", que: "Brillante, muy resistente a la corrosión, muy dúctil y maleable. En caliente se vuelve líquido.", uso: "Bobinas para la <b>soldadura blanda</b>." },
  { emoji: "🥫", nombre: "Aluminio", color: "blanco", tono: "#F2F4F7", que: "Brillante, muy ligero, barato, fácil de reciclar, buen conductor y no tóxico.", uso: "<b>Envases de alimentos</b>, como las latas." },
  { emoji: "🪣", nombre: "Cinc", color: "blanco azulado", tono: "#BFD3E6", que: "Uno de los menos abundantes. Muy resistente a la corrosión y a la oxidación.", uso: "<b>Recubrir otros metales</b> (sobre todo hierro y acero) para protegerlos." },
];

/* ---------- 6. Los metales férricos y el medio ambiente (pág. 123) ---------- */
export interface Ferrico {
  emoji: string;
  nombre: string;
  /** Porcentaje de carbono (de… a…). */
  desde: number;
  hasta: number;
  que: string;
  uso: string;
}

export const FERRICOS: Ferrico[] = [
  { emoji: "🧲", nombre: "Hierro", desde: 0, hasta: 0.1, que: "Blando, dúctil y maleable; se oxida fácilmente y es muy frágil.", uso: "Pocas aplicaciones: sobre todo <b>imanes</b>, por ser magnético." },
  { emoji: "🔩", nombre: "Acero", desde: 0.1, hasta: 2, que: "Duro, muy resistente y económico.", uso: "Muy usado en la industria: <b>tornillos y tuercas</b>." },
  { emoji: "⚙️", nombre: "Fundición", desde: 2, hasta: 6.67, que: "Dura pero frágil.", uso: "Motores, máquinas herramienta, <b>tapas de alcantarilla y farolas</b>." },
];

/** Qué metal férrico es según su % de carbono: hierro (< 0,1), acero (0,1-2) o fundición (2-6,67). */
export function ferricoDe(carbono: number): Ferrico | undefined {
  if (carbono < 0 || carbono > 6.67) return undefined;
  if (carbono < 0.1) return FERRICOS[0];
  if (carbono <= 2) return FERRICOS[1];
  return FERRICOS[2];
}

export const MEDIO_METALES: Tarjeta[] = [
  { emoji: "⛏️", nombre: "La minería", que: "Impacto en el paisaje, ruido, polvo, gases y destrucción de hábitats." },
  { emoji: "🏭", nombre: "Transformar el mineral", que: "Gases con <b>metales pesados</b> (plomo, cadmio) que contaminan aire y agua." },
  { emoji: "🌡️", nombre: "Obtener el acero", que: "Libera mucho <b>CO<sub>2</sub></b> (efecto invernadero)." },
  { emoji: "♻️", nombre: "¡Podemos reciclar!", que: "Ahorra energía. Los férricos se separan de la basura con <b>imanes</b>." },
];

/* ---------- Mini-reto: ¿natural o transformado? (págs. 116-117, 121) ---------- */
export interface RetoMaterial {
  emoji: string;
  cosa: string;
  natural: boolean;
  pista: string;
}

export const RETO: RetoMaterial[] = [
  { emoji: "🌲", cosa: "Pino", natural: true, pista: "Es una madera natural (blanda)." },
  { emoji: "🥞", cosa: "Contrachapado", natural: false, pista: "Es un derivado de la madera: chapas finas pegadas con cola." },
  { emoji: "🐑", cosa: "Lana", natural: true, pista: "Es un textil natural: viene de las ovejas." },
  { emoji: "🩱", cosa: "Licra", natural: false, pista: "Es un textil transformado, como el nailon o el poliéster." },
  { emoji: "🌳", cosa: "Caucho", natural: true, pista: "Es un plástico natural, como el látex." },
  { emoji: "🧴", cosa: "PVC", natural: false, pista: "Es un plástico transformado del petróleo." },
  { emoji: "🏛️", cosa: "Mármol", natural: true, pista: "Es un material de construcción natural (un mineral)." },
  { emoji: "🏗️", cosa: "Hormigón", natural: false, pista: "Es un material de construcción transformado, como el cemento." },
  { emoji: "🍾", cosa: "Corcho", natural: false, pista: "¡Ojo! El libro lo pone entre los transformados o derivados de la madera." },
  { emoji: "🌰", cosa: "Haya", natural: true, pista: "Es una madera natural (dura)." },
  { emoji: "🎀", cosa: "Seda", natural: true, pista: "Es un textil natural." },
  { emoji: "📄", cosa: "Papel", natural: false, pista: "Se obtiene tratando la madera: es un material transformado." },
];
