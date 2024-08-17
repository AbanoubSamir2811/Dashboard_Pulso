import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getDoctor } from "./DoctorService";

export const emitDoctor = createAsyncThunk(
  "/doctor/getDoctor",
  async (values) => {
    return await getDoctor({ values });
  }
);

export const authSlice = createSlice({
  name: "doctor",
  initialState: {
    doctor: {},
    doctors: [],
  },
  extraReducers: (builder) => {
    builder.addCase(emitDoctor.fulfilled, (state, action) => {
      console.log("DOCTOR", action.payload);
      state.doctor = action.payload;
    });
    builder.addCase(emitDoctor.rejected, (_state, action) => {
      console.log(action.error.message);

      throw new Error(action.error.message);
    });
  },
  reducers: {},
});
export default authSlice.reducer;
