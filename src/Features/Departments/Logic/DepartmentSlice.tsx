import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  addDepartment,
  deleteDepartment,
  getDepartments,
  updateDepartment,
} from "./DepartmentService";

export const emitGetDepartments = createAsyncThunk(
  "/department/get_departments",
  async () => {
    return getDepartments();
  }
);

export const emitAddDepartment = createAsyncThunk(
  "/department/add_department",
  async (values) => {
    return addDepartment({ values });
  }
);

export const emitUpdateDepartment = createAsyncThunk(
  "/department/update_department",
  async (values) => {
    return updateDepartment({ values });
  }
);

export const emitDeleteDepartment = createAsyncThunk(
  "/department/delete_department",
  async (id) => deleteDepartment(id)
);

export const departmentSlice = createSlice({
  name: "department",
  initialState: {
    loading: false,
    list: [],
  },
  extraReducers: (builder) => {
    //! add department
    builder.addCase(emitAddDepartment.pending, (state, action) => {
      state.loading = true;
    });
    builder.addCase(emitAddDepartment.fulfilled, (state, action) => {
      console.log("Success");
      state.loading = false;
    });
    builder.addCase(emitAddDepartment.rejected, (state, action) => {
      state.loading = false;
      throw new Error(action.error.message ?? "");
    });
    //! get department List
    builder.addCase(emitGetDepartments.pending, (state, action) => {
      state.loading = true;
    });
    builder.addCase(emitGetDepartments.fulfilled, (state, action) => {
      state.list = action.payload;
      state.loading = false;
    });
    builder.addCase(emitGetDepartments.rejected, (state, action) => {
      state.loading = false;
      throw new Error(action.error.message ?? "");
    });
  },
  reducers: {},
});

export default departmentSlice.reducer;
