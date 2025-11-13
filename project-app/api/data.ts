import { useQuery } from '@tanstack/react-query';
// import { useEffect } from 'react';
// import { useDispatch } from 'react-redux';

import {Dish, Ingredient, StockItem} from "./dataTypes";
//import { setDishes } from "../src/store/dishes/slice";
import { mockDishes, mockIngredients, mockStock } from './data.mock'; // tijdelijk

interface AxiosDishesResponse {
  total_count: number;
  results: Dish[];
}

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

// const fetchMockIngredients = async (): Promise<Ingredient[]> => {
//   return new Promise((resolve) => {
//     setTimeout(() => resolve(mockIngredients), 300);
//   });
// };

// const fetchMockStock = async (): Promise<StockItem[]> => {
//   return new Promise((resolve) => {
//     setTimeout(() => resolve(mockStock), 400);
//   });
// };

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

// nog na te lezen
// Gecombineerde hook voor dish details
export const useDishWithDetails = (dishId: number) => {
  const { data: dishes, isLoading: dishesLoading } = useDishesQuery();
  const { data: ingredients, isLoading: ingredientsLoading } = useIngredientsQuery();
  const { data: stock, isLoading: stockLoading } = useStockQuery();

  const dish = dishes?.find(d => d.id === dishId);
  
  const dishWithDetails = dish && ingredients && stock ? {
    ...dish,
    ingredientDetails: dish.ingredients.map(dishIngredient => {
      const ingredient = ingredients.find(ing => ing.id === dishIngredient.ingredientId);
      const stockItem = stock.find(st => st.ingredientId === dishIngredient.ingredientId);
      return {
        ...ingredient,
        stock: stockItem,
        requiredQuantity: dishIngredient.quantity,
        requiredUnit: dishIngredient.unit
      };
    }).filter(ing => ing.id !== undefined)
  } : null;

  return {
    dish: dishWithDetails,
    isLoading: dishesLoading || ingredientsLoading || stockLoading,
    error: null
  };
};

