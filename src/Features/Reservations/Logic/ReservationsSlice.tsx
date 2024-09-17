import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getReservation, updateReservationStatue } from "./ReservationsService";

export const emitgetReservation = createAsyncThunk(
  "/reservation/get_reservation",
  async ({ values }) => {
    return await getReservation({ values });
  }
);

export const emitUpdateReservationStatue = createAsyncThunk(
  "/reservation/update_reservation_statue",
  async ({ values }) => {
    return await updateReservationStatue({ values });
  }
);

export const reservationSlice = createSlice({
  name: "reservation",
  initialState: {
    isLoading: false,
  },
  extraReducers: (builder) => {
    // update reservation statue
    builder.addCase(emitUpdateReservationStatue.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(emitUpdateReservationStatue.fulfilled, (state, action) => {
      state.isLoading = false;
    });
    builder.addCase(emitUpdateReservationStatue.rejected, (state, action) => {
      throw new Error(action.error.message);
    });
  },
  reducers: {},
});

export default reservationSlice.reducer;
