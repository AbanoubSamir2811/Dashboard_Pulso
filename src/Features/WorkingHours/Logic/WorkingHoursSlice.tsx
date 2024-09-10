import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  addWorkingHours,
  deleteWorkingHours,
  getDaysOfWeek,
  getWorkingHours,
  updateWorkingHours,
} from "./WorkingHoursService";

export const emitGetDays = createAsyncThunk(
  "/workingHours/get_days",
  async () => {
    return await getDaysOfWeek();
  }
);

export const emitGetWorkingHours = createAsyncThunk(
  "/workingHours/get_workingHours",
  async (dayId) => {
    return getWorkingHours(dayId);
  }
);

export const emitAddWorkingHours = createAsyncThunk(
  "/workingHours/add_workingHours",
  async (values) => {
    return addWorkingHours({ values });
  }
);

export const emitUpdateWorkingHours = createAsyncThunk(
  "/workingHours/update_department",
  async (values) => {
    return updateWorkingHours({ values });
  }
);

export const emitDeleteWorkingHours = createAsyncThunk(
  "/workingHours/delete_workingHours",
  async (id) => deleteWorkingHours(id)
);

export const workingHoursSlice = createSlice({
  name: "workingHours",
  initialState: {
    days: [],
    workingHours: [],
  },
  extraReducers: (builder) => {
    //! get working hours
    builder.addCase(emitGetWorkingHours.pending, (state, action) => {});
    builder.addCase(emitGetWorkingHours.fulfilled, (state, action) => {});
    builder.addCase(emitGetWorkingHours.rejected, (state, action) => {});
    //! add working hours
    builder.addCase(emitAddWorkingHours.pending, (state, action) => {});
    builder.addCase(emitAddWorkingHours.fulfilled, (state, action) => {});
    builder.addCase(emitAddWorkingHours.rejected, (state, action) => {});
    //! update working hours
    builder.addCase(emitUpdateWorkingHours.pending, (state, action) => {});
    builder.addCase(emitUpdateWorkingHours.fulfilled, (state, action) => {});
    builder.addCase(emitUpdateWorkingHours.rejected, (state, action) => {});
    //! delete working hours
    builder.addCase(emitDeleteWorkingHours.pending, (state, action) => {});
    builder.addCase(emitDeleteWorkingHours.fulfilled, (state, action) => {});
    builder.addCase(emitDeleteWorkingHours.rejected, (state, action) => {});
    //!
    builder.addCase(emitGetDays.pending, (state, action) => {});
    builder.addCase(emitGetDays.fulfilled, (state, action) => {
      var theList = action.payload.docs.map((item) => {
        return { id: item.id, ...item.data() };
      });
      state.days = theList;
    });
    builder.addCase(emitGetDays.rejected, (state, action) => {});
  },
  reducers: {},
});

export default workingHoursSlice.reducer;
