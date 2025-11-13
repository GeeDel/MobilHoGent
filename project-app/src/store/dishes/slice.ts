import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {Dish} from "../../../api/dataTypes" 


const initialState: Dish[] = [];

const dishesSlice = createSlice({
  name: "dishes",
  initialState,
  reducers: {
    add: (state, action: PayloadAction<Dish>) => {
      if (state.some((f) => f.id === action.payload.id)) {
        return state;
      }
      return [...state, action.payload];
    },
    remove: (state, action: PayloadAction<number>) => {
      return state.filter((dish) => dish.id !== action.payload);
    },
    addAll: (state, action: PayloadAction<Dish[]>) => {
      // Filter duplicaten eruit
      const newDishes = action.payload.filter(
        (newDish) => !state.some((existingDish) => existingDish.id === newDish.id)
      );
      return [...state, ...newDishes];
    },
    // Of simpelweg vervangen:
    setDishes: (state, action: PayloadAction<Dish[]>) => {
      return action.payload;
    }
  },
});

const { reducer, actions } = dishesSlice;
export const { add, remove, addAll, setDishes } = actions;
export default reducer;