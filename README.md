# NextBites

A feel-good recipe home page built with Next.js, TypeScript, and the App Router.

## Run locally

    npm install
    npm run dev

Open http://localhost:3000 to view the home page.

## Project structure

- app/data/recipes.ts contains the Recipe type and the recipe collection.
- app/components/RecipeCard.tsx renders one typed, reusable recipe card.
- app/page.tsx maps the recipe data into a responsive grid.
- app/layout.tsx provides the shared navigation and site footer.

Recipe photos are served from Unsplash.
