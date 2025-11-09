import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState = {};

const userSlice = createSlice({
  name: "user",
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

const { reducer, actions } = userSlice;
export const { add, remove } = actions;
export default reducer;