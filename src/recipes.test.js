import { describe, expect, it } from "vitest";
import {
  FAVORITES_KEY,
  filterByTitle,
  loadFavorites,
  saveFavorites,
  toggleFavorite,
} from "./recipes";
import { data } from "./components/data/recipe";

const recipes = [
  { _id: "a", title: "Garden salad" },
  { _id: "b", title: "Homemade pizza" },
  { _id: "c", title: "Citrus salad" },
];

// Minimal stand-in for window.localStorage.
function fakeStorage(initial = {}) {
  const values = { ...initial };
  return {
    getItem: (key) => (key in values ? values[key] : null),
    setItem: (key, value) => {
      values[key] = String(value);
    },
  };
}

describe("search by title", () => {
  it("keeps every recipe when the query is empty or blank", () => {
    expect(filterByTitle(recipes, "")).toEqual(recipes);
    expect(filterByTitle(recipes, "   ")).toEqual(recipes);
  });

  it("matches part of the title, ignoring case and surrounding spaces", () => {
    expect(filterByTitle(recipes, "SALAD").map((r) => r._id)).toEqual(["a", "c"]);
    expect(filterByTitle(recipes, "  pizza ").map((r) => r._id)).toEqual(["b"]);
  });

  it("returns nothing when no title matches", () => {
    expect(filterByTitle(recipes, "zzz")).toEqual([]);
  });

  it("treats special characters as plain text", () => {
    expect(filterByTitle(recipes, ".*")).toEqual([]);
  });

  it("finds the three salads of the real data set", () => {
    expect(filterByTitle(data, "salad").map((r) => r.title)).toEqual([
      "Citrus salad",
      "Rainbow salad bowl",
      "Garden salad",
    ]);
  });
});

describe("favorites", () => {
  it("adds an id that is not a favorite and removes one that is", () => {
    expect(toggleFavorite([], "a")).toEqual(["a"]);
    expect(toggleFavorite(["a"], "b")).toEqual(["a", "b"]);
    expect(toggleFavorite(["a", "b"], "a")).toEqual(["b"]);
  });

  it("does not modify the list it receives", () => {
    const ids = ["a"];
    toggleFavorite(ids, "b");
    expect(ids).toEqual(["a"]);
  });

  it("restores what was saved, as after a page reload", () => {
    const storage = fakeStorage();
    saveFavorites(storage, ["a", "c"]);
    expect(loadFavorites(storage)).toEqual(["a", "c"]);
  });

  it("stores the ids as JSON under the documented key", () => {
    const storage = fakeStorage();
    saveFavorites(storage, ["a"]);
    expect(FAVORITES_KEY).toBe("cookchef:favorites");
    expect(storage.getItem("cookchef:favorites")).toBe('["a"]');
  });

  it("starts empty when nothing was saved", () => {
    expect(loadFavorites(fakeStorage())).toEqual([]);
  });

  it("starts empty when the stored value is unreadable or not a list", () => {
    expect(loadFavorites(fakeStorage({ [FAVORITES_KEY]: "{oops" }))).toEqual([]);
    expect(loadFavorites(fakeStorage({ [FAVORITES_KEY]: '{"a":1}' }))).toEqual([]);
  });

  it("survives a storage that throws", () => {
    const broken = {
      getItem: () => {
        throw new Error("denied");
      },
      setItem: () => {
        throw new Error("full");
      },
    };
    expect(loadFavorites(broken)).toEqual([]);
    expect(() => saveFavorites(broken, ["a"])).not.toThrow();
  });
});
