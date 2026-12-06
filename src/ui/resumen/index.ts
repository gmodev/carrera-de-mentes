/**
 * Presentaciones de resumen («📖 Antes de jugar»). Son opcionales y van por unidad:
 * a diferencia de las preguntas (solo YAML), cada una tiene ejemplos interactivos
 * hechos a medida, así que viven en código. Para añadir otra, se escribe su módulo
 * y se registra aquí con la clave de la unidad («materia/unidad»).
 */
import type { Unit } from "../../data/schema";
import { unitKey } from "../../data/keys";
import { civilizaciones } from "./civilizaciones";
import { divisibilidad } from "./divisibilidad";
import { geosfera } from "./geosfera";
import { materiales } from "./materiales";
import { myweek } from "./myweek";
import type { Presentacion } from "./types";

const PRESENTACIONES: Record<string, Presentacion> = {
  "matematicas/u03-divisibilidad": divisibilidad,
  "biologia/u02-geosfera": geosfera,
  "ingles/u02-my-week": myweek,
  "historia/u09-primeras-civilizaciones": civilizaciones,
  "tecnologia/u04-materiales": materiales,
};

export const presentacionDe = (u: Unit): Presentacion | undefined => PRESENTACIONES[unitKey(u)];
