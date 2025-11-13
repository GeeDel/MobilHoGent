// interface GerechtIngredient {
//   id: number;
//   hoeveelheid: number;
//   eenheid: string;
//   voedselItem: VoedselItem;
// }

// interface VoedselItem {
//   id: number;
//   voedselItemNaam: string;
//   voedselItemPath: string;
//   eenheid: string;
//   fotoBestandsnaam: string;
//   voedselgroep: Voedselgroep;
//   voedselVoorraad?: any;
//   gerechtIngredienten?: any;
// }

// interface Voedselgroep {
//   id: number;
//   voedselgroepNaam: string;
//   isVerwijderd: number;
// }

// interface Dish {
//   id: number;
//   gerechtNaam: string;
//   gerechtPath: string;
//   fotoBestandsnaam: string;
//   isVerwijderd: number;
//   gerechtIngredienten: GerechtIngredient[];
// }

// interface Stock {
//     id: number;


// };

// types.ts

// Vereenvoudigde types voor NoSQL
export interface Dish {
  id: number;
  name: string;
  path: string;
  image: string;
  isDeleted: boolean;
  ingredients: DishIngredient[];
}

export interface DishIngredient {
  ingredientId: number;
  quantity: number;
  unit: string;
}

export interface Ingredient {
  id: number;
  name: string;
  path: string;
  unit: string;
  image: string;
  category: string;
}

export interface StockItem {
  id: number;
  ingredientId: number;
  quantity: number;
  unit: string;
  expiryDate: string; // YYYY-MM-DD
  minStock: number;
}

// Voor gebruik in components - combined data
export interface DishWithDetails extends Dish {
  ingredientDetails?: (Ingredient & { 
    stock?: StockItem;
    requiredQuantity: number;
  })[];
}

// Query result types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

interface AppUser {
    id: number;
};