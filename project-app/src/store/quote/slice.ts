import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState = { value: 20 };

const minQuoteSlice = createSlice({
  name: "minQuote",
  initialState,
  reducers: {
    set: (state, action: PayloadAction<number>) => {
      state.value = action.payload; 
    },
  },
});

// const { reducer, actions } = minQuoteSlice;
// export const { set } = actions;
// export default reducer;
export const { set } = minQuoteSlice.actions;
export default minQuoteSlice.reducer;