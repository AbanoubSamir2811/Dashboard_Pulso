import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  login,
  register,
  updateCurrentUserData,
  updatePasswordFunction,
} from "./AuthService";

export const emitRegister = createAsyncThunk(
  "/auth/register",
  async (values) => {
    return await register({ values });
  }
);
export const emitLogin = createAsyncThunk("/auth/login", async (values) => {
  return await login({ values });
});
export const emitUpdateCurrentUserData = createAsyncThunk(
  "/auth/updateCurrentUserData",
  async (values) => {
    return await updateCurrentUserData({ values });
  }
);
export const emitUpdatePasswordFunction = createAsyncThunk(
  "/auth/updatePasswordFunction",
  async (values) => {
    return await updatePasswordFunction({ values });
  }
);

export const authSlice = createSlice({
  name: "auth",
  initialState: {
    id: localStorage.getItem("id") || "",
  },
  extraReducers: (builder) => {
    builder.addCase(emitRegister.fulfilled, (state, action) => {
      state.id = action.payload.uid;
      localStorage.setItem("id", action.payload.uid);
      localStorage.setItem(
        "username",
        action.payload.email?.split("@")[0] ?? ""
      );
    });
    builder.addCase(emitRegister.rejected, (_state, action) => {
      throw new Error(action.error.message);
    });

    builder.addCase(emitLogin.fulfilled, (state, action) => {
      state.id = action.payload.uid;
      localStorage.setItem("id", action.payload.uid);
      localStorage.setItem(
        "username",
        action.payload.email?.split("@")[0] ?? ""
      );
      console.log("HHH", localStorage.getItem("id"));
    });
    builder.addCase(emitLogin.rejected, (_state, action) => {
      throw new Error(action.error.message);
    });

    //! update current user data
    builder.addCase(emitUpdateCurrentUserData.pending, (_state, action) => {});
    builder.addCase(
      emitUpdateCurrentUserData.fulfilled,
      (_state, action) => {}
    );
    builder.addCase(emitUpdateCurrentUserData.rejected, (_state, action) => {
      throw new Error(action.error.message);
    });
    //! emitUpdatePasswordFunction
    builder.addCase(emitUpdatePasswordFunction.pending, (_state, action) => {});
    builder.addCase(
      emitUpdatePasswordFunction.fulfilled,
      (_state, action) => {}
    );
    builder.addCase(emitUpdatePasswordFunction.rejected, (_state, action) => {
      throw new Error(action.error.message);
    });
  },

  reducers: {},
});
export default authSlice.reducer;
