import { RecipeCard } from "./components/RecipeCard";
import { recipes } from "./data/recipes";

export default function Home() {
  return (
    <main>
      <section className="hero page-shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> Real food, made feel-good</p>
          <h1 id="hero-title">
            A little more
            <br />
            <span>joy on your</span>
            <br />
            <span className="hero-last-line">plate.</span>
          </h1>
          <p className="hero-description">
            Recipes for busy days, slow Sundays, and all the lovely little moments in between.
          </p>
          <a className="button button-dark" href="#recipes">
            Find your next favorite <span aria-hidden="true">↗</span>
          </a>
          <div className="hero-note">
            <span className="note-stars" aria-hidden="true">✳ ✳ ✳</span>
            <span>Good things start in the kitchen.</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-photo-wrap">
            <img
              className="hero-photo"
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1400&q=85"
              alt="A colorful salad with fresh greens, vegetables, and herbs"
              fetchPriority="high"
            />
            <div className="photo-stamp">
              <span>COOK</span>
              <span>HAPPY</span>
              <span>✳</span>
            </div>
            <div className="hero-photo-caption">
              <span className="caption-spark" aria-hidden="true">✦</span>
              <span>Made for the everyday</span>
            </div>
          </div>
          <span className="hero-orbit orbit-one" aria-hidden="true" />
          <span className="hero-orbit orbit-two" aria-hidden="true" />
        </div>
      </section>

      <section className="recipe-section" id="recipes" aria-labelledby="recipes-title">
        <div className="page-shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow section-eyebrow">A fresh batch of inspiration</p>
              <h2 id="recipes-title">What sounds <span>good?</span></h2>
            </div>
            <p className="section-intro">
              Easygoing recipes, big on flavor. Pick one and make tonight a little brighter.
            </p>
          </div>

          <div className="recipe-grid">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>

          <div className="recipe-count" aria-live="polite">
            <span className="count-line" />
            <span>{recipes.length} good ideas for your table</span>
            <span className="count-line" />
          </div>
        </div>
      </section>

      <section className="closing-note page-shell" id="about">
        <span className="closing-mark" aria-hidden="true">n.</span>
        <p>Keep it simple. Make it delicious. <span>Pass the good stuff around.</span></p>
        <span className="closing-spark" aria-hidden="true">✳</span>
      </section>
    </main>
  );
}
