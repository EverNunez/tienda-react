import { createSlice } from "@reduxjs/toolkit";
import { getFromStorage, saveToStorage } from "../../utils/localStorage";

const initialState = {
  darkMode: getFromStorage("darkMode", false),
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
      saveToStorage("darkMode", state.darkMode);
      if (state.darkMode) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    },
  },
});

export const { toggleDarkMode } = uiSlice.actions;
export const selectDarkMode = (state) => state.ui.darkMode;

export default uiSlice.reducer;