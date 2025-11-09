import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState : Ingredient[]= [];

const ingredientsSlice = createSlice({
  name: "ingredients",
  initialState,
  reducers: {
    add: (state, action: PayloadAction) => {
        return state;
    },
    remove: (state, action: PayloadAction<string>) => {
      return state;
    },
  },
});

const { reducer, actions } = ingredientsSlice;
export const { add, remove } = actions;
export default reducer;