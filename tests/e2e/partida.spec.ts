/**
 * Recorrido completo: una partida de 1 jugador de Historia hasta reunir los
 * 6 colores. La primera pregunta se falla a propósito para comprobar el turno,
 * la lista «Para repasar» y el progreso guardado.
 *
 * Las respuestas correctas se buscan en el contenido que la página ya incluye
 * (#content-data); el juego no tiene ningún modo trampa.
 */
import { expect, test, type Page } from "@playwright/test";

type Texto = { es: string; va?: string };
type Q =
  | { id: string; tipo: "multiple"; correcta: Texto; incorrectas: Texto[] }
  | { id: string; tipo: "verdadero_falso"; respuesta: boolean }
  | { id: string; tipo: "numerica"; respuesta: number }
  | { id: string; tipo: "ordenar"; elementos: Texto[] };

async function questions(page: Page): Promise<Map<string, Q>> {
  const raw = await page.locator("#content-data").textContent();
  const content = JSON.parse(raw!);
  const map = new Map<string, Q>();
  for (const s of content.subjects) for (const u of s.units) for (const q of u.preguntas) map.set(q.id, q);
  return map;
}

async function answer(page: Page, q: Q, correct: boolean) {
  const card = page.locator(".qcard");
  switch (q.tipo) {
    case "multiple": {
      const text = correct ? q.correcta.es : q.incorrectas[0].es;
      // Texto exacto: «Siglo XV» no debe coincidir con «Siglo XVI».
      await card.locator("#opts").getByText(text, { exact: true }).click();
      break;
    }
    case "verdadero_falso":
      await card.locator(`.opt[data-i="${(q.respuesta === correct) ? 0 : 1}"]`).click();
      break;
    case "numerica":
      await card.locator("#num").fill(correct ? String(q.respuesta).replace(".", ",") : String(q.respuesta + 1));
      await card.getByRole("button", { name: "Comprobar" }).click();
      break;
    case "ordenar": {
      if (correct) {
        // Ordenación por selección usando solo los botones ▲.
        for (let target = 0; target < q.elementos.length; target++) {
          const keys = await card.locator(".oitem").evaluateAll((els) => els.map((e) => Number((e as HTMLElement).dataset.k)));
          let pos = keys.indexOf(target);
          while (pos > target) {
            await card.locator(`button[data-up="${pos}"]`).click();
            pos--;
          }
        }
      }
      await card.getByRole("button", { name: "Comprobar" }).click();
      break;
    }
  }
}

test("partida completa de 1 jugador de Historia", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));

  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Elige materia y unidad" })).toBeVisible();
  await page.getByRole("button", { name: /^Unidad 8: La prehistoria/ }).click();

  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Carrera de la Prehistoria");
  await page.getByRole("button", { name: "1 jugador" }).click();
  await page.getByRole("button", { name: "Sin tiempo" }).click();
  await page.getByLabel("Nombre 1").fill("Lucía");
  await page.getByRole("button", { name: "¡A jugar!" }).click();

  const Q = await questions(page);
  let failedOnce = false;
  let failedText = "";
  let questionsSeen = 0;

  for (let turn = 0; turn < 40; turn++) {
    if (await page.locator(".win").isVisible()) break;
    await expect(page.locator(".turn")).toContainText("Turno de Lucía");
    await page.locator("#hub").click();

    // Cae en un color (pregunta) o en el comodín (elegir color).
    await expect(page.locator(".qcard, .wild")).toBeVisible({ timeout: 10_000 });
    if (await page.locator(".wild").isVisible()) {
      await page.locator(".wild button").first().click();
    }
    const card = page.locator(".qcard");
    await expect(card).toBeVisible();
    const qid = (await card.getAttribute("data-qid"))!;
    const q = Q.get(qid)!;
    expect(q, `pregunta ${qid}`).toBeDefined();
    questionsSeen++;

    const correct = failedOnce;
    if (!correct) {
      failedOnce = true;
      failedText = (await page.locator("#qtext").textContent())!.replace(/\*$/, "");
    }
    await answer(page, q, correct);

    await expect(page.locator(".explain")).toBeVisible();
    const next = page.locator("#next");
    if (correct) {
      await expect(page.locator(".explain b").first()).toContainText(/!/);
      // El quesito nuevo se anima en la tarjeta del jugador.
      await expect(page.locator(".pcard.gain .pie-new")).toHaveCount(1);
      await expect(page.locator(".pcard.gain .plus")).toHaveText("+1 quesito");
    }
    else await expect(next).toHaveText("Girar otra vez"); // solo: fallar no pasa el turno a nadie
    await next.click();
  }

  // Pantalla final
  await expect(page.getByRole("heading", { name: /Lucía ha reunido los 6 colores/ })).toBeVisible();
  await expect(page.locator(".stats")).toContainText(`6 aciertos de ${questionsSeen}`);
  await expect(page.locator(".review")).toContainText("Para repasar");
  await expect(page.locator(".review")).toContainText(failedText.trim().slice(0, 20));
  expect(questionsSeen).toBe(7);
  // 6 de 7 = 86 % → 2 estrellas; jugando solo no hay podio.
  await expect(page.getByRole("img", { name: "2 de 3 estrellas" })).toBeVisible();
  await expect(page.locator(".podium")).toHaveCount(0);

  // El progreso se ha guardado: la pregunta fallada aparece «por repasar».
  await page.locator("#tomenu").click();
  await page.getByRole("button", { name: "Ver mi progreso" }).click();
  // Hay varias unidades en «Mi progreso»: se mira solo la de Historia.
  const historiaProgress = page.getByRole("region", { name: "Historia · Unidad 8: La prehistoria" });
  await expect(historiaProgress.locator(".levels")).toContainText("1 por repasar");
  await expect(page.getByRole("button", { name: "Repasar lo que me cuesta" })).toBeVisible();

  // Menú: quesito de progreso y acceso directo al repaso; el fondo de Historia
  // solo aparece dentro de la materia.
  await page.getByRole("button", { name: "← Menú" }).click();
  await expect(page.getByRole("button", { name: /^Unidad 8/ }).locator(".unit-pie svg")).toBeVisible();
  await expect(page.locator("body")).not.toHaveClass(/has-art/);
  await page.getByRole("button", { name: "Repasar la pregunta que te cuesta de Unidad 8: La prehistoria" }).click();
  await expect(page.getByRole("button", { name: "Repaso: solo lo que me cuesta" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("body")).toHaveClass(/has-art/);

  expect(errors).toEqual([]);
});

test("cambiar a valenciano traduce la interfaz y las preguntas", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Valencià" }).click();
  await expect(page.getByRole("heading", { name: "Tria matèria i unitat" })).toBeVisible();
  await page.getByRole("button", { name: /^Unitat 8: La prehistòria/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Carrera de la Prehistòria");
  await page.getByRole("button", { name: "A jugar!" }).click();
  await expect(page.getByRole("heading", { name: "Comença Jugador 1" })).toBeVisible();
  await page.getByRole("button", { name: "Som-hi!" }).click();
  await expect(page.locator(".turn")).toContainText("Torn de");
  // Se recuerda al recargar
  await page.reload();
  await expect(page.getByRole("heading", { name: "Tria matèria i unitat" })).toBeVisible();
});

test("se ve bien a 400 px sin scroll horizontal", async ({ page }) => {
  await page.setViewportSize({ width: 400, height: 800 });
  await page.goto("/");
  await page.getByRole("button", { name: /^Unidad 8/ }).click();
  await page.getByRole("button", { name: "4 jugadores" }).click();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  expect(overflow).toBe(false);
  await page.getByRole("button", { name: "¡A jugar!" }).click();
  await page.getByRole("button", { name: "¡Vamos!" }).click();
  await expect(page.locator(".wheelbox")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)).toBe(false);
});

test("funciona sin conexión (PWA)", async ({ page, context }) => {
  await page.goto("/");
  await page.evaluate(() => navigator.serviceWorker.ready);
  // Espera a que el service worker controle la página.
  await page.reload();
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true);
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByRole("heading", { name: /Elige materia|Tria matèria/ })).toBeVisible();
  await page.getByRole("button", { name: /^(Unidad|Unitat) 8/ }).click();
  await expect(page.locator("#go")).toBeVisible();
  await context.setOffline(false);
});

test("con 2 jugadores, fallar muestra la pantalla de cambio de turno", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /^Unidad 8/ }).click();
  await page.getByRole("button", { name: "2 jugadores" }).click();
  await page.getByRole("button", { name: "Sin tiempo" }).click();
  await page.getByLabel("Nombre 1").fill("Ana");
  await page.getByLabel("Nombre 2").fill("Leo");
  await page.getByRole("button", { name: "¡A jugar!" }).click();

  // Cabecera compacta: reloj y Salir arriba, sin la descripción.
  await expect(page.locator(".top.compact #clock")).toBeVisible();
  await expect(page.locator("#tagline")).toBeHidden();

  await expect(page.getByRole("heading", { name: "Empieza Ana" })).toBeVisible();
  await expect(page.getByRole("button", { name: "¡Vamos!" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator(".turn")).toContainText("Turno de Ana");

  const Q = await questions(page);
  await page.locator("#hub").click();
  await expect(page.locator(".qcard, .wild")).toBeVisible({ timeout: 10_000 });
  if (await page.locator(".wild").isVisible()) await page.locator(".wild button").first().click();
  const q = Q.get((await page.locator(".qcard").getAttribute("data-qid"))!)!;
  await answer(page, q, false);
  await expect(page.locator("#next")).toHaveText("Turno de Leo");
  await page.locator("#next").click();

  await expect(page.getByRole("heading", { name: "¡Turno de Leo!" })).toBeVisible();
  await expect(page.locator(".pcard.on")).toContainText("Leo");
  await page.getByRole("button", { name: "¡Vamos!" }).click();
  await expect(page.locator(".turn")).toContainText("Turno de Leo");
  await expect(page.locator("#hub")).toBeFocused();
});

/** Un turno completo: girar, (comodín), contestar y pulsar «siguiente». */
async function playTurn(page: Page, Q: Map<string, Q>, correct: boolean, beforeNext?: () => Promise<void>) {
  if (await page.getByRole("button", { name: "¡Vamos!" }).isVisible()) await page.getByRole("button", { name: "¡Vamos!" }).click();
  await page.locator("#hub").click();
  await expect(page.locator(".qcard, .wild")).toBeVisible({ timeout: 10_000 });
  if (await page.locator(".wild").isVisible()) await page.locator(".wild button").first().click();
  const qcard = page.locator(".qcard");
  await expect(qcard).toBeVisible();
  const q = Q.get((await qcard.getAttribute("data-qid"))!)!;
  await answer(page, q, correct);
  // La opción elegida se anima (rebote si está bien, sacudida si está mal)
  await expect(qcard.locator(correct ? ".bounce" : ".shake").first()).toBeAttached();
  if (beforeNext) await beforeNext();
  await page.locator("#next").click();
}

test("con 2 jugadores, la pantalla final muestra el podio", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /^Unidad 8/ }).click();
  await page.getByRole("button", { name: "2 jugadores" }).click();
  await page.getByRole("button", { name: "Sin tiempo" }).click();
  await page.getByLabel("Nombre 1").fill("Ana");
  await page.getByLabel("Nombre 2").fill("Leo");
  await page.getByRole("button", { name: "¡A jugar!" }).click();
  const Q = await questions(page);

  await playTurn(page, Q, true); // Ana: 1 quesito
  await playTurn(page, Q, true); // Ana: 2 quesitos
  // Al tercer acierto seguido pasa el turno aunque no falle
  await playTurn(page, Q, true, async () => {
    await expect(page.locator(".explain")).toContainText("¡3 seguidas! Ahora le toca a Leo.");
    await expect(page.locator("#next")).toHaveText("Turno de Leo");
  });
  await expect(page.getByRole("heading", { name: "¡Turno de Leo!" })).toBeVisible();
  await playTurn(page, Q, true); // Leo gana 1 quesito
  await playTurn(page, Q, false); // Leo falla → Ana
  // Ana gana con el tercer acierto de su turno: ganar va antes que el límite
  for (let k = 0; k < 3; k++) await playTurn(page, Q, true);

  await expect(page.getByRole("heading", { name: /Ana ha reunido los 6 colores/ })).toBeVisible();
  const podium = page.getByRole("list", { name: "Clasificación" });
  await expect(podium).toBeVisible();
  const places = podium.locator(".pod");
  await expect(places).toHaveCount(2);
  await expect(places.nth(0)).toContainText("Ana");
  await expect(places.nth(0)).toContainText("🥇");
  await expect(places.nth(0)).toContainText("6 aciertos de 6");
  await expect(places.nth(1)).toContainText("Leo");
  await expect(places.nth(1)).toContainText("🥈");
  // Ana 6/6 = 100 % → 3 estrellas; Leo 1/2 = 50 % → 1 estrella
  await expect(places.nth(0).getByRole("img", { name: "3 de 3 estrellas" })).toBeVisible();
  await expect(places.nth(1).getByRole("img", { name: "1 de 3 estrellas" })).toBeVisible();

  // Al cambiar de idioma se repinta traducido y sin repetir la animación
  await page.getByRole("button", { name: "Valencià" }).click();
  await expect(page.getByRole("list", { name: "Classificació" })).toBeVisible();
  await expect(page.locator(".win.anim")).toHaveCount(0);
});

test("resumen de Matemáticas: tarjeta en el menú, presentación con ejemplos y ¡A jugar!", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  // Tienen resumen Matemáticas, Biología, Inglés, Historia (solo la unidad 9) y Tecnología
  await expect(page.locator(".rescard")).toHaveCount(5);
  await expect(page.locator(".subject").filter({ hasText: "Historia" }).locator(".rescard")).toHaveCount(1);
  await page.getByRole("button", { name: "Ver el resumen de Unidad 3: Divisibilidad" }).click();

  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Resumen · Unidad 3: Divisibilidad");
  const count = page.locator(".pres-count");
  const next = () => page.locator("#next").click();
  await expect(count).toHaveText("1 / 10");

  // 1. El listón
  await next();
  await page.getByRole("button", { name: "✂️ Trozos de 25 cm" }).click();
  await expect(page.locator("#out")).toContainText("sobran 10");
  // 2. Múltiplos: siempre hay otro
  await next();
  await page.getByRole("button", { name: "+ otro múltiplo" }).click();
  await expect(page.locator(".mchip")).toHaveCount(5);
  // 3. Trucos: el 72 está en la tabla del 3 porque 7 + 2 = 9
  await next();
  await expect(page.locator(".trick .xtra")).toHaveCount(3);
  const input = page.getByLabel("🧪 Pon tu número:");
  await input.fill("72");
  await expect(page.locator('.trick[data-d="3"]')).toHaveClass(/\bsi\b/);
  await expect(page.locator('.trick[data-d="3"]')).toContainText("7 + 2 = 9");
  await expect(page.locator('.trick[data-d="5"]')).toHaveClass(/\bno\b/);
  // Las flechas no cambian de diapositiva mientras se escribe
  await input.press("ArrowRight");
  await expect(count).toHaveText("4 / 10");
  // 4. Primos
  await next();
  await page.getByRole("button", { name: "🧹 Cribar" }).click();
  await expect(page.locator("#cout")).toContainText("2, 3, 5, 7, 11, 13, 17, 19, 23 y 29");
  for (let k = 0; k < 7; k++) await page.getByRole("button", { name: "▶ Siguiente paso" }).click();
  await expect(page.locator("#fout")).toContainText("792 = 23 · 32 · 11");
  // 5. mín.c.m. con los autobuses
  await next();
  await page.getByRole("button", { name: "🚌 Autobuses" }).click();
  await page.getByRole("button", { name: "▶ Pasar el tiempo" }).click();
  await expect(page.locator("#out")).toContainText("mín.c.m.(20, 30) = 60 → a las 3:00");
  // 6. máx.c.d. con las garrafas
  await next();
  await page.getByRole("button", { name: "🫒 Garrafas" }).click();
  await page.getByRole("button", { name: "30 L" }).click();
  await expect(page.locator("#out")).toContainText("30 no es divisor de 80");
  await page.getByRole("button", { name: "20 L" }).click();
  await expect(page.locator("#out")).toContainText("máx.c.d.(80, 60) = 20");
  // Duelo con 200 y 260
  await next();
  await page.getByRole("button", { name: "200 y 260" }).click();
  await page.getByRole("button", { name: "Calcular" }).first().click();
  await expect(page.locator("#rm")).toHaveText("23 · 52 · 13 = 2600");
  await page.getByRole("button", { name: "Calcular" }).last().click();
  await expect(page.locator("#rd")).toHaveText("22 · 5 = 20");
  await expect(page.locator(".fac i.mcd")).toHaveCount(6);
  // Mini-reto: falla el primero y acierta todos
  await next();
  const tipos = ["mcm", "mcd", "mcd", "mcm", "mcm", "mcd", "mcm", "mcd"];
  for (const [k, tipo] of tipos.entries()) {
    if (k === 0) {
      await page.locator(`[data-a="${tipo === "mcm" ? "mcd" : "mcm"}"]`).click();
      await expect(page.locator("#rout")).toContainText("Casi");
    }
    await page.locator(`[data-a="${tipo}"]`).click();
    await expect(page.locator("#rout")).toContainText("¡Eso es!");
    await page.getByRole("button", { name: "Siguiente →" }).first().click();
  }
  await expect(page.locator(".reto-q")).toContainText("7 de 8 a la primera");
  // Final: a jugar esa unidad
  await next();
  await expect(count).toHaveText("10 / 10");
  await page.getByRole("button", { name: "¡A jugar!" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Carrera de la Divisibilidad");

  // Teclado: flecha a la derecha avanza y Escape vuelve al menú
  await page.getByRole("button", { name: "← Menú" }).click();
  await page.getByRole("button", { name: "Ver el resumen de Unidad 3: Divisibilidad" }).click();
  await page.keyboard.press("ArrowRight");
  await expect(count).toHaveText("2 / 10");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("heading", { name: "Elige materia y unidad" })).toBeVisible();
  expect(errors).toEqual([]);
});

for (const [unidad, n] of [["Unidad 3: Divisibilidad", 10], ["Unidad 2: La geosfera", 9], ["Unit 2: My week", 9], ["Unidad 9: Las primeras civilizaciones", 11], ["Unidad 4: Los materiales tecnológicos", 10]] as const) {
  test(`el resumen de ${unidad} se ve bien a 400 px, sin scroll horizontal`, async ({ page }) => {
    await page.setViewportSize({ width: 400, height: 800 });
    await page.goto("/");
    await page.getByRole("button", { name: `Ver el resumen de ${unidad}` }).click();
    for (let k = 1; k <= n; k++) {
      await expect(page.locator(".pres-count")).toHaveText(`${k} / ${n}`);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
      expect(overflow, `diapositiva ${k}`).toBe(false);
      if (k < n) await page.locator("#next").click();
    }
  });
}

test("resumen de Biología: capas, Mohs, densidad, fábrica de rocas, reto y valenciano", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await page.getByRole("button", { name: "Ver el resumen de Unidad 2: La geosfera" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Resumen · Unidad 2: La geosfera");
  const count = page.locator(".pres-count");
  const next = () => page.locator("#next").click();
  await expect(count).toHaveText("1 / 9");

  // 1. Capas: el núcleo externo es líquido
  await next();
  await page.getByRole("button", { name: "Núcleo externo" }).click();
  await expect(page.locator("#ficha")).toContainText("la única capa líquida");
  await expect(page.locator("path.sel")).toHaveCount(1);
  // 2. ¿Es un mineral? El agua mineral no
  await next();
  await page.locator('.cand[data-k="1"] [data-v="1"]').click();
  await expect(page.locator('.cand[data-k="1"]')).toHaveClass(/\bko\b/);
  await expect(page.locator('.cand[data-k="1"] .why')).toContainText("los minerales son sólidos");
  // Ficha del cole: el vidrio de una ventana no es un mineral
  await page.locator('.cand[data-k="6"] [data-v="0"]').click();
  await expect(page.locator('.cand[data-k="6"] .why')).toContainText("no tiene origen natural");
  await page.getByRole("button", { name: "🔌 Cables" }).click();
  await expect(page.locator("#oout")).toContainText("cuprita");
  // 3. Mohs: la uña raya el yeso pero no la calcita; densidad de la muestra A = pirita
  await next();
  await page.getByRole("button", { name: /Uña/ }).click();
  await page.locator('#mohs [data-m="1"]').click();
  await expect(page.locator("#mout")).toContainText("¡lo raya!");
  await page.locator('#mohs [data-m="2"]').click();
  await expect(page.locator("#mout")).toContainText("no lo raya");
  await expect(page.locator("#mohs .soft")).toHaveCount(2);
  await page.getByRole("button", { name: "🪨 Muestra A" }).click();
  await expect(page.locator("#dout")).toContainText("¡es la pirita!");
  // 4. Fábrica de rocas: el camino de la lava acaba en roca volcánica
  await next();
  await page.getByRole("button", { name: /Lava que sale de un volcán/ }).click();
  await expect(page.locator(".step.res")).toContainText("volcánica");
  // Ficha del cole: la meteorización ocurre en la superficie, no en el interior
  await page.locator('[data-f="0"][data-w="interior"]').click();
  await expect(page.locator('.cand[data-f="0"]')).toHaveClass(/\bko\b/);
  await page.locator('[data-f="0"][data-w="superficie"]').click();
  await expect(page.locator('.cand[data-f="0"]')).toHaveClass(/\bok\b/);
  await expect(page.locator('.cand[data-f="0"] .why')).toContainText("En la superficie");
  // 5. Rocas útiles y carbón
  await next();
  await page.locator('[data-u="0"]').click();
  await expect(page.locator('[data-u="0"]')).toContainText("Pizarra");
  for (let k = 0; k < 4; k++) await page.getByRole("button", { name: /Pasan millones de años/ }).click();
  await expect(page.locator("#cout")).toContainText("Antracita: ¡El carbón más energético!");
  await expect(page.getByRole("button", { name: /Pasan millones de años/ })).toBeDisabled();
  // 6. Minería: medidas correctoras en As Pontes
  await next();
  await page.getByRole("button", { name: "DESPUÉS" }).click();
  await expect(page.locator("#dout")).toContainText("Correctoras");
  // Mini-reto: falla la primera y acierta todas
  await next();
  const tipos = ["magmatica", "sedimentaria", "metamorfica", "magmatica", "metamorfica", "sedimentaria", "magmatica", "metamorfica", "sedimentaria"];
  for (const [k, tipo] of tipos.entries()) {
    if (k === 0) {
      await page.locator('[data-a="sedimentaria"]').click();
      await expect(page.locator("#rout")).toContainText("Casi");
    }
    await page.locator(`[data-a="${tipo}"]`).click();
    await expect(page.locator("#rout")).toContainText("¡Eso es!");
    await page.getByRole("button", { name: "Siguiente →" }).first().click();
  }
  await expect(page.locator(".reto-q")).toContainText("8 de 9 a la primera");
  await next();
  await expect(count).toHaveText("9 / 9");

  // En valenciano, la presentación también cambia
  await page.getByRole("button", { name: "Valencià" }).click();
  await page.locator(".pips button").nth(1).click();
  await expect(page.getByRole("button", { name: "Nucli extern" })).toBeVisible();
  await page.getByRole("button", { name: "Nucli extern" }).click();
  await expect(page.locator("#ficha")).toContainText("l'única capa líquida");
  expect(errors).toEqual([]);
});

test("resumen de Inglés: rutinas, días y preposiciones, máquina de frases, tabla, diálogo y reto", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await page.getByRole("button", { name: "Ver el resumen de Unit 2: My week" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Resumen · Unit 2: My week");
  const count = page.locator(".pres-count");
  const next = () => page.locator("#next").click();
  await expect(count).toHaveText("1 / 9");

  // 1. Rutinas: «have» descubre sus 5 tarjetas
  await next();
  await page.getByRole("button", { name: "have", exact: true }).click();
  await expect(page.locator(".uso.hl")).toHaveCount(5);
  await expect(page.locator('[data-r="2"] .ans')).toHaveText("have breakfast");
  // 2. Time: la semana en orden (equivocarse no cuenta) y las preposiciones
  await next();
  await page.locator('#dias [data-d="3"]').click();
  await expect(page.locator("#week span")).toHaveCount(0);
  for (let k = 0; k < 7; k++) await page.locator(`#dias [data-d="${k}"]`).click();
  await expect(page.locator("#week span")).toHaveCount(7);
  await expect(page.locator("#week")).toContainText("Sunday domingo");
  await page.locator('.prep[data-c="1"] [data-p="in"]').click();
  await expect(page.locator('.prep[data-c="1"]')).toHaveClass(/\bko\b/);
  await page.locator('.prep[data-c="1"] [data-p="at"]').click();
  await expect(page.locator('.prep[data-c="1"] .hueco')).toHaveText("at");
  // 3. Máquina de frases
  await next();
  await expect(page.locator("#frase")).toHaveText("She gets up at 7 a.m.");
  await page.getByRole("button", { name: "➖ negativa" }).click();
  await expect(page.locator("#frase")).toHaveText("She doesn't get up at 7 a.m.");
  await page.locator('#suj [data-s="6"]').click();
  await page.locator('#acc [data-a="3"]').click();
  await expect(page.locator("#frase")).toHaveText("They don't tidy the room.");
  await page.getByRole("button", { name: "➕ afirmativa" }).click();
  await page.locator('#suj [data-s="4"]').click();
  await expect(page.locator("#frase")).toHaveText("My sister tidies the room.");
  // 4. Tareas de casa
  await next();
  await page.locator('[data-t="3"]').click();
  await expect(page.locator('[data-t="3"] .ans')).toHaveText("poner la mesa");
  // 5. Tabla de Sofia y Jayden
  await next();
  await page.locator('[data-f="2"][data-q="jayden"]').click();
  await expect(page.locator("#qout")).toContainText("Does Jayden hang out the washing?");
  await expect(page.locator("#qout")).toContainText("No, he doesn't.");
  // 6. Diálogo completo y and/but
  await next();
  for (const h of ["How about Monday", "Are you free", "What do you", "What about Saturday", "Let's meet"]) {
    await page.locator(`#dopts [data-d="${h}"]`).click();
  }
  await expect(page.locator("#dopts")).toContainText("¡Quedan el sábado a las 10!");
  await expect(page.locator("#dlg")).toContainText("Great. Let's meet at 10 o'clock.");
  await page.locator('.ab[data-k="2"] [data-w="and"]').click();
  await expect(page.locator('.ab[data-k="2"]')).toHaveClass(/\bok\b/);
  // Mini-reto: falla la primera y acierta todas
  await next();
  const ok = ["a", "b", "b", "a", "a", "b", "b", "a"];
  for (const [k, a] of ok.entries()) {
    if (k === 0) {
      await page.locator('#reto [data-a="b"]').click();
      await expect(page.locator("#rout")).toContainText("Casi");
    }
    await page.locator(`#reto [data-a="${a}"]`).click();
    await expect(page.locator("#rout")).toContainText("¡Eso es!");
    await page.getByRole("button", { name: "Siguiente →" }).first().click();
  }
  await expect(page.locator(".reto-q")).toContainText("7 de 8 a la primera");
  await next();
  await expect(count).toHaveText("9 / 9");
  await page.getByRole("button", { name: "¡A jugar!" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Carrera de inglés: My week");
  expect(errors).toEqual([]);
});

test("resumen de Historia U9: escrituras, etapas, Hammurabi, Nilo, faraón, pirámide, templo, momia, reto y valenciano", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await page.getByRole("button", { name: "Ver el resumen de Unidad 9: Las primeras civilizaciones" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Resumen · Unidad 9: Las primeras civilizaciones");
  const count = page.locator(".pres-count");
  const next = () => page.locator("#next").click();
  await expect(count).toHaveText("1 / 11");

  // 1. Escrituras y civilizaciones fluviales: al principio solo hay botones
  await next();
  await expect(page.locator("#eout")).toContainText("Toca un pueblo");
  await page.getByRole("button", { name: "🔤 Fenicios" }).click();
  await expect(page.locator("#eout")).toContainText("22 consonantes");
  await page.getByRole("button", { name: "🐊 Egipto" }).click();
  await expect(page.locator("#cout")).toContainText("Nilo");
  // 2. Etapas de Mesopotamia y leyes de Hammurabi
  await next();
  await page.locator('#tmeso [data-k="2"]').click();
  await expect(page.locator("#mout")).toContainText("Hammurabi");
  await page.getByRole("button", { name: /¿Qué castigo le toca\?/ }).click();
  await expect(page.locator("#lout")).toContainText("Se le corta la mano");
  // 3. Quién es quién y Babilonia (se cambia de pestaña)
  await next();
  await page.getByRole("button", { name: "✍️ Escribas" }).click();
  await expect(page.locator("#gout")).toContainText("minoría privilegiada");
  await expect(page.locator("#babilonia")).toBeHidden();
  await page.getByRole("button", { name: "✨ Babilonia" }).click();
  await page.locator('#babs [data-k="0"]').click();
  await expect(page.locator('#babs [data-k="0"]')).toContainText("ladrillos vidriados azules");
  // 4a. El año del Nilo (los pasos salen uno a uno) y las etapas de Egipto
  await next();
  await expect(page.locator("#nsteps li")).toHaveCount(0);
  await page.getByRole("button", { name: /Llega la crecida/ }).click();
  await expect(page.locator("#nsteps li.warn")).toContainText("hambre");
  await page.locator('#tegi [data-k="0"]').click();
  await expect(page.locator("#egout")).toContainText("pirámides de Guiza");
  // 4b. Atributos del faraón
  await next();
  await page.getByRole("button", { name: "🪢 Látigo" }).click();
  await expect(page.locator("#aout")).toContainText("castigar a los enemigos");
  // 5. Verdadero o falso y la pirámide social, piso a piso
  await next();
  await page.locator('#vf [data-v="0"]').click();
  await expect(page.locator("#vfc")).toHaveClass(/\bok\b/);
  for (let k = 0; k < 4; k++) await page.locator("#piso").click();
  await expect(page.locator("#pyr div")).toHaveCount(4);
  await expect(page.locator("#piso")).toBeDisabled();
  // 6a. El templo: hay que recorrerlo en orden
  await next();
  await page.locator('#templo [data-k="4"]').click();
  await expect(page.locator("#camino li")).toHaveCount(0);
  for (const k of [0, 1, 2, 3, 4]) await page.locator(`#templo [data-k="${k}"]`).click();
  await expect(page.locator("#camino li")).toHaveCount(5);
  await expect(page.locator("#camino li").last()).toContainText("Santuario");
  // 6b. Momificación paso a paso y tumbas
  await next();
  for (let k = 0; k < 4; k++) await page.locator("#momia").click();
  await expect(page.locator("#msteps li")).toHaveCount(4);
  await expect(page.locator("#momia")).toBeDisabled();
  await page.getByRole("button", { name: "⛰️ Hipogeo" }).click();
  await expect(page.locator("#tout")).toContainText("1922");
  // Mini-reto: falla la primera y acierta todas
  await next();
  const civs = ["meso", "egipto", "meso", "egipto", "meso", "egipto", "meso", "egipto", "meso", "egipto", "meso", "egipto"];
  for (const [k, civ] of civs.entries()) {
    if (k === 0) {
      await page.locator('[data-a="egipto"]').click();
      await expect(page.locator("#rout")).toContainText("Casi");
    }
    await page.locator(`[data-a="${civ}"]`).click();
    await expect(page.locator("#rout")).toContainText("¡Eso es!");
    await page.getByRole("button", { name: "Siguiente →" }).first().click();
  }
  await expect(page.locator(".reto-q")).toContainText("11 de 12 a la primera");
  await next();
  await expect(count).toHaveText("11 / 11");

  // En valenciano, la presentación también cambia
  await page.getByRole("button", { name: "Valencià" }).click();
  await page.locator(".pips button").nth(1).click();
  await page.getByRole("button", { name: "🐊 Egipte" }).click();
  await expect(page.locator("#cout")).toContainText("Nil");
  expect(errors).toEqual([]);
});

test("resumen de Tecnología U4: cadena, grupos, propiedades, madera, derivados, metales, carbono y reto", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await page.getByRole("button", { name: "Ver el resumen de Unidad 4: Los materiales tecnológicos" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Resumen · Unidad 4: Los materiales tecnológicos");
  const count = page.locator(".pres-count");
  const next = () => page.locator("#next").click();
  await expect(count).toHaveText("1 / 10");

  // 1. La cadena sale paso a paso y los grupos con su ficha
  await next();
  await expect(page.locator("#cadena li")).toHaveCount(0);
  for (let k = 0; k < 4; k++) await page.locator("#cpaso").click();
  await expect(page.locator("#cadena li")).toHaveCount(4);
  await expect(page.locator("#cadena li.warn")).toContainText("papel");
  await expect(page.locator("#cpaso")).toBeDisabled();
  await page.getByRole("button", { name: "🥤 Plásticos" }).click();
  await expect(page.locator("#gout")).toContainText("caucho, látex");
  // 2a. Si quiero construir… y las parejas mecánicas
  await next();
  await page.locator('#construir [data-k="1"]').click();
  await expect(page.locator('#construir [data-k="1"]')).toContainText("ligero");
  await page.getByRole("button", { name: "🏌️ Tenaz o frágil" }).click();
  await expect(page.locator("#pout")).toContainText("palo de golf");
  // 2b. Sensoriales y físicas
  await next();
  await page.getByRole("button", { name: "🔊 Sonido" }).click();
  await expect(page.locator("#fout")).toContainText("el corcho");
  // 3. La madera: 7 pasos, uno a uno
  await next();
  for (let k = 0; k < 7; k++) await page.locator("#mpaso").click();
  await expect(page.locator("#msteps li")).toHaveCount(7);
  await expect(page.locator("#mpaso")).toBeDisabled();
  await page.getByRole("button", { name: "🌳 Duras" }).click();
  await expect(page.locator("#tout")).toContainText("hoja caduca");
  // 4. Derivados y verdadero o falso
  await next();
  await page.getByRole("button", { name: "🍾 Corcho" }).click();
  await expect(page.locator("#dout")).toContainText("alcornoque");
  await page.locator('#vf [data-v="1"]').click();
  await expect(page.locator("#vfc")).toHaveClass(/\bok\b/);
  // 5. No férricos
  await next();
  await page.getByRole("button", { name: "🪣 Cinc" }).click();
  await expect(page.locator("#nout")).toContainText("blanco azulado");
  await page.locator('#mineral [data-k="1"]').click();
  await expect(page.locator('#mineral [data-k="1"]')).toContainText("útil");
  // 6. La barra del carbono: hierro, acero, fundición
  await next();
  const barra = page.locator("#carbono");
  await barra.fill("0.05");
  await expect(page.locator("#fout")).toContainText("Hierro");
  await barra.fill("1");
  await expect(page.locator("#fout")).toContainText("Acero");
  await expect(page.locator("#cval")).toHaveText("1\u00a0%");
  await barra.fill("4");
  await expect(page.locator("#fout")).toContainText("Fundición");
  // Mini-reto: falla la primera y acierta todas
  await next();
  const resp = ["1", "0", "1", "0", "1", "0", "1", "0", "0", "1", "1", "0"];
  for (const [k, v] of resp.entries()) {
    if (k === 0) {
      await page.locator('[data-a="0"]').click();
      await expect(page.locator("#rout")).toContainText("Casi");
    }
    await page.locator(`[data-a="${v}"]`).click();
    await expect(page.locator("#rout")).toContainText("¡Eso es!");
    await page.getByRole("button", { name: "Siguiente →" }).first().click();
  }
  await expect(page.locator(".reto-q")).toContainText("11 de 12 a la primera");
  await next();
  await expect(count).toHaveText("10 / 10");
  await page.getByRole("button", { name: "¡A jugar!" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Carrera de los materiales");
  expect(errors).toEqual([]);
});
