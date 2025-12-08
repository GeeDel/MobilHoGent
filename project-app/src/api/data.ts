import { useMemo } from 'react';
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

export const useDishWithDetails = (dishId: number) => {
  const { data: dishes, isLoading: dishesLoading } = useDishesQuery();
  const { data: products, isLoading: productIsLoading } = usePoductsQuery();
  const { data: stock, isLoading: stockLoading } = useStockQuery();

  const dishWithDetails = useMemo(() => {
    const dish = dishes?.find(d => d.id === dishId);
    
    if (!dish || !products || !stock) return null;
    
    return {
      ...dish,
      ingredientDetails: dish.ingredients.map(dishIngredient => {
        const product = products.find(ing => ing.id === dishIngredient.ingredientId);
        const stockItems = stock.filter(st => st.productId === dishIngredient.ingredientId);
        
        return {
          ...product!,
          stock: stockItems.length > 0 ? stockItems : undefined,
          requiredQuantity: dishIngredient.quantity,
          requiredUnit: dishIngredient.unit
        } as IngredientDetail;
      }).filter(ing => ing.id !== undefined)
    } as DishWithDetails;
  }, [dishes, products, stock, dishId]);

  // Ook de return value stabiliseren met useMemo
  const result = useMemo(() => ({
    dish: dishWithDetails,
    isLoading: dishesLoading || productIsLoading || stockLoading,
    error: null,
    refetch: () => {}
  }), [dishWithDetails, dishesLoading, productIsLoading, stockLoading]);

  return result;
};

// Verbeterde hook voor stock met details
export const useStockWithDetails = () => {
  const { data: stock, isLoading: stockLoading } = useStockQuery();
  const { data: products, isLoading: productsLoading } = usePoductsQuery();

  // Gebruik useMemo om onnodige herberekeningen te voorkomen
  const stockWithDetails = useMemo(() => {
    if (!stock || !products) return null;
    
    return stock
      .filter(stockItem => products.some(p => p.id === stockItem.productId))
      .map(stockItem => {
        const product = products.find(p => p.id === stockItem.productId)!;
        return {
          ...stockItem,
          Stockproduct: product
        };
      });
  }, [stock, products]); // Alleen herberekenen als stock of products veranderen

  // Stabiliseer ook de return waarde
  return useMemo(() => ({
    stock: stockWithDetails,
    isLoading: stockLoading || productsLoading,
    error: null
  }), [stockWithDetails, stockLoading, productsLoading]);
};


// gebruik ingredient details voor een specifiek ingredient
export const useIngredientWithDetails = (ingredientId: number) => {
  const { data: ingredients, isLoading: ingredientsLoading } = usePoductsQuery();
  const { data: stock, isLoading: stockLoading } = useStockQuery();

  // Memoriseer de berekening
  const ingredientWithDetails = useMemo(() => {
    const ingredient = ingredients?.find(ing => ing.id === ingredientId);
    
    if (!ingredient) return null;
    
    const stockItems = stock?.filter(st => st.productId === ingredientId) || [];
    
    return {
      ...ingredient,
      stock: stockItems.length > 0 ? stockItems : undefined
    };
  }, [ingredients, stock, ingredientId]); // ingredientId toevoegen aan dependencies

  // Stabiliseer de return waarde
  return useMemo(() => ({
    ingredient: ingredientWithDetails,
    isLoading: ingredientsLoading || stockLoading,
    error: null
  }), [ingredientWithDetails, ingredientsLoading, stockLoading]);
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