import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Ingredient } from "../../../api/dataTypes";

const initialState : Ingredient[]= [];

const ingredientsSlice = createSlice({
  name: "ingredients",
  initialState,
  reducers: {
    addIngredient: (state, action: PayloadAction<Ingredient>) => {
      state.push(action.payload);
    },
    updateIngredient: (state, action: PayloadAction<Ingredient>) => {
      return state.map(i => i.id === action.payload.id ? action.payload : i);
    },
    removeIngredient: (state, action: PayloadAction<number>) => {
      return state.filter(i => i.id !== action.payload);
    }
  },
});

const { reducer, actions } = ingredientsSlice;
export const {  addIngredient, updateIngredient, removeIngredient  } = actions;
export default reducer;