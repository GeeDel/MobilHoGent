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

// Nieuw type voor ingredientDetails
export interface IngredientDetail extends Ingredient {
  stock?: StockItem;
  requiredQuantity: number;
  requiredUnit: string; 
}

// Voor gebruik in components - combined data
export interface DishWithDetails extends Dish {
  ingredientDetails?: IngredientDetail[];
}

// Query result types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}
