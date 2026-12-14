import styles from "./Recipe.module.scss";

function Recipe({ title, image, liked, onToggle }) {
  return (
    <div className={styles.recipe}>
      <div className={styles.imageContainer}>
        <img src={image} alt={title} />
      </div>
      <div
        className={`${styles.recipeTitle} d-flex flex-column justify-content-center align-items-center`}
      >
        <h3 className="mb-10">{title}</h3>
        <button
          type="button"
          className={styles.favorite}
          aria-pressed={liked}
          aria-label={`${liked ? "Remove" : "Add"} ${title} ${liked ? "from" : "to"} favorites`}
          onClick={onToggle}
        >
          <i className={`fa-solid fa-heart ${liked ? "text-primary" : ""}`}></i>
        </button>
      </div>
    </div>
  );
}

export default Recipe;
