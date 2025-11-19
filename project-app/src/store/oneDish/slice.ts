import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IngredientDetail, DishWithDetails } from "../../../api/dataTypes";

// Maak een specifiek type voor de slice state
interface OneDishState {
  currentDish: DishWithDetails | null;
}

const initialState: OneDishState = {
  currentDish: null
};

const oneDishSlice = createSlice({
  name: "oneDish",
  initialState,
  reducers: {
    setDish: (state, action: PayloadAction<DishWithDetails>) => {
      state.currentDish = action.payload;
    },
    clearDish: (state) => {
      state.currentDish = null;
    },
    updateDishName: (state, action: PayloadAction<string>) => {
      if (state.currentDish) {
        state.currentDish.name = action.payload;
      }
    },
    addIngredient: (state, action: PayloadAction<IngredientDetail>) => {
      if (state.currentDish) {
        if (!state.currentDish.ingredientDetails) {
          state.currentDish.ingredientDetails = [];
        }
        state.currentDish.ingredientDetails.push(action.payload);
      }
    },
    removeIngredient: (state, action: PayloadAction<number>) => {
      if (state.currentDish?.ingredientDetails) {
        state.currentDish.ingredientDetails = state.currentDish.ingredientDetails.filter(
          (ing) => ing.id !== action.payload
        );
      }
    },
  },
});

export const { setDish, clearDish, updateDishName, addIngredient, removeIngredient } =
  oneDishSlice.actions;
export default oneDishSlice.reducer;