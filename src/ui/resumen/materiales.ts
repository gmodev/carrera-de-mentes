/**
 * Presentación de Tecnología, unidad 4 (Los materiales tecnológicos y su impacto
 * ambiental). Cada diapositiva empieza con poco (una idea y unos botones) y el
 * contenido va apareciendo al tocar: la cadena de la materia prima al objeto, fichas,
 * tarjetas que se destapan, los pasos de la madera uno a uno y la barra del carbono.
 * Al final, un mini-reto: ¿natural o transformado? Solo en castellano (el libro está en
 * castellano). Todo sale del libro, págs. 116-123.
 */
import type { Tema } from "../../data/schema";
import { confetti } from "../confetti";
import { $, $$ } from "../util";
import {
  AFIRMACIONES, CADENA, CONSTRUIR, DERIVADOS, FISICAS, GRUPOS, MEDIO_METALES, MINERAL, NO_FERRICOS,
  PAREJAS, PASOS_MADERA, RETO, SENSORIALES, TIPOS_MADERA, ferricoDe, type Tarjeta,
} from "./datos-materiales";
import { burst, shake } from "./fx";
import type { Presentacion, Slide } from "./types";

/** 0.1 → «0,1» (como en el libro). */
const coma = (x: number) => String(x).replace(".", ",");

export const materiales: Presentacion = (app, subject, unit) => {
  const { tx } = app.i18n;
  const tema = (id: string) => unit.temas.find((th) => th.id === id)!;
  const n = unit.temas.length;
  const head = (th: Tema, i: number, pag: string, parte = "") =>
    `<p class="kicker">Color ${i} de ${n}${parte} · Libro, ${pag}</p>
     <h2><span class="dot" style="background:${th.color}">${th.emoji}</span>${tx(th.nombre)}</h2>`;
  const toca = (txt: string) => `<p class="muted">👆 ${txt}</p>`;

  /** Botones que muestran una ficha (solo se ve la del botón elegido). */
  const botones = (id: string, items: { emoji: string; nombre: string }[]) =>
    `<div class="row tabs" id="${id}">${items.map((x, k) => `<button type="button" class="btn small ghost" data-k="${k}" aria-pressed="false">${x.emoji} ${x.nombre}</button>`).join("")}</div>`;
  const conectar = (el: HTMLElement, id: string, show: (k: number) => string, out: string) => {
    $$<HTMLButtonElement>(`#${id} [data-k]`, el).forEach((b) =>
      b.addEventListener("click", () => {
        $$<HTMLButtonElement>(`#${id} [data-k]`, el).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        $(`#${out}`, el).innerHTML = show(+b.dataset.k!);
        app.snd.blip();
      }),
    );
  };
  /** Tarjetas que se destapan al tocarlas. */
  const tarjetas = (id: string, items: Tarjeta[]) =>
    `<div class="usos${items.length === 4 ? " dos" : ""}" id="${id}">${items.map((x, k) => `<button type="button" class="uso" data-k="${k}"><span class="em" aria-hidden="true">${x.emoji}</span><b>${x.nombre}</b><span class="ans small"></span></button>`).join("")}</div>`;
  const destapar = (el: HTMLElement, id: string, items: Tarjeta[], fin: string[]) => {
    const vistas = new Set<number>();
    $$<HTMLButtonElement>(`#${id} [data-k]`, el).forEach((b) =>
      b.addEventListener("click", () => {
        const k = +b.dataset.k!;
        b.classList.add("on");
        $(".ans", b).innerHTML = items[k].que;
        vistas.add(k);
        if (vistas.size === items.length) (app.snd.right(), burst(b, fin));
        else app.snd.blip();
      }),
    );
  };
  /** Una lista que crece paso a paso con un botón. */
  const pasoAPaso = (el: HTMLElement, btn: string, list: string, pasos: [string, string][], fin: string[], numerar = false) => {
    let p = 0;
    $<HTMLButtonElement>(`#${btn}`, el).addEventListener("click", (e) => {
      const b = e.currentTarget as HTMLButtonElement;
      const [em, txt] = pasos[p];
      $(`#${list}`, el).insertAdjacentHTML("beforeend", `<li><span class="em" aria-hidden="true">${em}</span><span>${numerar ? `<b>${p + 1}.</b> ` : ""}${txt}</span></li>`);
      p++;
      if (p === pasos.length) (b.disabled = true, app.snd.right(), burst(b, fin));
      else app.snd.tick();
    });
  };

  const portada: Slide = {
    html: `<div class="cover">
        <p class="kicker">${subject.emoji} ${tx(subject.nombre)} · Lo que tienes que saber</p>
        <h2>${tx(unit.nombre)}</h2>
        <div class="dots">${unit.temas.map((th) => `<span class="dot" style="background:${th.color}">${th.emoji}</span>`).join("")}</div>
        <p>Toca los botones y las cosas irán apareciendo.<br>Al final, un mini-reto: <b>¿natural o transformado?</b> 🎯</p>
      </div>`,
  };

  /* ---------- 1. Materias primas y materiales ---------- */
  const materias: Slide = {
    color: tema("materiales").color,
    html: `${head(tema("materiales"), 1, "pp. 116-117")}
      <p class="idea">Los <b>materiales de uso técnico</b> son los que usamos para <b>construir objetos</b>. Salen de las <b>materias primas</b> y pueden ser <b>naturales</b> o <b>transformados</b>.</p>
      <div class="two">
        <div class="box"><h3>🔗 De la naturaleza al objeto</h3>
          <ol class="grow" id="cadena" aria-live="polite"></ol>
          <div class="row"><button type="button" class="btn small" id="cpaso">▶ Siguiente paso</button></div></div>
        <div class="box"><h3>🗂️ Los 5 grupos</h3>
          ${botones("grupos", GRUPOS)}
          <div class="ficha small-ficha" id="gout" aria-live="polite">${toca("Toca un grupo")}</div></div>
      </div>`,
    mount(el, { app }) {
      let p = 0;
      $<HTMLButtonElement>("#cpaso", el).addEventListener("click", (e) => {
        const b = e.currentTarget as HTMLButtonElement, list = $("#cadena", el);
        if (p < CADENA.length) {
          const [em, txt] = CADENA[p++];
          list.insertAdjacentHTML("beforeend", `<li><span class="em" aria-hidden="true">${em}</span><span>${txt}</span></li>`);
          app.snd.tick();
          return;
        }
        list.insertAdjacentHTML("beforeend", `<li class="warn"><span class="em" aria-hidden="true">🏭</span><span>Si tratamos un material natural, sale un <b>material transformado</b>: madera → <b>papel</b>; petróleo → <b>plástico</b>.</span></li>`);
        b.disabled = true;
        app.snd.right();
        burst(b, ["🌳", "🪵", "✨"]);
      });
      conectar(el, "grupos", (k) => {
        const g = GRUPOS[k];
        return `<p><b>${g.emoji} ${g.nombre}</b></p><p>🌿 <b>${g.izq[0]}:</b> ${g.izq[1]}</p><p>🏭 <b>${g.der[0]}:</b> ${g.der[1]}</p>`;
      }, "gout");
    },
  };

  /* ---------- 2a. Propiedades: elegir el material y las mecánicas ---------- */
  const propiedades1: Slide = {
    color: tema("propiedades").color,
    html: `${head(tema("propiedades"), 2, "pp. 118-119", " (1/2)")}
      <p class="idea">Cada material tiene unas <b>propiedades</b> que lo hacen adecuado para un uso.</p>
      <div class="two">
        <div class="box"><h3>🤔 Si quiero construir…</h3>${tarjetas("construir", CONSTRUIR)}</div>
        <div class="box"><h3>💪 Mecánicas: ante las fuerzas</h3>
          ${botones("parejas", PAREJAS)}
          <div class="ficha small-ficha" id="pout" aria-live="polite">${toca("Toca una pareja")}</div></div>
      </div>`,
    mount(el) {
      destapar(el, "construir", CONSTRUIR, ["🧱", "✨"]);
      conectar(el, "parejas", (k) => {
        const { a, b } = PAREJAS[k];
        const lado = (x: typeof a) => `<p><b>${x.nombre}</b>: ${x.que}. <span class="muted">Ej.: ${x.ejemplo}.</span></p>`;
        return lado(a) + lado(b);
      }, "pout");
    },
  };

  /* ---------- 2b. Propiedades: sensoriales y físicas ---------- */
  const propiedades2: Slide = {
    color: tema("propiedades").color,
    html: `${head(tema("propiedades"), 2, "pp. 118-119", " (2/2)")}
      <div class="two">
        <div class="box"><h3>👀 Sensoriales: con los sentidos</h3>
          <p class="small">Color, tacto, textura, brillo, transparencia… ¿Por qué se eligió este material?</p>
          ${tarjetas("sentidos", SENSORIALES)}</div>
        <div class="box"><h3>🧲 Físicas: electricidad, magnetismo, temperatura</h3>
          ${botones("fisicas", FISICAS)}
          <div class="ficha small-ficha" id="fout" aria-live="polite">${toca("¿Quién lo deja pasar y quién no?")}</div></div>
      </div>
      <div class="clave">🌍 Hay más: las <b>ecológicas</b> (toxicidad, facilidad de reciclado) y las <b>químicas</b> (resistencia a la oxidación).</div>`,
    mount(el) {
      destapar(el, "sentidos", SENSORIALES, ["👀", "✨"]);
      conectar(el, "fisicas", (k) => {
        const f = FISICAS[k];
        return `<p><b>${f.emoji} ${f.nombre}</b></p><p>✅ <b>Conductor</b> (la deja pasar): ${f.conductor}</p><p>🚫 <b>Aislante</b> (no la deja pasar): ${f.aislante}</p>`;
      }, "fout");
    },
  };

  /* ---------- 3. La madera ---------- */
  const madera: Slide = {
    color: tema("madera").color,
    html: `${head(tema("madera"), 3, "p. 120")}
      <p class="idea">La <b>madera</b> es la parte sólida y rígida <b>bajo la corteza</b> del tronco. Es tenaz, resistente, <b>porosa</b>, aislante del calor y la electricidad y conductora del sonido.</p>
      <div class="two">
        <div class="box"><h3>🪚 Cómo se obtiene: 7 pasos</h3>
          <ol class="grow compact" id="msteps" aria-live="polite"></ol>
          <div class="row"><button type="button" class="btn small" id="mpaso">▶ Siguiente paso</button></div></div>
        <div class="box"><h3>🌲 ¿Blanda o dura?</h3>
          ${botones("tipos", TIPOS_MADERA)}
          <div class="ficha small-ficha" id="tout" aria-live="polite">${toca("Toca un tipo de madera")}</div>
          <div class="clave">💧 Es porosa: con humedad <b>se hincha y se curva</b>. Y <b>arde</b> fácilmente. Hay barnices y pinturas que la hacen <b>impermeable</b> o <b>ignífuga</b>.</div></div>
      </div>`,
    mount(el) {
      pasoAPaso(el, "mpaso", "msteps", PASOS_MADERA, ["🪵", "✨"], true);
      conectar(el, "tipos", (k) => {
        const m = TIPOS_MADERA[k];
        return `<p><b>${m.emoji} Maderas ${m.nombre.toLowerCase()}</b> <span class="muted">· árboles de ${m.hoja}</span></p><p>🌳 ${m.ejemplos}</p><p>${m.como}</p>`;
      }, "tout");
    },
  };

  /* ---------- 4. Derivados de la madera y medio ambiente ---------- */
  const derivados: Slide = {
    color: tema("derivados").color,
    html: `${head(tema("derivados"), 4, "p. 121")}
      <p class="idea">En el taller usamos mucho los <b>derivados de la madera</b>: son <b>más económicos y versátiles</b>.</p>
      <div class="two">
        <div class="box"><h3>📦 ¿Cómo se hace?</h3>
          ${botones("deriv", DERIVADOS)}
          <div class="ficha small-ficha" id="dout" aria-live="polite">${toca("Toca un derivado")}</div></div>
        <div class="box"><h3>🌍 ¿Verdadero o falso?</h3><div id="vf" aria-live="polite"></div></div>
      </div>`,
    mount(el, { app }) {
      conectar(el, "deriv", (k) => `<p><b>${DERIVADOS[k].emoji} ${DERIVADOS[k].nombre}</b></p><p>${DERIVADOS[k].que}</p>`, "dout");
      let i = 0, pts = 0;
      const vf = () => {
        const box = $("#vf", el);
        if (i === AFIRMACIONES.length) {
          box.innerHTML = `<p class="out">${pts === AFIRMACIONES.length ? "🏆" : "💪"} ${pts} de ${AFIRMACIONES.length}</p><button type="button" class="btn small ghost" id="vfr">↺ Otra vez</button>`;
          $("#vfr", el).addEventListener("click", () => ((i = 0), (pts = 0), vf()));
          return;
        }
        const a = AFIRMACIONES[i];
        box.innerHTML = `<p class="muted">${i + 1} de ${AFIRMACIONES.length}</p>
          <div class="cand" id="vfc"><span class="em" aria-hidden="true">${a.emoji}</span><b>${a.frase}</b>
            <span class="row"><button type="button" class="btn small ghost" data-v="1">✅ Verdadero</button><button type="button" class="btn small ghost" data-v="0">❌ Falso</button></span>
            <span class="why"></span></div>`;
        $$<HTMLButtonElement>("#vf [data-v]", el).forEach((b) =>
          b.addEventListener("click", () => {
            const ok = (b.dataset.v === "1") === a.verdad, card = $("#vfc", el);
            card.className = "cand " + (ok ? "ok" : "ko");
            $$<HTMLButtonElement>("#vf [data-v]", el).forEach((x) => (x.disabled = true));
            $(".why", card).innerHTML = `${a.verdad ? "Verdadero." : "Falso."} ${a.porque} <button type="button" class="btn small" id="vfn">Siguiente →</button>`;
            $("#vfn", el).addEventListener("click", () => (i++, vf()));
            if (ok) (pts++, app.snd.right(), burst(b, [a.emoji, "✨"]));
            else (app.snd.wrong(), shake(card));
          }),
        );
      };
      vf();
    },
  };

  /* ---------- 5. Los metales no férricos ---------- */
  const nofericos: Slide = {
    color: tema("nofericos").color,
    html: `${head(tema("nofericos"), 5, "p. 122")}
      <p class="idea">Los <b>metales</b> son duros, buenos <b>conductores</b>, se <b>dilatan</b> y se contraen con la temperatura, se <b>oxidan</b> y son <b>fríos</b> al tacto. Los <b>no férricos</b> no tienen hierro.</p>
      <div class="two">
        <div class="box"><h3>⛏️ Del mineral al metal</h3>${tarjetas("mineral", MINERAL)}</div>
        <div class="box"><h3>🎨 Los reconoces por el color</h3>
          ${botones("metales", NO_FERRICOS)}
          <div class="ficha small-ficha" id="nout" aria-live="polite">${toca("Toca un metal")}</div>
          <div class="clave">🦴 También: <b>titanio</b> (cirugía, sustituye huesos), <b>oro y plata</b> (joyería), <b>níquel</b> (monedas).</div></div>
      </div>`,
    mount(el) {
      destapar(el, "mineral", MINERAL, ["⛏️", "✨"]);
      conectar(el, "metales", (k) => {
        const m = NO_FERRICOS[k];
        return `<p><b>${m.emoji} ${m.nombre}</b> <span class="tchip" style="--tc:${m.tono}">${m.color}</span></p><p>${m.que}</p><p>🛠️ ${m.uso}</p>`;
      }, "nout");
    },
  };

  /* ---------- 6. Los metales férricos y el medio ambiente ---------- */
  const fericos: Slide = {
    color: tema("fericos").color,
    html: `${head(tema("fericos"), 6, "p. 123")}
      <p class="idea">Los <b>férricos</b> tienen sobre todo <b>hierro</b>. Según cuánto <b>carbono</b> llevan, son hierro, acero o fundición.</p>
      <div class="two">
        <div class="box"><h3>🎚️ Mueve el carbono</h3>
          <label class="small" for="carbono">Porcentaje de carbono: <b id="cval">—</b></label>
          <input type="range" id="carbono" min="0" max="6.65" step="0.05" value="0">
          <div class="ficha small-ficha" id="fout" aria-live="polite">${toca("Arrastra la barra")}</div></div>
        <div class="box"><h3>🌍 ¿Y el medio ambiente?</h3>${tarjetas("medio", MEDIO_METALES)}</div>
      </div>`,
    mount(el, { app }) {
      let ultimo = "";
      const input = $<HTMLInputElement>("#carbono", el);
      input.addEventListener("input", () => {
        const c = +input.value, f = ferricoDe(c)!;
        $("#cval", el).textContent = `${coma(+c.toFixed(2))}\u00a0%`;
        $("#fout", el).innerHTML = `<p><b>${f.emoji} ${f.nombre}</b> <span class="muted">· ${f.desde === 0 ? `menos del ${coma(f.hasta)}&nbsp;%` : `del ${coma(f.desde)}&nbsp;% al ${coma(f.hasta)}&nbsp;%`}</span></p><p>${f.que}</p><p>🛠️ ${f.uso}</p>`;
        if (f.nombre !== ultimo) ((ultimo = f.nombre), app.snd.tick());
      });
      destapar(el, "medio", MEDIO_METALES, ["♻️", "✨"]);
    },
  };

  /* ---------- Mini-reto: ¿natural o transformado? ---------- */
  const OPCIONES = [
    { v: "1", emoji: "🌿", nombre: "Natural", color: "#4ADE80" },
    { v: "0", emoji: "🏭", nombre: "Transformado", color: "#5BA4FF" },
  ];
  const reto: Slide = {
    color: "#FF7AB6",
    html: `<p class="kicker">🎯 Mini-reto · Libro, pp. 116-121</p>
      <h2>¿Natural o transformado?</h2>
      <div id="reto"></div>`,
    mount(el, { app }) {
      let i = 0, pts = 0, fallo = false;
      const total = RETO.length, box = $("#reto", el);
      const show = () => {
        if (i === total) {
          const top = pts >= total - 1;
          box.innerHTML = `<div class="reto-q fin"><span class="em">${top ? "🏆" : "💪"}</span>${pts} de ${total} a la primera</div>
            <p class="rstars fin" aria-label="${pts} / ${total}">${"⭐".repeat(pts)}${"☆".repeat(total - pts)}</p>
            <div class="fin"><button type="button" class="btn small ghost" id="again">↺ Otra vez</button></div>`;
          $("#again", el).addEventListener("click", () => ((i = 0), (pts = 0), show()));
          if (top) (app.snd.win(), confetti(unit.temas.map((th) => th.color)));
          return;
        }
        const r = RETO[i];
        fallo = false;
        box.innerHTML = `<p class="muted">${i + 1} de ${total} <span class="rstars mini">${"⭐".repeat(pts)}</span></p>
          <div class="reto-q"><span class="em" aria-hidden="true">${r.emoji}</span><b>${r.cosa}</b></div>
          <div class="reto-a duo">${OPCIONES.map((o) => `<button type="button" data-a="${o.v}" style="--tc:${o.color}">${o.emoji} ${o.nombre}</button>`).join("")}</div>
          <p class="out" id="rout" aria-live="polite"></p>`;
        $$<HTMLButtonElement>("[data-a]", box).forEach((b) =>
          b.addEventListener("click", () => {
            const out = $("#rout", el);
            if ((b.dataset.a === "1") === r.natural) {
              if (!fallo) pts++;
              out.innerHTML = `✅ ¡Eso es! ${r.pista} <button type="button" class="btn small" id="nx">Siguiente →</button>`;
              burst(b, [r.emoji, "✨"]);
              app.snd.right();
              $$<HTMLButtonElement>("[data-a]", box).forEach((x) => (x.disabled = true));
              $("#nx", el).addEventListener("click", () => (i++, show()));
              $<HTMLButtonElement>("#nx", el).focus();
            } else {
              fallo = true;
              shake(b);
              app.snd.wrong();
              out.textContent = "🤔 ¡Casi! Piensa: ¿sale así de la naturaleza o hay que tratarlo?";
            }
          }),
        );
      };
      show();
    },
  };

  return [portada, materias, propiedades1, propiedades2, madera, derivados, nofericos, fericos, reto];
};
