// Vereenvoudigde types voor NoSQL
export interface Dish {
  id: string;
  name: string;
  path: string;
  image: string;
  isDeleted: boolean;
  ingredients: DishIngredient[];
 // docId: string;    // domweg fout bij initialisatie firestore 
}

export interface DishIngredient {
  ingredientId: number;
  quantity: number;
  unit: string;
}

export interface Product {
  id: number;
  name: string;
  path: string;
  unit: string;
  image: string;
  category: string;
  docId: string,
  bestelUrl?: string;
}

export interface StockItem {
  id: number;
  productId: number;
  quantity: number;
  unit: string;
  expiryDate: string; // YYYY-MM-DD
  minStock: number;
  batchNumber?: string; // optioneel - eerdere producten
}

// Samengevoegd
export interface IngredientDetail extends Product {
  stock?: StockItem[];
  requiredQuantity: number;
  requiredUnit: string; 
  // voor Ingrediêntenmodal
  isNew:boolean,
}

// Samengevoegd
export interface DishWithDetails extends Dish {
  ingredientDetails?: IngredientDetail[];
}

export interface StockDetail extends StockItem {
  Stockproduct?: Product  | null;
}

// types/upload.types.ts
export type UploadProgressCallback = (progress: number) => void;



