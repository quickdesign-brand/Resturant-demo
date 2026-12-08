export type MenuCategory =
  | "Burgers"
  | "Pizzas"
  | "Pasta"
  | "Grilled Chicken"
  | "Biryani"
  | "Starters"
  | "Vegetarian"
  | "Desserts"
  | "Beverages";

export type CategoryFilter = "All Dishes" | MenuCategory;

export type DietaryTag = "Vegetarian" | "Non-Vegetarian";

export type DietaryFilter = "All" | DietaryTag;

export interface FullMenuDish {
  id: string;
  number: string;
  name: string;
  category: MenuCategory;
  image: string;
  alt: string;
  description: string;
  price?: string;
  dietary?: DietaryTag;
  featured: boolean;
  isDemoContent: boolean;
}

export interface MenuFilterCriteria {
  category: CategoryFilter;
  dietary: DietaryFilter;
  searchQuery: string;
}

export const MENU_CATEGORIES: readonly CategoryFilter[] = [
  "All Dishes",
  "Burgers",
  "Pizzas",
  "Pasta",
  "Grilled Chicken",
  "Biryani",
  "Starters",
  "Vegetarian",
  "Desserts",
  "Beverages",
] as const;

export const DIETARY_FILTERS: readonly DietaryFilter[] = [
  "All",
  "Vegetarian",
  "Non-Vegetarian",
] as const;

export const INITIAL_VISIBLE_DISHES = 8;
export const VISIBLE_DISHES_INCREMENT = 8;

/**
 * Curated 90-dish collection matching all assets in public/assets/images/full-menu/.
 * Dish names, descriptions, and prices marked as Demo are editorial showcase placeholders
 * authored directly from visual inspection of each photograph. Dietary tags are assigned
 * only where ingredients are visually unambiguous; no allergen claims are invented.
 */
export const FULL_MENU_DISHES: readonly FullMenuDish[] = [
  // =========================================================================
  // BURGERS (10)
  // =========================================================================
  {
    id: "burgers-01",
    number: "01",
    name: "Classic Ember Burger",
    category: "Burgers",
    image: "/assets/images/full-menu/burgers/burgers_01.png",
    alt: "Char-seared burger patty with melted cheddar, vine tomato, and crisp greens on a toasted sesame brioche bun",
    description:
      "Flame-seared patty layered with aged cheddar, ripe tomato slices, and crisp garden greens in a sesame-crowned brioche bun.",
    price: "Demo · $22",
    featured: true,
    isDemoContent: true,
  },
  {
    id: "burgers-02",
    number: "02",
    name: "Double Cheddar Stack Burger",
    category: "Burgers",
    image: "/assets/images/full-menu/burgers/burgers_02.png",
    alt: "Double stacked seared patties with double melted cheddar, pickles, and lettuce on a toasted sesame bun",
    description:
      "Two caramelized patties draped in double-melted sharp cheddar, house pickles, and crisp greens on toasted sesame brioche.",
    price: "Demo · $27",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "burgers-03",
    number: "03",
    name: "Smoked Bacon & Cheddar Burger",
    category: "Burgers",
    image: "/assets/images/full-menu/burgers/burgers_03.png",
    alt: "Seared burger topped with crisp smoked bacon strips, melted cheese, and red relish on a sesame bun",
    description:
      "Char-grilled patty crowned with crisp applewood-smoked bacon strips, melted cheddar, tangy red relish, and fresh greens.",
    price: "Demo · $26",
    dietary: "Non-Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "burgers-04",
    number: "04",
    name: "Sautéed Mushroom & Swiss Burger",
    category: "Burgers",
    image: "/assets/images/full-menu/burgers/burgers_04.png",
    alt: "Seared burger topped with sautéed cremini mushrooms and melted pale Swiss cheese on a sesame brioche bun",
    description:
      "Savory patty finished with thyme-sautéed woodland mushrooms, velvety melted Swiss cheese, and crisp leaf lettuce.",
    price: "Demo · $25",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "burgers-05",
    number: "05",
    name: "Charred Jalapeño Melt Burger",
    category: "Burgers",
    image: "/assets/images/full-menu/burgers/burgers_05.png",
    alt: "Burger topped with fresh sliced green jalapeños and melted cheddar on a toasted sesame bun",
    description:
      "Seared patty layered with bright green jalapeño rings, molten aged cheddar, and crisp greens on warm brioche.",
    price: "Demo · $24",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "burgers-06",
    number: "06",
    name: "Crispy Buttermilk Chicken Burger",
    category: "Burgers",
    image: "/assets/images/full-menu/burgers/burgers_06.png",
    alt: "Golden crispy fried chicken breast burger served over purple cabbage slaw on a sesame brioche bun",
    description:
      "Golden-fried crisp chicken breast set atop vibrant red cabbage slaw and fresh greens in a toasted sesame bun.",
    price: "Demo · $23",
    dietary: "Non-Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "burgers-07",
    number: "07",
    name: "Smokehouse BBQ Glaze Burger",
    category: "Burgers",
    image: "/assets/images/full-menu/burgers/burgers_07.png",
    alt: "Burger glazed with dark smoky barbecue sauce, red onion rings, and greens on a sesame bun",
    description:
      "Charred patty lacquered in rich hickory barbecue glaze with crisp red onion rings and garden greens.",
    price: "Demo · $25",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "burgers-08",
    number: "08",
    name: "Sunny-Side Brioche Burger",
    category: "Burgers",
    image: "/assets/images/full-menu/burgers/burgers_08.png",
    alt: "Burger crowned with a sunny-side-up fried egg and melted cheddar on a sesame brioche bun",
    description:
      "Flame-seared patty finished with a golden sunny-side-up farm egg, melted cheddar, and crisp greens.",
    price: "Demo · $26",
    dietary: "Non-Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "burgers-09",
    number: "09",
    name: "Avocado & Aged Cheddar Burger",
    category: "Burgers",
    image: "/assets/images/full-menu/burgers/burgers_09.png",
    alt: "Burger layered with sliced fresh avocado, melted cheddar, and crisp lettuce on a sesame bun",
    description:
      "Seared patty paired with fanned ripe avocado slices, sharp melted cheddar, and fresh leaf lettuce.",
    price: "Demo · $25",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "burgers-10",
    number: "10",
    name: "Slow-Pulled Smokehouse Burger",
    category: "Burgers",
    image: "/assets/images/full-menu/burgers/burgers_10.png",
    alt: "Sesame brioche bun filled with slow-braised pulled meat in smoky glaze and crunchy two-tone slaw",
    description:
      "Tender slow-pulled braised meat tossed in smoky house reduction and crowned with crunchy red-and-white slaw.",
    price: "Demo · $26",
    dietary: "Non-Vegetarian",
    featured: false,
    isDemoContent: true,
  },

  // =========================================================================
  // PIZZAS (10)
  // =========================================================================
  {
    id: "pizzas-01",
    number: "11",
    name: "Wood-Fired Margherita",
    category: "Pizzas",
    image: "/assets/images/full-menu/pizzas/pizzas_01.png",
    alt: "Blistered wood-fired pizza topped with crushed red tomato sauce, fresh mozzarella rounds, and whole basil leaves",
    description:
      "Blistered hearth-baked crust with crushed tomato passata, fresh mozzarella medallions, and sweet basil leaves.",
    price: "Demo · $24",
    dietary: "Vegetarian",
    featured: true,
    isDemoContent: true,
  },
  {
    id: "pizzas-02",
    number: "12",
    name: "Artisanal Pepperoni Pizza",
    category: "Pizzas",
    image: "/assets/images/full-menu/pizzas/pizzas_02.png",
    alt: "Wood-fired pizza covered with crisp cupped pepperoni slices and bubbling mozzarella",
    description:
      "Charred sourdough crust layered with rich tomato sauce, melted mozzarella, and crisp spice-cured pepperoni.",
    price: "Demo · $27",
    dietary: "Non-Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "pizzas-03",
    number: "13",
    name: "Roasted Woodland Mushroom Pizza",
    category: "Pizzas",
    image: "/assets/images/full-menu/pizzas/pizzas_03.png",
    alt: "Wood-fired pizza topped with sliced roasted mushrooms, melted cheese, and herbs",
    description:
      "Hearth-blistered dough topped with earthy roasted cremini mushrooms, melted mozzarella, and fresh garden herbs.",
    price: "Demo · $26",
    dietary: "Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "pizzas-04",
    number: "14",
    name: "Mediterranean Olive & Pepper Pizza",
    category: "Pizzas",
    image: "/assets/images/full-menu/pizzas/pizzas_04.png",
    alt: "Wood-fired pizza with whole black olives, roasted peppers, herbs, and melted mozzarella",
    description:
      "Char-kissed crust finished with plump black olives, sweet roasted peppers, aromatic herbs, and golden mozzarella.",
    price: "Demo · $25",
    dietary: "Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "pizzas-05",
    number: "15",
    name: "Prosciutto & Wild Rocket Pizza",
    category: "Pizzas",
    image: "/assets/images/full-menu/pizzas/pizzas_05.png",
    alt: "Wood-fired pizza topped with ribbons of cured prosciutto and fresh peppery arugula over tomato and mozzarella",
    description:
      "Crisp wood-fired base finished out of the oven with delicate ribbons of cured prosciutto and wild peppery rocket.",
    price: "Demo · $29",
    dietary: "Non-Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "pizzas-06",
    number: "16",
    name: "Charred Sausage & Herb Pizza",
    category: "Pizzas",
    image: "/assets/images/full-menu/pizzas/pizzas_06.png",
    alt: "Wood-fired pizza topped with sliced spiced sausage, tomato sauce, mozzarella, and fresh herbs",
    description:
      "Blistered crust layered with savory sliced fennel sausage, crushed tomato sauce, melted mozzarella, and herbs.",
    price: "Demo · $28",
    dietary: "Non-Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "pizzas-07",
    number: "17",
    name: "Smoky BBQ Drizzle Pizza",
    category: "Pizzas",
    image: "/assets/images/full-menu/pizzas/pizzas_07.png",
    alt: "Wood-fired pizza glazed with dark barbecue sauce and creamy white drizzle over savory toppings",
    description:
      "Oak-fired dough finished with dark caramelized barbecue glaze, savory roasted toppings, and a cooling crema drizzle.",
    price: "Demo · $27",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "pizzas-08",
    number: "18",
    name: "Charred Spiced Paneer Pizza",
    category: "Pizzas",
    image: "/assets/images/full-menu/pizzas/pizzas_08.png",
    alt: "Wood-fired pizza topped with golden-charred spiced paneer cubes, peppers, and fresh herbs",
    description:
      "Artisanal crust topped with golden-charred marinated paneer cubes, sweet peppers, melted cheese, and bright herbs.",
    price: "Demo · $26",
    dietary: "Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "pizzas-09",
    number: "19",
    name: "Quattro Formaggi Bianca",
    category: "Pizzas",
    image: "/assets/images/full-menu/pizzas/pizzas_09.png",
    alt: "White wood-fired pizza baked with a golden four-cheese blend and fresh basil leaves",
    description:
      "Sauce-less white hearth pizza bubbling with a rich four-cheese blend, blistered edges, and fresh sweet basil.",
    price: "Demo · $26",
    dietary: "Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "pizzas-10",
    number: "20",
    name: "Whole Burrata & Cherry Tomato Pizza",
    category: "Pizzas",
    image: "/assets/images/full-menu/pizzas/pizzas_10.png",
    alt: "Wood-fired pizza crowned with a whole creamy burrata, roasted cherry tomatoes, and fresh arugula",
    description:
      "Blistered sourdough pie crowned with a whole creamy burrata centerpiece, blistered cherry tomatoes, and fresh rocket.",
    price: "Demo · $30",
    dietary: "Vegetarian",
    featured: false,
    isDemoContent: true,
  },

  // =========================================================================
  // PASTA (10)
  // =========================================================================
  {
    id: "pasta-01",
    number: "21",
    name: "Spaghetti al Ragù Classico",
    category: "Pasta",
    image: "/assets/images/full-menu/pasta/pasta_01.png",
    alt: "Dark stoneware bowl of spaghetti tossed in rich red tomato ragù with grated cheese and herbs",
    description:
      "Al dente spaghetti folded into a slow-simmered red tomato ragù, finished with aged grated cheese and garden herbs.",
    price: "Demo · $27",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "pasta-02",
    number: "22",
    name: "Creamy Parmesan Linguine",
    category: "Pasta",
    image: "/assets/images/full-menu/pasta/pasta_02.png",
    alt: "Bowl of ribbon pasta coated in velvety white cream sauce with diced savory flecks and fresh herbs",
    description:
      "Silky pasta ribbons coated in an aromatic white cream emulsion, speckled with savory crisps and bright herbs.",
    price: "Demo · $28",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "pasta-03",
    number: "23",
    name: "Prawn Arrabbiata Spaghetti",
    category: "Pasta",
    image: "/assets/images/full-menu/pasta/pasta_03.png",
    alt: "Spaghetti in spiced red tomato sauce crowned with two whole seared tail-on prawns",
    description:
      "Spaghetti tossed in a lively spiced tomato reduction and crowned with plump pan-seared tail-on prawns.",
    price: "Demo · $33",
    dietary: "Non-Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "pasta-04",
    number: "24",
    name: "Basil Pesto Penne",
    category: "Pasta",
    image: "/assets/images/full-menu/pasta/pasta_04.png",
    alt: "Penne pasta coated in vibrant emerald basil pesto with grated aged cheese and fresh basil sprig",
    description:
      "Ridged penne enveloped in fragrant crushed sweet basil pesto, aged cheese shavings, and a fresh basil crown.",
    price: "Demo · $25",
    dietary: "Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "pasta-05",
    number: "25",
    name: "Penne alla Vodka",
    category: "Pasta",
    image: "/assets/images/full-menu/pasta/pasta_05.png",
    alt: "Penne pasta in velvety tomato-cream sauce finished with grated cheese and herbs",
    description:
      "Ridged penne simmered in a rich velvety tomato-cream sauce, topped with aged grated cheese and fresh parsley.",
    price: "Demo · $26",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "pasta-06",
    number: "26",
    name: "Wild Mushroom Cream Penne",
    category: "Pasta",
    image: "/assets/images/full-menu/pasta/pasta_06.png",
    alt: "Penne pasta in creamy white sauce topped generously with sautéed sliced mushrooms and herbs",
    description:
      "Penne folded into a silky cream reduction and crowned with deeply browned roasted mushrooms and fresh herbs.",
    price: "Demo · $27",
    dietary: "Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "pasta-07",
    number: "27",
    name: "Frutti di Mare Spaghetti",
    category: "Pasta",
    image: "/assets/images/full-menu/pasta/pasta_07.png",
    alt: "Coastal seafood spaghetti with black mussels in shells, prawns, and herb-garlic sauce",
    description:
      "Fine spaghetti tossed with black shell mussels, sweet coastal prawns, garlic, and bright garden herbs.",
    price: "Demo · $35",
    dietary: "Non-Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "pasta-08",
    number: "28",
    name: "Baked Penne al Forno",
    category: "Pasta",
    image: "/assets/images/full-menu/pasta/pasta_08.png",
    alt: "Oven-baked penne in rich red sauce topped with bubbling golden mozzarella and fresh herbs",
    description:
      "Hearth-baked penne bathed in rustic tomato sauce beneath a bubbling blanket of golden browned mozzarella.",
    price: "Demo · $28",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "pasta-09",
    number: "29",
    name: "Black Truffle Tagliolini",
    category: "Pasta",
    image: "/assets/images/full-menu/pasta/pasta_09.png",
    alt: "Silky pasta in butter emulsion crowned with generous shavings of dark black truffle",
    description:
      "Delicate egg-rich pasta ribbons glossed in light cream and crowned with generous paper-thin black truffle shavings.",
    price: "Demo · $36",
    dietary: "Vegetarian",
    featured: true,
    isDemoContent: true,
  },
  {
    id: "pasta-10",
    number: "30",
    name: "Artisanal Baked Lasagna",
    category: "Pasta",
    image: "/assets/images/full-menu/pasta/pasta_10.png",
    alt: "Golden multi-layered baked lasagna with rich red sauce, melted cheese, and fresh basil",
    description:
      "Tender pasta sheets layered with slow-simmered red sauce and creamy béchamel, baked golden under aged cheese.",
    price: "Demo · $29",
    featured: false,
    isDemoContent: true,
  },

  // =========================================================================
  // GRILLED CHICKEN (10)
  // =========================================================================
  {
    id: "grilled-chicken-01",
    number: "31",
    name: "Char-Grilled Herb Chicken Breast",
    category: "Grilled Chicken",
    image: "/assets/images/full-menu/grilled_chicken/grilled_chicken_01.png",
    alt: "Char-marked grilled chicken breast served with roasted baby potatoes and bell peppers on dark stoneware",
    description:
      "Diamond-seared chicken breast basted in herb butter and plated beside roasted baby potatoes and sweet peppers.",
    price: "Demo · $28",
    dietary: "Non-Vegetarian",
    featured: true,
    isDemoContent: true,
  },
  {
    id: "grilled-chicken-02",
    number: "32",
    name: "Sticky Glazed Chicken Drumsticks",
    category: "Grilled Chicken",
    image: "/assets/images/full-menu/grilled_chicken/grilled_chicken_02.png",
    alt: "Glossy flame-glazed chicken drumsticks and thighs served with a dark dipping reduction",
    description:
      "Fire-kissed chicken cuts lacquered in a smoky sweet-savory glaze, served with an accompanying dark reduction.",
    price: "Demo · $26",
    dietary: "Non-Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "grilled-chicken-03",
    number: "33",
    name: "Herb-Crusted Chicken & Rice",
    category: "Grilled Chicken",
    image: "/assets/images/full-menu/grilled_chicken/grilled_chicken_03.png",
    alt: "Blackened herb-crusted grilled chicken fillet alongside seasoned pilaf rice and crisp green salad",
    description:
      "Char-blackened herb-rubbed chicken fillet paired with fragrant spiced rice pilaf and a fresh garden salad.",
    price: "Demo · $29",
    dietary: "Non-Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "grilled-chicken-04",
    number: "34",
    name: "Fire-Roasted Chicken Quarter",
    category: "Grilled Chicken",
    image: "/assets/images/full-menu/grilled_chicken/grilled_chicken_04.png",
    alt: "Fire-roasted glazed chicken leg quarter plated with blistered tomatoes and golden potatoes",
    description:
      "Crisp-skinned roasted chicken leg quarter served with blistered heirloom tomatoes and herb-roasted potatoes.",
    price: "Demo · $27",
    dietary: "Non-Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "grilled-chicken-05",
    number: "35",
    name: "Sliced Chicken & Charred Asparagus",
    category: "Grilled Chicken",
    image: "/assets/images/full-menu/grilled_chicken/grilled_chicken_05.png",
    alt: "Fanned slices of balsamic-glazed grilled chicken breast alongside charred green asparagus spears",
    description:
      "Tender sliced chicken breast finished with warm pan jus and plated beside crisp flame-charred asparagus spears.",
    price: "Demo · $30",
    dietary: "Non-Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "grilled-chicken-06",
    number: "36",
    name: "Citrus-Herb Grilled Drumsticks",
    category: "Grilled Chicken",
    image: "/assets/images/full-menu/grilled_chicken/grilled_chicken_06.png",
    alt: "Two smoky grilled chicken drumsticks with fresh lime wedge and crisp garden salad",
    description:
      "Caramelized open-flame chicken drumsticks seasoned with aromatic herbs, fresh squeezed lime, and garden greens.",
    price: "Demo · $25",
    dietary: "Non-Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "grilled-chicken-07",
    number: "37",
    name: "Spiced Chicken Thighs & Pilaf",
    category: "Grilled Chicken",
    image: "/assets/images/full-menu/grilled_chicken/grilled_chicken_07.png",
    alt: "Two spice-glazed roasted chicken thighs served with herb-flecked pilaf rice",
    description:
      "Juicy spice-crusted chicken thighs roasted until deeply bronzed and served with fluffy herb-flecked pilaf.",
    price: "Demo · $28",
    dietary: "Non-Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "grilled-chicken-08",
    number: "38",
    name: "Lemon Thyme Grilled Chicken",
    category: "Grilled Chicken",
    image: "/assets/images/full-menu/grilled_chicken/grilled_chicken_08.png",
    alt: "Herb-marinated grilled chicken breasts served with a charred lemon half and fresh thyme",
    description:
      "Two succulent grilled chicken breasts marinated in fresh thyme and accompanied by a caramelized charred lemon.",
    price: "Demo · $29",
    dietary: "Non-Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "grilled-chicken-09",
    number: "39",
    name: "Seared Chicken Medallions & Jus",
    category: "Grilled Chicken",
    image: "/assets/images/full-menu/grilled_chicken/grilled_chicken_09.png",
    alt: "Plated medallions of herb-seared chicken breast accented with berry reduction and microgreens",
    description:
      "Delicately sliced seared chicken medallions arranged with drops of bright berry reduction and fresh microgreens.",
    price: "Demo · $31",
    dietary: "Non-Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "grilled-chicken-10",
    number: "40",
    name: "Whole Herb-Roasted Half Chicken",
    category: "Grilled Chicken",
    image: "/assets/images/full-menu/grilled_chicken/grilled_chicken_10.png",
    alt: "Golden-brown whole herb-roasted chicken served with roasted baby potatoes and rosemary",
    description:
      "Slow-roasted golden chicken basted with rosemary and garlic, accompanied by crisp-edged baby potatoes.",
    price: "Demo · $32",
    dietary: "Non-Vegetarian",
    featured: false,
    isDemoContent: true,
  },

  // =========================================================================
  // BIRYANI (10)
  // =========================================================================
  {
    id: "biryani-01",
    number: "41",
    name: "Chicken Dum Biryani",
    category: "Biryani",
    image: "/assets/images/full-menu/biryani/biryani_01.png",
    alt: "Hammered copper handi of saffron basmati rice topped with spiced roasted chicken drumstick, crisp onions, and mint",
    description:
      "Saffron-kissed aged basmati rice slow-steamed with spiced chicken, caramelized shallots, and fresh garden mint.",
    price: "Demo · $28",
    dietary: "Non-Vegetarian",
    featured: true,
    isDemoContent: true,
  },
  {
    id: "biryani-02",
    number: "42",
    name: "Royal Mutton Dum Biryani",
    category: "Biryani",
    image: "/assets/images/full-menu/biryani/biryani_02.png",
    alt: "Brass handi of fragrant basmati rice layered with tender bone-in braised mutton, crispy onions, and mint",
    description:
      "Tender slow-braised bone-in mutton folded into aromatic long-grain basmati with crisp fried onions and mint.",
    price: "Demo · $33",
    dietary: "Non-Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "biryani-03",
    number: "43",
    name: "Coastal Spiced Prawn Biryani",
    category: "Biryani",
    image: "/assets/images/full-menu/biryani/biryani_03.png",
    alt: "Brass kadai of spiced basmati biryani crowned with whole pan-seared prawns, fresh lime, and mint",
    description:
      "Aromatic spiced basmati rice crowned with plump coastal tiger prawns, crispy shallots, mint, and fresh lime.",
    price: "Demo · $34",
    dietary: "Non-Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "biryani-04",
    number: "44",
    name: "Hyderabadi Egg Biryani",
    category: "Biryani",
    image: "/assets/images/full-menu/biryani/biryani_04.png",
    alt: "Engraved brass bowl of saffron basmati rice topped with spiced halved eggs, crispy onions, and mint",
    description:
      "Fragrant saffron-infused basmati rice layered with warm whole spices, crispy onions, and spiced roasted eggs.",
    price: "Demo · $24",
    dietary: "Non-Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "biryani-05",
    number: "45",
    name: "Garden Vegetable Biryani",
    category: "Biryani",
    image: "/assets/images/full-menu/biryani/biryani_05.png",
    alt: "Dark bronze bowl of spiced basmati rice with cauliflower florets, green beans, carrots, peas, and fresh mint",
    description:
      "Long-grain basmati rice steamed with tender cauliflower, green beans, carrots, sweet peas, and aromatic herbs.",
    price: "Demo · $23",
    dietary: "Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "biryani-06",
    number: "46",
    name: "Charred Paneer Tikka Biryani",
    category: "Biryani",
    image: "/assets/images/full-menu/biryani/biryani_06.png",
    alt: "Hammered copper handi of saffron basmati rice topped with golden-charred paneer cubes, fried onions, and mint",
    description:
      "Saffron basmati rice crowned with flame-charred paneer cubes, caramelized crispy onions, and fragrant mint.",
    price: "Demo · $26",
    dietary: "Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "biryani-07",
    number: "47",
    name: "Malabar Seared Fish Biryani",
    category: "Biryani",
    image: "/assets/images/full-menu/biryani/biryani_07.png",
    alt: "Brass kadai of saffron basmati biryani topped with a golden spice-crusted fish steak and mint",
    description:
      "Spice-crusted pan-seared fish steak resting over fragrant saffron basmati rice, crispy shallots, and fresh herbs.",
    price: "Demo · $32",
    dietary: "Non-Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "biryani-08",
    number: "48",
    name: "Roasted Wild Mushroom Biryani",
    category: "Biryani",
    image: "/assets/images/full-menu/biryani/biryani_08.png",
    alt: "Engraved brass bowl of saffron basmati rice with seared thick-cut mushrooms, fried onions, and mint",
    description:
      "Earthy seared mushrooms folded through aromatic spiced basmati rice with caramelized onions and mint leaves.",
    price: "Demo · $26",
    dietary: "Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "biryani-09",
    number: "49",
    name: "Spiced Braised Pepper Biryani",
    category: "Biryani",
    image: "/assets/images/full-menu/biryani/biryani_09.png",
    alt: "Hammered copper bowl of saffron basmati rice topped with dark pepper-spiced braised morsels, onions, and mint",
    description:
      "Fragrant two-tone basmati rice topped with deeply browned pepper-spiced braised morsels and crispy shallots.",
    price: "Demo · $29",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "biryani-10",
    number: "50",
    name: "Cashew & Mushroom Pulao Biryani",
    category: "Biryani",
    image: "/assets/images/full-menu/biryani/biryani_10.png",
    alt: "Copper handi of golden-spiced basmati rice studded with sliced mushrooms, toasted cashews, and herbs",
    description:
      "Golden-spiced basmati rice gently tossed with roasted mushrooms, toasted cashews, and fresh garden herbs.",
    price: "Demo · $25",
    dietary: "Vegetarian",
    featured: false,
    isDemoContent: true,
  },

  // =========================================================================
  // STARTERS (10)
  // =========================================================================
  {
    id: "starters-01",
    number: "51",
    name: "Crispy Herb Mozzarella Sticks",
    category: "Starters",
    image: "/assets/images/full-menu/starters/starters_01.png",
    alt: "Golden-fried herb-dusted mozzarella sticks plated beside a bowl of red marinara dipping sauce",
    description:
      "Crisp golden-breaded mozzarella batons dusted with parsley and served alongside warm herb-simmered marinara.",
    price: "Demo · $16",
    dietary: "Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "starters-02",
    number: "52",
    name: "Glazed Ember Chicken Wings",
    category: "Starters",
    image: "/assets/images/full-menu/starters/starters_02.png",
    alt: "Dark plate of glossy amber-glazed chicken wings and drumettes garnished with fresh herbs",
    description:
      "Char-roasted chicken wings glossed in an amber sweet-heat glaze and finished with fresh herb leaves.",
    price: "Demo · $19",
    dietary: "Non-Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "starters-03",
    number: "53",
    name: "Crispy Panko Prawns",
    category: "Starters",
    image: "/assets/images/full-menu/starters/starters_03.png",
    alt: "Golden panko-crusted tail-on prawns arranged beside a bowl of creamy herb dipping sauce",
    description:
      "Delicate tail-on prawns fried in airy golden panko crumbs and served with a cool house-made creamy dip.",
    price: "Demo · $22",
    dietary: "Non-Vegetarian",
    featured: true,
    isDemoContent: true,
  },
  {
    id: "starters-04",
    number: "54",
    name: "Golden Crispy Spring Rolls",
    category: "Starters",
    image: "/assets/images/full-menu/starters/starters_04.png",
    alt: "Stacked golden crisp pastry spring rolls served with a bowl of amber sweet chili dipping sauce",
    description:
      "Shatteringly crisp hand-rolled pastry cigars paired with a glossy sweet-and-tangy chili dipping sauce.",
    price: "Demo · $15",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "starters-05",
    number: "55",
    name: "Charred Herb Seekh Skewers",
    category: "Starters",
    image: "/assets/images/full-menu/starters/starters_05.png",
    alt: "Two char-grilled spiced skewers plated with a fresh lime half and herb garnish",
    description:
      "Open-flame charred spiced skewers finished with fresh garden herbs and a bright squeeze of roasted lime.",
    price: "Demo · $21",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "starters-06",
    number: "56",
    name: "Herbed Stuffed Mushroom Caps",
    category: "Starters",
    image: "/assets/images/full-menu/starters/starters_06.png",
    alt: "Four roasted mushroom caps filled with golden herbed cream stuffing on dark stoneware",
    description:
      "Four tender roasted mushroom caps piped with a savory herbed cream filling and browned until crisp.",
    price: "Demo · $18",
    dietary: "Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "starters-07",
    number: "57",
    name: "Loaded Jalapeño Nachos",
    category: "Starters",
    image: "/assets/images/full-menu/starters/starters_07.png",
    alt: "Crisp tortilla chips layered with melted cheddar, fresh jalapeño slices, salsa, and sour cream",
    description:
      "Crisp golden tortilla chips layered with melted cheese, bright jalapeño rings, spiced salsa, and cool crema.",
    price: "Demo · $17",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "starters-08",
    number: "58",
    name: "Heirloom Tomato Bruschetta",
    category: "Starters",
    image: "/assets/images/full-menu/starters/starters_08.png",
    alt: "Toasted artisan baguette slices topped with diced ripe tomatoes, fresh herbs, and olive oil",
    description:
      "Crisp grilled rustic bread rubbed with olive oil and piled high with marinated diced tomatoes and fresh herbs.",
    price: "Demo · $16",
    dietary: "Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "starters-09",
    number: "59",
    name: "Golden Battered Onion Rings",
    category: "Starters",
    image: "/assets/images/full-menu/starters/starters_09.png",
    alt: "Thick golden-fried battered onion rings arranged around a creamy spiced dipping sauce",
    description:
      "Thick-cut sweet onion rings fried in a crisp golden batter and served with creamy peppercorn dip.",
    price: "Demo · $14",
    dietary: "Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "starters-10",
    number: "60",
    name: "Steamed Artisanal Dumplings",
    category: "Starters",
    image: "/assets/images/full-menu/starters/starters_10.png",
    alt: "Pleated steamed dumplings plated beside a dark chili-garlic dipping sauce",
    description:
      "Hand-pleated delicate steamed dumplings served warm alongside a bold toasted chili-garlic reduction.",
    price: "Demo · $18",
    featured: false,
    isDemoContent: true,
  },

  // =========================================================================
  // VEGETARIAN (10)
  // =========================================================================
  {
    id: "vegetarian-01",
    number: "61",
    name: "Paneer Makhani",
    category: "Vegetarian",
    image: "/assets/images/full-menu/vegetarian/vegetarian_01.png",
    alt: "Dark bowl of velvety tomato-butter curry with soft paneer cubes and fresh herbs",
    description:
      "Pillow-soft paneer cubes simmered in a velvety slow-cooked tomato and butter reduction finished with fresh herbs.",
    price: "Demo · $24",
    dietary: "Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "vegetarian-02",
    number: "62",
    name: "Slow-Simmered Dal Makhani",
    category: "Vegetarian",
    image: "/assets/images/full-menu/vegetarian/vegetarian_02.png",
    alt: "Rich dark lentil curry finished with a delicate swirl of cream and fresh herb leaves",
    description:
      "Black lentils simmered overnight with warm spices until deeply creamy, finished with a delicate cream swirl.",
    price: "Demo · $22",
    dietary: "Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "vegetarian-03",
    number: "63",
    name: "Spiced Kadai Garden Medley",
    category: "Vegetarian",
    image: "/assets/images/full-menu/vegetarian/vegetarian_03.png",
    alt: "Bowl of spiced tomato vegetable curry featuring broccoli, peppers, carrots, and golden paneer",
    description:
      "Crisp-tender broccoli, sweet bell peppers, carrots, and paneer folded into a vibrant roasted-spice tomato sauce.",
    price: "Demo · $23",
    dietary: "Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "vegetarian-04",
    number: "64",
    name: "Charred Paneer Tikka",
    category: "Vegetarian",
    image: "/assets/images/full-menu/vegetarian/vegetarian_04.png",
    alt: "Skewered cubes of char-grilled marinated paneer garnished with fresh basil leaves on a dark plate",
    description:
      "Spiced marinated paneer cubes blistered over open embers until smoky at the edges and tender within.",
    price: "Demo · $24",
    dietary: "Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "vegetarian-05",
    number: "65",
    name: "Palak Paneer",
    category: "Vegetarian",
    image: "/assets/images/full-menu/vegetarian/vegetarian_05.png",
    alt: "Emerald spinach purée studded with golden-seared paneer cubes and fresh herbs",
    description:
      "Silky spiced garden spinach purée enriched with lightly seared paneer cubes and tempered aromatics.",
    price: "Demo · $24",
    dietary: "Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "vegetarian-06",
    number: "66",
    name: "Char-Grilled Mediterranean Vegetables",
    category: "Vegetarian",
    image: "/assets/images/full-menu/vegetarian/vegetarian_06.png",
    alt: "Platter of flame-charred zucchini, eggplant, red bell pepper, and baby potatoes",
    description:
      "Seasonal zucchini, eggplant, sweet red pepper, and baby potatoes kissed by live flame and finished with herb oil.",
    price: "Demo · $22",
    dietary: "Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "vegetarian-07",
    number: "67",
    name: "Herb-Stuffed Roasted Bell Pepper",
    category: "Vegetarian",
    image: "/assets/images/full-menu/vegetarian/vegetarian_07.png",
    alt: "Whole roasted red bell pepper stuffed with herbed grains and golden gratin cheese",
    description:
      "Sweet red bell pepper roasted until tender and filled with aromatic herbed vegetables under a golden gratin crust.",
    price: "Demo · $23",
    dietary: "Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "vegetarian-08",
    number: "68",
    name: "Spinach & Roasted Vegetable Lasagna",
    category: "Vegetarian",
    image: "/assets/images/full-menu/vegetarian/vegetarian_08.png",
    alt: "Multi-layered baked lasagna filled with spinach, tomato sauce, and bubbling mozzarella",
    description:
      "Delicate pasta sheets layered with sautéed spinach, roasted vegetables, bright tomato sauce, and golden cheese.",
    price: "Demo · $26",
    dietary: "Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "vegetarian-09",
    number: "69",
    name: "Charred Whole-Spice Cauliflower",
    category: "Vegetarian",
    image: "/assets/images/full-menu/vegetarian/vegetarian_09.png",
    alt: "Golden-roasted cauliflower florets garnished with delicate purple and green microgreens",
    description:
      "Caramelized roasted cauliflower florets seasoned with warm toasted spices and crowned with crisp microgreens.",
    price: "Demo · $21",
    dietary: "Vegetarian",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "vegetarian-10",
    number: "70",
    name: "Wild Mushroom & Herb Risotto",
    category: "Vegetarian",
    image: "/assets/images/full-menu/vegetarian/vegetarian_10.png",
    alt: "Creamy mushroom risotto crowned with shaved aged cheese and fresh thyme in a dark bowl",
    description:
      "Slow-stirred Arborio rice enriched with earthy roasted mushrooms, fresh thyme, and paper-thin aged cheese curls.",
    price: "Demo · $28",
    dietary: "Vegetarian",
    featured: true,
    isDemoContent: true,
  },

  // =========================================================================
  // DESSERTS (10)
  // =========================================================================
  {
    id: "desserts-01",
    number: "71",
    name: "Molten Chocolate Fondant",
    category: "Desserts",
    image: "/assets/images/full-menu/desserts/desserts_01.png",
    alt: "Warm dark chocolate fondant cake with flowing molten ganache center beside a scoop of vanilla ice cream",
    description:
      "Warm dark cocoa fondant revealing a flowing molten ganache heart, paired with a cool scoop of vanilla bean gelato.",
    price: "Demo · $18",
    featured: true,
    isDemoContent: true,
  },
  {
    id: "desserts-02",
    number: "72",
    name: "Espresso Mascarpone Tiramisu",
    category: "Desserts",
    image: "/assets/images/full-menu/desserts/desserts_02.png",
    alt: "Layered espresso-soaked sponge and mascarpone cream tiramisu dusted generously with dark cocoa",
    description:
      "Silky whipped mascarpone layered with espresso-drenched sponge and finished beneath a fine veil of dark cocoa.",
    price: "Demo · $16",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "desserts-03",
    number: "73",
    name: "Berry Crème Brûlée",
    category: "Desserts",
    image: "/assets/images/full-menu/desserts/desserts_03.png",
    alt: "Fluted ramekin of caramelized-sugar custard topped with fresh raspberries, blackberries, and mint",
    description:
      "Velvety vanilla bean custard beneath a crisp torched-sugar crust, garnished with fresh raspberries and blackberries.",
    price: "Demo · $16",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "desserts-04",
    number: "74",
    name: "Wild Berry New York Cheesecake",
    category: "Desserts",
    image: "/assets/images/full-menu/desserts/desserts_04.png",
    alt: "Tall slice of baked cheesecake draped in glossy crimson berry compote and whole fresh berries",
    description:
      "Dense, silky baked cheesecake set on a toasted biscuit base and draped in tart ruby berry compote.",
    price: "Demo · $17",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "desserts-05",
    number: "75",
    name: "Warm Fudge Brownie à la Mode",
    category: "Desserts",
    image: "/assets/images/full-menu/desserts/desserts_05.png",
    alt: "Warm dark chocolate brownie crowned with vanilla ice cream, chocolate sauce, and toasted nuts",
    description:
      "Rich dark chocolate brownie served warm with vanilla bean ice cream, warm fudge drizzle, and toasted nuts.",
    price: "Demo · $16",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "desserts-06",
    number: "76",
    name: "Torched Lemon Meringue Tart",
    category: "Desserts",
    image: "/assets/images/full-menu/desserts/desserts_06.png",
    alt: "Golden citrus curd tart topped with delicate toasted meringue peaks",
    description:
      "Crisp butter-pastry shell filled with bright lemon curd and crowned with flame-kissed meringue peaks.",
    price: "Demo · $16",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "desserts-07",
    number: "77",
    name: "Classic Crème Caramel Flan",
    category: "Desserts",
    image: "/assets/images/full-menu/desserts/desserts_07.png",
    alt: "Silky baked custard flan glazed in glossy amber caramel sauce and garnished with fresh mint",
    description:
      "Delicate baked vanilla custard bathed in bittersweet amber caramel and finished with a sprig of fresh mint.",
    price: "Demo · $15",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "desserts-08",
    number: "78",
    name: "Velvet Dark Chocolate Mousse",
    category: "Desserts",
    image: "/assets/images/full-menu/desserts/desserts_08.png",
    alt: "Glass tumbler of layered dark and milk chocolate mousse topped with dark chocolate curls",
    description:
      "Airy dual-layered chocolate mousse crafted from dark and milk couverture and crowned with delicate chocolate curls.",
    price: "Demo · $16",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "desserts-09",
    number: "79",
    name: "Chocolate Hazelnut Layer Torte",
    category: "Desserts",
    image: "/assets/images/full-menu/desserts/desserts_09.png",
    alt: "Multi-layered dark chocolate and praline cream torte topped with glossy ganache and roasted hazelnuts",
    description:
      "Decadent dark chocolate sponge layered with silky praline cream, mirror ganache, and roasted whole hazelnuts.",
    price: "Demo · $18",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "desserts-10",
    number: "80",
    name: "Warm Spiced Apple Crumble",
    category: "Desserts",
    image: "/assets/images/full-menu/desserts/desserts_10.png",
    alt: "Cast-iron skillet of golden oat crumble over baked spiced apples topped with vanilla ice cream",
    description:
      "Caramelized cinnamon-baked apples beneath a crisp golden crumble, served warm with melting vanilla bean ice cream.",
    price: "Demo · $16",
    featured: false,
    isDemoContent: true,
  },

  // =========================================================================
  // BEVERAGES (10)
  // =========================================================================
  {
    id: "beverages-01",
    number: "81",
    name: "Classic Mint Lime Mojito",
    category: "Beverages",
    image: "/assets/images/full-menu/beverages/beverages_01.png",
    alt: "Chilled glass over crystal ice with crushed fresh lime wedges, mint sprigs, and sparkling soda",
    description:
      "Hand-muddled garden mint and crisp key lime over crystal ice, lengthened with sparkling mineral water.",
    price: "Demo · $12",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "beverages-02",
    number: "82",
    name: "Passionfruit Citrus Cooler",
    category: "Beverages",
    image: "/assets/images/full-menu/beverages/beverages_02.png",
    alt: "Golden amber cooler studded with passionfruit pulp and seeds, dried citrus wheel, and fresh mint",
    description:
      "Sun-ripened passionfruit pulp and bright citrus shaken over ice and crowned with dehydrated lime and mint.",
    price: "Demo · $14",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "beverages-03",
    number: "83",
    name: "Spiced Berry Smash",
    category: "Beverages",
    image: "/assets/images/full-menu/beverages/beverages_03.png",
    alt: "Rocks glass of deep ruby berry infusion with whole blackberries, raspberries, and aromatic mint",
    description:
      "Crushed blackberries and tart raspberries muddled with warm aromatic botanicals over hand-cut ice.",
    price: "Demo · $14",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "beverages-04",
    number: "84",
    name: "Rosemary Pink Citrus Fizz",
    category: "Beverages",
    image: "/assets/images/full-menu/beverages/beverages_04.png",
    alt: "Tall highball of blush-pink citrus spritz garnished with fresh rosemary sprig and dried lime",
    description:
      "Crisp blush citrus infusion lifted by effervescent soda and perfumed with a fresh garden rosemary sprig.",
    price: "Demo · $13",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "beverages-05",
    number: "85",
    name: "Butterfly Pea Citrus Elixir",
    category: "Beverages",
    image: "/assets/images/full-menu/beverages/beverages_05.png",
    alt: "Indigo-violet botanical drink over ice garnished with an edible violet blossom and fresh lemon wheel",
    description:
      "Vibrant indigo butterfly-pea flower infusion balanced with bright Meyer lemon and an edible blossom garnish.",
    price: "Demo · $15",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "beverages-06",
    number: "86",
    name: "Blood Orange Sunset Spritz",
    category: "Beverages",
    image: "/assets/images/full-menu/beverages/beverages_06.png",
    alt: "Layered crimson-to-amber citrus spritz over ice with orange slice, mint, and rosemary",
    description:
      "Layered blood orange and bittersweet citrus over tall ice, accented with aromatic rosemary and crisp orange peel.",
    price: "Demo · $14",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "beverages-07",
    number: "87",
    name: "Iced Mocha Crème Frappé",
    category: "Beverages",
    image: "/assets/images/full-menu/beverages/beverages_07.png",
    alt: "Chilled coffee and chocolate swirled glass crowned with whipped cream and dark cocoa drizzle",
    description:
      "Velvety cold-brewed espresso blended with dark chocolate swirls, softly whipped cream, and cocoa drizzle.",
    price: "Demo · $13",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "beverages-08",
    number: "88",
    name: "Kiwi Mint Refresher",
    category: "Beverages",
    image: "/assets/images/full-menu/beverages/beverages_08.png",
    alt: "Emerald-green kiwi cooler over ice garnished with a fresh kiwi slice and mint leaves",
    description:
      "Crushed ripe kiwi fruit layered with cooling garden mint and sparkling citrus over crystal ice.",
    price: "Demo · $13",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "beverages-09",
    number: "89",
    name: "Wild Strawberry Mint Fizz",
    category: "Beverages",
    image: "/assets/images/full-menu/beverages/beverages_09.png",
    alt: "Tall crimson berry cooler over ice with whole strawberries, dark berries, and fresh mint",
    description:
      "Fresh macerated strawberries and muddled dark berries topped with chilled sparkle and bright mint leaves.",
    price: "Demo · $14",
    featured: false,
    isDemoContent: true,
  },
  {
    id: "beverages-10",
    number: "90",
    name: "Iced Ceremonial Matcha Latte",
    category: "Beverages",
    image: "/assets/images/full-menu/beverages/beverages_10.png",
    alt: "Fluted glass of creamy jade-green iced matcha swirled with chilled milk",
    description:
      "Stone-ground ceremonial matcha whisked to a fine jade foam and poured gently over chilled silky milk and ice.",
    price: "Demo · $13",
    featured: false,
    isDemoContent: true,
  },
] as const;

export function filterMenuDishes(
  dishes: readonly FullMenuDish[],
  criteria: MenuFilterCriteria
): FullMenuDish[] {
  const normalizedQuery = criteria.searchQuery.trim().toLowerCase();

  return dishes.filter((dish) => {
    if (criteria.category !== "All Dishes" && dish.category !== criteria.category) {
      return false;
    }

    if (criteria.dietary !== "All" && dish.dietary !== criteria.dietary) {
      return false;
    }

    if (normalizedQuery.length > 0) {
      const matchesName = dish.name.toLowerCase().includes(normalizedQuery);
      const matchesCategory = dish.category.toLowerCase().includes(normalizedQuery);
      const matchesDescription = dish.description
        .toLowerCase()
        .includes(normalizedQuery);

      if (!matchesName && !matchesCategory && !matchesDescription) {
        return false;
      }
    }

    return true;
  });
}

/**
 * Places featured curated dishes first when viewing "All Dishes" without an active search/dietary filter
 * so the initial ~8-dish showcase spans the breadth of the menu.
 */
export function sortCuratedFirst(dishes: readonly FullMenuDish[]): FullMenuDish[] {
  return [...dishes].sort((a, b) => Number(b.featured) - Number(a.featured));
}

export function getCategoryCounts(
  dishes: readonly FullMenuDish[],
  dietary: DietaryFilter,
  searchQuery: string
): Record<CategoryFilter, number> {
  const counts = {
    "All Dishes": 0,
    Burgers: 0,
    Pizzas: 0,
    Pasta: 0,
    "Grilled Chicken": 0,
    Biryani: 0,
    Starters: 0,
    Vegetarian: 0,
    Desserts: 0,
    Beverages: 0,
  } satisfies Record<CategoryFilter, number>;

  const normalizedQuery = searchQuery.trim().toLowerCase();

  for (const dish of dishes) {
    if (dietary !== "All" && dish.dietary !== dietary) {
      continue;
    }

    if (normalizedQuery.length > 0) {
      const matches =
        dish.name.toLowerCase().includes(normalizedQuery) ||
        dish.category.toLowerCase().includes(normalizedQuery) ||
        dish.description.toLowerCase().includes(normalizedQuery);

      if (!matches) continue;
    }

    counts["All Dishes"] += 1;
    counts[dish.category] += 1;
  }

  return counts;
}
