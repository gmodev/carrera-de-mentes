import { describe, expect, it } from "vitest";
import { Deck, freshFirst, orderPile } from "../../src/game/deck";
import { seeded, shuffle } from "../../src/game/rng";

const ids = (t: string, n: number) => Array.from({ length: n }, (_, i) => `${t}${i}`);

describe("Deck: selección aleatoria sin repetición", () => {
  it("no repite ninguna pregunta del tema hasta agotarlas", () => {
    const deck = new Deck([ids("a", 10), ids("b", 3)], seeded(42));
    const seen = Array.from({ length: 10 }, () => deck.draw(0));
    expect(new Set(seen).size).toBe(10);
    expect(new Set(seen)).toEqual(new Set(ids("a", 10)));
  });

  it("al agotarse vuelve a barajar y no repite la última justo después", () => {
    for (let seed = 0; seed < 50; seed++) {
      const deck = new Deck([ids("a", 4)], seeded(seed));
      const first = Array.from({ length: 4 }, () => deck.draw(0));
      const nextOne = deck.draw(0);
      expect(nextOne).not.toBe(first[3]);
      const rest = [nextOne, ...Array.from({ length: 3 }, () => deck.draw(0))];
      expect(new Set(rest).size).toBe(4);
    }
  });

  it("los temas son independientes", () => {
    const deck = new Deck([ids("a", 2), ids("b", 2)], seeded(3));
    expect(deck.draw(1).startsWith("b")).toBe(true);
    expect(deck.draw(0).startsWith("a")).toBe(true);
  });

  it("falla con un tema vacío", () => {
    expect(() => new Deck([[]], seeded(1)).draw(0)).toThrow();
  });

  it("es aleatorio: distintas semillas dan distintos órdenes", () => {
    const orders = new Set(Array.from({ length: 10 }, (_, s) => shuffle(ids("a", 8), seeded(s)).join()));
    expect(orders.size).toBeGreaterThan(5);
  });
});

describe("modo Repaso", () => {
  it("las preguntas con peso salen primero, ordenadas por peso", () => {
    const w: Record<string, number> = { a3: 5, a7: 2, a1: 2 };
    const pile = orderPile(ids("a", 10), seeded(9), (id) => w[id] ?? 0);
    expect(pile[0]).toBe("a3");
    expect(new Set(pile.slice(1, 3))).toEqual(new Set(["a7", "a1"]));
    expect(pile).toHaveLength(10);
  });

  it("el Deck usa el peso al barajar", () => {
    const deck = new Deck([ids("a", 6)], seeded(5), (id) => (id === "a4" ? 3 : 0));
    expect(deck.draw(0)).toBe("a4");
  });
});

describe("modo Normal: no repetir de una partida a otra", () => {
  it("primero las que nunca han salido; luego de la más antigua a la más reciente", () => {
    const seenAt: Record<string, number> = { a0: 300, a1: 100, a2: 200 };
    for (let seed = 0; seed < 20; seed++) {
      const pile = orderPile(ids("a", 6), seeded(seed), freshFirst((id) => seenAt[id] ?? 0));
      expect(new Set(pile.slice(0, 3))).toEqual(new Set(["a3", "a4", "a5"]));
      expect(pile.slice(3)).toEqual(["a1", "a2", "a0"]);
    }
  });

  it("las nunca vistas siguen saliendo en orden aleatorio", () => {
    const orders = new Set(Array.from({ length: 10 }, (_, s) => orderPile(ids("a", 8), seeded(s), freshFirst(() => 0)).join()));
    expect(orders.size).toBeGreaterThan(5);
  });

  it("la partida siguiente empieza por las que no salieron en la anterior", () => {
    const seenAt: Record<string, number> = {};
    let clock = 1;
    const play = (seed: number, n: number) => {
      const deck = new Deck([ids("a", 10)], seeded(seed), freshFirst((id) => seenAt[id] ?? 0));
      return Array.from({ length: n }, () => {
        const id = deck.draw(0);
        seenAt[id] = clock++;
        return id;
      });
    };
    const g1 = play(1, 4);
    const g2 = play(2, 4);
    const g3 = play(3, 2);
    expect(new Set([...g1, ...g2, ...g3]).size).toBe(10);
    // Con todas ya vistas, la cuarta partida empieza por las de la primera.
    expect(play(4, 4)).toEqual(g1);
  });
});
