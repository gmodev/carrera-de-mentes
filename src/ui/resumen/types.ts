import type { Subject, Unit } from "../../data/schema";
import type { App } from "../app";

/** Lo que recibe cada diapositiva al montarse. */
export interface Ctx {
  app: App;
  subject: Subject;
  unit: Unit;
  /** Se aborta al cambiar de diapositiva o salir: las animaciones deben pararse. */
  signal: AbortSignal;
}

export interface Slide {
  /** Color del borde y la franja superior (el del tema). */
  color?: string;
  html: string;
  /** Conecta los botones de la diapositiva (ejemplos interactivos). */
  mount?(el: HTMLElement, ctx: Ctx): void;
}

/** Diapositivas de una unidad (sin la portada final «¡A jugar!», que pone la pantalla). */
export type Presentacion = (app: App, subject: Subject, unit: Unit) => Slide[];
