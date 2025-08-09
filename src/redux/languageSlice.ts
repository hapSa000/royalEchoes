import { createSlice } from "@reduxjs/toolkit";

export type LanguageState = {
  currentLanguage: "en" | "hi";
};

const initialState: LanguageState = {
  currentLanguage: "en",
};

const languageSlice = createSlice({
  name: "language",
  initialState,
  reducers: {
    setLanguage(state, action) {
      state.currentLanguage = action.payload;
    },
    toggleLanguage(state) {
      state.currentLanguage = state.currentLanguage === "en" ? "hi" : "en";
    },
  },
});

export const { setLanguage, toggleLanguage } = languageSlice.actions;
export default languageSlice.reducer;
