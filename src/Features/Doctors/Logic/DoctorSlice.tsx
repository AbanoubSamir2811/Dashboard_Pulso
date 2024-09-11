import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { DoctorsId, getDoctor } from "./DoctorService";

export const emitDoctor = createAsyncThunk(
  "/doctor/getDoctor",
  async (values) => {
    return await getDoctor({ values });
  }
);

export const emitDoctorsId = createAsyncThunk(
  "/users/get_doctors",
  async () => {
    return DoctorsId();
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
    });builder.addCase(emitDoctorsId.pending, (state, action) => {
      state.loading = true;
    });
    builder.addCase(emitDoctorsId.fulfilled, (state, action) => {
      state.list = action.payload;
      state.loading = false;
    });
    builder.addCase(emitDoctorsId.rejected, (state, action) => {
      state.loading = false;
      throw new Error(action.error.message ?? "");
    });
  },
  reducers: {},
});
export default authSlice.reducer;
