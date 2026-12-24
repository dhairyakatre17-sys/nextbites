export type Recipe = {
  id: string;
  title: string;
  description: string;
  cuisine: string;
  minutes: number;
  tag: string;
  image: string;
  imageAlt: string;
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
  },
];
