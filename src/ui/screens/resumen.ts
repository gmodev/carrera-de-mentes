/**
 * Presentación de resumen de una unidad («📖 Antes de jugar»): diapositivas con
 * Anterior/Siguiente, puntos, flechas del teclado y deslizar el dedo.
 * La última diapositiva lleva a preparar la partida de esa unidad.
 */
import type { Subject, Unit } from "../../data/schema";
import type { App, Screen } from "../app";
import { presentacionDe } from "../resumen";
import type { Slide } from "../resumen/types";
import { $, $$, esc } from "../util";
import { menuScreen } from "./menu";
import { setupScreen } from "./setup";

export function resumenScreen(subject: Subject, unit: Unit): Screen {
  let i = 0;
  let ctrl: AbortController | null = null;
  /** Navegación de la pantalla pintada ahora (la usa el teclado). */
  let nav: ((k: number) => void) | null = null;
  let closeIt: (() => void) | null = null;

  const onKey = (e: KeyboardEvent) => {
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (e.key === "ArrowRight") nav?.(i + 1);
    else if (e.key === "ArrowLeft") nav?.(i - 1);
    else if (e.key === "Escape") closeIt?.();
  };
  document.addEventListener("keydown", onKey);

  return {
    subject,
    heading: (app) => ({
      title: app.i18n.t("resumen.title", { unit: app.i18n.tx(unit.nombre) }),
      tagline: app.i18n.t("resumen.tagline"),
    }),
    render(app: App) {
      const { t } = app.i18n;
      const final: Slide = {
        html: `<div class="cover">
            <h2>${esc(t("resumen.readyTitle"))}</h2>
            <p>${esc(t("resumen.readyText"))}</p>
            <button type="button" class="btn big" id="play">${esc(t("setup.go"))}</button>
          </div>`,
        mount: (el) => $("#play", el).addEventListener("click", () => app.go(setupScreen(subject, unit))),
      };
      const slides = [...(presentacionDe(unit)?.(app, subject, unit) ?? []), final];
      i = Math.min(i, slides.length - 1);

      const draw = () => {
        ctrl?.abort();
        ctrl = new AbortController();
        const sl = slides[i];
        const last = i === slides.length - 1;
        app.html(`
          <section class="panel pres" aria-roledescription="${esc(t("resumen.role"))}">
            <div class="pres-top">
              <button type="button" class="btn small ghost" id="close">${esc(t("resumen.close"))}</button>
              <span class="pres-count">${esc(t("resumen.count", { i: i + 1, n: slides.length }))}</span>
            </div>
            <div class="slide"${sl.color ? ` style="--fc:${sl.color}"` : ""}>${sl.html}</div>
            <div class="pres-nav">
              <button type="button" class="btn small ghost" id="prev"${i === 0 ? " disabled" : ""}>${esc(t("resumen.prev"))}</button>
              <div class="pips">${slides.map((_, k) => `<button type="button" data-k="${k}" aria-label="${esc(t("resumen.goTo", { n: k + 1 }))}" aria-current="${k === i}"></button>`).join("")}</div>
              <button type="button" class="btn small" id="next"${last ? " disabled" : ""}>${esc(t("resumen.next"))}</button>
            </div>
          </section>`);
        $("#close").addEventListener("click", () => closeIt?.());
        $("#prev").addEventListener("click", () => nav?.(i - 1));
        $("#next").addEventListener("click", () => nav?.(i + 1));
        $$<HTMLButtonElement>(".pips button").forEach((b) => b.addEventListener("click", () => nav?.(+b.dataset.k!)));
        // Deslizar con el dedo (salvo dentro del calendario, que tiene su propio scroll).
        const slide = $(".slide");
        let x0: number | null = null;
        slide.addEventListener("touchstart", (e) => (x0 = (e.target as HTMLElement).closest(".calwrap") ? null : e.touches[0].clientX), { passive: true });
        slide.addEventListener("touchend", (e) => {
          if (x0 === null) return;
          const dx = e.changedTouches[0].clientX - x0;
          x0 = null;
          if (Math.abs(dx) > 60) nav?.(dx < 0 ? i + 1 : i - 1);
        });
        sl.mount?.(slide, { app, subject, unit, signal: ctrl.signal });
      };

      nav = (k) => {
        if (k < 0 || k >= slides.length || k === i) return;
        i = k;
        app.snd.ensure();
        app.snd.blip();
        draw();
        window.scrollTo({ top: 0 });
      };
      closeIt = () => {
        app.snd.blip();
        app.go(menuScreen());
      };
      draw();
    },
    dispose() {
      ctrl?.abort();
      document.removeEventListener("keydown", onKey);
    },
  };
}
