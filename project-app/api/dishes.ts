import Axios from "axios"; 
import {Dish} from "./dishTypes";

interface AxiosDishesResponse {
  total_count: number;
  results: Dish[];
}

const URL =
  "'./api/mock.dishes'";

export const fetchDishes = async () => {
  try {
    const response = await Axios.get<AxiosDishesResponse>(URL);
    return response.data;
  } catch (error) {
    throw error;
  }
};