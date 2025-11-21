

//import { Dish, Ingredient, StockItem } from './dataTypes';

// Functie voor aanpassing van de houdbaarheidsdatum in de stock
const getFutureDate = (daysFromNow: number): string => {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  return date.toISOString().split('T')[0]; // YYYY-MM-DD format
};

// Ingrediënten zijn uniek
export const mockIngredients: Ingredient[] = [
  {
    id: 1,
    name: "Spaghetti",
    path: "pasta/spaghetti",
    unit: "gram",
    image: "https://www.themealdb.com/images/ingredients/spaghetti.png",
    category: "Granen"
  },
  {
    id: 2, 
    name: "Gehakt",
    path: "vlees/gehakt",
    unit: "gram",
    image: "https://www.themealdb.com/images/ingredients/lean_minced_beef.png",
    category: "Vlees"
  },
  {
    id: 3,
    name: "Ui",
    path: "groenten/ui", 
    unit: "stuks",
    image: "https://www.themealdb.com/images/ingredients/onion.png",
    category: "Groenten"
  },
  {
    id: 4,
    name: "Parmesan",
    path: "zuivel/kaas",
    unit: "gram",
    image: "https://www.themealdb.com/images/ingredients/parmesan.png",
    category: "Zuivel"
  },
  {
    id: 5,
    name: "Bloem",
    path: "granen/bloem",
    unit: "gram", 
    image: "https://www.themealdb.com/images/ingredients/flour.png",
    category: "Granen"
  },
  {
    id: 6,
    name: "Eieren",
    path: "zuivel/eieren",
    unit: "stuks",
    image: "https://www.themealdb.com/images/ingredients/eggs.png",
    category: "Zuivel"
  },
  {
    id: 7,
    name: "Melk",
    path: "zuivel/melk",
    unit: "ml",
    image: "https://www.themealdb.com/images/ingredients/milk.png", 
    category: "Zuivel"
  },
  {
    id: 8, 
    name: "Kip",
    path: "vlees/gehakt",
    unit: "gram",
    image: "https://www.themealdb.com/images/media/meals/wruvqv1511880994.jpg",
    category: "Vlees"
  },

];
export const mockDishes: Dish[] = [
  {
    id: 1,
    name: "Spaghetti Bolognese",
    path: "hoofdgerechten/spaghetti-bolognese",
    image: "https://www.themealdb.com/images/media/meals/sutysw1468247559.jpg",
    isDeleted: false,
    ingredients: [
      { ingredientId: 1, quantity: 100, unit: "gram" },  // Spaghetti
      { ingredientId: 2, quantity: 150, unit: "gram" },  // Gehakt
      { ingredientId: 4, quantity: 50, unit: "gram" },   // Parmesan
      { ingredientId: 3, quantity: 1, unit: "stuks" },   // Ui
      { ingredientId: 7, quantity: 200, unit: "ml" }     // Melk
    ]
  },
  {
    id: 2,
    name: "Pannenkoeken", 
    path: "ontbijt/pannenkoeken",
    image: "https://www.themealdb.com/images/media/meals/rwuyqx1511383174.jpg",
    isDeleted: false,
    ingredients: [
      { ingredientId: 6, quantity: 2, unit: "stuks" },   // Eieren
      { ingredientId: 5, quantity: 500, unit: "gram" },  // Bloem
      { ingredientId: 7, quantity: 500, unit: "ml" }     // Melk
    ]
  },
  {
    id: 3,
    name: "Coq au Vin",
    path: "hoofdgerechten/coq-au-vin", 
    image: "https://www.themealdb.com/images/media/meals/qstyvs1505931190.jpg",
    isDeleted: false,
    ingredients: [
      { ingredientId: 8, quantity: 1000, unit: "gram" }, // Kip
      { ingredientId: 3, quantity: 2, unit: "stuks" },   // Ui
      { ingredientId: 2, quantity: 300, unit: "gram" },  // Gehakt (voor de saus)
    ]
  }
];

// Meerdere stock items mogelijk per ingredient
export const mockStock: StockItem[] = [
  // Spaghetti - 2 batches
  {
    id: 1,
    ingredientId: 1,
    quantity: 1000,
    unit: "gram",
    expiryDate: getFutureDate(60),
    minStock: 500,
    batchNumber: "BATCH001"
  },
  {
    id: 2,
    ingredientId: 1,
    quantity: 500,
    unit: "gram", 
    expiryDate: getFutureDate(90),
    minStock: 500,
    batchNumber: "BATCH002"
  },
  // Gehakt
  {
    id: 3,
    ingredientId: 2, 
    quantity: 2000,
    unit: "gram",
    expiryDate: getFutureDate(45),
    minStock: 1000
  },
  // Ui
  {
    id: 4,
    ingredientId: 3,
    quantity: 10,
    unit: "stuks",
    expiryDate: getFutureDate(30),
    minStock: 5
  },
  // Parmesan
  {
    id: 5,
    ingredientId: 4,
    quantity: 800,
    unit: "gram",
    expiryDate: getFutureDate(90),
    minStock: 300
  },
  // Bloem
  {
    id: 6,
    ingredientId: 5,
    quantity: 2500, 
    unit: "gram",
    expiryDate: getFutureDate(180),
    minStock: 1000
  },
  // Eieren - 2 batches
  {
    id: 7,
    ingredientId: 6,
    quantity: 12,
    unit: "stuks",
    expiryDate: getFutureDate(25),
    minStock: 12,
    batchNumber: "BATCH003"
  },
  {
    id: 8,
    ingredientId: 6,
    quantity: 12,
    unit: "stuks",
    expiryDate: getFutureDate(15),
    minStock: 12,
    batchNumber: "BATCH004"
  },
  // Melk
  {
    id: 9,
    ingredientId: 7,
    quantity: 3000,
    unit: "ml",
    expiryDate: getFutureDate(40),
    minStock: 1000
  },
  // Kip
  {
    id: 10,
    ingredientId: 8,
    quantity: 30000,
    unit: "gram",
    expiryDate: getFutureDate(35),
    minStock: 1000
  },
];