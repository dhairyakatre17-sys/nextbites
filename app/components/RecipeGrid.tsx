"use client";

import { useState } from "react";
import type { Recipe } from "../data/recipes";
import { RecipeCard } from "./RecipeCard";

export function RecipeGrid({ recipes }: { recipes: Recipe[] }) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredRecipes = recipes.filter((recipe) => {
    return (
      recipe.title.toLowerCase().includes(normalizedQuery) ||
      recipe.cuisine.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <div className="recipe-results">
      <div className="recipe-tools">
        <div className="recipe-search">
          <label className="visually-hidden" htmlFor="recipe-search">
            Search recipes by name or cuisine
          </label>
          <span className="search-icon" aria-hidden="true">⌕</span>
          <input
            id="recipe-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by recipe or cuisine"
            autoComplete="off"
          />
          {query && (
            <button
              className="clear-search"
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear recipe search"
            >
              ×
            </button>
          )}
        </div>
        <p className="recipe-result-count" aria-live="polite">
          {filteredRecipes.length} {filteredRecipes.length === 1 ? "recipe" : "recipes"}
        </p>
      </div>

      {filteredRecipes.length > 0 ? (
        <div className="recipe-grid">
          {filteredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="empty-recipes" role="status">
          <span className="empty-recipes-mark" aria-hidden="true">⌕</span>
          <h3>No recipes match &ldquo;{query.trim()}&rdquo;</h3>
          <p>Try a different dish or search by cuisine.</p>
          <button type="button" className="clear-search-button" onClick={() => setQuery("")}>
            Show all recipes
          </button>
        </div>
      )}

      {filteredRecipes.length > 0 && (
        <div className="recipe-count" aria-live="polite">
          <span className="count-line" />
          <span>{filteredRecipes.length} good ideas for your table</span>
          <span className="count-line" />
        </div>
      )}
    </div>
  );
}
