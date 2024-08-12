import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/Auth/Logic/AuthSlice";
export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});
