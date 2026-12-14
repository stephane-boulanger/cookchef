import { useEffect, useState } from "react";
import styles from "./Content.module.scss";
import Recipe from "./Recipe";
import { data } from "./data/recipe";
import {
  filterByTitle,
  loadFavorites,
  saveFavorites,
  toggleFavorite,
} from "../recipes";

function Content() {
  const [query, setQuery] = useState("");
  const [favorites, setFavorites] = useState(() => loadFavorites(localStorage));

  useEffect(() => {
    saveFavorites(localStorage, favorites);
  }, [favorites]);

  const recipes = filterByTitle(data, query);

  return (
    <main className="flex-fill container p-20">
      <h1 className="my-30">Discover our new recipes</h1>
      <div className={styles.search}>
        <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
        <input
          type="search"
          placeholder="Search recipes by title"
          aria-label="Search recipes by title"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div>
        {recipes.length === 0 ? (
          <p role="status" className={styles.empty}>No recipe matches “{query.trim()}”.</p>
        ) : (
          <div className={styles.grid}>
            {recipes.map((r) => (
              <Recipe
                key={r._id}
                title={r.title}
                image={r.image}
                liked={favorites.includes(r._id)}
                onToggle={() => setFavorites((ids) => toggleFavorite(ids, r._id))}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default Content;
