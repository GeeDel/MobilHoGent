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
  batchNumber?: string; // optioneel - eerdere producten
}

// Samengevoegd
export interface IngredientDetail extends Ingredient {
  stock?: StockItem[];
  requiredQuantity: number;
  requiredUnit: string; 
}

// Samengevoegd
export interface DishWithDetails extends Dish {
  ingredientDetails?: IngredientDetail[];
}

export interface StockDetail extends StockItem {
  ingredient: Ingredient;
}

// Query result types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

// Nieuwe types voor updates
export interface UpdateDishDTO {
  id: number;
  name: string;
}

export interface UpdateIngredientDTO {
  dishId: number;
  ingredientId: number;
  quantity: number;
}