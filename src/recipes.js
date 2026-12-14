export const FAVORITES_KEY = "cookchef:favorites";

// Case-insensitive match on the title; an empty query keeps every recipe.
export function filterByTitle(recipes, query) {
  const q = query.trim().toLowerCase();
  if (!q) return recipes;
  return recipes.filter((r) => r.title.toLowerCase().includes(q));
}

export function toggleFavorite(ids, id) {
  return ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
}

// Storage can be unavailable or hold something else: fall back to no favorites.
export function loadFavorites(storage) {
  try {
    const ids = JSON.parse(storage.getItem(FAVORITES_KEY));
    return Array.isArray(ids) ? ids : [];
  } catch {
    return [];
  }
}

export function saveFavorites(storage, ids) {
  try {
    storage.setItem(FAVORITES_KEY, JSON.stringify(ids));
  } catch {
    // Private mode or full storage: favorites last for the session only.
  }
}
