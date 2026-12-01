/**
 * Presentación de Inglés, Unit 2 (My week): una diapositiva por color con algo para tocar
 * (las rutinas, los días y las preposiciones de tiempo, la máquina de frases, las tareas de
 * casa, la tabla de Sofia y Jayden y el diálogo para quedar) y un mini-reto: ¿Do o Does? ¿don't o doesn't?
 * Solo en castellano (el contenido que se aprende está en inglés). Libro, págs. 20-31.
 */
import type { Tema } from "../../data/schema";
import { confetti } from "../confetti";
import { $, $$ } from "../util";
import {
  ACCIONES, ANDBUT, CUANDO, DIALOGO, DIAS, PREPOS, RETO, RUTINAS, SUJETOS, TABLA, TAREAS, VERBO_COLOR,
  conPunto, frase, preguntaCorta, type Quien, type Verbo,
} from "./datos-myweek";
import { burst, shake } from "./fx";
import type { Presentacion, Slide } from "./types";

/** Mezcla fija (siempre igual): así los días no salen en orden y las pruebas son previsibles. */
const barajar = (xs: number[]) => [3, 0, 5, 1, 6, 2, 4].filter((k) => k < xs.length).map((k) => xs[k]);

export const myweek: Presentacion = (app, subject, unit) => {
  const { tx } = app.i18n;
  const tema = (id: string) => unit.temas.find((th) => th.id === id)!;
  const n = unit.temas.length;
  const head = (th: Tema, i: number, pag: string) =>
    `<p class="kicker">Color ${i} de ${n} · Libro, ${pag}</p>
     <h2><span class="dot" style="background:${th.color}">${th.emoji}</span>${tx(th.nombre)}</h2>`;
  const verbo = (v: Verbo) => `<span class="tchip" style="--tc:${VERBO_COLOR[v]}">${v}</span>`;
  /** Pinta la palabra do/get/go/have de una rutina con su color. */
  const enColor = (en: string, v: Verbo) => en.replace(new RegExp(`^${v}\\b`), `<b style="color:${VERBO_COLOR[v]}">${v}</b>`);

  const portada: Slide = {
    html: `<div class="cover">
        <p class="kicker">${subject.emoji} ${tx(subject.nombre)} · Lo que tienes que saber</p>
        <h2>${tx(unit.nombre)}</h2>
        <div class="dots">${unit.temas.map((th) => `<span class="dot" style="background:${th.color}">${th.emoji}</span>`).join("")}</div>
        <p>Un color por diapositiva, con cosas para tocar.<br>Al final, un mini-reto: <b>¿Do o Does? ¿don't o doesn't?</b> 🎯</p>
      </div>`,
  };

  /* ---------- 1. Daily routines: dale la vuelta a las tarjetas ---------- */
  const routines: Slide = {
    color: tema("routines").color,
    html: `${head(tema("routines"), 1, "p. 21")}
      <p class="idea">¿Cómo se dice en inglés? Toca cada tarjeta 👇 o elige un verbo:</p>
      <div class="row tabs" id="verbos">${(["do", "get", "go", "have"] as Verbo[]).map((v) => `<button type="button" class="btn small ghost" data-v="${v}" aria-pressed="false">${v}</button>`).join("")}</div>
      <div class="usos" id="ruts">${RUTINAS.map((r, k) => `<button type="button" class="uso" data-r="${k}"><span class="em" aria-hidden="true">${r.emoji}</span><span>${r.es}</span><b class="ans"></b></button>`).join("")}</div>
      <div class="clave">🕖 <b>at</b> + hora, <b>on</b> + día: I get up <b>at 6.45 on Mondays</b>. I have breakfast at 9.30 <b>at the weekend</b>.</div>`,
    mount(el, { app }) {
      const seen = new Set<number>();
      const reveal = (k: number) => {
        const r = RUTINAS[k], b = $(`[data-r="${k}"]`, el);
        b.classList.add("on");
        $(".ans", b).innerHTML = enColor(r.en, r.verbo);
        seen.add(k);
      };
      $$<HTMLButtonElement>("[data-r]", el).forEach((b) =>
        b.addEventListener("click", () => {
          reveal(+b.dataset.r!);
          if (seen.size === RUTINAS.length) (app.snd.right(), burst(b, ["⏰", "⭐", "✨"]));
          else app.snd.blip();
        }),
      );
      $$<HTMLButtonElement>("[data-v]", el).forEach((b) =>
        b.addEventListener("click", () => {
          const v = b.dataset.v as Verbo;
          $$<HTMLButtonElement>("[data-v]", el).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
          RUTINAS.forEach((r, k) => {
            $(`[data-r="${k}"]`, el).classList.toggle("hl", r.verbo === v);
            if (r.verbo === v) reveal(k);
          });
          app.snd.blip();
        }),
      );
    },
  };

  /* ---------- 2. Time: los días de la semana + in / at / on / every ---------- */
  const time: Slide = {
    color: tema("time").color,
    html: `${head(tema("time"), 2, "pp. 21, 24 y 27")}
      <div class="two">
        <div class="box"><h3>📅 Ordena la semana: toca de lunes a domingo</h3>
          <div class="row tabs" id="dias">${barajar(DIAS.map((d, k) => k)).map((k) => `<button type="button" class="btn small ghost" data-d="${k}">${DIAS[k].en}</button>`).join("")}</div>
          <div class="week" id="week" aria-live="polite"></div>
          <p class="small muted">Los días van con <b>mayúscula</b> y con <b>on</b>: on Mondays.</p></div>
        <div class="box"><h3>⏱️ ¿in, at, on o every?</h3>
          ${CUANDO.map((c, k) => `<div class="cand prep" data-c="${k}"><span><b class="hueco">___</b> ${c.que}</span>
            <span class="row">${PREPOS.map((p) => `<button type="button" class="btn small ghost" data-c="${k}" data-p="${p}">${p}</button>`).join("")}</span>
            <span class="why" aria-live="polite"></span></div>`).join("")}</div>
      </div>
      <div class="clave">⏰ <b>at</b> + hora / lunchtime / the weekend · <b>on</b> + día · <b>in</b> the morning / afternoon / evening · <b>every</b> day (sin preposición)</div>`,
    mount(el, { app }) {
      let next = 0;
      const week = $("#week", el);
      $$<HTMLButtonElement>("#dias [data-d]", el).forEach((b) =>
        b.addEventListener("click", () => {
          const k = +b.dataset.d!;
          if (k !== next) {
            app.snd.wrong();
            shake(b);
            return;
          }
          b.disabled = true;
          week.insertAdjacentHTML("beforeend", `<span><b>${DIAS[k].en}</b> ${DIAS[k].es}</span>`);
          next++;
          if (next === DIAS.length) (app.snd.right(), burst(b, ["📅", "⭐", "✨"]));
          else app.snd.blip();
        }),
      );
      $$<HTMLButtonElement>(".prep [data-p]", el).forEach((b) =>
        b.addEventListener("click", () => {
          const k = +b.dataset.c!, c = CUANDO[k], ok = b.dataset.p === c.ok, card = $(`.prep[data-c="${k}"]`, el);
          card.classList.toggle("ok", ok);
          card.classList.toggle("ko", !ok);
          if (ok) $(".hueco", card).textContent = c.ok;
          $(".why", card).textContent = ok ? `✅ ${c.nota}` : "❌ Prueba otra";
          if (ok) app.snd.right();
          else (app.snd.wrong(), shake(card));
        }),
      );
    },
  };

  /* ---------- 3. Present simple +/–: la máquina de frases ---------- */
  const afirmativa: Slide = {
    color: tema("afirmativa").color,
    html: `${head(tema("afirmativa"), 3, "p. 23")}
      <div class="box"><h3>🛠️ Máquina de frases</h3>
        <div class="row tabs" id="suj">${SUJETOS.map((s, k) => `<button type="button" class="btn small ghost" data-s="${k}" aria-pressed="${k === 3}">${s.en}</button>`).join("")}</div>
        <div class="row tabs" id="acc">${ACCIONES.map((a, k) => `<button type="button" class="btn small ghost" data-a="${k}" aria-pressed="${k === 0}">${a.verbo}</button>`).join("")}</div>
        <div class="row tabs" id="pol"><button type="button" class="btn small ghost" data-p="0" aria-pressed="true">➕ afirmativa</button><button type="button" class="btn small ghost" data-p="1" aria-pressed="false">➖ negativa</button></div>
        <p class="frase" id="frase" aria-live="polite"></p>
        <p class="out small" id="regla"></p></div>
      <div class="clave">✏️ Con <b>he / she / it</b> el verbo lleva <b>-s</b> (works, goes, watches, tidies, <b>has</b>). En negativa, <b>doesn't</b> + verbo <b>sin -s</b>.</div>`,
    mount(el, { app }) {
      let s = 3, a = 0, neg = false;
      const show = () => {
        const f = frase(SUJETOS[s], ACCIONES[a], neg), tercera = SUJETOS[s].tercera;
        $("#frase", el).innerHTML = `${f.sujeto} ${f.aux ? `<b class="hl">${f.aux}</b> ` : ""}${tercera && !neg ? `<b class="hl">${f.verbo}</b>` : f.verbo} ${conPunto(f.resto)}`;
        $("#regla", el).textContent = neg
          ? tercera ? "he / she / it → doesn't + verbo sin -s" : "I / you / we / they → don't + verbo"
          : tercera ? "he / she / it → verbo + s" : "I / you / we / they → verbo tal cual";
        $$<HTMLButtonElement>("#suj [data-s]", el).forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.s! === s)));
        $$<HTMLButtonElement>("#acc [data-a]", el).forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.a! === a)));
        $$<HTMLButtonElement>("#pol [data-p]", el).forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.p === "1") === neg)));
      };
      el.addEventListener("click", (e) => {
        const b = (e.target as Element).closest<HTMLButtonElement>("[data-s],[data-a],[data-p]");
        if (!b) return;
        if (b.dataset.s !== undefined) s = +b.dataset.s;
        else if (b.dataset.a !== undefined) a = +b.dataset.a;
        else neg = b.dataset.p === "1";
        show();
        app.snd.blip();
      });
      show();
    },
  };

  /* ---------- 4. Chores: ¿qué significa? ---------- */
  const chores: Slide = {
    color: tema("chores").color,
    html: `${head(tema("chores"), 4, "p. 24")}
      <p class="idea">🧹 ¿Qué significa? Toca cada tarea:</p>
      <div class="usos">${TAREAS.map((t, k) => `<button type="button" class="uso" data-t="${k}"><span class="em" aria-hidden="true">${t.emoji}</span><b>${t.en}</b><span class="ans"></span></button>`).join("")}</div>
      <div class="clave">⚠️ Hacer la cama es <b>make</b> my bed (¡no do!). <b>wash up</b> = fregar; <b>dry the dishes</b> = secar los platos.</div>`,
    mount(el, { app }) {
      const seen = new Set<number>();
      $$<HTMLButtonElement>("[data-t]", el).forEach((b) =>
        b.addEventListener("click", () => {
          const t = TAREAS[+b.dataset.t!];
          b.classList.add("on");
          $(".ans", b).textContent = t.es;
          seen.add(+b.dataset.t!);
          if (seen.size === TAREAS.length) (app.snd.right(), burst(b, ["🧹", "⭐", "✨"]));
          else app.snd.blip();
        }),
      );
    },
  };

  /* ---------- 5. Questions and short answers: la tabla de Sofia y Jayden ---------- */
  const QUIEN: [Quien, string][] = [["sofia", "Sofia"], ["jayden", "Jayden"], ["ambos", "Sofia and Jayden"]];
  const preguntas: Slide = {
    color: tema("preguntas").color,
    html: `${head(tema("preguntas"), 5, "p. 25")}
      <p class="idea">Toca una casilla ✓ / ✗ y verás la <b>pregunta</b> y la <b>respuesta corta</b>.</p>
      <div class="sjwrap"><table class="sj">
        <thead><tr><th></th>${QUIEN.map(([, nm]) => `<th>${nm}</th>`).join("")}</tr></thead>
        <tbody>${TABLA.map((f, k) => `<tr><th>${f.he.replace(" his ", " his / her ")}</th>${QUIEN.map(([q]) => {
          const pc = preguntaCorta(f, q), si = q === "ambos" ? f.sofia : q === "sofia" ? f.sofia : f.jayden;
          return pc ? `<td><button type="button" data-f="${k}" data-q="${q}" aria-pressed="false">${si ? "✓" : "✗"}</button></td>` : `<td class="muted">—</td>`;
        }).join("")}</tr>`).join("")}</tbody></table></div>
      <div class="qa-out" id="qout" aria-live="polite"><span class="muted">👆 Elige una casilla</span></div>
      <div class="clave">❓ <b>Do</b> I / you / we / they…? · <b>Does</b> he / she / it + verbo <b>sin -s</b>? → Yes, she <b>does</b>. / No, they <b>don't</b>.</div>`,
    mount(el, { app }) {
      $$<HTMLButtonElement>("[data-f]", el).forEach((b) =>
        b.addEventListener("click", () => {
          const pc = preguntaCorta(TABLA[+b.dataset.f!], b.dataset.q as Quien)!;
          $$<HTMLButtonElement>("[data-f]", el).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
          $("#qout", el).innerHTML = `<p>🙋 ${pc.pregunta}</p><p class="ans">💬 ${pc.respuesta}</p>`;
          app.snd.blip();
        }),
      );
    },
  };

  /* ---------- 6. Make arrangements (diálogo) + and / but ---------- */
  const arrangements: Slide = {
    color: tema("arrangements").color,
    html: `${head(tema("arrangements"), 6, "pp. 26-28")}
      <div class="two">
        <div class="box"><h3>💬 Completa el diálogo (ej. 7)</h3>
          <div class="dlg" id="dlg" aria-live="polite"></div>
          <div class="row tabs" id="dopts"></div></div>
        <div class="box"><h3>🔗 ¿and o but? (p. 28)</h3>
          ${ANDBUT.map((x, k) => `<div class="cand ab" data-k="${k}"><span>${x.a} <b class="hueco">___</b> ${x.b}</span>
            <span class="row"><button type="button" class="btn small ghost" data-k="${k}" data-w="and">and</button><button type="button" class="btn small ghost" data-k="${k}" data-w="but">but</button></span></div>`).join("")}
          <p class="small muted"><b>and</b> = da más información · <b>but</b> = contrasta</p></div>
      </div>
      <div class="clave">🤝 Ser amable al decir que no: «<b>I would love to. But I can't today. I'm really sorry.</b>»</div>`,
    mount(el, { app }) {
      let i = 0;
      const dlg = $("#dlg", el), opts = $("#dopts", el);
      const linea = (l: (typeof DIALOGO)[number], relleno: string) =>
        `<b>${l.quien}</b> ${l.texto ?? `${l.antes ?? ""}${relleno}${l.despues ?? ""}`}`;
      const avanza = () => {
        while (i < DIALOGO.length && !DIALOGO[i].hueco) dlg.insertAdjacentHTML("beforeend", `<p>${linea(DIALOGO[i++], "")}</p>`);
        if (i === DIALOGO.length) {
          opts.innerHTML = `<span class="out">🎉 ¡Quedan el sábado a las 10!</span>`;
          return;
        }
        const l = DIALOGO[i];
        dlg.insertAdjacentHTML("beforeend", `<p class="cur">${linea(l, `<b class="hueco">___</b>`)}</p>`);
        const ops = [l.hueco!, ...l.otras!].sort();
        opts.innerHTML = ops.map((o) => `<button type="button" class="btn small ghost" data-d="${o}">${o}</button>`).join("");
      };
      opts.addEventListener("click", (e) => {
        const b = (e.target as Element).closest<HTMLButtonElement>("[data-d]");
        if (!b) return;
        if (b.dataset.d === DIALOGO[i].hueco) {
          const cur = $(".cur", dlg);
          $(".hueco", cur).textContent = DIALOGO[i].hueco!;
          cur.classList.remove("cur");
          i++;
          app.snd.right();
          avanza();
          if (i === DIALOGO.length) burst(opts, ["🛍️", "🎉", "✨"]);
        } else (app.snd.wrong(), shake(b));
      });
      avanza();
      $$<HTMLButtonElement>(".ab [data-w]", el).forEach((b) =>
        b.addEventListener("click", () => {
          const k = +b.dataset.k!, x = ANDBUT[k], ok = b.dataset.w === x.ok, card = $(`.ab[data-k="${k}"]`, el);
          card.classList.toggle("ok", ok);
          card.classList.toggle("ko", !ok);
          if (ok) ($(".hueco", card).textContent = x.ok, app.snd.right());
          else (app.snd.wrong(), shake(card));
        }),
      );
    },
  };

  /* ---------- Mini-reto: ¿Do o Does? ¿don't o doesn't? ---------- */
  const reto: Slide = {
    color: "#4ADE80",
    html: `<p class="kicker">🎯 Mini-reto · Libro, pp. 23, 25 y 31</p>
      <h2>¿Do o Does? ¿don't o doesn't?</h2>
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
        box.innerHTML = `<p class="muted">Frase ${i + 1} de ${total} <span class="rstars mini">${"⭐".repeat(pts)}</span></p>
          <div class="reto-q"><b>${r.frase.replace("___", "<span class=\"hueco\">___</span>")}</b></div>
          <div class="reto-a"><button type="button" class="a-mcm" data-a="a">${r.a}</button><button type="button" class="a-mcd" data-a="b">${r.b}</button></div>
          <p class="out" id="rout" aria-live="polite"></p>`;
        $$<HTMLButtonElement>("[data-a]", box).forEach((b) =>
          b.addEventListener("click", () => {
            const out = $("#rout", el);
            if (b.dataset.a === r.ok) {
              if (!fallo) pts++;
              $(".hueco", box).textContent = r.ok === "a" ? r.a : r.b;
              out.innerHTML = `✅ ¡Eso es! ${r.pista} <button type="button" class="btn small" id="nx">Siguiente →</button>`;
              burst(b, ["⭐", "✨"]);
              app.snd.right();
              $$<HTMLButtonElement>("[data-a]", box).forEach((x) => (x.disabled = true));
              $("#nx", el).addEventListener("click", () => (i++, show()));
              $<HTMLButtonElement>("#nx", el).focus();
            } else {
              fallo = true;
              shake(b);
              app.snd.wrong();
              out.textContent = "🤔 Casi… ¿Quién es el sujeto? ¿I / you / we / they o he / she / it?";
            }
          }),
        );
      };
      show();
    },
  };

  return [portada, routines, time, afirmativa, chores, preguntas, arrangements, reto];
};
