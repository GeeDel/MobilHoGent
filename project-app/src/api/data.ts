import { useQuery, useMutation } from '@tanstack/react-query';
import { Dish, Product, StockItem, StockDetail, DishWithDetails, IngredientDetail } from "./dataTypes";
import { mockDishes, mockProducts, mockStock } from './data.mock';

const fetchMockDishes = async (): Promise<Dish[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockDishes), 500);
  });
};

const fetchMockProducts = async (): Promise<Product[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockProducts), 300);
  });
};

const fetchMockStock = async (): Promise<StockItem[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockStock), 400);
  });
};

// parameter ivm controle isFocused en afhankelijk daarvan enabled
export const useDishesQuery = (options?: { enabled?: boolean }) => {
  return useQuery<Dish[], Error>({
    queryKey: ["dishes"],
    queryFn: fetchMockDishes,
    staleTime: 1000 * 60 * 5,
    ... options,
  });
};

export const usePoductsQuery = () => {
  return useQuery<Product[], Error>({
    queryKey: ["products"],
    queryFn: fetchMockProducts,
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

// hook voor dish details
export const useDishWithDetails = (dishId: number) => {
  const { data: dishes, isLoading: dishesLoading } = useDishesQuery();
  const { data: products, isLoading: productIsLoading } = usePoductsQuery();
  const { data: stock, isLoading: stockLoading } = useStockQuery();

  const dish = dishes?.find(d => d.id === dishId);
  
  const dishWithDetails: DishWithDetails | null = dish && products && stock ? {
    ...dish,
    ingredientDetails: dish.ingredients.map(dishIngredient => {
      const product = products.find(ing => ing.id === dishIngredient.ingredientId);
      // Meerdere stock items mogelijk per ingredient
      const stockItems = stock.filter(st => st.productId === dishIngredient.ingredientId);
      
      return {
        ...product!,
        stock: stockItems.length > 0 ? stockItems : undefined,
        requiredQuantity: dishIngredient.quantity,
        requiredUnit: dishIngredient.unit
      } as IngredientDetail;
    }).filter(ing => ing.id !== undefined)
  } : null;

  return {
    dish: dishWithDetails,
    isLoading: dishesLoading || productIsLoading || stockLoading,
    error: null,
    refetch: () => {}
  };
};

// Verbeterde hook voor stock met details
export const useStockWithDetails = () => {
  const { data: stock, isLoading: stockLoading } = useStockQuery();
  const { data: products, isLoading: productsLoading } = usePoductsQuery();

  const stockWithDetails: StockDetail[] | null = stock && products
    ? stock
        .filter(stockItem => products.some(p => p.id === stockItem.productId))
        .map(stockItem => {
          const product = products.find(p => p.id === stockItem.productId)!;
          return {
            ...stockItem,
            Stockproduct: product
          };
        })
    : null;

  return {
    stock: stockWithDetails,
    isLoading: stockLoading || productsLoading,
    error: null
  };
};


// gebruik ingredient details voor een specifiek ingredient
export const useIngredientWithDetails = (ingredientId: number) => {
  const { data: ingredients, isLoading: ingredientsLoading } = usePoductsQuery();
  const { data: stock, isLoading: stockLoading } = useStockQuery();

  const ingredient = ingredients?.find(ing => ing.id === ingredientId);
  const stockItems = stock?.filter(st => st.productId === ingredientId) || [];

  return {
    ingredient: ingredient ? {
      ...ingredient,
      stock: stockItems.length > 0 ? stockItems : undefined
    } : null,
    isLoading: ingredientsLoading || stockLoading,
    error: null
  };
};




// Voorlopige mutation hook
// voorlopig een mock API-functie
const updateDishApi = async (dishUpdate: {
  id: number;
  name: string;
  image: string;
  ingredients: { id: number; quantity: number }[];
}) => {
  console.log("Mock updateDishApi called:", dishUpdate);
  // hier zou normaal een fetch/axios call komen
  return dishUpdate;
};

export const useUpdateDishMutation = () => {
  return useMutation({
    mutationFn: updateDishApi,
  });
};