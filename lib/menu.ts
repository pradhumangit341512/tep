export type Tag = "new" | "special" | "tandoori";

export interface MenuItem {
  name: string;
  price: number;
  tag?: Tag;
}

export interface Category {
  id: string;
  title: string;
  veg?: boolean;
  blurb: string;
  items: MenuItem[];
}

const i = (name: string, price: number, tag?: Tag): MenuItem => ({
  name,
  price,
  tag,
});

export const categories: Category[] = [
  {
    id: "omelettes",
    title: "Omelettes",
    blurb: "From a classic single to the loaded Lasagna.",
    items: [
      i("Single Omelette", 60),
      i("Double Omelette", 90),
      i("Mix Veg Omelette", 130),
      i("Gym-Freak Omelette", 140),
      i("Cheese Masala Omelette", 140),
      i("Afghani Omelette", 160),
      i("Jumbo Omelette", 170),
      i("Masala Moroccan Omelette", 220),
      i("Tehelka Omelette", 260),
      i("OG Omelette", 280, "new"),
      i("Tandoori Omelette", 300, "tandoori"),
      i("Mexican Omelette", 340),
      i("Exotica Omelette", 350),
      i("Egg Lasagna Omelette", 370),
      i("The Egg-Press Special Omelette", 300, "special"),
    ],
  },
  {
    id: "rolls",
    title: "Egg Rolls",
    blurb: "Hot, flaky and wrapped to go.",
    items: [
      i("Double Egg Roll", 80),
      i("Cheese Egg Roll", 100),
      i("Mix Veg Egg Roll", 110),
      i("Boiled Egg Roll", 100),
      i("Paneer Egg Roll", 140),
      i("The Egg-Press Special Egg Roll", 250, "special"),
      i("Special Tandoori Roll", 270, "tandoori"),
      i("Egg Bhurji Roll", 180, "new"),
    ],
  },
  {
    id: "half-fry",
    title: "Half Fry",
    blurb: "Runny yolk, bold toppings.",
    items: [
      i("Single Half Fry", 50),
      i("Double Half Fry", 80),
      i("Schezwan Half Fry", 130),
      i("Chilly-Garlic Half Fry", 130),
      i("Cheese-Tomato Half Fry", 130),
      i("The Egg-Press Special Half Fry", 180, "special"),
    ],
  },
  {
    id: "boiled",
    title: "Boiled Eggs",
    blurb: "Simple, masala-dusted or tandoori.",
    items: [
      i("Plain Egg", 15),
      i("Masala Egg", 40),
      i("Cheese Masala Boiled Egg", 70),
      i("The Egg-Press Special Boiled Egg", 160, "special"),
      i("Tandoori Special Boiled Egg", 220, "tandoori"),
    ],
  },
  {
    id: "bhurji",
    title: "Egg Bhurji",
    blurb: "Scrambled the desi way.",
    items: [
      i("Egg Bhurji", 100),
      i("Bread Egg Bhurji", 120),
      i("Boiled Egg Bhurji", 130),
      i("Mix Veg Bhurji", 160),
      i("Keema Egg Bhurji", 160),
      i("Chinese Egg Bhurji", 180),
      i("Tandoori Special Egg Bhurji", 220, "tandoori"),
      i("The Egg-Press Special Bhurji", 250, "special"),
    ],
  },
  {
    id: "main",
    title: "Main Course",
    blurb: "Proper meals, egg-first.",
    items: [
      i("Egg Curry", 130),
      i("Anda Biryani", 130),
      i("Egg Paratha", 130),
      i("Anda Do Pyaza", 150),
      i("Anda Ghotala", 180),
      i("Egg Keema", 160),
      i("Egg Handi Pulao", 160),
    ],
  },
  {
    id: "pizza",
    title: "Egg Pizza",
    blurb: "Egg on a pizza. Trust us.",
    items: [
      i("Masala Egg Pizza", 150),
      i("Baby Egg Pizza", 150),
      i("Cheese Egg Pizza", 180),
      i("Chinese Egg Pizza", 190),
      i("Paneer-Egg Pizza", 200),
      i("Anarkali Pizza", 260),
      i("Tandoori Egg Pizza", 280, "tandoori"),
      i("Makhani Pizza", 300),
      i("Exotica Pizza", 350),
      i("The Egg-Press Special Pizza", 280, "special"),
    ],
  },
  {
    id: "burgers",
    title: "Egg Burgers",
    blurb: "Stacked, saucy, satisfying.",
    items: [
      i("Omelette Burger", 100),
      i("Cheese Burger", 120),
      i("The Egg-Press Special Burger", 180, "special"),
      i("Tandoori Special Burger", 220, "tandoori"),
      i("Makhani Egg Burger", 250),
    ],
  },
  {
    id: "maggi",
    title: "Egg Maggi",
    blurb: "The late-night favourite, upgraded.",
    items: [
      i("Egg Maggi", 80),
      i("Egg Masala Maggi", 130),
      i("Schezwan Egg Maggi", 130),
      i("Egg Cheese Maggi", 150),
    ],
  },
  {
    id: "chinese",
    title: "Chinese Corner",
    blurb: "Wok-tossed with egg.",
    items: [
      i("Egg Noodles", 160),
      i("Egg Fried Rice", 150),
      i("Egg Schezwan Noodles", 180),
    ],
  },
  {
    id: "thali",
    title: "Thali Combos",
    blurb: "A full plate for one.",
    items: [
      i("Anda Curry + 2 Kulcha + Chutney + Salad + Masala Boiled Egg", 230),
      i("Anda Curry + Biryani + Chutney + Salad + Masala Boiled Egg", 260),
    ],
  },
  {
    id: "veg-rolls",
    title: "Veg Rolls",
    veg: true,
    blurb: "100% pure veg.",
    items: [
      i("Veg Roll", 60),
      i("Mix Veg Roll", 110),
      i("Veg Paneer Roll", 130),
    ],
  },
  {
    id: "veg-burgers",
    title: "Veg Burgers",
    veg: true,
    blurb: "100% pure veg.",
    items: [
      i("Veg Burger", 90),
      i("Veg Cheese Burger", 110),
      i("Special Veg Cheese Burger", 200, "special"),
    ],
  },
  {
    id: "veg-rice",
    title: "Rice & Noodles",
    veg: true,
    blurb: "100% pure veg.",
    items: [
      i("Veg Fried Rice", 120),
      i("Veg Noodles", 120),
      i("Hakka Noodles", 120),
      i("Veg Biryani", 150),
    ],
  },
  {
    id: "veg-maggi",
    title: "Veg Maggi",
    veg: true,
    blurb: "100% pure veg.",
    items: [
      i("Plain Maggi Mix", 50),
      i("Veg Maggi", 80),
      i("Cheese Maggi", 100),
    ],
  },
];

export const addOns: MenuItem[] = [
  i("Kulcha (1 Pc.)", 15),
  i("Bread (2 Pcs.)", 10),
  i("Extra Butter", 20),
  i("Extra Egg", 30),
];

// Featured on the home page.
export const signatures: { name: string; price: number; line: string }[] = [
  { name: "OG Omelette", price: 280, line: "The one the regulars order first." },
  {
    name: "Tandoori Special Egg Bhurji",
    price: 220,
    line: "Smoky tandoori masala, soft scramble.",
  },
  {
    name: "The Egg-Press Special Pizza",
    price: 280,
    line: "Our house pizza, topped with egg.",
  },
  {
    name: "Special Tandoori Roll",
    price: 270,
    line: "Charred, juicy and wrapped hot.",
  },
  {
    name: "Egg Lasagna Omelette",
    price: 370,
    line: "Layers of omelette, cheese and sauce.",
  },
];
