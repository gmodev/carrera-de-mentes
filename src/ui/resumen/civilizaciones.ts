/**
 * Presentación de Historia, unidad 9 (Las primeras civilizaciones). Cada diapositiva
 * empieza con poco (una idea y unos botones) y el contenido va apareciendo al tocar:
 * fichas, pasos que salen uno a uno, tarjetas que se destapan, la pirámide que se
 * construye… Va en castellano y en valenciano (sigue el idioma del juego). Todo sale
 * del libro, págs. 192-221.
 */
import type { Tema } from "../../data/schema";
import { confetti } from "../confetti";
import { $, $$ } from "../util";
import {
  AFIRMACIONES, ARTE_MESO, ATRIBUTOS, AYUDANTES, BABILONIA, CIVILIZACIONES, DIOSES, ESCRITURAS, ETAPAS_EGIPTO,
  ETAPAS_MESO, GRUPOS_MESO, L, LEYES, MOMIA, NILO, PIRAMIDE, RETO_CIV, TEMPLO, TUMBAS, anchoEtapa, type Civ, type Etapa,
} from "./datos-civilizaciones";
import { burst, shake, wait } from "./fx";
import type { Presentacion, Slide } from "./types";

export const civilizaciones: Presentacion = (app, subject, unit) => {
  const lang = app.i18n.lang;
  const { tx } = app.i18n;
  const t = (x: { es: string; va?: string }) => L(x, lang);
  const S = (es: string, va: string) => (lang === "va" ? va : es);
  const tema = (id: string) => unit.temas.find((th) => th.id === id)!;
  const n = unit.temas.length;
  const head = (th: Tema, i: number, pag: string, parte = "") =>
    `<p class="kicker">Color ${i} ${S("de", "de")} ${n}${parte} · ${S("Libro", "Llibre")}, ${pag}</p>
     <h2><span class="dot" style="background:${th.color}">${th.emoji}</span>${tx(th.nombre)}</h2>`;
  const toca = (es: string, va: string) => `<p class="muted">👆 ${S(es, va)}</p>`;

  /** Botones que muestran una ficha (solo se ve la del botón elegido). */
  const botones = (id: string, items: { emoji: string; label: string }[]) =>
    `<div class="row tabs" id="${id}">${items.map((x, k) => `<button type="button" class="btn small ghost" data-k="${k}" aria-pressed="false">${x.emoji} ${x.label}</button>`).join("")}</div>`;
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
  const tarjetas = (id: string, items: { emoji: string; nombre: { es: string; va: string } }[]) =>
    `<div class="usos" id="${id}">${items.map((x, k) => `<button type="button" class="uso" data-k="${k}"><span class="em" aria-hidden="true">${x.emoji}</span><b>${t(x.nombre)}</b><span class="ans small"></span></button>`).join("")}</div>`;
  const destapar = (el: HTMLElement, id: string, texto: (k: number) => string, alFinal?: (b: HTMLElement) => void) => {
    const vistas = new Set<number>();
    $$<HTMLButtonElement>(`#${id} [data-k]`, el).forEach((b) =>
      b.addEventListener("click", () => {
        const k = +b.dataset.k!;
        b.classList.add("on");
        $(".ans", b).innerHTML = texto(k);
        vistas.add(k);
        if (vistas.size === $$(`#${id} [data-k]`, el).length && alFinal) alFinal(b);
        else app.snd.blip();
      }),
    );
  };
  /** Línea del tiempo con un botón por etapa. */
  const linea = (id: string, etapas: Etapa[], inicio: number, fin: number) =>
    `<div class="tline" id="${id}">${etapas.map((e, k) => `<button type="button" data-k="${k}" aria-pressed="false" style="--w:${anchoEtapa(e)};--c:${e.color}"><span aria-hidden="true">${e.emoji}</span> ${t(e.nombre).replace("neobabil", "neo&shy;babil")}</button>`).join("")}</div>
     <div class="tyears"><span>${inicio} aC</span><span>${fin} aC</span></div>`;
  const etapaHtml = (e: Etapa) => `<p><b>${t(e.nombre)}</b> <span class="muted">(${e.desde}-${e.hasta} aC)</span></p><p>${t(e.que)}</p>`;
  const elegirEtapa = (el: HTMLElement, id: string, out: string, etapas: Etapa[], k: number) => {
    $$<HTMLButtonElement>(`#${id} [data-k]`, el).forEach((x) => x.setAttribute("aria-pressed", String(+x.dataset.k! === k)));
    $(`#${out}`, el).innerHTML = etapaHtml(etapas[k]);
  };

  const portada: Slide = {
    html: `<div class="cover">
        <p class="kicker">${subject.emoji} ${tx(subject.nombre)} · ${S("Lo que tienes que saber", "El que has de saber")}</p>
        <h2>${tx(unit.nombre)}</h2>
        <div class="dots">${unit.temas.map((th) => `<span class="dot" style="background:${th.color}">${th.emoji}</span>`).join("")}</div>
        <p>${S("Toca los botones y las cosas irán apareciendo.<br>Al final, un mini-reto: <b>¿Mesopotamia o Egipto?</b> 🎯", "Toca els botons i les coses aniran apareixent.<br>Al final, un mini-repte: <b>Mesopotàmia o Egipte?</b> 🎯")}</p>
      </div>`,
  };

  /* ---------- 1. La escritura y las civilizaciones fluviales ---------- */
  const escritura: Slide = {
    color: tema("escritura").color,
    html: `${head(tema("escritura"), 1, "pp. 192-195, 216-217")}
      <p class="idea">${S("La <b>escritura</b> se inventó en <b>Mesopotamia</b> hace más de <b>5.000 años</b> para registrar mucha información, como los <b>impuestos</b>. ¡Con ella empieza la <b>historia</b>!", "L'<b>escriptura</b> es va inventar a <b>Mesopotàmia</b> fa més de <b>5.000 anys</b> per a registrar molta informació, com els <b>impostos</b>. Amb ella comença la <b>història</b>!")}</p>
      <div class="two">
        <div class="box"><h3>✍️ ${S("Las primeras escrituras", "Les primeres escriptures")}</h3>
          ${botones("escr", ESCRITURAS.map((e) => ({ emoji: e.emoji, label: t(e.quien) })))}
          <div class="ficha small-ficha" id="eout" aria-live="polite">${toca("Toca un pueblo", "Toca un poble")}</div></div>
        <div class="box"><h3>🌊 ${S("Civilizaciones fluviales", "Civilitzacions fluvials")}</h3>
          ${botones("civs", CIVILIZACIONES.map((c) => ({ emoji: c.emoji, label: t(c.nombre) })))}
          <div class="ficha small-ficha" id="cout" aria-live="polite">${toca("¿Junto a qué río nació cada una?", "Prop de quin riu va nàixer cadascuna?")}</div></div>
      </div>`,
    mount(el) {
      conectar(el, "escr", (k) => {
        const e = ESCRITURAS[k];
        return `<p><b>${e.emoji} ${t(e.quien)}</b> <span class="muted">· ${t(e.cuando)}</span></p><p>${t(e.como)}</p>`;
      }, "eout");
      conectar(el, "civs", (k) => {
        const c = CIVILIZACIONES[k];
        return `<p class="out">🌊 ${S("Río", "Riu")}: ${t(c.rio)}</p><p>🌍 ${t(c.continente)}</p><p>${t(c.dato)}</p>`;
      }, "cout");
    },
  };

  /* ---------- 2. La historia de Mesopotamia ---------- */
  const mesopotamia: Slide = {
    color: tema("mesopotamia").color,
    html: `${head(tema("mesopotamia"), 2, "pp. 196-197, 220")}
      <p class="idea">${S("<b>Mesopotamia</b> = «<b>tierra entre ríos</b>» (Tigris y Éufrates). Al norte, <b>Asiria</b>; al sur, <b>Caldea</b>.", "<b>Mesopotàmia</b> = «<b>terra entre rius</b>» (Tigris i Eufrates). Al nord, <b>Assíria</b>; al sud, <b>Caldea</b>.")}</p>
      <div class="box"><h3>⏳ ${S("Las 5 etapas", "Les 5 etapes")}</h3>
        ${linea("tmeso", ETAPAS_MESO, 3000, 539)}
        <div class="ficha small-ficha" id="mout" aria-live="polite">${toca("Toca una etapa o haz el viaje en el tiempo", "Toca una etapa o fes el viatge en el temps")}</div>
        <div><button type="button" class="btn small" id="viaje">▶ ${S("Viaje en el tiempo", "Viatge en el temps")}</button></div></div>
      <div class="box"><h3>⚖️ ${S("Las leyes de Hammurabi: ¿qué castigo le toca?", "Les lleis d'Hammurabi: quin càstig li toca?")}</h3>
        <div id="ley" aria-live="polite"></div></div>`,
    mount(el, { app, signal }) {
      $$<HTMLButtonElement>("#tmeso [data-k]", el).forEach((b) =>
        b.addEventListener("click", () => (elegirEtapa(el, "tmeso", "mout", ETAPAS_MESO, +b.dataset.k!), app.snd.blip())),
      );
      $<HTMLButtonElement>("#viaje", el).addEventListener("click", async (ev) => {
        const b = ev.currentTarget as HTMLButtonElement;
        b.disabled = true;
        for (const k of ETAPAS_MESO.keys()) {
          elegirEtapa(el, "tmeso", "mout", ETAPAS_MESO, k);
          app.snd.tick();
          if (!(await wait(1800, signal))) return;
        }
        burst(b, ["🏛️", "⏳", "✨"]);
        app.snd.right();
        b.disabled = false;
      });
      let i = 0;
      const ley = () => {
        const l = LEYES[i];
        $("#ley", el).innerHTML = `<p>📜 <b>${S("Ley", "Llei")} ${l.num}.</b> ${t(l.delito)}</p>
          <div class="row"><button type="button" class="btn small" id="cast">❓ ${S("¿Qué castigo le toca?", "Quin càstig li toca?")}</button></div>
          <p class="out" id="lout"></p>`;
        $<HTMLButtonElement>("#cast", el).addEventListener("click", (e) => {
          (e.currentTarget as HTMLButtonElement).remove();
          $("#lout", el).innerHTML = `⚖️ ${t(l.castigo)} <button type="button" class="btn small ghost" id="otra">${S("Otra ley →", "Una altra llei →")}</button>`;
          $("#otra", el).addEventListener("click", () => ((i = (i + 1) % LEYES.length), ley(), app.snd.blip()));
          app.snd.right();
        });
      };
      ley();
    },
  };

  /* ---------- 3. La vida y el arte en Mesopotamia ---------- */
  const vida: Slide = {
    color: tema("vida").color,
    html: `${head(tema("vida"), 3, "pp. 198-201")}
      <div class="two">
        <div class="box"><h3>👥 ${S("¿Quién es quién?", "Qui és qui?")}</h3>
          ${botones("grupos", GRUPOS_MESO.map((g) => ({ emoji: g.emoji, label: t(g.nombre) })))}
          <div class="ficha small-ficha" id="gout" aria-live="polite">${toca("Toca un grupo", "Toca un grup")}</div></div>
        <div class="box"><h3>🧱 ${S("Arte y Babilonia", "Art i Babilònia")}</h3>
          <div class="row tabs" id="lugar"><button type="button" class="btn small ghost" data-l="arte" aria-pressed="true">🧱 ${S("Arte", "Art")}</button><button type="button" class="btn small ghost" data-l="babilonia" aria-pressed="false">✨ ${S("Babilonia", "Babilònia")}</button></div>
          <div id="arte">${tarjetas("artes", ARTE_MESO)}</div>
          <div id="babilonia" hidden>${tarjetas("babs", BABILONIA)}</div></div>
      </div>
      <div class="clave">🙏 ${S("Eran <b>politeístas</b>: Anu (cielo), Ishtar (guerra y amor), Enlil (viento). Cada ciudad tenía su <b>dios protector</b>.", "Eren <b>politeistes</b>: Anu (cel), Ishtar (guerra i amor), Enlil (vent). Cada ciutat tenia la seua <b>divinitat protectora</b>.")}</div>`,
    mount(el, { app }) {
      conectar(el, "grupos", (k) => {
        const g = GRUPOS_MESO[k];
        return `<p><b>${g.emoji} ${t(g.nombre)}</b> <span class="tchip" style="--tc:${g.privilegiado ? "#FFD23F" : "#A6E3B0"}">${g.privilegiado ? S("minoría privilegiada", "minoria privilegiada") : S("resto de la población", "resta de la població")}</span></p><p>${t(g.que)}</p>`;
      }, "gout");
      destapar(el, "artes", (k) => t(ARTE_MESO[k].que));
      destapar(el, "babs", (k) => t(BABILONIA[k].que), (b) => (app.snd.right(), burst(b, ["🟦", "🌳", "✨"])));
      $$<HTMLButtonElement>("#lugar [data-l]", el).forEach((b) =>
        b.addEventListener("click", () => {
          $$<HTMLButtonElement>("#lugar [data-l]", el).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
          $("#arte", el).hidden = b.dataset.l !== "arte";
          $("#babilonia", el).hidden = b.dataset.l !== "babilonia";
          app.snd.blip();
        }),
      );
    },
  };

  /* ---------- 4a. Egipto: el Nilo y las etapas ---------- */
  const nilo: Slide = {
    color: tema("nilo").color,
    html: `${head(tema("nilo"), 4, "pp. 202-203", " (1/2)")}
      <p class="idea">${S("Egipto, «<b>un don del Nilo</b>»: una franja de vida en medio del <b>desierto</b>. El río va de <b>sur a norte</b>.", "Egipte, «<b>un do del Nil</b>»: una franja plena de vida enmig del <b>desert</b>. El riu va de <b>sud a nord</b>.")}</p>
      <div class="two">
        <div class="box"><h3>🌊 ${S("El año del Nilo", "L'any del Nil")}</h3>
          <ol class="grow" id="nsteps" aria-live="polite"></ol>
          <div class="row"><button type="button" class="btn small" id="crecida">▶ ${S("Llega la crecida", "Arriba la crescuda")}</button></div></div>
        <div class="box"><h3>⏳ ${S("Las 3 etapas", "Les 3 etapes")}</h3>
          <p class="small">${S("<b>Menes</b> unificó el Alto y el Bajo Egipto hacia el <b>3100 aC</b>: fue el primer faraón.", "<b>Menes</b> va unificar l'Alt i el Baix Egipte cap al <b>3100 aC</b>: va ser el primer faraó.")}</p>
          ${linea("tegi", ETAPAS_EGIPTO, 3100, 31)}
          <div class="ficha small-ficha" id="egout" aria-live="polite">${toca("Toca una etapa", "Toca una etapa")}</div></div>
      </div>`,
    mount(el, { app, signal }) {
      let run = 0;
      $<HTMLButtonElement>("#crecida", el).addEventListener("click", async (ev) => {
        const me = ++run, b = ev.currentTarget as HTMLButtonElement, box = $("#nsteps", el);
        box.innerHTML = "";
        for (const [em, txt] of NILO) {
          box.insertAdjacentHTML("beforeend", `<li><span class="em" aria-hidden="true">${em}</span><span>${t(txt)}</span></li>`);
          app.snd.tick();
          if (!(await wait(800, signal)) || me !== run) return;
        }
        box.insertAdjacentHTML("beforeend", `<li class="warn"><span class="em" aria-hidden="true">⚠️</span><span>${S("Si un año no había crecida: tierra estéril y <b>hambre</b>. Por eso hicieron <b>diques</b> y <b>canales</b>.", "Si un any no hi havia crescuda: terra estèril i <b>fam</b>. Per això van fer <b>dics</b> i <b>canals</b>.")}</span></li>`);
        burst(b, ["🌊", "🌾", "✨"]);
        app.snd.right();
      });
      $$<HTMLButtonElement>("#tegi [data-k]", el).forEach((b) =>
        b.addEventListener("click", () => (elegirEtapa(el, "tegi", "egout", ETAPAS_EGIPTO, +b.dataset.k!), app.snd.blip())),
      );
    },
  };

  /* ---------- 4b. El faraón ---------- */
  const farao: Slide = {
    color: tema("nilo").color,
    html: `${head(tema("nilo"), 4, "pp. 204-205", " (2/2)")}
      <p class="idea">${S("El <b>faraón</b> tenía <b>todos los poderes</b> y lo consideraban un <b>dios</b>: ¡hasta creían que hacía crecer el Nilo!", "El <b>faraó</b> exercia <b>tots els poders</b> i el consideraven un <b>déu</b>: fins i tot creien que feia créixer el Nil!")}</p>
      <div class="two">
        <div class="box"><h3>👑 ${S("¿Qué significa lo que lleva?", "Què significa el que porta?")}</h3>
          ${botones("atrib", ATRIBUTOS.map((a) => ({ emoji: a.emoji, label: t(a.nombre) })))}
          <p class="out" id="aout" aria-live="polite"></p></div>
        <div class="box"><h3>🤝 ${S("¿Quién le ayudaba a gobernar?", "Qui l'ajudava a governar?")}</h3>
          ${botones("ayud", AYUDANTES.map((a) => ({ emoji: a.emoji, label: t(a.nombre) })))}
          <p class="out small" id="yout" aria-live="polite"></p></div>
      </div>
      <div class="clave">👑 ${S("<b>Hatshepsut</b> gobernó con plenos poderes, como <b>faraona</b>, en el Imperio Nuevo.", "<b>Hatxepsut</b> va governar amb plens poders, com a <b>faraona</b>, en l'Imperi Nou.")}</div>`,
    mount(el, { app }) {
      conectar(el, "atrib", (k) => `${ATRIBUTOS[k].emoji} → ${t(ATRIBUTOS[k].significa)}`, "aout");
      conectar(el, "ayud", (k) => `${AYUDANTES[k].emoji} ${t(AYUDANTES[k].que)}`, "yout");
    },
  };

  /* ---------- 5. El pueblo egipcio ---------- */
  const sociedad: Slide = {
    color: tema("sociedad").color,
    html: `${head(tema("sociedad"), 5, "pp. 206-209")}
      <div class="two">
        <div class="box"><h3>🤔 ${S("¿Verdadero o falso?", "Vertader o fals?")}</h3><div id="vf" aria-live="polite"></div></div>
        <div class="box"><h3>🔺 ${S("La pirámide social", "La piràmide social")}</h3>
          <div class="pyr9" id="pyr"></div>
          <div class="row"><button type="button" class="btn small" id="piso">＋ ${S("Poner el siguiente piso", "Posar el pis següent")}</button></div>
          <p class="out small" id="pout" aria-live="polite"></p></div>
      </div>`,
    mount(el, { app }) {
      let i = 0, pts = 0;
      const vf = () => {
        const box = $("#vf", el);
        if (i === AFIRMACIONES.length) {
          box.innerHTML = `<p class="out">${pts === AFIRMACIONES.length ? "🏆" : "💪"} ${pts} ${S("de", "de")} ${AFIRMACIONES.length}</p><button type="button" class="btn small ghost" id="vfr">↺ ${S("Otra vez", "Una altra vegada")}</button>`;
          $("#vfr", el).addEventListener("click", () => ((i = 0), (pts = 0), vf()));
          return;
        }
        const a = AFIRMACIONES[i];
        box.innerHTML = `<p class="muted">${i + 1} ${S("de", "de")} ${AFIRMACIONES.length}</p>
          <div class="cand" id="vfc"><span class="em" aria-hidden="true">${a.emoji}</span><b>${t(a.frase)}</b>
            <span class="row"><button type="button" class="btn small ghost" data-v="1">✅ ${S("Verdadero", "Vertader")}</button><button type="button" class="btn small ghost" data-v="0">❌ ${S("Falso", "Fals")}</button></span>
            <span class="why"></span></div>`;
        $$<HTMLButtonElement>("#vf [data-v]", el).forEach((b) =>
          b.addEventListener("click", () => {
            const ok = (b.dataset.v === "1") === a.verdad, card = $("#vfc", el);
            card.className = "cand " + (ok ? "ok" : "ko");
            $$<HTMLButtonElement>("#vf [data-v]", el).forEach((x) => (x.disabled = true));
            $(".why", card).innerHTML = `${a.verdad ? S("Verdadero.", "Vertader.") : S("Falso.", "Fals.")} ${t(a.porque)} <button type="button" class="btn small" id="vfn">${S("Siguiente →", "Següent →")}</button>`;
            $("#vfn", el).addEventListener("click", () => (i++, vf()));
            if (ok) (pts++, app.snd.right(), burst(b, [a.emoji, "✨"]));
            else (app.snd.wrong(), shake(card));
          }),
        );
      };
      vf();
      let p = 0;
      $<HTMLButtonElement>("#piso", el).addEventListener("click", (e) => {
        const x = PIRAMIDE[p];
        $("#pyr", el).insertAdjacentHTML("beforeend", `<div style="--c:${x.color};width:${34 + p * 22}%">${t(x.nombre)}</div>`);
        p++;
        if (p === PIRAMIDE.length) {
          (e.currentTarget as HTMLButtonElement).disabled = true;
          $("#pout", el).innerHTML = S("Arriba, el que más manda; abajo, el que menos. ¡Los <b>campesinos</b> eran los más numerosos!", "Dalt, qui més mana; baix, qui menys. Els <b>camperols</b> eren els més nombrosos!");
          app.snd.right();
        } else app.snd.tick();
      });
    },
  };

  /* ---------- 6a. Dioses y templo ---------- */
  const dioses: Slide = {
    color: tema("dioses").color,
    html: `${head(tema("dioses"), 6, "pp. 210-211", " (1/2)")}
      <div class="two">
        <div class="box"><h3>🙏 ${S("Muchos dioses (politeístas)", "Molts déus (politeistes)")}</h3>
          ${botones("dioses", DIOSES.map((d) => ({ emoji: d.emoji, label: d.nombre })))}
          <div class="ficha small-ficha" id="dout" aria-live="polite">${toca("Toca un dios", "Toca un déu")}</div></div>
        <div class="box"><h3>🛕 ${S("Recorre el templo en orden, desde la entrada", "Recorre el temple en ordre, des de l'entrada")}</h3>
          <div class="row tabs" id="templo"></div>
          <ol class="grow" id="camino" aria-live="polite"></ol></div>
      </div>`,
    mount(el, { app }) {
      conectar(el, "dioses", (k) => {
        const d = DIOSES[k];
        return `<p><b>${d.emoji} ${d.nombre}</b></p><p>${t(d.que)}</p><p class="muted">${t(d.aspecto)}</p>`;
      }, "dout");
      // Las partes salen desordenadas (siempre igual) y hay que tocarlas en orden
      const orden = [2, 4, 0, 3, 1];
      let sig = 0;
      $("#templo", el).innerHTML = orden.map((k) => `<button type="button" class="btn small ghost" data-k="${k}">${TEMPLO[k].emoji} ${t(TEMPLO[k].nombre)}</button>`).join("");
      $$<HTMLButtonElement>("#templo [data-k]", el).forEach((b) =>
        b.addEventListener("click", () => {
          const k = +b.dataset.k!;
          if (k !== sig) return (shake(b), app.snd.wrong());
          $("#camino", el).insertAdjacentHTML("beforeend", `<li><span class="em" aria-hidden="true">${TEMPLO[k].emoji}</span><span><b>${k + 1}. ${t(TEMPLO[k].nombre)}</b>: ${t(TEMPLO[k].que)}</span></li>`);
          sig++;
          if (sig === TEMPLO.length) (app.snd.right(), burst(b, ["🛕", "✨"]));
          else app.snd.tick();
          b.remove();
        }),
      );
    },
  };

  /* ---------- 6b. La vida después de la muerte y el arte ---------- */
  const masAlla: Slide = {
    color: tema("dioses").color,
    html: `${head(tema("dioses"), 6, "pp. 212-215", " (2/2)")}
      <p class="idea">${S("Creían en una <b>vida después de la muerte</b> y había que <b>conservar el cuerpo</b>: la <b>momificación</b> (solo los privilegiados).", "Creien en una <b>vida després de la mort</b> i calia <b>conservar el cos</b>: la <b>momificació</b> (només els privilegiats).")}</p>
      <div class="two">
        <div class="box"><h3>🧻 ${S("Momificar, paso a paso", "Momificar, pas a pas")}</h3>
          <ol class="grow" id="msteps" aria-live="polite"></ol>
          <div class="row"><button type="button" class="btn small" id="momia">▶ ${S("Siguiente paso", "Pas següent")}</button></div></div>
        <div class="box"><h3>⚰️ ${S("Los 3 tipos de tumbas", "Els 3 tipus de tombes")}</h3>
          ${botones("tumbas", TUMBAS.map((x) => ({ emoji: x.emoji, label: t(x.nombre) })))}
          <div class="ficha small-ficha" id="tout" aria-live="polite">${toca("Toca una tumba", "Toca una tomba")}</div></div>
      </div>
      <div class="clave">🎨 ${S("Pintura: cara y piernas <b>de perfil</b>, ojo y torso <b>de frente</b>. Los más importantes, <b>más grandes</b>.", "Pintura: cara i cames <b>de perfil</b>, ull i tors <b>de front</b>. Els més importants, <b>més grans</b>.")}</div>`,
    mount(el, { app }) {
      let p = 0;
      $<HTMLButtonElement>("#momia", el).addEventListener("click", (e) => {
        const [em, txt] = MOMIA[p];
        $("#msteps", el).insertAdjacentHTML("beforeend", `<li><span class="em" aria-hidden="true">${em}</span><span><b>${p + 1}.</b> ${t(txt)}</span></li>`);
        p++;
        if (p === MOMIA.length) ((e.currentTarget as HTMLButtonElement).disabled = true, app.snd.right(), burst(e.currentTarget as HTMLElement, ["⚱️", "✨"]));
        else app.snd.tick();
      });
      conectar(el, "tumbas", (k) => `<p><b>${TUMBAS[k].emoji} ${t(TUMBAS[k].nombre)}</b> <span class="muted">· ${t(TUMBAS[k].quien)}</span></p><p>${t(TUMBAS[k].como)}</p>`, "tout");
    },
  };

  /* ---------- Mini-reto: ¿Mesopotamia o Egipto? ---------- */
  const CIVS: Record<Civ, { emoji: string; nombre: string; color: string }> = {
    meso: { emoji: "🏛️", nombre: S("Mesopotamia", "Mesopotàmia"), color: "#5BA4FF" },
    egipto: { emoji: "🐊", nombre: S("Egipto", "Egipte"), color: "#F2C200" },
  };
  const reto: Slide = {
    color: "#FF7AB6",
    html: `<p class="kicker">🎯 Mini-${S("reto", "repte")} · ${S("Libro", "Llibre")}, pp. 196-215</p>
      <h2>${S("¿Mesopotamia o Egipto?", "Mesopotàmia o Egipte?")}</h2>
      <div id="reto"></div>`,
    mount(el, { app }) {
      let i = 0, pts = 0, fallo = false;
      const total = RETO_CIV.length, box = $("#reto", el);
      const show = () => {
        if (i === total) {
          const top = pts >= total - 1;
          box.innerHTML = `<div class="reto-q fin"><span class="em">${top ? "🏆" : "💪"}</span>${pts} ${S("de", "de")} ${total} ${S("a la primera", "a la primera")}</div>
            <p class="rstars fin" aria-label="${pts} / ${total}">${"⭐".repeat(pts)}${"☆".repeat(total - pts)}</p>
            <div class="fin"><button type="button" class="btn small ghost" id="again">↺ ${S("Otra vez", "Una altra vegada")}</button></div>`;
          $("#again", el).addEventListener("click", () => ((i = 0), (pts = 0), show()));
          if (top) (app.snd.win(), confetti(unit.temas.map((th) => th.color)));
          return;
        }
        const r = RETO_CIV[i];
        fallo = false;
        box.innerHTML = `<p class="muted">${i + 1} ${S("de", "de")} ${total} <span class="rstars mini">${"⭐".repeat(pts)}</span></p>
          <div class="reto-q"><span class="em" aria-hidden="true">${r.emoji}</span><b>${t(r.cosa)}</b></div>
          <div class="reto-a duo">${(Object.keys(CIVS) as Civ[]).map((k) => `<button type="button" data-a="${k}" style="--tc:${CIVS[k].color}">${CIVS[k].emoji} ${CIVS[k].nombre}</button>`).join("")}</div>
          <p class="out" id="rout" aria-live="polite"></p>`;
        $$<HTMLButtonElement>("[data-a]", box).forEach((b) =>
          b.addEventListener("click", () => {
            const out = $("#rout", el);
            if (b.dataset.a === r.civ) {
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
              out.textContent = `🤔 ${S("¡Casi! Piensa: ¿Tigris y Éufrates o Nilo?", "Quasi! Pensa: Tigris i Eufrates o Nil?")}`;
            }
          }),
        );
      };
      show();
    },
  };

  return [portada, escritura, mesopotamia, vida, nilo, farao, sociedad, dioses, masAlla, reto];
};
