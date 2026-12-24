import Link from "next/link";
import type { Recipe } from "../data/recipes";

export function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <Link className="recipe-card-link" href={`/recipe/${recipe.id}`}>
      <article className="recipe-card">
        <div className="recipe-image-wrap">
          <img className="recipe-image" src={recipe.image} alt={recipe.imageAlt} loading="lazy" />
          <span className="recipe-tag">{recipe.tag}</span>
          <span className="recipe-heart" aria-hidden="true">♡</span>
        </div>
        <div className="recipe-card-content">
          <div className="recipe-meta">
            <span>{recipe.cuisine}</span>
            <span className="meta-separator" aria-hidden="true">·</span>
            <span><span aria-hidden="true">◷ </span>{recipe.minutes} min</span>
          </div>
          <h3>{recipe.title}</h3>
          <p>{recipe.description}</p>
          <div className="recipe-card-foot" aria-hidden="true">
            <span>Made for the moment</span>
            <span className="card-arrow">↗</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
