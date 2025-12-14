import { useMemo, useEffect, useState } from 'react';
import { useQuery, useMutation , useQueryClient} from '@tanstack/react-query';
import { Dish, Product, StockItem, StockDetail, DishWithDetails, IngredientDetail } from "./dataTypes";
import { mockDishes, mockProducts, mockStock } from './data.mock';
import {collection, getDocs, onSnapshot, Unsubscribe,  query} from "firebase/firestore";
import { useCollectionQuery } from '@tanstack-query-firebase/react/firestore';

import {db} from "../config/firebase"

//const queryClient = useQueryClient();

// const fetchMockDishes = async (): Promise<Dish[]> => {
//   return new Promise((resolve) => {
//     setTimeout(() => resolve(mockDishes), 500);
//   });
// };

// oorspronkelijk
// const fetchMockProducts = async (): Promise<Product[]> => {
//   return new Promise((resolve) => {
//     setTimeout(() => resolve(mockProducts), 300);
//   });
// };

// const fetchMockStock = async (): Promise<StockItem[]> => {
//   return new Promise((resolve) => {
//     setTimeout(() => resolve(mockStock), 400);
//   });
// };

const fetchDishes = async (): Promise<Dish[]> => {
  const fibaQuery = query(collection(db, "dishes"));
  const qs = await getDocs(fibaQuery);
  return qs.docs.map((doc) => ({
    id: doc.data().id,
    ...doc.data()
    ,
  })) as Dish[];
};


const fetchProducts = async (): Promise<Product[]> => {
  const fibaQuery = query(collection(db, "products"));
  const qs = await getDocs(fibaQuery);
  return qs.docs.map((doc) => ({
    id: doc.data().id,
    ...doc.data(),
  })) as Product[];
};

const fetchStockItems = async (): Promise<StockItem[]> => {
  const fibaQuery = query(collection(db, "stock"));
  const qs = await getDocs(fibaQuery);
  return qs.docs.map((doc) => ({
    id: doc.data().id,
    ...doc.data(),
  })) as StockItem[];
};

// export const useProductsQuery = () => {

//   const [snapProducts, setSnapProducts] = useState<Product[]>([]);
//   const [isProductsLoading, setIsProductsLoading] = useState(true);

//     const queryResult = useQuery<Product[], Error>({
//       queryKey: ["products"],
//       queryFn: fetchProducts,
//       staleTime: 1000 * 60 * 5,
//     });

//     useEffect( () => {
//          let unsubscribe : Unsubscribe;
//         ( 
//           (async () => {
//             try{
//               const prodQ = query(collection(db,"products"));
//               unsubscribe = onSnapshot( prodQ, (snap) => {
//                   const prods = snap.docs.map(
//                     (p) =>({id:p.data().id,...p.data} as Product) 
//                   );
//                   setSnapProducts(prods);
//                   queryClient.setQueryData(["products"], prods);

//               }
//               )
//             } catch (error) {
//               console.log(error);
//             }
//             finally{
//               setIsProductsLoading(false);
//             }
//           }
//         ));
//     return () => {
//       if (unsubscribe) unsubscribe();
//     };

//     }
//    //   
//     ),[queryClient];
//     return { ...queryResult, snapProducts, isProductsLoading };

// }


export const useProductsQuery = () => {
  const [snapProducts, setSnapProducts] = useState<Product[]>([]);
  const [isProductsLoading, setIsProductsLoading] = useState(true);
  const queryClient = useQueryClient();

  // basis fetch (eenmalig, bv. voor SSR of initial load)
  const queryResult = useQuery<Product[], Error>({
    queryKey: ["products"],
    queryFn: fetchProducts,
    staleTime: 1000 * 60 * 5,
  });

  useEffect(() => {
    const prodQ = query(collection(db, "products"));

    const unsubscribe = onSnapshot(prodQ, (snap) => {
      const prods = snap.docs.map(
        (p) => ({ id: p.data().id, ...p.data() } as Product) // let op: gebruik p.id ipv p.data().id
      );
     prods?.sort((p,q) => { return p.name.toUpperCase() <= q.name.toUpperCase() ? -1 : 1 });
      
      setSnapProducts(prods);
      queryClient.setQueryData(["products"], prods);
      setIsProductsLoading(false);
    });

    return () => unsubscribe();
  }, [queryClient]);

  return { ...queryResult, snapProducts, isProductsLoading };
};

// met mockData
// export const useStockQuery = () => {
//   return useQuery<StockItem[], Error>({
//     queryKey: ["stock"],
//     queryFn: fetchMockStock,
//     staleTime: 1000 * 60 * 2,
//   });
// };
export const useStockQuery = () => {
  const [snapStockItems, setSnapStockItems] = useState<StockItem[]>([]);
  const [isStockLoading, setIsStockLoading] = useState(true);
  const queryClient = useQueryClient();

  // basis fetch (eenmalig, bv. voor SSR of initial load)
  const queryResult = useQuery<StockItem[], Error>({
    queryKey: ["stock"],
    queryFn: fetchStockItems,
    staleTime: 1000 * 60 * 5,
  });

  useEffect(() => {
    const sisQ = query(collection(db, "stock"));

    const unsubscribe = onSnapshot(sisQ, (snap) => {
      const sis = snap.docs.map(
        (i) => ({ id: i.data().id, ...i.data() } as StockItem) // let op: gebruik p.id ipv p.data().id
      );
      setSnapStockItems(sis);
      queryClient.setQueryData(["stock"], sis);
      setIsStockLoading(false);
    });

    return () => unsubscribe();
  }, [queryClient]);

  return { ...queryResult, snapStockItems, isStockLoading };

};

// met mockdata
// parameter ivm controle isFocused en afhankelijk daarvan enabled
// export const useDishesQuery = (options?: { enabled?: boolean }) => {
//   return useQuery<Dish[], Error>({
//     queryKey: ["dishes"],
//     queryFn: fetchMockDishes,
//     staleTime: 1000 * 60 * 5,
//     ... options,
//   });
// };

export const useDishesQuery = () => {
  const [snapDisches, setSnapDishes] = useState<Dish[]>([]);
  const [isDishesLoading, setIsDishesLoading] = useState(true);
  const queryClient = useQueryClient();

  // basis fetch (eenmalig, bv. voor SSR of initial load)
  const queryResult = useQuery<Dish[], Error>({
    queryKey: ["dishes"],
    queryFn: fetchDishes,
    staleTime: 1000 * 60 * 5,
  });

  useEffect(() => {
    const sisQ = query(collection(db, "dishes"));

    const unsubscribe = onSnapshot(sisQ, (snap) => {
      const sn = snap.docs.map(
        (i) => ( { 
          id: i.data().id, 
          docId: i.id,
          ...i.data(),

        } as Dish) // let op: verschil in gebruik p.id en p.data().id
      );
      sn.sort((p,q) => { return p.name.toUpperCase() <= q.name.toUpperCase() ? -1 : 1 })

      setSnapDishes(sn);
      queryClient.setQueryData(["dishes"], sn);
      setIsDishesLoading(false);
    });

    return () => unsubscribe();
  }, [queryClient]);

  return { ...queryResult, snapDisches, isDishesLoading };

};


export const useDishWithDetails = (dishId: number) => {
  const { data: dishes, isLoading: isDishesLoading } = useDishesQuery();
  const { data: products, isProductsLoading: isProductsLoading } = useProductsQuery();
  const { data: stock, isLoading: isStockLoading } = useStockQuery();

  const dishWithDetails = useMemo(() => {
    const dish = dishes?.find(d => d.id === dishId);
    
    if (!dish || !products || !stock) return null;
    
    return {
      ...dish,
      ingredientDetails: dish.ingredients.map(dishIngredient => {
        const product = products.find(ing => ing.id === dishIngredient.ingredientId);
        const stockItems = stock.filter(st => st.productId === dishIngredient.ingredientId);
      
        return {
          ...product,
          stock: stockItems.length > 0 ? stockItems : undefined,
          requiredQuantity: dishIngredient.quantity,
        } as IngredientDetail;
      }).filter(ing => ing.id !== undefined)
      .sort((p,q) => { return p.name.toUpperCase() <= q.name.toUpperCase() ? -1 : 1 })
    } as DishWithDetails;
  }, [dishes, products, stock, dishId]);

  // Ook de return value stabiliseren met useMemo
  const result = useMemo(() => ({
    dish: dishWithDetails,
    isLoading: isDishesLoading || isProductsLoading || isStockLoading,
    error: null,
    refetch: () => {}
  }), [dishWithDetails,  isDishesLoading, isProductsLoading, isStockLoading]);
  return result;
};

// hook voor stock met details
export const useStockWithDetails = () => {
  const { data: stock, isLoading: stockLoading } = useStockQuery();
  const { data: products, isLoading: productsLoading } = useProductsQuery();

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
      })
      .sort((p,q) => { return p.Stockproduct.name.toUpperCase() <= q.Stockproduct.name.toUpperCase() ? -1 : 1 })
;
  }, [stock, products]); // Alleen herberekenen als stock of products veranderen

  // Stabiliseer ook de return waarde
  return useMemo(() => ({
    stock: stockWithDetails,
    isLoading: stockLoading || productsLoading,
    error: null
  }), [stockWithDetails, stockLoading, productsLoading]);
};


// // gebruik ingredient details voor een specifiek ingredient
// export const useIngredientWithDetails = (ingredientId: number) => {
//   const { data: ingredients, isLoading: ingredientsLoading } = useProductsQuery();
//   const { data: stock, isLoading: stockLoading } = useStockQuery();

//   // Memoriseer de berekening
//   const ingredientWithDetails = useMemo(() => {
//     const ingredient = ingredients?.find(ing => ing.id === ingredientId);
    
//     if (!ingredient) return null;
    
//     const stockItems = stock?.filter(st => st.productId === ingredientId) || [];
//             console.log("usequeryIngredient",ingredient);
//             const createdStockItem = {...ingredient, stock: stockItems};
//         console.log("resultaat", createdStockItem);


//     return {
//       ...ingredient,
//       stock: stockItems.length > 0 ? stockItems : undefined
//     };
//   }, [ingredients, stock, ingredientId]); // ingredientId toevoegen aan dependencies

//   // Stabiliseer de return waarde
//   return useMemo(() => ({
//     ingredient: ingredientWithDetails,
//     isLoading: ingredientsLoading || stockLoading,
//     error: null
//   }), [ingredientWithDetails, ingredientsLoading, stockLoading]);
// };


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