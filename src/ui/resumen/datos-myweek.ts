/**
 * Datos de la presentación de Inglés, Unit 2 (My week). Todo sale del libro, págs. 21-28;
 * la regla de la -s de he/she/it es una ayuda de estudio (los ejemplos son del libro).
 * Solo en castellano: la materia va sin valenciano.
 */

/* ---------- 1. Daily routines (p. 21) ---------- */
export type Verbo = "do" | "get" | "go" | "have";
export const VERBO_COLOR: Record<Verbo, string> = { do: "#FF7AB6", get: "#5BA4FF", go: "#4ADE80", have: "#FFD23F" };

export interface Rutina { emoji: string; en: string; es: string; verbo: Verbo }
/** Los 10 dibujos de la p. 21, en su orden. */
export const RUTINAS: Rutina[] = [
  { emoji: "⏰", en: "get up", es: "levantarse", verbo: "get" },
  { emoji: "🚿", en: "have a shower", es: "ducharse", verbo: "have" },
  { emoji: "🥣", en: "have breakfast", es: "desayunar", verbo: "have" },
  { emoji: "🏫", en: "go to school", es: "ir al instituto", verbo: "go" },
  { emoji: "👨‍🏫", en: "have lessons", es: "tener clase", verbo: "have" },
  { emoji: "🏠", en: "go home", es: "volver a casa (¡sin to!)", verbo: "go" },
  { emoji: "🥪", en: "have lunch", es: "comer", verbo: "have" },
  { emoji: "📚", en: "do my homework", es: "hacer los deberes", verbo: "do" },
  { emoji: "🍽️", en: "have dinner", es: "cenar", verbo: "have" },
  { emoji: "🛏️", en: "go to bed", es: "irse a dormir", verbo: "go" },
];

/* ---------- 2. Reading: BYMT Summer Camp (p. 22, ej. 3) ---------- */
export interface Opcion { frase: string; a: string; b: string; ok: "a" | "b"; porque: string }
export const CAMP: Opcion[] = [
  { frase: "The Summer Camp is for …", a: "children and teenagers", b: "professional theatre workers", ok: "a", porque: "Es para alumnos de 11 a 17 años." },
  { frase: "The students … a musical.", a: "learn about", b: "create", ok: "b", porque: "«Instead, you create a musical!»" },
  { frase: "Students go to bed …", a: "at home", b: "at the school", ok: "b", porque: "«There are bedrooms at the school!»" },
  { frase: "The Summer Camp is for seven …", a: "weeks", b: "days", ok: "b", porque: "«The course is for one week.»" },
  { frase: "It's great because students …", a: "only do things they are good at", b: "learn new skills", ok: "b", porque: "«You practise skills that you're good at, and you learn new ones, too.»" },
  { frase: "The teachers are …", a: "school teachers", b: "theatre workers", ok: "b", porque: "«Professional theatre workers teach at the Summer Camp.»" },
];

/* ---------- 3. Present simple: affirmative and negative (p. 23) ---------- */
export interface Sujeto { en: string; tercera: boolean }
export const SUJETOS: Sujeto[] = [
  { en: "I", tercera: false },
  { en: "You", tercera: false },
  { en: "He", tercera: true },
  { en: "She", tercera: true },
  { en: "My sister", tercera: true },
  { en: "We", tercera: false },
  { en: "They", tercera: false },
];
/** Verbo + resto de la frase (ejemplos de las págs. 21-28). */
export const ACCIONES: { verbo: string; resto: string }[] = [
  { verbo: "get up", resto: "at 7 a.m." },
  { verbo: "have", resto: "a shower" },
  { verbo: "go", resto: "to bed at 10 p.m." },
  { verbo: "tidy", resto: "the room" },
  { verbo: "watch", resto: "a film" },
  { verbo: "wash up", resto: "after dinner" },
  { verbo: "play", resto: "football" },
];

/** Forma de he/she/it: have → has; -sh, -ch, -s, -x, -o → +es; consonante + y → -ies; el resto +s. Solo cambia la primera palabra (get up → gets up). */
export function terceraPersona(verbo: string): string {
  const [v, ...resto] = verbo.split(" ");
  let f: string;
  if (v === "have") f = "has";
  else if (/(sh|ch|s|x|o)$/.test(v)) f = v + "es";
  else if (/[^aeiou]y$/.test(v)) f = v.slice(0, -1) + "ies";
  else f = v + "s";
  return [f, ...resto].join(" ");
}

/** Frase en present simple. Devuelve las partes para poder resaltar lo que cambia. */
export function frase(s: Sujeto, a: { verbo: string; resto: string }, negativa: boolean) {
  if (negativa) return { sujeto: s.en, aux: s.tercera ? "doesn't" : "don't", verbo: a.verbo, resto: a.resto };
  return { sujeto: s.en, aux: "", verbo: s.tercera ? terceraPersona(a.verbo) : a.verbo, resto: a.resto };
}
/** Pone el punto final, salvo si ya lo tiene («at 7 a.m.»). */
export const conPunto = (s: string) => (s.endsWith(".") ? s : s + ".");
export const fraseTexto = (f: ReturnType<typeof frase>) => conPunto([f.sujeto, f.aux, f.verbo, f.resto].filter(Boolean).join(" "));

/* ---------- 4. Chores (p. 24) ---------- */
export const TAREAS: { emoji: string; en: string; es: string }[] = [
  { emoji: "👕", en: "hang out the clothes", es: "tender la ropa" },
  { emoji: "🛏️", en: "make my bed", es: "hacer la cama" },
  { emoji: "🥕", en: "help with cooking", es: "ayudar a cocinar" },
  { emoji: "🍴", en: "set the table", es: "poner la mesa" },
  { emoji: "🧸", en: "tidy my room", es: "ordenar mi habitación" },
  { emoji: "🍽️", en: "dry the dishes", es: "secar los platos" },
  { emoji: "🗑️", en: "take out the rubbish", es: "sacar la basura" },
  { emoji: "🧽", en: "wash up", es: "fregar los platos" },
];

/** ¿Qué palabra va delante? (STOP de las págs. 21 y 24). */
export type Prepo = "in" | "at" | "on" | "every";
export const PREPOS: Prepo[] = ["in", "at", "on", "every"];
export const CUANDO: { que: string; ok: Prepo; nota: string }[] = [
  { que: "the morning", ok: "in", nota: "in the morning / afternoon / evening" },
  { que: "lunchtime", ok: "at", nota: "at lunchtime / dinnertime" },
  { que: "Mondays", ok: "on", nota: "on + día de la semana" },
  { que: "6.45", ok: "at", nota: "at + hora" },
  { que: "the weekend", ok: "at", nota: "at the weekend" },
  { que: "evening (cada tarde)", ok: "every", nota: "every evening, sin preposición" },
];

/* ---------- 5. Questions and short answers (p. 25, ej. 4) ---------- */
export type Quien = "sofia" | "jayden" | "ambos";
export interface Fila { he: string; she: string; they: string; sofia: boolean; jayden: boolean }
/** La tabla de Sofia y Jayden (✓ / ✗). */
export const TABLA: Fila[] = [
  { he: "get up at 7 a.m.", she: "get up at 7 a.m.", they: "get up at 7 a.m.", sofia: false, jayden: false },
  { he: "make his bed", she: "make her bed", they: "make their beds", sofia: true, jayden: true },
  { he: "hang out the washing", she: "hang out the washing", they: "hang out the washing", sofia: true, jayden: false },
  { he: "take out the rubbish", she: "take out the rubbish", they: "take out the rubbish", sofia: true, jayden: true },
  { he: "do his homework in the kitchen", she: "do her homework in the kitchen", they: "do their homework in the kitchen", sofia: true, jayden: false },
  { he: "help with cooking", she: "help with cooking", they: "help with cooking", sofia: false, jayden: false },
];

/** Pregunta y respuesta corta de una casilla; null si Sofia y Jayden no coinciden («ambos»). */
export function preguntaCorta(f: Fila, q: Quien): { pregunta: string; respuesta: string } | null {
  if (q === "ambos") {
    if (f.sofia !== f.jayden) return null;
    return { pregunta: `Do Sofia and Jayden ${f.they}?`, respuesta: f.sofia ? "Yes, they do." : "No, they don't." };
  }
  const si = q === "sofia" ? f.sofia : f.jayden;
  const [nombre, pron, accion] = q === "sofia" ? ["Sofia", "she", f.she] : ["Jayden", "he", f.he];
  return { pregunta: `Does ${nombre} ${accion}?`, respuesta: si ? `Yes, ${pron} does.` : `No, ${pron} doesn't.` };
}

/* ---------- 6. Make arrangements + and / but (págs. 26-28) ---------- */
/** Diálogo de la p. 27 (ej. 7). Los huecos llevan la respuesta correcta y dos que no encajan. */
export interface Linea { quien: "Farah" | "Alesha"; antes?: string; hueco?: string; otras?: string[]; despues?: string; texto?: string }
export const DIALOGO: Linea[] = [
  { quien: "Farah", texto: "Do you want to go shopping next week?" },
  { quien: "Alesha", texto: "That sounds good." },
  { quien: "Farah", hueco: "How about Monday", otras: ["Let's meet", "Are you free"], despues: " evening?" },
  { quien: "Alesha", texto: "Sorry, I'm busy. I play football on Mondays." },
  { quien: "Farah", hueco: "Are you free", otras: ["What do you", "Let's meet"], despues: " on Wednesday?" },
  { quien: "Alesha", texto: "No, I'm not. I do karate on Wednesdays." },
  { quien: "Farah", hueco: "What do you", otras: ["Are you free", "How about Monday"], despues: " do on Fridays after school?" },
  { quien: "Alesha", texto: "I do gymnastics on Fridays." },
  { quien: "Farah", hueco: "What about Saturday", otras: ["Let's meet", "What do you"], despues: " morning?" },
  { quien: "Alesha", texto: "Yes, I'm free on Saturday morning." },
  { quien: "Farah", antes: "Great. ", hueco: "Let's meet", otras: ["Are you free", "How about"], despues: " at 10 o'clock." },
];

/** and / but (p. 28, ej. 4). */
export const ANDBUT: { a: string; b: string; ok: "and" | "but" }[] = [
  { a: "I make my bed,", b: "I don't tidy my room.", ok: "but" },
  { a: "I meet my friends for lunch,", b: "we don't go to a café.", ok: "but" },
  { a: "We buy food", b: "we eat it in the park.", ok: "and" },
  { a: "I set the table for dinner,", b: "I don't wash up or dry the dishes.", ok: "but" },
  { a: "I watch TV with my parents", b: "I go to bed at 10 p.m.", ok: "and" },
];

/* ---------- Mini-reto: Do / Does y don't / doesn't (págs. 23 y 25; Review p. 31) ---------- */
export const RETO: { frase: string; a: string; b: string; ok: "a" | "b"; pista: string }[] = [
  { frase: "___ you get up at 5 a.m.?", a: "Do", b: "Does", ok: "a", pista: "you → Do" },
  { frase: "___ your friend like chores?", a: "Do", b: "Does", ok: "b", pista: "your friend = he/she → Does" },
  { frase: "Edu ___ get up at 7 a.m.", a: "don't", b: "doesn't", ok: "b", pista: "Edu = he → doesn't" },
  { frase: "We ___ like musicals.", a: "don't", b: "doesn't", ok: "a", pista: "we → don't" },
  { frase: "___ your classmates do homework every day?", a: "Do", b: "Does", ok: "a", pista: "your classmates = they → Do" },
  { frase: "My sister ___ sing like me.", a: "don't", b: "doesn't", ok: "b", pista: "my sister = she → doesn't" },
  { frase: "___ your house need a robot?", a: "Do", b: "Does", ok: "b", pista: "your house = it → Does" },
  { frase: "They ___ dry the dishes every day.", a: "don't", b: "doesn't", ok: "a", pista: "they → don't" },
];
