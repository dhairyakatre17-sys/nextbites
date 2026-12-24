# NextBites

A feel-good recipe home page built with Next.js, TypeScript, and the App Router.

## Run locally

    npm install
    npm run dev

Open http://localhost:3000 to view the home page.

## Build and deploy

Run `npm run build` to generate the static site in `out/`. Each recipe is
pre-rendered using `generateStaticParams`.

The GitHub Pages workflow builds and publishes the site when changes are pushed
to `main` or `polish-and-deploy`. In the repository's Pages settings, select
GitHub Actions as the publishing source. The workflow sets the repository base
path automatically.

## Project structure

- app/data/recipes.ts contains the Recipe type and the recipe collection.
- app/components/RecipeCard.tsx renders one typed, reusable recipe card that opens its detail page.
- app/components/RecipeGrid.tsx filters recipes live by title or cuisine.
- app/recipe/[id]/page.tsx renders ingredients and steps for each recipe.
- app/page.tsx passes recipe data into the searchable, responsive grid.
- app/layout.tsx provides the shared navigation and site footer.
- app/loading.tsx, app/not-found.tsx, and app/error.tsx provide recovery screens.

Recipe photos are served from Unsplash.
