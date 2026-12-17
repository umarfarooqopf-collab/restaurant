/**
 * ============================================================
 *  MENU — edit per client.
 * ============================================================
 * The /menu page and the home page "Popular" section render
 * from this file.
 *
 * - price: a number in the currency set in config/site.ts
 * - image: path inside /public, or omit for a text-only item
 * - tags:  any of "veg", "vegan", "spicy", "popular", "gluten-free", "new"
 *          ("popular" items also appear on the home page)
 */

export type MenuTag = "veg" | "vegan" | "spicy" | "popular" | "gluten-free" | "new";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  tags?: MenuTag[];
};

export type MenuCategory = {
  id: string;
  name: string;
  description?: string;
  items: MenuItem[];
};

/** Labels shown on the site for each tag */
export const tagLabels: Record<MenuTag, string> = {
  veg: "Vegetarian",
  vegan: "Vegan",
  spicy: "Spicy",
  popular: "Popular",
  "gluten-free": "Gluten-free",
  new: "New",
};

export const menu: MenuCategory[] = [
  {
    id: "starters",
    name: "Starters",
    description: "Small plates to share while the oven warms up.",
    items: [
      {
        id: "flatbread",
        name: "Charred Flatbread",
        description: "Blistered dough, whipped garlic, rosemary oil, flaky salt.",
        price: 8,
        image: "/images/menu/charred-flatbread.jpg",
        tags: ["veg", "popular"],
      },
      {
        id: "burrata",
        name: "Burrata & Roasted Peppers",
        description: "Creamy burrata, smoked peppers, basil, toasted sourdough.",
        price: 14,
        image: "/images/menu/burrata.jpg",
        tags: ["veg"],
      },
      {
        id: "wings",
        name: "Ember Chicken Wings",
        description: "Wood-roasted wings, chilli honey glaze, spring onion.",
        price: 12,
        image: "/images/menu/chicken-wings.jpg",
        tags: ["spicy", "popular"],
      },
      {
        id: "soup",
        name: "Soup of the Day",
        description: "Ask your server about today's seasonal soup.",
        price: 9,
        tags: ["veg", "gluten-free"],
      },
    ],
  },
  {
    id: "mains",
    name: "Mains",
    description: "Cooked over oak in our open kitchen.",
    items: [
      {
        id: "steak",
        name: "Oak-grilled Ribeye",
        description: "300g ribeye, bone marrow butter, charred greens, fries.",
        price: 34,
        image: "/images/menu/ribeye.jpg",
        tags: ["gluten-free", "popular"],
      },
      {
        id: "fish",
        name: "Whole Roasted Sea Bream",
        description: "Lemon, capers, fennel salad, herb oil.",
        price: 28,
        image: "/images/menu/sea-bream.jpg",
        tags: ["gluten-free"],
      },
      {
        id: "risotto",
        name: "Wild Mushroom Risotto",
        description: "Arborio rice, roasted mushrooms, aged parmesan, truffle.",
        price: 22,
        image: "/images/menu/mushroom-risotto.jpg",
        tags: ["veg"],
      },
      {
        id: "lamb",
        name: "Harissa Lamb Shoulder",
        description: "Slow-cooked lamb, harissa, chickpeas, mint yoghurt.",
        price: 29,
        image: "/images/menu/lamb-shoulder.jpg",
        tags: ["spicy", "new"],
      },
    ],
  },
  {
    id: "pizza",
    name: "Wood-fired Pizza",
    description: "48-hour fermented dough, baked at 450°C.",
    items: [
      {
        id: "margherita",
        name: "Margherita",
        description: "San Marzano tomato, fior di latte, basil, olive oil.",
        price: 15,
        image: "/images/menu/margherita.jpg",
        tags: ["veg", "popular"],
      },
      {
        id: "diavola",
        name: "Diavola",
        description: "Tomato, mozzarella, spicy salami, chilli oil.",
        price: 18,
        image: "/images/menu/diavola.jpg",
        tags: ["spicy"],
      },
      {
        id: "garden",
        name: "Garden Pizza",
        description: "Courgette, peppers, red onion, vegan mozzarella, pesto.",
        price: 17,
        image: "/images/menu/garden-pizza.jpg",
        tags: ["vegan"],
      },
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    items: [
      {
        id: "tiramisu",
        name: "Tiramisu",
        description: "Espresso-soaked savoiardi, mascarpone, cocoa.",
        price: 9,
        image: "/images/menu/tiramisu.jpg",
        tags: ["veg"],
      },
      {
        id: "cheesecake",
        name: "Burnt Basque Cheesecake",
        description: "Caramelised top, seasonal fruit compote.",
        price: 10,
        image: "/images/menu/cheesecake.jpg",
        tags: ["veg", "new"],
      },
    ],
  },
  {
    id: "drinks",
    name: "Drinks",
    items: [
      { id: "lemonade", name: "House Lemonade", description: "Fresh lemon, mint, sparkling water.", price: 5, tags: ["vegan"] },
      { id: "coffee", name: "Espresso", description: "Single-origin, roasted locally.", price: 3.5, tags: ["vegan"] },
      { id: "wine", name: "House Red / White", description: "Glass of our rotating house wine.", price: 9 },
    ],
  },
];
