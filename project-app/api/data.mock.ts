

import { Dish, Ingredient, StockItem } from './dataTypes';

export const mockDishes: Dish[] = [
  {
    id: 1,
    name: "Spaghetti Bolognese",
    path: "hoofdgerechten/spaghetti-bolognese",
    image: "https://www.themealdb.com/images/media/meals/sutysw1468247559.jpg",
    isDeleted: false,
    ingredients: [
      { ingredientId: 1, quantity: 100, unit: "gram" },
      { ingredientId: 2, quantity: 150, unit: "gram" },
      { ingredientId: 5, quantity: 100, unit: "gram" },
      { ingredientId: 4, quantity: 1, unit: "stuks" },
      { ingredientId: 8, quantity: 200, unit: "ml" }
    ]
  },
  {
    id: 2,
    name: "Pannenkoeken", 
    path: "ontbijt/pannenkoeken",
    image: "https://www.themealdb.com/images/media/meals/rwuyqx1511383174.jpg",
    isDeleted: false,
    ingredients: [
      { ingredientId: 7, quantity: 2, unit: "stuks" },
      { ingredientId: 6, quantity: 500, unit: "gram" }
    ]
  },
  {
    id: 3,
    name: "Coq au Vin",
    path: "hoofdgerechten/coq-au-vin", 
    image: "https://www.themealdb.com/images/media/meals/qstyvs1505931190.jpg",
    isDeleted: false,
    ingredients: [
      { ingredientId: 4, quantity: 2, unit: "stuks" },
      { ingredientId: 2, quantity: 300, unit: "gram" },
      { ingredientId: 9, quantity: 1000, unit: "gram" },
    ]
  }
];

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
    id: 4,
    name: "Ui",
    path: "groenten/ui", 
    unit: "stuks",
    image: "https://www.themealdb.com/images/ingredients/onion.png",
    category: "Groenten"
  },
  {
    id: 5,
    name: "Parmesan",
    path: "zuivel/kaas",
    unit: "gram",
    image: "https://www.themealdb.com/images/ingredients/parmesan.png",
    category: "Zuivel"
  },
  {
    id: 6,
    name: "Bloem",
    path: "granen/bloem",
    unit: "gram", 
    image: "https://www.themealdb.com/images/ingredients/flour.png",
    category: "Granen"
  },
  {
    id: 7,
    name: "Eieren",
    path: "zuivel/eieren",
    unit: "stuks",
    image: "https://www.themealdb.com/images/ingredients/eggs.png",
    category: "Zuivel"
  },
  {
    id: 8,
    name: "Melk",
    path: "zuivel/melk",
    unit: "ml",
    image: "https://www.themealdb.com/images/ingredients/milk.png", 
    category: "Zuivel"
  },
  {
    id: 9, 
    name: "Kip",
    path: "vlees/gehakt",
    unit: "gram",
    image: "https://www.themealdb.com/images/media/meals/wruvqv1511880994.jpg",
    category: "Vlees"
  },

];

export const mockStock: StockItem[] = [
  {
    id: 1,
    ingredientId: 1,
    quantity: 1500,
    unit: "gram",
    expiryDate: "2024-12-31",
    minStock: 500
  },
  {
    id: 2,
    ingredientId: 2, 
    quantity: 2000,
    unit: "gram",
    expiryDate: "2024-11-15",
    minStock: 1000
  },
  {
    id: 3,
    ingredientId: 4,
    quantity: 10,
    unit: "stuks",
    expiryDate: "2024-10-20", 
    minStock: 5
  },
  {
    id: 4,
    ingredientId: 5,
    quantity: 800,
    unit: "gram",
    expiryDate: "2024-12-25",
    minStock: 300
  },
  {
    id: 5,
    ingredientId: 6,
    quantity: 2500, 
    unit: "gram",
    expiryDate: "2025-06-30",
    minStock: 1000
  },
  {
    id: 6,
    ingredientId: 7,
    quantity: 24,
    unit: "stuks",
    expiryDate: "2024-10-25",
    minStock: 12
  },
  {
    id: 7,
    ingredientId: 8,
    quantity: 3000,
    unit: "ml",
    expiryDate: "2024-11-10",
    minStock: 1000
  },
  {
    id: 8,
    ingredientId: 9,
    quantity: 30000,
    unit: "gram",
    expiryDate: "2024-11-10",
    minStock: 1000
  },

];
