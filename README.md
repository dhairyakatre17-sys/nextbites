# NextBites

A feel-good recipe home page built with Next.js, TypeScript, and the App Router.

## Run locally

    npm install
    npm run dev

Open http://localhost:3000 to view the home page.

## Project structure

- app/data/recipes.ts contains the Recipe type and the recipe collection.
- app/components/RecipeCard.tsx renders one typed, reusable recipe card that opens its detail page.
- app/components/RecipeGrid.tsx filters recipes live by title or cuisine.
- app/recipe/[id]/page.tsx renders ingredients and steps for each recipe.
- app/page.tsx passes recipe data into the searchable, responsive grid.
- app/layout.tsx provides the shared navigation and site footer.

Recipe photos are served from Unsplash.
