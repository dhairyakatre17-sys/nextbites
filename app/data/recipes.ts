export type Recipe = {
  id: string;
  title: string;
  description: string;
  cuisine: string;
  minutes: number;
  tag: string;
  image: string;
  imageAlt: string;
  ingredients: string[];
  steps: string[];
};

export const recipes: Recipe[] = [
  {
    id: "green-goddess-bowl",
    title: "Green goddess crunch bowl",
    description: "Herby, crunchy, and topped with the easiest creamy dressing.",
    cuisine: "California",
    minutes: 15,
    tag: "Fresh & easy",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "A bright bowl of leafy greens, avocado, and colorful vegetables",
    ingredients: [
      "2 cups cooked quinoa, cooled",
      "2 cups baby spinach",
      "1 cucumber, chopped",
      "1 ripe avocado, sliced",
      "1 cup shelled edamame",
      "½ cup plain Greek yogurt",
      "¼ cup mixed fresh basil, dill, and chives",
      "1 lemon, juiced",
      "1 tablespoon olive oil",
      "Salt and black pepper",
    ],
    steps: [
      "Whisk the yogurt, herbs, lemon juice, olive oil, and a pinch of salt until smooth. Add a splash of water if you want a looser dressing.",
      "Divide the quinoa and spinach between two bowls.",
      "Top with cucumber, avocado, and edamame.",
      "Spoon over the green dressing, season with pepper, and serve.",
    ],
  },
  {
    id: "lemon-ricotta-pasta",
    title: "Lemon ricotta pasta",
    description: "Silky ricotta, sunny lemon, and a shower of parmesan.",
    cuisine: "Italian",
    minutes: 20,
    tag: "Weeknight favorite",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Fresh pasta twirled in a bowl with herbs and parmesan",
    ingredients: [
      "12 ounces rigatoni or your favorite pasta",
      "¾ cup whole-milk ricotta",
      "1 lemon, zested and juiced",
      "½ cup finely grated parmesan, plus more to finish",
      "1 small garlic clove, finely grated",
      "2 tablespoons olive oil",
      "¼ cup chopped parsley",
      "Salt and black pepper",
    ],
    steps: [
      "Bring a large pot of salted water to a boil and cook the pasta until just tender. Save 1 cup of pasta water, then drain.",
      "Stir the ricotta, lemon zest, lemon juice, parmesan, garlic, and olive oil together in a warm serving bowl.",
      "Add the pasta and a splash of pasta water. Toss until the sauce turns glossy, adding more water as needed.",
      "Fold through the parsley, season with black pepper, and finish with extra parmesan.",
    ],
  },
  {
    id: "charred-corn-tacos",
    title: "Charred corn tacos",
    description: "Sweet summer corn, creamy avocado, and a little lime.",
    cuisine: "Mexican",
    minutes: 25,
    tag: "Plant-powered",
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Soft tacos filled with vegetables and fresh toppings",
    ingredients: [
      "8 small corn tortillas",
      "2 cups corn kernels",
      "1 cup black beans, rinsed and drained",
      "1 avocado, diced",
      "1 cup finely shredded red cabbage",
      "1 lime, cut into wedges",
      "¼ cup crumbled cotija cheese",
      "2 tablespoons chopped cilantro",
      "1 tablespoon olive oil",
      "Salt and chili flakes",
    ],
    steps: [
      "Heat a skillet over medium-high. Add the corn and cook, stirring now and then, until golden and lightly charred.",
      "Warm the black beans in the skillet with the olive oil, a pinch of salt, and chili flakes.",
      "Warm the tortillas in a dry pan, then fill each with beans, corn, cabbage, and avocado.",
      "Finish with cotija, cilantro, and a squeeze of lime.",
    ],
  },
  {
    id: "miso-salmon-bowl",
    title: "Sticky miso salmon bowl",
    description: "Sweet-savory salmon with crisp cucumber and warm rice.",
    cuisine: "Japanese-inspired",
    minutes: 30,
    tag: "A little special",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "A glazed salmon fillet served with fresh greens",
    ingredients: [
      "2 salmon fillets, about 5 ounces each",
      "1 tablespoon white miso",
      "1 tablespoon honey",
      "1 tablespoon soy sauce",
      "1 teaspoon rice vinegar",
      "2 cups cooked rice",
      "½ cucumber, thinly sliced",
      "1 cup shelled edamame",
      "1 teaspoon toasted sesame seeds",
    ],
    steps: [
      "Heat the oven to 425°F. Whisk the miso, honey, soy sauce, and rice vinegar into a smooth glaze.",
      "Set the salmon on a lined baking tray and brush generously with the glaze.",
      "Bake for 10 to 14 minutes, until the salmon flakes easily and is cooked through.",
      "Serve over warm rice with cucumber and edamame. Spoon on any tray glaze and sprinkle with sesame seeds.",
    ],
  },
  {
    id: "tomato-orzo",
    title: "One-pan tomato orzo",
    description: "A cozy, tomatoey skillet with basil and golden edges.",
    cuisine: "Mediterranean",
    minutes: 35,
    tag: "One-pan wonder",
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "A comforting bowl of pasta with tomatoes and herbs",
    ingredients: [
      "1 tablespoon olive oil",
      "1 shallot, finely chopped",
      "2 garlic cloves, minced",
      "1 pint cherry tomatoes",
      "1½ cups dry orzo",
      "3½ cups vegetable broth",
      "2 cups baby spinach",
      "½ cup grated parmesan",
      "¼ cup fresh basil leaves",
      "Salt and black pepper",
    ],
    steps: [
      "Warm the olive oil in a deep skillet. Cook the shallot for 3 minutes, then stir in the garlic.",
      "Add the tomatoes and cook until some begin to burst. Stir in the orzo and vegetable broth.",
      "Bring to a simmer, cover, and cook for 10 to 12 minutes, stirring once or twice, until the orzo is tender.",
      "Fold in the spinach and parmesan. Finish with basil and black pepper.",
    ],
  },
  {
    id: "crispy-chickpea-salad",
    title: "Crispy chickpea salad",
    description: "Warm spiced chickpeas meet cool greens and tahini.",
    cuisine: "Middle Eastern",
    minutes: 25,
    tag: "Big on texture",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "A generous salad bowl with fresh leaves and roasted vegetables",
    ingredients: [
      "1 can chickpeas, rinsed and dried",
      "1 tablespoon olive oil",
      "½ teaspoon ground cumin",
      "½ teaspoon smoked paprika",
      "4 cups chopped romaine or mixed greens",
      "1 cucumber, chopped",
      "1 cup cherry tomatoes, halved",
      "¼ small red onion, thinly sliced",
      "3 tablespoons tahini",
      "1 lemon, juiced",
      "2 tablespoons chopped parsley",
      "Salt and black pepper",
    ],
    steps: [
      "Heat the oven to 425°F. Toss the chickpeas with olive oil, cumin, paprika, and salt on a baking tray.",
      "Roast for 20 to 25 minutes, shaking the tray once, until the chickpeas are golden and crisp.",
      "Whisk the tahini with lemon juice, 2 tablespoons of water, and a pinch of salt until creamy.",
      "Toss the greens, cucumber, tomatoes, and onion. Add the chickpeas, drizzle with tahini, and finish with parsley.",
    ],
  },
];

export function getRecipe(id: string): Recipe | undefined {
  return recipes.find((recipe) => recipe.id === id);
}
