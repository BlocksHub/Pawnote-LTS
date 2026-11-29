import { it, expect, describe } from "bun:test";
import { decodeNews } from "./news";
import type { SessionHandle } from "~/models";

// @ts-expect-error : the decoder does not read the session when there is no item.
const session: SessionHandle = {};

const entries = [
  { L: "Sorties", N: "70#a", estDefaut: false },
  { L: "Divers", N: "70#b", estDefaut: true }
];

const response = (categories: Record<string, unknown>) => ({
  ...categories,
  listeModesAff: [{ G: 0, listeActualites: { _T: 24, V: [] } }]
});

describe("decodeNews categories", () => {
  it("reads `listeNatures` (PRONOTE 2026)", () => {
    const news = decodeNews(response({ listeNatures: { _T: 24, V: entries } }), session);
    expect(news.categories).toEqual([
      { id: "70#a", name: "Sorties", default: false },
      { id: "70#b", name: "Divers", default: true }
    ]);
  });

  it("still reads `listeCategories` (older PRONOTE)", () => {
    const news = decodeNews(response({ listeCategories: { _T: 24, V: entries } }), session);
    expect(news.categories.map((c) => c.name)).toEqual(["Sorties", "Divers"]);
  });
});
