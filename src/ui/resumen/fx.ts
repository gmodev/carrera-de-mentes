import { reducedMotion } from "../util";

/** Espera (más corta con movimiento reducido). Se resuelve en false si se aborta. */
export function wait(ms: number, signal: AbortSignal): Promise<boolean> {
  const t = reducedMotion() ? Math.min(ms, 30) : ms;
  return new Promise((res) => {
    if (signal.aborted) return res(false);
    const id = setTimeout(() => res(!signal.aborted), t);
    signal.addEventListener("abort", () => (clearTimeout(id), res(false)), { once: true });
  });
}

/** Lluvia de emojis desde un punto de la pantalla. */
export function burst(from: Element, emojis: string[] = ["🎉", "⭐", "✨", "🧀"]) {
  if (reducedMotion()) return;
  const r = from.getBoundingClientRect();
  for (let k = 0; k < 14; k++) {
    const s = document.createElement("span");
    s.className = "burst";
    s.setAttribute("aria-hidden", "true");
    s.textContent = emojis[k % emojis.length];
    s.style.left = `${r.left + r.width / 2}px`;
    s.style.top = `${r.top}px`;
    s.style.setProperty("--dx", `${Math.random() * 260 - 130}px`);
    s.style.setProperty("--dy", `${Math.random() * -220 - 40}px`);
    s.style.setProperty("--r", `${Math.random() * 360}deg`);
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 1000);
  }
}

/** Sacudida corta (respuesta incorrecta, tamaño que no encaja…). */
export function shake(el: Element) {
  el.classList.remove("shake");
  void (el as HTMLElement).offsetWidth;
  el.classList.add("shake");
}
