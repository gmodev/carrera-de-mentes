/**
 * Datos de la presentación de Historia, unidad 9 (El nacimiento de la escritura.
 * Las primeras civilizaciones). Todo sale del libro (págs. 192-221). Los textos
 * van en castellano y valenciano.
 */
type T = { es: string; va: string };

/* ---------- 1. La escritura y las civilizaciones fluviales (págs. 194-195, 216-217) ---------- */
export interface Escritura {
  emoji: string;
  quien: T;
  /** Año aproximado (antes de Cristo), para ordenarlas. */
  anyo: number;
  cuando: T;
  como: T;
}

export const ESCRITURAS: Escritura[] = [
  {
    emoji: "🧱",
    quien: { es: "Sumerios", va: "Sumeris" },
    anyo: 3200,
    cuando: { es: "hacia el 3200 aC", va: "cap al 3200 aC" },
    como: {
      es: "Grababan con una caña <b>pictogramas</b> (dibujos sencillos) en <b>tablillas de barro</b>. Se volvieron signos en forma de <b>cuña</b>: la escritura <b>cuneiforme</b>.",
      va: "Gravaven amb una canya <b>pictogrames</b> (imatges senzilles) sobre <b>tauletes de fang</b>. Es van convertir en signes en forma de <b>falca</b>: l'escriptura <b>cuneïforme</b>.",
    },
  },
  {
    emoji: "📜",
    quien: { es: "Egipcios", va: "Egipcis" },
    anyo: 3200,
    cuando: { es: "por las mismas fechas", va: "pels volts de les mateixes dates" },
    como: {
      es: "<b>Jeroglíficos</b> sobre hojas de <b>papiro</b> o en los muros. Al principio cada signo era un objeto o una idea; después, también <b>sonidos</b>. ¡Llegó a tener más de 5.000 signos!",
      va: "<b>Jeroglífics</b> sobre fulls de <b>papir</b> o sobre els murs. Al principi cada signe era un objecte o un concepte; després, també <b>sons</b>. Va arribar a tindre més de 5.000 signes!",
    },
  },
  {
    emoji: "🐢",
    quien: { es: "Chinos", va: "Xinesos" },
    anyo: 1300,
    cuando: { es: "hacia el 1300 aC", va: "cap al 1300 aC" },
    como: {
      es: "<b>Ideogramas</b>: unos <b>10.000 signos</b>. Los textos más antiguos se grabaron en <b>huesos de animales</b> y <b>caparazones de tortuga</b>.",
      va: "<b>Ideogrames</b>: uns <b>10.000 signes</b>. Els textos més antics es van gravar sobre <b>ossos d'animals</b> i <b>closques de tortugues</b>.",
    },
  },
  {
    emoji: "🔤",
    quien: { es: "Fenicios", va: "Fenicis" },
    anyo: 1200,
    cuando: { es: "hacia el 1200 aC", va: "al voltant del 1200 aC" },
    como: {
      es: "Un <b>alfabeto de 22 consonantes</b>. ¡De él viene el que usamos hoy!",
      va: "Un <b>alfabet de 22 consonants</b>. La seua evolució va originar el que fem servir hui!",
    },
  },
];

export interface Civilizacion {
  emoji: string;
  nombre: T;
  rio: T;
  continente: T;
  dato: T;
}

export const CIVILIZACIONES: Civilizacion[] = [
  {
    emoji: "🏛️",
    nombre: { es: "Mesopotamia", va: "Mesopotàmia" },
    rio: { es: "Tigris y Éufrates", va: "Tigris i Eufrates" },
    continente: { es: "Asia (Próximo Oriente)", va: "Àsia (Pròxim Orient)" },
    dato: { es: "Allí se inventó la escritura.", va: "Allí es va inventar l'escriptura." },
  },
  {
    emoji: "🐊",
    nombre: { es: "Egipto", va: "Egipte" },
    rio: { es: "Nilo", va: "Nil" },
    continente: { es: "África", va: "Àfrica" },
    dato: { es: "Un desierto con una franja de vida junto al río.", va: "Un desert amb una franja plena de vida vora el riu." },
  },
  {
    emoji: "🐘",
    nombre: { es: "India", va: "Índia" },
    rio: { es: "Indo (y Ganges)", va: "Indus (i Ganges)" },
    continente: { es: "Asia", va: "Àsia" },
    dato: { es: "Ciudades de Harappa y Mohenjo-daro (hacia 2500 aC). Sociedad en castas.", va: "Ciutats de Harappa i Mohenjo-daro (cap al 2500 aC). Societat en castes." },
  },
  {
    emoji: "🐉",
    nombre: { es: "China", va: "Xina" },
    rio: { es: "Huang He y Yangtsé", va: "Huang He i Iang-Tse" },
    continente: { es: "Asia", va: "Àsia" },
    dato: { es: "Qin Shi Huang la unificó en el 221 aC.", va: "Qin Shi Huang la va unificar l'any 221 aC." },
  },
];

/* ---------- 2. La historia de Mesopotamia (págs. 196-197, 220) ---------- */
export interface Etapa {
  nombre: T;
  desde: number;
  hasta: number;
  color: string;
  emoji: string;
  que: T;
}

export const ETAPAS_MESO: Etapa[] = [
  {
    nombre: { es: "Período sumerio", va: "Període sumeri" },
    desde: 3000,
    hasta: 2300,
    color: "#C9B8FF",
    emoji: "🏙️",
    que: { es: "Los sumerios construyen las primeras <b>ciudades estado</b>, independientes entre sí: <b>Uruk, Ur y Lagash</b>.", va: "Els sumeris construeixen les primeres <b>ciutats estat</b>, independents entre si: <b>Uruk, Ur i Lagash</b>." },
  },
  {
    nombre: { es: "Imperio acadio", va: "Imperi accadi" },
    desde: 2300,
    hasta: 1800,
    color: "#9FDCE6",
    emoji: "⚔️",
    que: { es: "Los acadios, con el rey <b>Sargón</b>, invaden las ciudades sumerias y fundan el <b>imperio acadio</b>.", va: "Els accadis, amb el rei <b>Sargon</b>, envaeixen les ciutats sumèries i funden l'<b>imperi accadi</b>." },
  },
  {
    nombre: { es: "Imperio babilónico", va: "Imperi babilònic" },
    desde: 1800,
    hasta: 1356,
    color: "#FFC98A",
    emoji: "⚖️",
    que: { es: "Manda <b>Babilonia</b>. El rey <b>Hammurabi</b> promulga uno de los <b>primeros códigos de leyes</b>.", va: "Mana <b>Babilònia</b>. El rei <b>Hammurabi</b> promulga un dels <b>primers codis legals</b>." },
  },
  {
    nombre: { es: "Imperio asirio", va: "Imperi assiri" },
    desde: 1356,
    hasta: 612,
    color: "#EDE48A",
    emoji: "🏹",
    que: { es: "Los <b>asirios</b> conquistan toda Mesopotamia y llegan al <b>Mediterráneo</b>. Rey <b>Asurnasirpal II</b>.", va: "Els <b>assiris</b> conquereixen tot Mesopotàmia i arriben fins al <b>Mediterrani</b>. Rei <b>Assurnasirpal II</b>." },
  },
  {
    nombre: { es: "Imperio neobabilónico", va: "Imperi neobabilònic" },
    desde: 612,
    hasta: 539,
    color: "#A6E3B0",
    emoji: "🌿",
    que: { es: "Se imponen los <b>caldeos</b>: rey <b>Nabucodonosor II</b>. Después, los <b>persas</b> invaden Asiria y Caldea.", va: "S'imposen els <b>caldeus</b>: rei <b>Nabucodonosor II</b>. Després, els <b>perses</b> envaeixen Assíria i Caldea." },
  },
];

/** Ancho mínimo de cada tramo de la línea del tiempo (el neobabilónico dura muy poco). */
export const anchoEtapa = (e: Etapa) => Math.max(e.desde - e.hasta, 300);

export interface Ley {
  num: number;
  delito: T;
  castigo: T;
}

export const LEYES: Ley[] = [
  {
    num: 195,
    delito: { es: "Un hijo pega a su padre.", va: "Un fill pega al pare." },
    castigo: { es: "Se le corta la mano.", va: "Se li amputarà la mà." },
  },
  {
    num: 229,
    delito: { es: "Un constructor hace una casa poco sólida, se derrumba y mata al dueño.", va: "Un constructor fa una casa poc sòlida, s'ensorra i mata el propietari." },
    castigo: { es: "El constructor será ejecutado.", va: "El constructor serà executat." },
  },
  {
    num: 55,
    delito: { es: "Alguien abre un canal para regar, se descuida y se inunda el campo del vecino.", va: "Algú obri una rasa per a regar, és negligent i s'inunda el camp del veí." },
    castigo: { es: "Tiene que devolverle al vecino todo el trigo que tenía.", va: "Li haurà de restituir tant de blat com posseïa el veí." },
  },
  {
    num: 1,
    delito: { es: "Alguien acusa a otro de asesinato, pero no lo puede probar.", va: "Algú acusa un altre d'assassinat, però no ho pot provar." },
    castigo: { es: "El que acusa será ejecutado.", va: "L'acusador serà executat." },
  },
];

/* ---------- 3. La vida y el arte en Mesopotamia (págs. 198-201) ---------- */
export interface Grupo {
  emoji: string;
  nombre: T;
  que: T;
  privilegiado: boolean;
}

export const GRUPOS_MESO: Grupo[] = [
  { emoji: "👑", nombre: { es: "Rey", va: "Rei" }, privilegiado: true, que: { es: "También era el <b>sumo sacerdote</b>. Vivía en el palacio.", va: "També era el <b>summe sacerdot</b>. Residia al palau." } },
  { emoji: "💎", nombre: { es: "Aristocracia", va: "Aristocràcia" }, privilegiado: true, que: { es: "Familia real y nobleza: grandes tierras y los cargos más importantes.", va: "Família reial i noblesa: extenses terres i els càrrecs més importants." } },
  { emoji: "🛕", nombre: { es: "Sacerdotes", va: "Sacerdots" }, privilegiado: true, que: { es: "Vivían en los <b>templos</b> y se encargaban de los ritos.", va: "Vivien als <b>temples</b> i s'encarregaven dels ritus religiosos." } },
  { emoji: "✍️", nombre: { es: "Escribas", va: "Escribes" }, privilegiado: true, que: { es: "Sabían <b>leer, escribir y contar</b>. Registraban los <b>impuestos</b>.", va: "Sabien <b>llegir, escriure i comptar</b>. Registraven els <b>impostos</b>." } },
  { emoji: "🌾", nombre: { es: "Campesinos", va: "Camperols" }, privilegiado: false, que: { es: "Labraban tierras del rey o de los templos y entregaban <b>parte de la cosecha</b>.", va: "Llauraven les terres del rei o dels temples i en lliuraven <b>una part de la collita</b>." } },
  { emoji: "🏺", nombre: { es: "Artesanos", va: "Artesans" }, privilegiado: false, que: { es: "En talleres: tejidos, perfumes, objetos de madera y orfebrería.", va: "En tallers: teixits, perfums, objectes de fusta o d'orfebreria." } },
  { emoji: "⛵", nombre: { es: "Comerciantes", va: "Comerciants" }, privilegiado: false, que: { es: "En los <b>puertos fluviales</b>: plata, cobre, estaño, lapislázuli…", va: "Als <b>ports fluvials</b>: plata, coure, estany, lapislàtzuli…" } },
  { emoji: "👩", nombre: { es: "Mujeres", va: "Dones" }, privilegiado: false, que: { es: "Sometidas a un hombre. Si trabajaban, cobraban <b>la mitad</b> que un hombre.", va: "Sotmeses a un home. Si treballaven, cobraven <b>la meitat</b> que un home." } },
];

export interface Lugar {
  emoji: string;
  nombre: T;
  que: T;
}

export const ARTE_MESO: Lugar[] = [
  { emoji: "🧱", nombre: { es: "Adobe y ladrillo", va: "Atovó i rajola" }, que: { es: "Su material. Por eso quedan <b>pocos restos</b>.", va: "El seu material. Per això se'n conserven <b>poques restes</b>." } },
  { emoji: "🌈", nombre: { es: "Arco y bóveda", va: "Arc i volta" }, que: { es: "¡Los <b>inventaron</b> ellos!", va: "Els van <b>inventar</b> ells!" } },
  { emoji: "🪜", nombre: { es: "Zigurat", va: "Zigurat" }, que: { es: "Enorme <b>torre escalonada</b>: observatorio, culto o adivinación.", va: "Enorme <b>torre escalonada</b>: observatori, culte o endevinació." } },
  { emoji: "🌊", nombre: { es: "Terrazas", va: "Terrasses" }, que: { es: "Edificios en alto contra las <b>inundaciones</b>.", va: "Edificis alçats contra les <b>inundacions</b>." } },
  { emoji: "👀", nombre: { es: "Esculturas", va: "Escultures" }, que: { es: "<b>Ojos grandes</b> y aspecto <b>estático</b>.", va: "<b>Grans ulls</b> i aspecte <b>estàtic</b>." } },
  { emoji: "🖼️", nombre: { es: "Relieves", va: "Relleus" }, que: { es: "Cuentan hechos de la vida <b>política o religiosa</b>.", va: "Narren fets de la vida <b>política o religiosa</b>." } },
];

export const BABILONIA: Lugar[] = [
  { emoji: "🟦", nombre: { es: "Puerta de Ishtar", va: "Porta d'Ishtar" }, que: { es: "Dedicada a la diosa Ishtar, cubierta de <b>ladrillos vidriados azules</b>.", va: "Consagrada a la deessa Ishtar, coberta amb <b>rajoles vidriades blaves</b>." } },
  { emoji: "🏠", nombre: { es: "Casas", va: "Cases" }, que: { es: "De adobe, con patio, techo plano y <b>agujeros de ventilación</b> en vez de ventanas, contra el calor.", va: "D'atovó, amb pati, cobertes planes i <b>orificis de ventilació</b> en comptes de finestres, contra la calor." } },
  { emoji: "🪜", nombre: { es: "Zigurat Etemenanki", va: "Zigurat Etemenanki" }, que: { es: "Pudo medir <b>60 metros</b>. Arriba, un templo del dios <b>Marduk</b>.", va: "Va poder arribar a <b>60 metres</b>. A dalt, un temple del déu <b>Marduk</b>." } },
  { emoji: "🌳", nombre: { es: "Jardines colgantes", va: "Jardins penjats" }, que: { es: "Según algunos expertos, estaban aquí: una de las <b>siete maravillas</b> del mundo antiguo.", va: "Segons alguns especialistes, eren ací: una de les <b>set meravelles</b> del món antic." } },
];

/* ---------- 4. Egipto: el Nilo y el faraón (págs. 202-205) ---------- */
export const NILO: [string, T][] = [
  ["🌧️", { es: "De junio a septiembre llueve mucho en el curso alto del Nilo", va: "Del juny al setembre plou molt al curs alt del Nil" }],
  ["🌊", { es: "El río se desborda e inunda sus orillas", va: "El riu es desborda i inunda les ribes" }],
  ["🟫", { es: "Al bajar el agua queda un barro oscuro que fertiliza la tierra", va: "Quan es retira l'aigua queda un fang fosc que fertilitza el sòl" }],
  ["🌾", { es: "Tierras negras: se siembra y hay cosecha", va: "Terres negres: se sembra i hi ha collita" }],
];

export interface Atributo {
  emoji: string;
  nombre: T;
  significa: T;
}

export const ATRIBUTOS: Atributo[] = [
  { emoji: "🧔", nombre: { es: "Barba postiza", va: "Barba postissa" }, significa: { es: "la <b>divinidad</b>: el faraón era un dios", va: "la <b>divinitat</b>: el faraó era un déu" } },
  { emoji: "👑", nombre: { es: "Tocado de rayas", va: "Lligadura de ratlles" }, significa: { es: "el <b>poder real</b> que le dan los dioses", va: "el <b>poder reial</b> atorgat per la divinitat" } },
  { emoji: "🪢", nombre: { es: "Látigo", va: "Flagell" }, significa: { es: "el poder para <b>castigar a los enemigos</b>", va: "el poder per a <b>castigar els enemics</b>" } },
  { emoji: "🦯", nombre: { es: "Cayado de pastor", va: "Crossa de pastor" }, significa: { es: "la <b>autoridad</b> y la <b>protección del pueblo</b>", va: "l'<b>autoritat</b> i la <b>protecció del poble</b>" } },
  { emoji: "🪶", nombre: { es: "Buitre", va: "Voltor" }, significa: { es: "la diosa Nekhbet, protectora del <b>Alto Egipto</b>", va: "la deessa Nekhbet, protectora de l'<b>Alt Egipte</b>" } },
  { emoji: "🐍", nombre: { es: "Serpiente", va: "Serp" }, significa: { es: "la diosa Uadjet, protectora del <b>Bajo Egipto</b>", va: "la deessa Ouadjet, protectora del <b>Baix Egipte</b>" } },
];

export const AYUDANTES: Lugar[] = [
  { emoji: "🏰", nombre: { es: "Nobles", va: "Nobles" }, que: { es: "Gobernaban las <b>provincias</b> y cobraban los impuestos.", va: "Governaven les <b>províncies</b> i recaptaven els impostos." } },
  { emoji: "🛕", nombre: { es: "Sacerdotes", va: "Sacerdots" }, que: { es: "Dirigían los <b>ritos</b> y administraban los templos.", va: "Dirigien els <b>ritus</b> i administraven els temples." } },
  { emoji: "✍️", nombre: { es: "Escribas", va: "Escribes" }, que: { es: "Documentos e impuestos. Gran <b>prestigio</b>: casi nadie sabía escribir.", va: "Documents i impostos. Gran <b>prestigi</b>: quasi ningú sabia escriure." } },
  { emoji: "🛡️", nombre: { es: "Ejército", va: "Exèrcit" }, que: { es: "Protegía las <b>fronteras</b>. Pagaban con salario, tierras, oro o esclavos.", va: "Protegia les <b>fronteres</b>. Rebien salari, terres, or o esclaus." } },
];

export const ETAPAS_EGIPTO: Etapa[] = [
  {
    nombre: { es: "Imperio Antiguo", va: "Imperi Antic" },
    desde: 3100,
    hasta: 2050,
    color: "#A6E3B0",
    emoji: "🔺",
    que: { es: "<b>Menes</b> unifica Egipto. <b>Keops, Kefrén y Micerino</b> construyen las <b>pirámides de Guiza</b>. Acaba con una crisis (2200 aC).", va: "<b>Menes</b> unifica Egipte. <b>Kheops, Kefren i Micerí</b> fan edificar les <b>piràmides de Gizeh</b>. Acaba amb una crisi (2200 aC)." },
  },
  {
    nombre: { es: "Imperio Medio", va: "Imperi Mitjà" },
    desde: 2050,
    hasta: 1580,
    color: "#FFB8D2",
    emoji: "🗺️",
    que: { es: "<b>Mentuhotep II</b>. Gran expansión: conquistan <b>Nubia</b>. Desde el 1800 aC, invasiones de pueblos extranjeros.", va: "<b>Mentuhotep II</b>. Gran expansió: conquereixen <b>Núbia</b>. Des del 1800 aC, invasions de pobles estrangers." },
  },
  {
    nombre: { es: "Imperio Nuevo", va: "Imperi Nou" },
    desde: 1580,
    hasta: 31,
    color: "#C9B8FF",
    emoji: "✨",
    que: { es: "Esplendor: <b>Hatshepsut, Akhenatón, Tutankamón, Ramsés II</b>. Luego asirios, persas, griegos y romanos invaden Egipto: decadencia.", va: "Esplendor: <b>Hatxepsut, Akhenaton, Tutankamon, Ramsés II</b>. Després assiris, perses, grecs i romans envaeixen Egipte: decadència." },
  },
];

/* ---------- 5. El pueblo egipcio (págs. 206-209) ---------- */
export interface Afirmacion {
  emoji: string;
  frase: T;
  verdad: boolean;
  porque: T;
}

export const AFIRMACIONES: Afirmacion[] = [
  { emoji: "🪙", frase: { es: "Los comerciantes pagaban con monedas.", va: "Els comerciants pagaven amb monedes." }, verdad: false, porque: { es: "No usaban moneda: hacían <b>trueque</b>.", va: "No utilitzaven moneda: practicaven la <b>barata</b>." } },
  { emoji: "🔺", frase: { es: "Durante la crecida, los campesinos trabajaban en las pirámides.", va: "Durant la crescuda, els camperols treballaven en les piràmides." }, verdad: true, porque: { es: "Con los campos inundados, el faraón los llamaba a construir.", va: "Amb els camps inundats, el faraó els reclutava per a construir." } },
  { emoji: "💍", frase: { es: "Las mujeres egipcias podían elegir esposo.", va: "Les dones egípcies podien triar espòs." }, verdad: true, porque: { es: "Y tener, heredar, comprar y vender bienes.", va: "I posseir, heretar, comprar i vendre béns." } },
  { emoji: "⛓️", frase: { es: "En Egipto había muchísimos esclavos.", va: "A Egipte hi havia moltíssims esclaus." }, verdad: false, porque: { es: "No fueron muy numerosos; casi todos eran del faraón.", va: "No van ser molt nombrosos; la majoria eren del faraó." } },
  { emoji: "🚽", frase: { es: "Las ciudades tenían alcantarillado y calles limpias.", va: "Les ciutats tenien clavegueram i carrers nets." }, verdad: false, porque: { es: "Las calles eran muy sucias: la basura iba a la calle.", va: "Els carrers eren molt bruts: les deixalles anaven al carrer." } },
  { emoji: "🏠", frase: { es: "En la azotea plana se cocinaba y hasta se dormía si hacía calor.", va: "Al terrat es cuinava i fins i tot es dormia si feia calor." }, verdad: true, porque: { es: "Abajo estaba el taller; arriba, los dormitorios.", va: "A baix hi havia el taller; a dalt, els dormitoris." } },
];

export const PIRAMIDE: { nombre: T; color: string }[] = [
  { nombre: { es: "Faraón", va: "Faraó" }, color: "#FFE38A" },
  { nombre: { es: "Nobles, sacerdotes, escribas y altos jefes del ejército", va: "Nobles, sacerdots, escribes i alts caps de l'exèrcit" }, color: "#FFC98A" },
  { nombre: { es: "Artesanos, comerciantes, soldados, campesinos y sirvientes", va: "Artesans, comerciants, soldats, camperols i servents" }, color: "#A6E3B0" },
  { nombre: { es: "Esclavos", va: "Esclaus" }, color: "#D5D9E2" },
];

/* ---------- 6. Dioses, más allá y arte (págs. 210-215) ---------- */
export interface Dios {
  emoji: string;
  nombre: string;
  aspecto: T;
  que: T;
}

export const DIOSES: Dios[] = [
  { emoji: "☀️", nombre: "Ra", aspecto: { es: "Cuerpo humano y cabeza de halcón con el disco solar", va: "Cos humà i cap de falcó amb el disc solar" }, que: { es: "El <b>Sol</b>, el dios principal (también Amón o Atón).", va: "El <b>Sol</b>, el déu principal (també Amon o Aton)." } },
  { emoji: "⚰️", nombre: "Osiris", aspecto: { es: "Hijo de Geb y Nut", va: "Fill de Geb i Nut" }, que: { es: "Dios de los <b>muertos</b> y del <b>más allá</b>.", va: "Déu dels <b>morts</b> i del <b>més enllà</b>." } },
  { emoji: "👶", nombre: "Isis", aspecto: { es: "Hija de Geb y Nut", va: "Filla de Geb i Nut" }, que: { es: "Protege a las <b>mujeres</b> y la <b>infancia</b>.", va: "Protegeix les <b>dones</b> i la <b>infantesa</b>." } },
  { emoji: "🦅", nombre: "Horus", aspecto: { es: "Su símbolo es el halcón", va: "El seu símbol és el falcó" }, que: { es: "Dios del <b>cielo</b>.", va: "Déu del <b>cel</b>." } },
  { emoji: "🐺", nombre: "Anubis", aspecto: { es: "Cabeza de chacal", va: "Cap de xacal" }, que: { es: "Dios de la <b>momificación</b>.", va: "Déu de la <b>momificació</b>." } },
  { emoji: "✍️", nombre: "Thot", aspecto: { es: "Sale en la portada del tema, con una reina egipcia", va: "Apareix a la portada del tema, amb una reina egípcia" }, que: { es: "Dios de la <b>escritura</b> y la sabiduría, patrón de los escribas.", va: "Déu de l'<b>escriptura</b> i la saviesa, patró dels escribes." } },
];

export const MOMIA: [string, T][] = [
  ["🫀", { es: "Sacan los órganos, menos el <b>corazón</b>; algunos van a los <b>canopos</b>", va: "Extrauen els òrgans, excepte el <b>cor</b>; alguns van als <b>canopis</b>" }],
  ["🧂", { es: "Secan el cuerpo en <b>natrón</b> durante <b>40 días</b>", va: "Assequen el cos en <b>natró</b> durant <b>40 dies</b>" }],
  ["🩹", { es: "Lo lavan, lo rellenan y lo envuelven en <b>vendas</b> con perfumes y amuletos", va: "El renten, l'omplin i l'emboliquen amb <b>benes</b>, perfums i amulets" }],
  ["⚱️", { es: "Al <b>sarcófago</b>, con su <b>ajuar</b>: comida, ropa, joyas, figuritas de sirvientes", va: "Al <b>sarcòfag</b>, amb l'<b>aixovar</b>: aliments, vestits, joies, figuretes de servents" }],
];

export const TUMBAS: { emoji: string; nombre: T; quien: T; como: T }[] = [
  { emoji: "🟫", nombre: { es: "Mastaba", va: "Mastaba" }, quien: { es: "Altos funcionarios", va: "Alts funcionaris" }, como: { es: "Forma de <b>prisma</b> con paredes inclinadas; un pozo baja a la cámara del sarcófago.", va: "Forma de <b>prisma</b> amb parets inclinades; un pou baixa a la cambra del sarcòfag." } },
  { emoji: "🔺", nombre: { es: "Pirámide", va: "Piràmide" }, quien: { es: "Faraones del Imperio Antiguo", va: "Faraons de l'Imperi Antic" }, como: { es: "Cámara funeraria con pozos y pasillos. Se tardaba <b>décadas</b> en construirlas (Guiza).", va: "Cambra funerària amb pous i passadissos. La construcció durava <b>dècades</b> (Gizeh)." } },
  { emoji: "⛰️", nombre: { es: "Hipogeo", va: "Hipogeu" }, quien: { es: "Valle de los Reyes y de las Reinas", va: "Vall dels Reis i de les Reines" }, como: { es: "<b>Excavado en la roca</b>, con la entrada escondida contra los <b>saqueos</b>. El de <b>Tutankamón</b> se descubrió en <b>1922</b>.", va: "<b>Excavat a la roca</b>, amb l'exterior dissimulat contra els <b>saquejos</b>. El de <b>Tutankamon</b> es va descobrir el <b>1922</b>." } },
];

/** Partes del templo en orden, desde la entrada. */
export const TEMPLO: { emoji: string; nombre: T; que: T }[] = [
  { emoji: "🦁", nombre: { es: "Avenida de esfinges", va: "Avinguda d'esfinxs" }, que: { es: "Cuerpo de animal y cabeza humana: protegen el templo.", va: "Cos d'animal i cap humà: protegeixen el temple." } },
  { emoji: "🚪", nombre: { es: "Pilono y obeliscos", va: "Piló i obeliscos" }, que: { es: "El muro de entrada. Los obeliscos unen la tierra con el cielo.", va: "El mur d'accés. Els obeliscos uneixen la terra amb el cel." } },
  { emoji: "☀️", nombre: { es: "Patio con columnas", va: "Pati amb columnes" }, que: { es: "Un patio descubierto, rodeado de columnas.", va: "Un pati descobert i voltat de columnes." } },
  { emoji: "🏛️", nombre: { es: "Sala cubierta", va: "Sala coberta" }, que: { es: "Llena de columnas; solo entran los sacerdotes.", va: "Plena de columnes; només hi accedeixen els sacerdots." } },
  { emoji: "🗿", nombre: { es: "Santuario", va: "Santuari" }, que: { es: "La estatua del dios. Solo el faraón y los sacerdotes más importantes.", va: "L'estàtua de la divinitat. Només el faraó i els sacerdots més importants." } },
];

/* ---------- Mini-reto: ¿Mesopotamia o Egipto? ---------- */
export type Civ = "meso" | "egipto";

export const RETO_CIV: { emoji: string; cosa: T; civ: Civ; pista: T }[] = [
  { emoji: "🪜", cosa: { es: "Zigurat", va: "Zigurat" }, civ: "meso", pista: { es: "Torre escalonada junto a los templos.", va: "Torre escalonada prop dels temples." } },
  { emoji: "🔺", cosa: { es: "Pirámides de Guiza", va: "Piràmides de Gizeh" }, civ: "egipto", pista: { es: "Tumbas de Keops, Kefrén y Micerino.", va: "Tombes de Kheops, Kefren i Micerí." } },
  { emoji: "⚖️", cosa: { es: "Código de Hammurabi", va: "Codi d'Hammurabi" }, civ: "meso", pista: { es: "282 leyes grabadas en Babilonia.", va: "282 lleis gravades a Babilònia." } },
  { emoji: "📜", cosa: { es: "Jeroglíficos sobre papiro", va: "Jeroglífics sobre papir" }, civ: "egipto", pista: { es: "La escritura de los egipcios.", va: "L'escriptura dels egipcis." } },
  { emoji: "🧱", cosa: { es: "Escritura cuneiforme", va: "Escriptura cuneïforme" }, civ: "meso", pista: { es: "Signos en forma de cuña de los sumerios.", va: "Signes en forma de falca dels sumeris." } },
  { emoji: "🌾", cosa: { es: "Tierras negras", va: "Terres negres" }, civ: "egipto", pista: { es: "El barro fértil de la crecida del Nilo.", va: "El fang fèrtil de la crescuda del Nil." } },
  { emoji: "🌈", cosa: { es: "Invento del arco y la bóveda", va: "Invenció de l'arc i la volta" }, civ: "meso", pista: { es: "Lo inventaron los mesopotámicos.", va: "Ho van inventar els mesopotàmics." } },
  { emoji: "🧻", cosa: { es: "Momificación", va: "Momificació" }, civ: "egipto", pista: { es: "Conservar el cuerpo para la otra vida.", va: "Conservar el cos per a l'altra vida." } },
  { emoji: "🏙️", cosa: { es: "Uruk, la primera ciudad", va: "Uruk, la primera ciutat" }, civ: "meso", pista: { es: "Ciudad sumeria junto al Éufrates.", va: "Ciutat sumèria prop de l'Eufrates." } },
  { emoji: "👑", cosa: { es: "Hatshepsut, la reina faraón", va: "Hatxepsut, la reina faraó" }, civ: "egipto", pista: { es: "Gobernó en el Imperio Nuevo.", va: "Va governar en l'Imperi Nou." } },
  { emoji: "🟦", cosa: { es: "Puerta de Ishtar", va: "Porta d'Ishtar" }, civ: "meso", pista: { es: "La puerta azul de Babilonia.", va: "La porta blava de Babilònia." } },
  { emoji: "🐺", cosa: { es: "Anubis, con cabeza de chacal", va: "Anubis, amb cap de xacal" }, civ: "egipto", pista: { es: "El dios de la momificación.", va: "El déu de la momificació." } },
];

export const L = (x: { es: string; va?: string }, lang: string) => (lang === "va" && x.va ? x.va : x.es);
