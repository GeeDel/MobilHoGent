import { useQuery } from '@tanstack/react-query';
import { Dish, Ingredient, StockItem, StockDetail, DishWithDetails, IngredientDetail } from "./dataTypes";
import { mockDishes, mockIngredients, mockStock } from './data.mock';

const fetchMockDishes = async (): Promise<Dish[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockDishes), 500);
  });
};

const fetchMockIngredients = async (): Promise<Ingredient[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockIngredients), 300);
  });
};

const fetchMockStock = async (): Promise<StockItem[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockStock), 400);
  });
};

export const useDishesQuery = () => {
  return useQuery<Dish[], Error>({
    queryKey: ["dishes"],
    queryFn: fetchMockDishes,
    staleTime: 1000 * 60 * 5,
  });
};

export const useIngredientsQuery = () => {
  return useQuery<Ingredient[], Error>({
    queryKey: ["ingredients"],
    queryFn: fetchMockIngredients,
    staleTime: 1000 * 60 * 5,
  });
};

export const useStockQuery = () => {
  return useQuery<StockItem[], Error>({
    queryKey: ["stock"],
    queryFn: fetchMockStock,
    staleTime: 1000 * 60 * 2,
  });
};

// Verbeterde hook voor dish details
export const useDishWithDetails = (dishId: number) => {
  const { data: dishes, isLoading: dishesLoading } = useDishesQuery();
  const { data: ingredients, isLoading: ingredientsLoading } = useIngredientsQuery();
  const { data: stock, isLoading: stockLoading } = useStockQuery();

  const dish = dishes?.find(d => d.id === dishId);
  
  const dishWithDetails: DishWithDetails | null = dish && ingredients && stock ? {
    ...dish,
    ingredientDetails: dish.ingredients.map(dishIngredient => {
      const ingredient = ingredients.find(ing => ing.id === dishIngredient.ingredientId);
      // Meerdere stock items mogelijk per ingredient
      const stockItems = stock.filter(st => st.ingredientId === dishIngredient.ingredientId);
      
      return {
        ...ingredient!,
        stock: stockItems.length > 0 ? stockItems : undefined,
        requiredQuantity: dishIngredient.quantity,
        requiredUnit: dishIngredient.unit
      } as IngredientDetail;
    }).filter(ing => ing.id !== undefined)
  } : null;

  return {
    dish: dishWithDetails,
    isLoading: dishesLoading || ingredientsLoading || stockLoading,
    error: null,
    refetch: () => {} // Voor consistentie met je bestaande code
  };
};

// Verbeterde hook voor stock met details
export const useStockWithDetails = () => {
  const { data: stock, isLoading: stockLoading } = useStockQuery();
  const { data: ingredientDetails, isLoading: ingredientsLoading } = useIngredientsQuery();

  const stockWithDetails: StockDetail[] | null = stock && ingredientDetails ? 
    stock.map(stockItem => {
      const ingredient = ingredientDetails?.find(ing => ing.id === stockItem.ingredientId);
      
      if (!ingredient) {
        console.warn(`Ingredient niet gevonden voor stock item ${stockItem.id}`);
        return null;
      }
      
      return {
        ...stockItem,
        ingredient: ingredient
      };
    }).filter((item): item is StockDetail => item !== null) : null;

  return {
    stock: stockWithDetails,
    isLoading: stockLoading || ingredientsLoading,
    error: null
  };
};

// gebruik ingredient details voor een specifiek ingredient
export const useIngredientWithDetails = (ingredientId: number) => {
  const { data: ingredients, isLoading: ingredientsLoading } = useIngredientsQuery();
  const { data: stock, isLoading: stockLoading } = useStockQuery();

  const ingredient = ingredients?.find(ing => ing.id === ingredientId);
  const stockItems = stock?.filter(st => st.ingredientId === ingredientId) || [];

  return {
    ingredient: ingredient ? {
      ...ingredient,
      stock: stockItems.length > 0 ? stockItems : undefined
    } : null,
    isLoading: ingredientsLoading || stockLoading,
    error: null
  };
};