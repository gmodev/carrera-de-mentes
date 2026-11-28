/**
 * Presentación de Matemáticas, unidad 3 (Divisibilidad): una diapositiva por color
 * con un ejemplo del libro para tocar, el duelo mín.c.m. 🆚 máx.c.d. y un mini-reto.
 * El texto está solo en español (así se decidió para Matemáticas).
 */
import type { Tema } from "../../data/schema";
import { confetti } from "../confetti";
import { $, $$ } from "../util";
import { EJEMPLOS_MCD, EJEMPLOS_MCM, PAREJAS_DUELO, RETO, nombreOp, resultado } from "./datos-divisibilidad";
import { burst, shake, wait } from "./fx";
import { factorize, fmtFactors, gcd, gcdFactors, lcm, lcmFactors, TRUCOS } from "./mates";
import type { Ctx, Presentacion, Slide } from "./types";

const MCM = "#4ADE80";
const MCD = "#B79CFF";

export const divisibilidad: Presentacion = (app, subject, unit) => {
  const { tx } = app.i18n;
  const tema = (id: string) => unit.temas.find((t) => t.id === id)!;
  const n = unit.temas.length;
  const head = (t: Tema, i: number, pag: string) =>
    `<p class="kicker">Color ${i} de ${n} · Libro, ${pag}</p>
     <h2><span class="dot" style="background:${t.color}">${t.emoji}</span>${tx(t.nombre)}</h2>`;
  const tabs = (labels: string[], cur: number) =>
    labels.map((l, i) => `<button type="button" class="btn small ghost" data-k="${i}" aria-pressed="${i === cur}">${l}</button>`).join("");

  const portada: Slide = {
    html: `<div class="cover">
        <p class="kicker">${subject.emoji} ${tx(subject.nombre)} · Lo que tienes que saber</p>
        <h2>${tx(unit.nombre)}</h2>
        <div class="dots">${unit.temas.map((t) => `<span class="dot" style="background:${t.color}">${t.emoji}</span>`).join("")}</div>
        <p>Un color por diapositiva, con ejemplos para tocar.<br>Luego, el gran duelo <b>mín.c.m. 🆚 máx.c.d.</b> y un mini-reto 🎯</p>
      </div>`,
  };

  /* ---------- 1. La relación de divisibilidad: el listón ---------- */
  const relacion: Slide = {
    color: tema("relacion").color,
    html: `${head(tema("relacion"), 1, "p. 62")}
      <p class="idea">Si la división es <b>exacta</b>, los números están relacionados. Prueba a cortar un listón de <b>60 cm</b>:</p>
      <div class="row"><button type="button" class="btn small" data-cut="15">✂️ Trozos de 15 cm</button><button type="button" class="btn small" data-cut="25">✂️ Trozos de 25 cm</button></div>
      <div class="liston" id="liston"><span class="entero">60 cm</span></div>
      <p class="out" id="out" aria-live="polite"></p>`,
    mount(el, { app }) {
      $$<HTMLButtonElement>("[data-cut]", el).forEach((b) =>
        b.addEventListener("click", () => {
          const d = +b.dataset.cut!, q = Math.floor(60 / d), r = 60 % d;
          $("#liston", el).innerHTML =
            Array.from({ length: q }, (_, k) => `<span style="flex:${d};animation-delay:${k * 0.15}s">${d}</span>`).join("") +
            (r ? `<span class="sobra" style="flex:${r};animation-delay:${q * 0.15}s">sobran ${r}</span>` : "");
          $("#out", el).innerHTML = r
            ? `❌ 60 : ${d} = ${q} y sobran ${r} → 60 <u>no</u> es divisible por ${d}.`
            : `✅ 60 : ${d} = ${q}, exacta → <b>60 es múltiplo de ${d}</b> y <b>${d} es divisor de 60</b>.`;
          r ? app.snd.wrong() : app.snd.right();
        }),
      );
    },
  };

  /* ---------- 2. Múltiplos y divisores ---------- */
  const multiplos: Slide = {
    color: tema("multiplos").color,
    html: `${head(tema("multiplos"), 2, "p. 64")}
      <div class="two">
        <div class="box"><h3>📈 Múltiplos de 20: <u>multiplica</u></h3>
          <div class="row" id="mults"></div>
          <div><button type="button" class="btn small" id="more">+ otro múltiplo</button></div>
          <span class="muted">Nunca se acaban: hay infinitos.</span></div>
        <div class="box"><h3>🍪 Divisores de 20: <u>reparte exacto</u></h3>
          <div class="rects">${[[1, 20], [2, 10], [4, 5]].map(([a, b]) => `<div class="rect"><div class="grid" style="grid-template-columns:repeat(${b},11px)">${"<i></i>".repeat(a * b)}</div>${a} · ${b}</div>`).join("")}</div>
          <span>Divisores: <b>1, 2, 4, 5, 10 y 20</b>. ¡Van por parejas!</span></div>
      </div>`,
    mount(el, { app }) {
      let k = 0;
      const add = () => {
        k++;
        $("#mults", el).insertAdjacentHTML("beforeend", `<span class="mchip">${20 * k}<small>20·${k}</small></span>`);
      };
      [1, 2, 3, 4].forEach(add);
      $("#more", el).addEventListener("click", () => (add(), app.snd.blip()));
    },
  };

  /* ---------- 3. Criterios: los trucos de las tablas ---------- */
  const criterios: Slide = {
    color: tema("criterios").color,
    html: `${head(tema("criterios"), 3, "p. 65")}
      <p class="idea">🧠 <b>Trucos para saber si un número está en la tabla</b> sin hacer la división.</p>
      <div class="row"><label class="pon">🧪 Pon tu número: <input id="num" inputmode="numeric" maxlength="7" placeholder="72" autocomplete="off"></label>
        <span class="muted">o prueba:</span>${[72, 516, 325, 560, 432, 418, 7458].map((x) => `<button type="button" class="btn small ghost" data-n="${x}">${x}</button>`).join("")}</div>
      <div class="tricks" id="tricks">${TRUCOS.map((t) => `<div class="trick" data-d="${t.d}">${t.extra ? `<span class="xtra">extra</span>` : ""}<b>Tabla del ${t.d}</b><span>${t.regla}</span><span class="ex"><b>${t.ejemplo}</b> → ${t.explica(t.ejemplo)} ${t.aplica(t.ejemplo) ? "✅" : "❌"}</span></div>`).join("")}</div>`,
    mount(el, { app }) {
      const test = (x: number) => {
        $$<HTMLButtonElement>("[data-n]", el).forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.n! === x)));
        TRUCOS.forEach((t, i) =>
          setTimeout(() => {
            const c = $(`.trick[data-d="${t.d}"]`, el);
            if (!c) return;
            const si = t.aplica(x);
            c.className = "trick " + (si ? "si" : "no");
            $(".ex", c).innerHTML = `<b>${x}</b> → ${t.explica(x)} ${si ? "✅" : "❌"}`;
          }, i * 60),
        );
        app.snd.blip();
      };
      const input = $<HTMLInputElement>("#num", el);
      $$<HTMLButtonElement>("[data-n]", el).forEach((b) => b.addEventListener("click", () => ((input.value = b.dataset.n!), test(+b.dataset.n!))));
      input.addEventListener("input", () => {
        input.value = input.value.replace(/\D/g, "");
        if (+input.value > 0) test(+input.value);
      });
    },
  };

  /* ---------- 4. Primos: la criba y la factorización ---------- */
  const primos: Slide = {
    color: tema("primos").color,
    html: `${head(tema("primos"), 4, "pp. 67-68")}
      <div class="two">
        <div class="box"><h3>🧹 La criba: ¿quién sobrevive?</h3>
          <div class="criba" id="criba">${Array.from({ length: 30 }, (_, i) => `<span data-n="${i + 1}">${i + 1}</span>`).join("")}</div>
          <div><button type="button" class="btn small" id="cribar">🧹 Cribar</button></div>
          <p class="out small" id="cout" aria-live="polite"></p></div>
        <div class="box"><h3>🪜 Factorizar 792</h3>
          <div class="ladder" id="ladder"></div>
          <div><button type="button" class="btn small" id="fact">▶ Siguiente paso</button></div>
          <p class="out" id="fout" aria-live="polite"></p></div>
      </div>
      <p class="idea small"><b>Primo:</b> solo 2 divisores (él mismo y el 1). <b>Compuesto:</b> se puede descomponer. El 1 no es ni una cosa ni otra.</p>`,
    mount(el, { app, signal }) {
      const cells = $$("#criba span", el);
      $<HTMLButtonElement>("#cribar", el).addEventListener("click", async (e) => {
        (e.currentTarget as HTMLButtonElement).disabled = true;
        cells[0].classList.add("x");
        for (const p of [2, 3, 5]) {
          $("#cout", el).textContent = `Fuera los múltiplos de ${p}…`;
          cells[p - 1].classList.add("p");
          for (let m = p * 2; m <= 30; m += p) {
            cells[m - 1].classList.add("x");
            if (!(await wait(70, signal))) return;
          }
          if (!(await wait(350, signal))) return;
        }
        cells.forEach((c, i) => i > 0 && !c.classList.contains("x") && c.classList.add("p"));
        $("#cout", el).textContent = "¡Los que quedan son primos! 2, 3, 5, 7, 11, 13, 17, 19, 23 y 29";
        app.snd.right();
      });
      // Escalera de la factorización: 792 | 2, 396 | 2, … , 1 |
      const steps: [number, number | ""][] = [];
      let x = 792;
      for (const p of factorize(792)) (steps.push([x, p]), (x /= p));
      steps.push([1, ""]);
      let k = 0;
      $<HTMLButtonElement>("#fact", el).addEventListener("click", (e) => {
        if (k < steps.length) $("#ladder", el).insertAdjacentHTML("beforeend", `<span>${steps[k][0]}</span><span>${steps[k][1]}</span>`), k++;
        app.snd.blip();
        if (k === steps.length) {
          $("#fout", el).innerHTML = `792 = ${fmtFactors(factorize(792))} 🎉`;
          (e.currentTarget as HTMLButtonElement).disabled = true;
          app.snd.right();
        }
      });
    },
  };

  /* ---------- 5. mín.c.m.: ¿cuándo coinciden? ---------- */
  const mcm: Slide = {
    color: tema("mcm").color,
    html: `${head(tema("mcm"), 5, "pp. 70-72")}
      <div class="row tabs" id="tabs"></div>
      <p class="idea" id="enun"></p>
      <div class="calwrap"><div class="cal" id="cal"></div></div>
      <div class="row"><button type="button" class="btn small" id="go">▶ Pasar el tiempo</button><span class="out" id="out" aria-live="polite"></span></div>
      <div class="clave">🔁 Pregunta clave: ¿cuándo <u>VUELVEN A COINCIDIR</u>? → <b>mín.c.m.</b> (el menor múltiplo común)</div>`,
    mount(el, { app, signal }) {
      let cur = 0, run = 0;
      const show = (k: number) => {
        cur = k;
        run++;
        const e = EJEMPLOS_MCM[k], m = lcm(e.a, e.b), step = 2 * m <= 30 ? 1 : gcd(e.a, e.b), cols = (2 * m) / step;
        $("#tabs", el).innerHTML = tabs(EJEMPLOS_MCM.map((x) => x.tab), k);
        $("#enun", el).innerHTML = `${e.texto} <span class="muted pag">(libro, ${e.pag})</span>`;
        const cal = $("#cal", el);
        cal.style.gridTemplateColumns = `48px repeat(${cols}, minmax(${step > 1 ? 38 : 24}px, 1fr))`;
        const row = (r: string) => Array.from({ length: cols }, (_, i) => `<span class="d" data-r="${r}" data-v="${(i + 1) * step}">${e.etiqueta((i + 1) * step)}</span>`).join("");
        cal.innerHTML = `<span class="lab">${e.ia}</span>${row("a")}<span class="lab">${e.ib}</span>${row("b")}`;
        $("#out", el).textContent = `${e.ia} cada ${e.a} · ${e.ib} cada ${e.b}`;
        $<HTMLButtonElement>("#go", el).disabled = false;
      };
      $("#tabs", el).addEventListener("click", (ev) => {
        const b = (ev.target as HTMLElement).closest<HTMLButtonElement>("[data-k]");
        if (b) (show(+b.dataset.k!), app.snd.blip());
      });
      $<HTMLButtonElement>("#go", el).addEventListener("click", async (ev) => {
        const me = ++run, e = EJEMPLOS_MCM[cur], m = lcm(e.a, e.b);
        (ev.currentTarget as HTMLButtonElement).disabled = true;
        let hits = 0;
        for (const c of $$('.d[data-r="a"]', el)) {
          if (me !== run) return;
          const v = +c.dataset.v!, pair = $$(`.d[data-v="${v}"]`, el);
          pair.forEach((x) => x.classList.add("now"));
          if (v % e.a === 0) c.classList.add("on-a");
          if (v % e.b === 0) $(`.d[data-r="b"][data-v="${v}"]`, el).classList.add("on-b");
          if (v % m === 0) {
            pair.forEach((x) => x.classList.add("both"));
            $("#out", el).textContent = ++hits === 1 ? "¡Coinciden! 🎉" : "Y otra vez…";
            burst(c, [e.ia, e.ib, "✨"]);
            app.snd.right();
            if (!(await wait(700, signal))) return;
          } else app.snd.tick();
          if (!(await wait(e.a * e.b > 100 ? 220 : 140, signal))) return;
          pair.forEach((x) => x.classList.remove("now"));
        }
        if (me !== run) return;
        $("#out", el).innerHTML = `Múltiplos comunes: ${m}, ${2 * m}… → <b>mín.c.m.(${e.a}, ${e.b}) = ${m}</b> → ${e.final(m)}`;
      });
      show(0);
    },
  };

  /* ---------- 6. máx.c.d.: el trozo más grande ---------- */
  const mcd: Slide = {
    color: tema("mcd").color,
    html: `${head(tema("mcd"), 6, "pp. 73-75")}
      <div class="row tabs" id="tabs"></div>
      <p class="idea" id="enun"></p>
      <div class="two">
        <div id="stage"></div>
        <div class="box"><b>Prueba tamaños 👇</b><div class="row tabs" id="sizes"></div><p class="out" id="out" aria-live="polite"></p></div>
      </div>
      <div class="clave">✂️ Pregunta clave: ¿cuál es el trozo / grupo <u>MÁS GRANDE</u> que cabe exacto? → <b>máx.c.d.</b> (el mayor divisor común)</div>`,
    mount(el, { app }) {
      let cur = 0;
      const patio = (d: number) => {
        const W = 12, H = 8, u = 30, pad = 36;
        let pots = "", lines = "";
        if (d && W % d === 0 && H % d === 0) {
          const pts: [number, number][] = [];
          for (let x = 0; x <= W; x += d) pts.push([x, 0], [x, H]);
          for (let y = d; y < H; y += d) pts.push([0, y], [W, y]);
          pots = pts.map(([x, y], k) => `<text x="${pad + x * u}" y="${pad + y * u + 9}" font-size="22" text-anchor="middle" style="animation:pop .3s ${k * 0.03}s both">🪴</text>`).join("");
        }
        for (let x = 0; x <= W; x++) lines += `<line x1="${pad + x * u}" y1="${pad}" x2="${pad + x * u}" y2="${pad + H * u}"/>`;
        for (let y = 0; y <= H; y++) lines += `<line x1="${pad}" y1="${pad + y * u}" x2="${pad + W * u}" y2="${pad + y * u}"/>`;
        const cy = pad + (H * u) / 2;
        return `<div class="patio"><svg viewBox="0 0 ${W * u + 2 * pad} ${H * u + 2 * pad}" role="img" aria-label="Patio de 8 por 12 metros"><rect x="${pad}" y="${pad}" width="${W * u}" height="${H * u}" rx="4"/><g>${lines}</g>${pots}<text class="m" x="${pad + (W * u) / 2}" y="16" text-anchor="middle">12 m</text><text class="m" x="12" y="${cy}" text-anchor="middle" transform="rotate(-90 12 ${cy})">8 m</text></svg></div>`;
      };
      const barras = (a: number, b: number, u: string, d: number) => {
        const max = Math.max(a, b);
        const bar = (x: number) => {
          const inner = d
            ? Array.from({ length: Math.floor(x / d) }, (_, k) => `<span style="flex:${d};animation-delay:${k * 0.06}s">${d}</span>`).join("") + (x % d ? `<span class="sobra" style="flex:${x % d}">+${x % d}</span>` : "")
            : `<span class="entero">${x} ${u}</span>`;
          return `<div class="liston" style="width:${(x / max) * 100}%">${inner}</div>`;
        };
        return `<div class="barras">${bar(a)}${bar(b)}</div>`;
      };
      const show = (k: number, d = 0) => {
        cur = k;
        const e = EJEMPLOS_MCD[k];
        $("#tabs", el).innerHTML = tabs(EJEMPLOS_MCD.map((x) => x.tab), k);
        $("#enun", el).innerHTML = `${e.texto} <span class="muted pag">(libro, ${e.pag})</span>`;
        $("#sizes", el).innerHTML = e.tamanos.map((s) => `<button type="button" class="btn small ghost" data-d="${s}" aria-pressed="${s === d}">${e.tipo === "patio" ? "cada " : ""}${s} ${e.u}</button>`).join("");
        $("#stage", el).innerHTML = e.tipo === "patio" ? patio(d) : barras(e.a, e.b, e.u, d);
        if (!d) $("#out", el).textContent = "";
      };
      $("#tabs", el).addEventListener("click", (ev) => {
        const b = (ev.target as HTMLElement).closest<HTMLButtonElement>("[data-k]");
        if (b) (show(+b.dataset.k!), app.snd.blip());
      });
      $("#sizes", el).addEventListener("click", (ev) => {
        const btn = (ev.target as HTMLElement).closest<HTMLButtonElement>("[data-d]");
        if (!btn) return;
        const e = EJEMPLOS_MCD[cur], d = +btn.dataset.d!, g = gcd(e.a, e.b), out = $("#out", el);
        show(cur, d);
        const malo = [e.a, e.b].find((x) => x % d);
        if (malo) {
          out.innerHTML = `❌ ${d} no es divisor de ${malo}: ${e.tipo === "patio" ? "¡no llega justo a las esquinas!" : `sobran ${malo % d} ${e.u}.`}`;
          shake(out);
          app.snd.wrong();
          return;
        }
        const cuantos = e.tipo === "patio" ? (2 * (e.a + e.b)) / d : e.a / d + e.b / d;
        const que = e.tipo === "patio" ? "macetas" : `${e.trozo} de ${d} ${e.u}`;
        if (d === g) {
          out.innerHTML = `✅ ${cuantos} ${que}. ¡Lo más grande posible! <b>máx.c.d.(${e.a}, ${e.b}) = ${g}</b> 🏆`;
          burst($(`#sizes [data-d="${d}"]`, el), ["🍊", "🏆", "✨"]);
          app.snd.right();
        } else {
          out.innerHTML = `✅ Vale: ${cuantos} ${que}… pero ¿pueden ser más grandes?`;
          app.snd.blip();
        }
      });
      show(0);
    },
  };

  /* ---------- El duelo mín.c.m. 🆚 máx.c.d. ---------- */
  const duelo: Slide = {
    color: "#FFD23F",
    html: `<p class="kicker">⚔️ El duelo · Libro, pp. 70-75</p>
      <h2>mín.c.m. 🆚 máx.c.d.</h2>
      <div class="row tabs" id="pairs"></div>
      <div class="fac" id="fac"></div>
      <div class="duel">
        <div class="box" style="border-color:${MCM}"><h3>🚌 mín.c.m.</h3><span>Comunes <b>y no comunes</b>, con el <b>mayor</b> exponente</span><button type="button" class="btn small" id="bm">Calcular</button><p class="res" id="rm" aria-live="polite"></p></div>
        <div class="box" style="border-color:${MCD}"><h3>🍊 máx.c.d.</h3><span><b>Solo comunes</b>, con el <b>menor</b> exponente</span><button type="button" class="btn small" id="bd">Calcular</button><p class="res" id="rd" aria-live="polite"></p></div>
      </div>
      <table class="vs" id="vs"></table>
      <p class="truco">🤯 Truco: el <span style="color:${MCM}">MÍNimo</span> da un número GRANDE y el <span style="color:${MCD}">MÁXimo</span> uno PEQUEÑO.</p>`,
    mount(el, { app }) {
      let A = 0, B = 0;
      const chips = (x: number, s: string) =>
        factorize(x).map((p, i, arr) => `<i data-s="${s}" data-p="${p}" data-o="${arr.slice(0, i).filter((q) => q === p).length}">${p}</i>`).join("·");
      const show = (k: number) => {
        [A, B] = PAREJAS_DUELO[k];
        $("#pairs", el).innerHTML = tabs(PAREJAS_DUELO.map(([a, b]) => `${a} y ${b}`), k);
        $("#fac", el).innerHTML = `<span>${A} = ${chips(A, "a")}</span><span>${B} = ${chips(B, "b")}</span>`;
        $("#rm", el).innerHTML = $("#rd", el).innerHTML = "";
        const m = lcm(A, B), d = gcd(A, B), big = Math.max(A, B), small = Math.min(A, B);
        $("#vs", el).innerHTML = `<tr><th>¿Qué busca?</th><td>el <b>menor múltiplo</b> común</td><td>el <b>mayor divisor</b> común</td></tr>
          <tr><th>Sale…</th><td>📈 <b>grande</b>: ${m} es múltiplo de ${A} y de ${B}</td><td>📉 <b>pequeño</b>: ${d} cabe exacto en ${A} y en ${B}</td></tr>
          <tr><th>Problemas</th><td>🔁 ¿cuándo <b>coinciden</b>?</td><td>✂️ ¿trozo <b>más grande</b>?</td></tr>
          ${big % small === 0 ? `<tr><th>💡 Ojo</th><td colspan="2" class="ojo">${big} es múltiplo de ${small}: el mín.c.m. es el <b>mayor</b> (${m}) y el máx.c.d. es el <b>menor</b> (${d}).</td></tr>` : ""}`;
      };
      /** Ilumina los factores usados: para el mín.c.m., de donde hay más; para el máx.c.d., los comunes en los dos. */
      const mark = (cls: "mcm" | "mcd") => {
        $$("#fac i", el).forEach((i) => i.classList.remove("mcm", "mcd"));
        const fa = factorize(A), fb = factorize(B);
        for (const p of new Set([...fa, ...fb])) {
          const ca = fa.filter((x) => x === p).length, cb = fb.filter((x) => x === p).length;
          const picks: [string, number][] =
            cls === "mcm"
              ? ca >= cb ? [...Array(ca).keys()].map((o) => ["a", o]) : [...Array(cb).keys()].map((o) => ["b", o])
              : [...Array(Math.min(ca, cb)).keys()].flatMap((o): [string, number][] => [["a", o], ["b", o]]);
          picks.forEach(([s, o]) => $(`#fac i[data-s="${s}"][data-p="${p}"][data-o="${o}"]`, el)?.classList.add(cls));
        }
      };
      $("#pairs", el).addEventListener("click", (ev) => {
        const b = (ev.target as HTMLElement).closest<HTMLButtonElement>("[data-k]");
        if (b) (show(+b.dataset.k!), app.snd.blip());
      });
      $("#bm", el).addEventListener("click", () => {
        mark("mcm");
        $("#rm", el).innerHTML = `${fmtFactors(lcmFactors(A, B))} = ${lcm(A, B)}`;
        app.snd.right();
      });
      $("#bd", el).addEventListener("click", () => {
        mark("mcd");
        $("#rd", el).innerHTML = `${fmtFactors(gcdFactors(A, B))} = ${gcd(A, B)}`;
        app.snd.right();
      });
      show(0);
    },
  };

  /* ---------- Mini-reto: ¿mín.c.m. o máx.c.d.? ---------- */
  const reto: Slide = {
    color: "#FF7AB6",
    html: `<p class="kicker">🎯 Mini-reto · problemas del libro, pp. 71-75</p>
      <h2>¿mín.c.m. o máx.c.d.?</h2>
      <div id="reto"></div>`,
    mount(el, ctx: Ctx) {
      const { app } = ctx;
      let i = 0, pts = 0, fallo = false;
      const box = $("#reto", el);
      const show = () => {
        if (i === RETO.length) {
          const top = pts >= RETO.length - 1;
          box.innerHTML = `<div class="reto-q fin"><span class="em">${top ? "🏆" : "💪"}</span>${pts} de ${RETO.length} a la primera</div>
            <p class="rstars fin" aria-label="${pts} de ${RETO.length} estrellas">${"⭐".repeat(pts)}${"☆".repeat(RETO.length - pts)}</p>
            <div class="fin"><button type="button" class="btn small ghost" id="again">↺ Otra vez</button></div>`;
          $("#again", el).addEventListener("click", () => ((i = 0), (pts = 0), show()));
          if (top) (app.snd.win(), confetti([MCM, MCD, "#FFD23F", "#FF7AB6", "#5BA4FF"]));
          return;
        }
        const p = RETO[i];
        fallo = false;
        box.innerHTML = `<p class="muted">Problema ${i + 1} de ${RETO.length} <span class="rstars mini">${"⭐".repeat(pts)}</span></p>
          <div class="reto-q"><span class="em" aria-hidden="true">${p.emoji}</span>${p.texto} <span class="muted pag">(libro, ${p.pag})</span></div>
          <div class="reto-a"><button type="button" class="a-mcm" data-a="mcm">🚌 mín.c.m.</button><button type="button" class="a-mcd" data-a="mcd">🍊 máx.c.d.</button></div>
          <p class="out" id="rout" aria-live="polite"></p>`;
        $$<HTMLButtonElement>("[data-a]", box).forEach((b) =>
          b.addEventListener("click", () => {
            const out = $("#rout", el);
            if (b.dataset.a === p.tipo) {
              if (!fallo) pts++;
              out.innerHTML = `✅ ¡Eso es! ${nombreOp(p.tipo)}(${p.nums.join(", ")}) = ${resultado(p)} → ${p.solucion(resultado(p))} <button type="button" class="btn small" id="nx">Siguiente →</button>`;
              burst(b);
              app.snd.right();
              $$<HTMLButtonElement>("[data-a]", box).forEach((x) => (x.disabled = true));
              $("#nx", el).addEventListener("click", () => (i++, show()));
              $<HTMLButtonElement>("#nx", el).focus();
            } else {
              fallo = true;
              shake(b);
              app.snd.wrong();
              out.textContent = "🤔 Casi… ¿buscas cuándo coinciden (crece) o el trozo más grande (reparte)?";
            }
          }),
        );
      };
      show();
    },
  };

  return [portada, relacion, multiplos, criterios, primos, mcm, mcd, duelo, reto];
};
