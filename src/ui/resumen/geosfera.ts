/**
 * Presentación de Biología, unidad 2 (La geosfera): una diapositiva por color con
 * algo para tocar (el corte de la Tierra, el laboratorio de Mohs, la fábrica de
 * rocas…) y un mini-reto: ¿qué tipo de roca es? Va en castellano y en valenciano
 * (sigue el idioma elegido en el juego). Todo sale del libro, págs. 36-52, salvo
 * lo marcado con ⚠️, que viene de la ficha de repaso del cole y no sale en el libro.
 */
import type { Tema } from "../../data/schema";
import { confetti } from "../confetti";
import { $, $$ } from "../util";
import {
  CANDIDATOS, CAPAS, CARBONES, EXPLOTACIONES, HERRAMIENTAS, L, MEDIDAS, MOHS, MUESTRAS, OBJETOS, PROCESOS,
  PROCESOS_FICHA, R, RETO_ROCAS, TIPOS, USOS, densidad, durezaMohs, masParecidos, radioA, rayar, type TipoRoca,
} from "./datos-geosfera";
import { burst, shake, wait } from "./fx";
import type { Presentacion, Slide } from "./types";

export const geosfera: Presentacion = (app, subject, unit) => {
  const lang = app.i18n.lang;
  const { tx } = app.i18n;
  const t = (x: { es: string; va?: string }) => L(x, lang);
  const S = (es: string, va: string) => (lang === "va" ? va : es);
  const fmt = (x: number) => x.toLocaleString(lang === "va" ? "ca" : "es", { maximumFractionDigits: 2 });
  const tema = (id: string) => unit.temas.find((th) => th.id === id)!;
  const n = unit.temas.length;
  const head = (th: Tema, i: number, pag: string) =>
    `<p class="kicker">Color ${i} ${S("de", "de")} ${n} · ${S("Libro", "Llibre")}, ${pag}</p>
     <h2><span class="dot" style="background:${th.color}">${th.emoji}</span>${tx(th.nombre)}</h2>`;
  const tipo = (k: TipoRoca) => `<span class="tchip" style="--tc:${TIPOS[k].color}">${TIPOS[k].emoji} ${t(TIPOS[k].nombre)}</span>`;
  /** Recuadro con lo que viene de la ficha de repaso del cole y no sale en el libro. */
  const cole = (es: string, va: string) =>
    `<div class="clave cole">⚠️ <b>${S("Ficha del cole", "Fitxa de l'escola")}</b> <span class="muted">(${S("no sale en el libro", "no apareix al llibre")})</span>: ${S(es, va)}</div>`;

  const portada: Slide = {
    html: `<div class="cover">
        <p class="kicker">${subject.emoji} ${tx(subject.nombre)} · ${S("Lo que tienes que saber", "El que has de saber")}</p>
        <h2>${tx(unit.nombre)}</h2>
        <div class="dots">${unit.temas.map((th) => `<span class="dot" style="background:${th.color}">${th.emoji}</span>`).join("")}</div>
        <p>${S("Un color por diapositiva, con cosas para tocar.<br>Al final, un mini-reto: <b>¿qué tipo de roca es?</b> 🎯", "Un color per diapositiva, amb coses per a tocar.<br>Al final, un mini-repte: <b>quin tipus de roca és?</b> 🎯")}</p>
      </div>`,
  };

  /* ---------- 1. La Tierra por dentro: el corte y el viaje al centro ---------- */
  const cx = 165, cy = 160;
  const half = (r: number) => `M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy} Z`;
  const capas: Slide = {
    color: tema("capas").color,
    html: `${head(tema("capas"), 1, "pp. 36-37")}
      <div class="two">
        <div class="earth"><svg viewBox="0 0 330 175" role="img" aria-label="${S("Corte de la Tierra", "Tall de la Terra")}">
          ${CAPAS.map((c, k) => `<path data-c="${k}" d="${half(radioA(c.desde))}" fill="${c.color}"/>`).join("")}
          <line x1="${cx}" y1="${cy - R - 4}" x2="${cx}" y2="${cy}" class="axis"/>
          <text id="pico" x="${cx}" y="${cy - R}" text-anchor="middle" font-size="20">⛏️</text>
        </svg></div>
        <div class="box">
          <div class="row tabs" id="capas">${CAPAS.map((c, k) => `<button type="button" class="btn small ghost" data-c="${k}" aria-pressed="false">${t(c.nombre)}</button>`).join("")}</div>
          <div class="ficha" id="ficha" aria-live="polite"><p class="muted">${S("Toca una capa 👆 o baja hasta el centro 👇", "Toca una capa 👆 o baixa fins al centre 👇")}</p></div>
          <div><button type="button" class="btn small" id="viaje">⛏️ ${S("Viaje al centro de la Tierra", "Viatge al centre de la Terra")}</button></div>
        </div>
      </div>
      <div class="clave">🧲 ${S("Al principio la Tierra era una bola fundida. Al enfriarse, lo más denso (el <b>hierro</b>) cayó al centro. Cuanto más hondo, <b>más calor</b>.", "Al principi la Terra era una bola fosa. En refredar-se, el més dens (el <b>ferro</b>) va caure al centre. Com més endins, <b>més calor</b>.")}</div>`,
    mount(el, { app, signal }) {
      const pico = $("#pico", el);
      const show = (k: number) => {
        const c = CAPAS[k];
        $$<HTMLButtonElement>("#capas [data-c]", el).forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.c! === k)));
        el.querySelectorAll<SVGPathElement>("path[data-c]").forEach((p) => p.classList.toggle("sel", +p.dataset.c! === k));
        $("#ficha", el).innerHTML = `<h3>${t(c.nombre)}</h3>
          <p>📏 ${c.desde ? `${S("De", "De")} ${c.desde} ${S("a", "a")} ${c.hasta} km` : `${S("De la superficie a", "De la superfície a")} ${c.hasta} km`}</p>
          <p>🧱 ${t(c.estado)}</p><p>🧪 ${t(c.composicion)}</p>${c.temperatura ? `<p>🌡️ ${c.temperatura}</p>` : ""}`;
      };
      const pick = (k: number) => (show(k), pico.setAttribute("y", String(cy - radioA(CAPAS[k].desde) + 16)), app.snd.blip());
      el.addEventListener("click", (e) => {
        const c = (e.target as Element).closest<HTMLElement | SVGElement>("[data-c]");
        if (c) pick(+c.dataset.c!);
      });
      $<HTMLButtonElement>("#viaje", el).addEventListener("click", async (ev) => {
        const b = ev.currentTarget as HTMLButtonElement;
        b.disabled = true;
        for (const [k, c] of CAPAS.entries()) {
          show(k);
          app.snd.tick();
          for (let s = 0; s <= 12; s++) {
            const km = c.desde + ((c.hasta - c.desde) * s) / 12;
            pico.setAttribute("y", String(cy - radioA(km) + 16));
            if (!(await wait(45, signal))) return;
          }
          if (!(await wait(700, signal))) return;
        }
        $("#ficha", el).insertAdjacentHTML("beforeend", `<p class="out">🎯 ${S("¡6371 km: has llegado al centro de la Tierra!", "6371 km: has arribat al centre de la Terra!")}</p>`);
        burst(b, ["🌍", "🔥", "✨"]);
        app.snd.right();
        b.disabled = false;
      });
    },
  };

  /* ---------- 2. Los minerales: ¿es un mineral? ¿de dónde sale? ---------- */
  const minerales: Slide = {
    color: tema("minerales").color,
    html: `${head(tema("minerales"), 2, "p. 38")}
      <p class="idea">${S("Un <b>mineral</b> es un cuerpo <b>sólido</b>, <b>puro</b> y de <b>origen natural</b>.", "Un <b>mineral</b> és un cos <b>sòlid</b>, <b>pur</b> i d'<b>origen natural</b>.")}</p>
      <div class="two">
        <div class="box"><h3>🔎 ${S("¿Es un mineral?", "És un mineral?")}</h3>
          <div class="cands">${CANDIDATOS.map((c, k) => `<div class="cand" data-k="${k}"><span class="em" aria-hidden="true">${c.emoji}</span><b>${t(c.nombre)}</b>
            <span class="row"><button type="button" class="btn small ghost" data-k="${k}" data-v="1">${S("Sí", "Sí")}</button><button type="button" class="btn small ghost" data-k="${k}" data-v="0">No</button></span>
            <span class="why" aria-live="polite"></span></div>`).join("")}</div></div>
        <div class="box"><h3>🏠 ${S("¿De qué mineral sale?", "De quin mineral ix?")}</h3>
          <div class="row tabs" id="objs">${OBJETOS.map((o, k) => `<button type="button" class="btn small ghost" data-o="${k}" aria-pressed="false">${o.emoji} ${t(o.nombre)}</button>`).join("")}</div>
          <p class="out" id="oout" aria-live="polite"></p></div>
      </div>
      ${cole(
        "un mineral también es <b>inorgánico</b> (no lo producen los seres vivos), tiene <b>estructura cristalina</b> (sus partículas se ordenan formando figuras) y <b>composición química definida</b> (siempre las mismas sustancias y en la misma proporción).",
        "un mineral també és <b>inorgànic</b> (no el produeixen els éssers vius), té <b>estructura cristal·lina</b> (les seues partícules s'ordenen formant figures) i <b>composició química definida</b> (sempre les mateixes substàncies i en la mateixa proporció).",
      )}`,
    mount(el, { app }) {
      $$<HTMLButtonElement>(".cand [data-v]", el).forEach((b) =>
        b.addEventListener("click", () => {
          const k = +b.dataset.k!, c = CANDIDATOS[k], ok = (b.dataset.v === "1") === c.mineral, card = $(`.cand[data-k="${k}"]`, el);
          card.className = "cand " + (ok ? "ok" : "ko");
          $(".why", card).innerHTML = `${ok ? "✅" : "❌"} ${c.mineral ? S("Sí es mineral.", "Sí que és mineral.") : S("No es mineral.", "No és mineral.")} ${t(c.porque)}`;
          if (ok) (app.snd.right(), burst(b, [c.emoji, "✨"]));
          else (app.snd.wrong(), shake(card));
        }),
      );
      $$<HTMLButtonElement>("[data-o]", el).forEach((b) =>
        b.addEventListener("click", () => {
          const o = OBJETOS[+b.dataset.o!];
          $$<HTMLButtonElement>("[data-o]", el).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
          $("#oout", el).innerHTML = `${o.emoji} → ${t(o.sale)}`;
          app.snd.blip();
        }),
      );
    },
  };

  /* ---------- 3. Propiedades: laboratorio de Mohs y detective de densidad ---------- */
  const propiedades: Slide = {
    color: tema("propiedades").color,
    html: `${head(tema("propiedades"), 3, "pp. 39-41")}
      <div class="two">
        <div class="box"><h3>🧪 ${S("Laboratorio de dureza (Mohs)", "Laboratori de duresa (Mohs)")}</h3>
          <div class="mohsbar" id="mohs">${MOHS.map((m, k) => `<button type="button" data-m="${k}" aria-pressed="false"><b>${k + 1}</b>${t(m)}</button>`).join("")}</div>
          <div class="row tabs" id="tools">${HERRAMIENTAS.map((h, k) => `<button type="button" class="btn small ghost" data-h="${k}" aria-pressed="false">${h.emoji} ${t(h.nombre)} <small>${fmt(h.dureza)}</small></button>`).join("")}</div>
          <p class="out" id="mout" aria-live="polite">${S("Elige un mineral y con qué lo rayas 👆", "Tria un mineral i amb què el ratlles 👆")}</p></div>
        <div class="box"><h3>⚖️ ${S("Detective de densidad", "Detectiu de densitat")}</h3>
          <p class="formula">${S("densidad", "densitat")} = ${S("masa", "massa")} : ${S("volumen", "volum")}</p>
          <div class="row tabs" id="samples">${MUESTRAS.map((m) => `<button type="button" class="btn small ghost" data-s="${m.id}" aria-pressed="false">🪨 ${S("Muestra", "Mostra")} ${m.id}</button>`).join("")}</div>
          <div class="dout" id="dout" aria-live="polite"><span class="muted">${S("¿Cuál es la pirita? (ej. 39)", "Quina és la pirita? (act. 39)")}</span></div></div>
      </div>
      <div class="clave">🎨 ${S("El color puede engañar, la <b>raya</b> no: la hematites cambia de color, pero su raya <b>siempre es roja</b>.", "El color pot enganyar, la <b>ratlla</b> no: l'hematites canvia de color, però la ratlla <b>sempre és roja</b>.")}</div>
      ${cole(
        "<b>fragilidad</b> = se rompe fácilmente; <b>tenacidad</b> = no se rompe con facilidad. ¡No las confundas con la <b>dureza</b>, que es la resistencia a ser rayado!",
        "<b>fragilitat</b> = es trenca fàcilment; <b>tenacitat</b> = no es trenca amb facilitat. No les confongues amb la <b>duresa</b>, que és la resistència a ser ratllat!",
      )}`,
    mount(el, { app, signal }) {
      let m = -1, h = -1;
      const judge = () => {
        $$<HTMLButtonElement>("#mohs [data-m]", el).forEach((b) => {
          b.setAttribute("aria-pressed", String(+b.dataset.m! === m));
          b.classList.toggle("soft", h >= 0 && durezaMohs(+b.dataset.m!) < HERRAMIENTAS[h].dureza);
        });
        $$<HTMLButtonElement>("#tools [data-h]", el).forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.h! === h)));
        if (m < 0 || h < 0) return;
        const tool = HERRAMIENTAS[h], dm = durezaMohs(m), min = t(MOHS[m]), out = $("#mout", el);
        const r = rayar(tool.dureza, dm);
        const a = `${tool.emoji} ${t(tool.nombre)} (${fmt(tool.dureza)})`, b = `${min} (${dm})`;
        out.innerHTML =
          r === "raya"
            ? `✅ ${a} &gt; ${b}: ${S("¡lo raya!", "el ratlla!")}`
            : r === "no"
              ? `❌ ${a} &lt; ${b}: ${S("no lo raya", "no el ratlla")}`
              : `🤝 ${a} = ${b}: ${S("misma dureza", "mateixa duresa")}`;
        r === "raya" ? app.snd.right() : r === "no" ? (app.snd.wrong(), shake(out)) : app.snd.blip();
      };
      el.addEventListener("click", (e) => {
        const b = (e.target as Element).closest<HTMLButtonElement>("[data-m],[data-h]");
        if (!b) return;
        if (b.dataset.m !== undefined) m = +b.dataset.m;
        else h = +b.dataset.h!;
        judge();
      });
      let run = 0;
      $$<HTMLButtonElement>("[data-s]", el).forEach((b) =>
        b.addEventListener("click", async () => {
          const me = ++run, s = MUESTRAS.find((x) => x.id === b.dataset.s)!, d = densidad(s.masa, s.volumen);
          $$<HTMLButtonElement>("[data-s]", el).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
          const out = $("#dout", el);
          const lines = [
            `⚖️ ${S("Masa", "Massa")}: <b>${fmt(s.masa)} g</b>`,
            `💧 ${S("Volumen", "Volum")}: <b>${fmt(s.volumen)} cm<sup>3</sup></b>`,
            `🧮 ${fmt(s.masa)} : ${fmt(s.volumen)} ${Number.isInteger(d * 100) ? "=" : "≈"} <b>${fmt(d)} g/cm<sup>3</sup></b>`,
          ];
          out.innerHTML = "";
          for (const l of lines) {
            out.insertAdjacentHTML("beforeend", `<p>${l}</p>`);
            app.snd.tick();
            if (!(await wait(450, signal)) || me !== run) return;
          }
          const best = masParecidos(d).map((f) => t(f.nombre));
          const pirita = best.includes(S("Pirita", "Pirita"));
          out.insertAdjacentHTML("beforeend", `<p class="out">${pirita ? "🎯" : "🔎"} ${S("Se parece a", "S'assembla a")}: <b>${best.join(", ")}</b>${pirita ? ` — ${S("¡es la pirita!", "és la pirita!")}` : ""}</p>`);
          if (pirita) (app.snd.right(), burst(b, ["🪨", "⭐", "✨"]));
          else app.snd.blip();
        }),
      );
    },
  };

  /* ---------- 4. El origen de las rocas: la fábrica de rocas ---------- */
  const tipos: Slide = {
    color: tema("tipos").color,
    html: `${head(tema("tipos"), 4, "pp. 42-43")}
      <p class="idea">${S("Las <b>rocas</b> son mezclas de minerales. Según cómo se forman, hay <b>3 tipos</b>. Elige un camino:", "Les <b>roques</b> són mescles de minerals. Segons com es formen, n'hi ha <b>3 tipus</b>. Tria un camí:")}</p>
      <div class="row tabs" id="procs">${PROCESOS.map((p, k) => `<button type="button" class="btn small ghost" data-p="${k}" aria-pressed="false">${t(p.boton)}</button>`).join("")}</div>
      <div class="steps" id="steps" aria-live="polite"></div>
      <div class="clave">🔁 ${S("Ciclo de las rocas: si una roca se calienta muchísimo, se <b>funde</b> y vuelve a ser <b>magma</b>.", "Cicle de les roques: si una roca s'escalfa moltíssim, es <b>fon</b> i torna a ser <b>magma</b>.")}</div>
      <div class="box"><h3>📍 ${S("¿Dónde ocurre? ¿En la superficie o en el interior de la corteza?", "On ocorre? En la superfície o en l'interior de l'escorça?")}</h3>
        <p class="small">⚠️ ${S("Ficha del cole: los nombres <b>meteorización</b> y <b>diagénesis</b> no salen en el libro.", "Fitxa de l'escola: els noms <b>meteorització</b> i <b>diagènesi</b> no apareixen al llibre.")}</p>
        <div class="cands">${PROCESOS_FICHA.map((p, k) => `<div class="cand" data-f="${k}"><span class="em" aria-hidden="true">${p.emoji}</span><b>${t(p.nombre)}${p.libro ? "" : " ⚠️"}</b><span class="small">${t(p.cambio)}</span>
          <span class="row"><button type="button" class="btn small ghost" data-f="${k}" data-w="superficie">☀️ ${S("Superficie", "Superfície")}</button><button type="button" class="btn small ghost" data-f="${k}" data-w="interior">⬇️ Interior</button></span>
          <span class="why" aria-live="polite"></span></div>`).join("")}</div></div>`,
    mount(el, { app, signal }) {
      $$<HTMLButtonElement>("[data-w]", el).forEach((b) =>
        b.addEventListener("click", () => {
          const k = +b.dataset.f!, p = PROCESOS_FICHA[k], ok = b.dataset.w === p.donde, card = $(`.cand[data-f="${k}"]`, el);
          card.className = "cand " + (ok ? "ok" : "ko");
          $(".why", card).innerHTML = `${ok ? "✅" : "❌"} ${p.donde === "superficie" ? S("En la superficie.", "En la superfície.") : S("En el interior.", "En l'interior.")} ${t(p.porque)}`;
          if (ok) (app.snd.right(), burst(b, [p.emoji, "✨"]));
          else (app.snd.wrong(), shake(card));
        }),
      );
      let run = 0;
      $$<HTMLButtonElement>("[data-p]", el).forEach((b) =>
        b.addEventListener("click", async () => {
          const me = ++run, p = PROCESOS[+b.dataset.p!], box = $("#steps", el);
          $$<HTMLButtonElement>("[data-p]", el).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
          box.innerHTML = "";
          for (const [k, [em, txt]] of p.pasos.entries()) {
            box.insertAdjacentHTML("beforeend", `${k ? `<span class="sarrow" aria-hidden="true">→</span>` : ""}<span class="step"><span class="em" aria-hidden="true">${em}</span><span>${t(txt)}</span></span>`);
            app.snd.tick();
            if (!(await wait(650, signal)) || me !== run) return;
          }
          box.insertAdjacentHTML("beforeend", `<span class="sarrow" aria-hidden="true">→</span><span class="step res" style="--tc:${TIPOS[p.tipo].color}">${tipo(p.tipo)}<span>${t(p.resultado)}</span></span>`);
          app.snd.right();
        }),
      );
    },
  };

  /* ---------- 5. Las rocas y su utilidad: ¿de qué está hecho? y el carbón ---------- */
  const utiles: Slide = {
    color: tema("utiles").color,
    html: `${head(tema("utiles"), 5, "pp. 44-47")}
      <div class="two">
        <div class="box"><h3>🏙️ ${S("¿De qué roca está hecho?", "De quina roca està fet?")}</h3>
          <div class="usos">${USOS.map((u, k) => `<button type="button" class="uso" data-u="${k}"><span class="em" aria-hidden="true">${u.emoji}</span><span>${t(u.que)}</span><b class="ans"></b></button>`).join("")}</div></div>
        <div class="box"><h3>⚫ ${S("El carbón: de turba a antracita", "El carbó: de torba a antracita")}</h3>
          <p class="small">${S("Árboles de zonas pantanosas quedaron enterrados; sin oxígeno, no se pudrieron y se transformaron poco a poco.", "Arbres de zones pantanoses van quedar enterrats; sense oxigen, no es van podrir i es van transformar a poc a poc.")}</p>
          <div class="coal" id="coal">${CARBONES.map((c, k) => `<span data-k="${k}" style="--c:${c.color}">${t(c.nombre)}</span>`).join(`<i aria-hidden="true">→</i>`)}</div>
          <div class="energy" aria-hidden="true"><span id="ebar"></span></div>
          <div><button type="button" class="btn small" id="years">⏳ ${S("Pasan millones de años", "Passen milions d'anys")}</button></div>
          <p class="out small" id="cout" aria-live="polite"></p>
          <p class="small">🛢️ ${S("El <b>petróleo</b> es la <b>única roca líquida</b>: viene de microorganismos del fondo del mar.", "El <b>petroli</b> és l'<b>única roca líquida</b>: ve de microorganismes del fons del mar.")}</p></div>
      </div>
      ${cole(
        "el <b>gabro</b> y la <b>sienita</b> son rocas <b>magmáticas plutónicas</b>, como el granito. Y el <b>conglomerado</b> es una roca <b>heterogénea</b>: se ven trozos de rocas distintas.",
        "el <b>gabre</b> i la <b>sienita</b> són roques <b>magmàtiques plutòniques</b>, com el granit. I el <b>conglomerat</b> és una roca <b>heterogènia</b>: s'hi veuen fragments de roques diferents.",
      )}`,
    mount(el, { app }) {
      const seen = new Set<number>();
      $$<HTMLButtonElement>("[data-u]", el).forEach((b) =>
        b.addEventListener("click", () => {
          const k = +b.dataset.u!, u = USOS[k];
          b.classList.add("on");
          $(".ans", b).innerHTML = `${t(u.roca)} ${tipo(u.tipo)}`;
          seen.add(k);
          if (seen.size === USOS.length) (app.snd.right(), burst(b, ["🧱", "🏛️", "✨"]));
          else app.snd.blip();
        }),
      );
      let k = -1;
      $<HTMLButtonElement>("#years", el).addEventListener("click", (e) => {
        k = Math.min(k + 1, CARBONES.length - 1);
        $$("#coal span", el).forEach((s) => s.classList.toggle("on", +(s as HTMLElement).dataset.k! <= k));
        $("#ebar", el).style.width = `${((k + 1) / CARBONES.length) * 100}%`;
        $("#cout", el).innerHTML = `<b>${t(CARBONES[k].nombre)}</b>: ${t(CARBONES[k].nota)}`;
        if (k === CARBONES.length - 1) ((e.currentTarget as HTMLButtonElement).disabled = true, app.snd.right());
        else app.snd.blip();
      });
    },
  };

  /* ---------- 6. Minería: explotaciones y medidas (As Pontes) ---------- */
  const mineria: Slide = {
    color: tema("mineria").color,
    html: `${head(tema("mineria"), 6, "pp. 48-49")}
      <div class="mines">${EXPLOTACIONES.map((e) => `<div class="mine"><span class="em" aria-hidden="true">${e.emoji}</span><b>${t(e.nombre)}</b><span>${t(e.que)}</span><span class="muted">📍 ${t(e.ejemplo)}</span></div>`).join("")}</div>
      <div class="box"><h3>🕰️ As Pontes (${S("A Coruña", "la Corunya")}): ${S("mina de lignito de 1972 a 2007", "mina de lignit de 1972 a 2007")}</h3>
        <div class="row tabs" id="meds">${MEDIDAS.map((m, k) => `<button type="button" class="btn small ghost" data-d="${k}" aria-pressed="false">${t(m.cuando)}</button>`).join("")}</div>
        <div class="scene" id="scene" aria-hidden="true"></div>
        <p class="out" id="dout" aria-live="polite"></p></div>
      <div class="clave">⚠️ ${S("Impactos: fugas tóxicas (<b>Aznalcóllar, 1998</b>) y polvo en los pulmones de los mineros. Rocas y minerales <b>no son renovables</b>: ♻️ el reciclaje ayuda.", "Impactes: fugues tòxiques (<b>Aznalcóllar, 1998</b>) i pols als pulmons dels miners. Roques i minerals <b>no són renovables</b>: ♻️ el reciclatge ajuda.")}</div>`,
    mount(el, { app }) {
      const show = (k: number) => {
        const m = MEDIDAS[k];
        $$<HTMLButtonElement>("[data-d]", el).forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.d! === k)));
        $("#scene", el).textContent = m.escena;
        $("#dout", el).innerHTML = `<b style="color:${m.color}">${t(m.nombre)}</b>: ${t(m.que)}${k === 2 ? ` ${S("As Pontes se recuperó con praderas, bosques y charcas.", "As Pontes es va recuperar amb praderies, boscos i tolls.")}` : ""}`;
      };
      $$<HTMLButtonElement>("[data-d]", el).forEach((b) => b.addEventListener("click", () => (show(+b.dataset.d!), app.snd.blip())));
      show(0);
    },
  };

  /* ---------- Mini-reto: ¿qué tipo de roca es? ---------- */
  const reto: Slide = {
    color: "#FF7AB6",
    html: `<p class="kicker">🎯 Mini-${S("reto", "repte")} · ${S("Libro", "Llibre")}, pp. 42-47</p>
      <h2>${S("¿Qué tipo de roca es?", "Quin tipus de roca és?")}</h2>
      <div id="reto"></div>`,
    mount(el, { app }) {
      let i = 0, pts = 0, fallo = false;
      const total = RETO_ROCAS.length, box = $("#reto", el);
      const show = () => {
        if (i === total) {
          const top = pts >= total - 1;
          box.innerHTML = `<div class="reto-q fin"><span class="em">${top ? "🏆" : "💪"}</span>${pts} ${S("de", "de")} ${total} ${S("a la primera", "a la primera")}</div>
            <p class="rstars fin" aria-label="${pts} / ${total}">${"⭐".repeat(pts)}${"☆".repeat(total - pts)}</p>
            <div class="fin"><button type="button" class="btn small ghost" id="again">↺ ${S("Otra vez", "Una altra vegada")}</button></div>`;
          $("#again", el).addEventListener("click", () => ((i = 0), (pts = 0), show()));
          if (top) (app.snd.win(), confetti(Object.values(TIPOS).map((x) => x.color).concat("#FFD23F", "#4ADE80")));
          return;
        }
        const r = RETO_ROCAS[i];
        fallo = false;
        box.innerHTML = `<p class="muted">${S("Roca", "Roca")} ${i + 1} ${S("de", "de")} ${total} <span class="rstars mini">${"⭐".repeat(pts)}</span></p>
          <div class="reto-q"><span class="em" aria-hidden="true">${r.emoji}</span><b>${t(r.nombre)}</b></div>
          <div class="reto-a three">${(Object.keys(TIPOS) as TipoRoca[]).map((k) => `<button type="button" data-a="${k}" style="--tc:${TIPOS[k].color}">${TIPOS[k].emoji} ${t(TIPOS[k].nombre)}</button>`).join("")}</div>
          <p class="out" id="rout" aria-live="polite"></p>`;
        $$<HTMLButtonElement>("[data-a]", box).forEach((b) =>
          b.addEventListener("click", () => {
            const out = $("#rout", el);
            if (b.dataset.a === r.tipo) {
              if (!fallo) pts++;
              out.innerHTML = `✅ ${S("¡Eso es!", "Això és!")} ${t(r.pista)} <button type="button" class="btn small" id="nx">${S("Siguiente →", "Següent →")}</button>`;
              burst(b, [r.emoji, "✨"]);
              app.snd.right();
              $$<HTMLButtonElement>("[data-a]", box).forEach((x) => (x.disabled = true));
              $("#nx", el).addEventListener("click", () => (i++, show()));
              $<HTMLButtonElement>("#nx", el).focus();
            } else {
              fallo = true;
              shake(b);
              app.snd.wrong();
              out.textContent = `🤔 ${S("Casi… Piensa: ¿magma, sedimentos o una roca transformada?", "Quasi… Pensa: magma, sediments o una roca transformada?")}`;
            }
          }),
        );
      };
      show();
    },
  };

  return [portada, capas, minerales, propiedades, tipos, utiles, mineria, reto];
};
