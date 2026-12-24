import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRecipe, recipes } from "../../data/recipes";

export function generateStaticParams() {
  return recipes.map((recipe) => ({ id: recipe.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const recipe = getRecipe(id);

  return {
    title: recipe ? recipe.title + " | NextBites" : "Recipe not found | NextBites",
    description: recipe?.description ?? "Find a feel-good recipe on NextBites.",
  };
}

export default function RecipePage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <main className="recipe-detail-page">
      <div className="page-shell">
        <Suspense
          fallback={
            <div className="recipe-loading" role="status">
              <span className="loading-spark" aria-hidden="true">✳</span>
              Getting the good stuff ready…
            </div>
          }
        >
          <RecipeContent params={params} />
        </Suspense>
      </div>
    </main>
  );
}

async function RecipeContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const recipe = getRecipe(id);

  if (!recipe) {
    notFound();
  }

  return (
    <>
      <nav className="recipe-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Recipes</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{recipe.title}</span>
      </nav>

      <article>
        <header className="recipe-detail-hero">
          <div className="recipe-detail-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> {recipe.tag}</p>
            <h1>{recipe.title}</h1>
            <p className="detail-description">{recipe.description}</p>
            <div className="detail-meta">
              <span>{recipe.cuisine}</span>
              <span className="detail-meta-divider" aria-hidden="true" />
              <span><span aria-hidden="true">◷ </span>{recipe.minutes} min</span>
            </div>
          </div>
          <div className="detail-image-wrap">
            <img src={recipe.image} alt={recipe.imageAlt} />
            <span className="detail-image-note">A good thing is cooking <span aria-hidden="true">✳</span></span>
          </div>
        </header>

        <div className="recipe-detail-grid">
          <section className="ingredients-panel" aria-labelledby="ingredients-title">
            <p className="eyebrow section-eyebrow">Everything you need</p>
            <h2 id="ingredients-title">Ingredients</h2>
            <p className="detail-list-intro">Gather a few good things and you&apos;re halfway there.</p>
            <ul className="ingredient-list">
              {recipe.ingredients.map((ingredient) => (
                <li key={ingredient}>
                  <span className="ingredient-bullet" aria-hidden="true">✳</span>
                  <span>{ingredient}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="steps-panel" aria-labelledby="steps-title">
            <p className="eyebrow section-eyebrow">Let&apos;s make it</p>
            <h2 id="steps-title">The good part</h2>
            <p className="detail-list-intro">Take it one easy step at a time.</p>
            <ol className="recipe-steps">
              {recipe.steps.map((step, index) => (
                <li key={step}>
                  <span className="step-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <div className="back-to-recipes">
          <Link className="button button-dark" href="/">
            <span aria-hidden="true">←</span> Back to all recipes
          </Link>
        </div>
      </article>
    </>
  );
}
