import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

import {Dish} from "./dishTypes";
import { setDishes } from "../src/store/dishes/slice";
import { mockDishes } from './dishes.mock'; // tijdelijk

interface AxiosDishesResponse {
  total_count: number;
  results: Dish[];
}

// Simuleer een axios-call naar mock data
const fetchMockDishes = async (): Promise<Dish[]> => {
  // In een echte API zou je hier iets doen als:
  // const response = await axios.get('https://mijn-api/gerechten');
  // return response.data;

  // Voor mock:
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockDishes), 500);
  });
};

export const useDishesQuery = () => {
  const dispatch = useDispatch();

  const query = useQuery<Dish[],Error>({
    queryKey: ["dishes"],
    queryFn: fetchMockDishes,
    staleTime: 1000 * 60,
  });

  useEffect(() => {
    console.log("useDishesQuery: query.data", query.data);  
    if (query.isSuccess && query.data) {
      dispatch(setDishes(query.data));
    }
  }, [query.isSuccess, query.data, dispatch]);

  return query;
};