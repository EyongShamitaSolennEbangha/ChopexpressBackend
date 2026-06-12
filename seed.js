import "dotenv/config";
import { connectDB } from "./config/db.js";
import MenuItem from "./models/MenuItem.js";
import mongoose from "mongoose";

const menu = [
  {
    name: "Ndolé & Plantain",
    category: "Mains",
    price: 3500,
    image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=600&q=80",
    description:
      "Bitter-leaf stew simmered with groundnuts, smoked fish and beef, served with ripe fried plantain.",
  },
  {
    name: "Eru with Water Fufu",
    category: "Mains",
    price: 3000,
    image: "https://images.unsplash.com/photo-1645518736464-66ad9d5b3b34?w=600&q=80",
    description:
      "Hand-shredded eru leaves cooked with waterleaf, palm oil, and smoked fish, paired with soft water fufu.",
  },
  {
    name: "Jollof Rice Special",
    category: "Mains",
    price: 2500,
    image: "https://images.unsplash.com/photo-1604908554007-d39ee8e8e9e0?w=600&q=80",
    description:
      "Smoky tomato party rice loaded with grilled chicken, plantain chips and coleslaw.",
  },
  {
    name: "Grilled Fish & Pepper Sauce",
    category: "Mains",
    price: 4000,
    image: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=600&q=80",
    description:
      "Whole tilapia grilled over charcoal, finished with a fiery pepper and garden-egg sauce.",
  },
  {
    name: "Puff-Puff (6 pcs)",
    category: "Snacks",
    price: 1000,
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80",
    description: "Soft, sweet deep-fried dough balls, golden and pillowy.",
  },
  {
    name: "Suya Skewers",
    category: "Snacks",
    price: 2000,
    image: "https://images.unsplash.com/photo-1626508035297-191054aaf4f3?w=600&q=80",
    description: "Spiced grilled beef skewers coated in roasted peanut yaji.",
  },
  {
    name: "Plantain Chips",
    category: "Snacks",
    price: 800,
    image: "https://images.unsplash.com/photo-1593001874117-c99c800e3eb6?w=600&q=80",
    description: "Crispy fried plantain slices, lightly salted.",
  },
  {
    name: "Bissap (Hibiscus Juice)",
    category: "Drinks",
    price: 1000,
    image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=600&q=80",
    description: "Refreshing chilled hibiscus and ginger drink.",
  },
  {
    name: "Cocktail Fruit Punch",
    category: "Drinks",
    price: 1200,
    image: "https://images.unsplash.com/photo-1546171753-97d7676e4602?w=600&q=80",
    description: "Tropical mango, pineapple and passion fruit blend.",
  },
];

async function seed() {
  await connectDB();
  await MenuItem.deleteMany({});
  await MenuItem.insertMany(menu);
  console.log(`Seeded ${menu.length} menu items.`);
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
