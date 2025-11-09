import { configureStore } from "@reduxjs/toolkit";
import dishesReducer from "./dishes/slice";
import ingredientsReducer from "./ingrdients/slice";
import stocksReducer from "./stock/slice";
import userReducer from "./user/slice";

export const store = configureStore({
  reducer: {
    dishes: dishesReducer,
    ingredients:ingredientsReducer,
    stocks: stocksReducer,
    user: userReducer,
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;