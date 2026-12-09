"use client";

import { useState } from "react";
import { searchRecipes } from "./recipe-catalog.mjs";
import "./recipe-search.css";

function RecipeResult({ recipe }) {
  return (
    <li>
      <article className="recipe-result">
        <div className="recipe-result-copy">
          <h3 className="recipe-title">{recipe.title}</h3>
          <p className="recipe-scope">
            {recipe.faction}{recipe.model && ` · ${recipe.model}`}
          </p>
          <dl className="recipe-facts">
            <div><dt>Game system</dt><dd>{recipe.game}</dd></div>
            <div>
              <dt>{recipe.finishedColors.length === 1 ? "Finished color" : "Finished colors"}</dt>
              <dd>{recipe.finishedColors.join(", ")}</dd>
            </div>
          </dl>
        </div>
        <a
          className="recipe-archive-link"
          href={recipe.sourceUrl}
          aria-label={`View on ’Eavy Archive (${recipe.title}, ${recipe.model ?? recipe.faction})`}
        >
          View on ’Eavy Archive
        </a>
      </article>
    </li>
  );
}

export default function RecipeSearch() {
  const [query, setQuery] = useState("");
  const results = searchRecipes(query);

  return (
    <section className="recipe-panel" id="recipes" aria-labelledby="recipes-title">
      <div className="recipe-header">
        <span className="recipe-icon" aria-hidden="true"><i /></span>
        <div>
          <h2 id="recipes-title">Painting recipe search</h2>
          <p>Find ’Eavy Archive recipes by faction, model, or finished color.</p>
        </div>
      </div>

      <div className="recipe-controls">
        <label className="search-label" htmlFor="recipe-query">Search painting recipes</label>
        <div className="search-field">
          <span className="search-icon" aria-hidden="true" />
          <input
            id="recipe-query"
            type="search"
            placeholder="e.g. Black Templars Black"
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>

      <p className="recipe-status" role="status">
        {results.length > 0
          ? `${results.length} ${results.length === 1 ? "recipe" : "recipes"}`
          : "No recipes found. Try another faction, model, or color."}
      </p>
      {results.length > 0 && (
        <ul className="recipe-results" aria-label="Recipe search results">
          {results.map((recipe) => <RecipeResult key={recipe.id} recipe={recipe} />)}
        </ul>
      )}
    </section>
  );
}
