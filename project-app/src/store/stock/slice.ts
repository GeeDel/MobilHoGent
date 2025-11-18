import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { StockItem } from "../../../api/dataTypes";

const initialState: StockItem[] = [];

const stocksSlice = createSlice({
  name: "stocks",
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

const { reducer, actions } = stocksSlice;
export const { add, remove } = actions;
export default reducer;