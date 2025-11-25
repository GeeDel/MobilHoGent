import { createSlice, PayloadAction } from "@reduxjs/toolkit";
//import { Ingredient } from "../../../interfaces-env";
import { IngredientDetail } from "../../api/dataTypes";

const initialState: IngredientDetail[] = [];

const tempOrdersSlice = createSlice({
  name: "tempOrders",
  initialState,
  reducers: {
    add: (state, action: PayloadAction<IngredientDetail>) => {
      if (state.some((f) => f.id === action.payload.id)) {
        return state;
      }
      return [...state, action.payload];
    },
    remove: (state, action: PayloadAction<number>) => {
      return state.filter((f) => f.id !== action.payload);
    },
  },
});

const { reducer, actions } = tempOrdersSlice;
export const { add, remove } = actions;
export default reducer;