export interface SignatureDish {
  id: string;
  number: string;
  name: string;
  category: string;
  description: string;
  demoPrice: string;
  image: string;
  alt: string;
}

export const SIGNATURE_MENU_DISHES: SignatureDish[] = [
  {
    id: "signature-gourmet-burger",
    number: "01",
    name: "Signature Gourmet Burger",
    category: "Signature Main",
    description:
      "Dry-aged prime beef patty, aged cave cheddar, charred heirloom tomato, and toasted brioche.",
    demoPrice: "Demo · $28",
    image: "/assets/images/menu/burger.png",
    alt: "Signature Gourmet Burger with melted cheddar and toasted brioche bun",
  },
  {
    id: "wood-fired-pizza",
    number: "02",
    name: "Wood-Fired Pizza",
    category: "Artisanal Oven",
    description:
      "72-hour fermented sourdough crust blistered over oak embers with San Marzano and fior di latte.",
    demoPrice: "Demo · $26",
    image: "/assets/images/menu/pizza.png",
    alt: "Wood-Fired Pizza with blistered crust, fresh basil, and melted mozzarella",
  },
  {
    id: "creamy-italian-pasta",
    number: "03",
    name: "Creamy Italian Pasta",
    category: "Handmade Pasta",
    description:
      "Silky bronze-die tagliolini tossed in slow-simmered ragù, aged Parmigiano, and herb oil.",
    demoPrice: "Demo · $31",
    image: "/assets/images/menu/pasta.png",
    alt: "Creamy Italian Pasta served in a dark stoneware bowl with herbs",
  },
  {
    id: "flame-grilled-chicken",
    number: "04",
    name: "Flame-Grilled Chicken",
    category: "Open Hearth",
    description:
      "Char-kissed free-range breast glazed in roasted garlic jus with blistered seasonal vegetables.",
    demoPrice: "Demo · $29",
    image: "/assets/images/menu/grilled-chicken.png",
    alt: "Flame-Grilled Chicken breast with char marks and roasted vegetables",
  },
  {
    id: "chocolate-lava-cake",
    number: "05",
    name: "Chocolate Lava Cake",
    category: "Patisserie",
    description:
      "Warm 70% dark Valrhona fondant with a molten ganache core and Madagascar vanilla bean gelato.",
    demoPrice: "Demo · $18",
    image: "/assets/images/menu/lava-cake.png",
    alt: "Chocolate Lava Cake with molten chocolate center and vanilla gelato",
  },
  {
    id: "signature-mocktail",
    number: "06",
    name: "Signature Mocktail",
    category: "Botanical Bar",
    description:
      "Crushed garden mint, hand-pressed key lime, and sparkling botanical infusion over crystal ice.",
    demoPrice: "Demo · $14",
    image: "/assets/images/menu/mocktail.png",
    alt: "Signature Mocktail garnished with fresh mint leaves and lime slices",
  },
];
