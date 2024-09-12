import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getSelectedDepartments } from "./departmentservice";

export const emitGetSelectedDepartments = createAsyncThunk("SelectedDepartment/SelectedDepartments", async () => {
    return await getSelectedDepartments();
  });

export const selectedDepartmentSlice = createSlice({
    name: "selectedDepartment",
    initialState: {
      selectedDepartmentsList: [],
      loading: false,
    },
    extraReducers: (builder) => {
        builder.addCase(emitGetSelectedDepartments.fulfilled, (state, action) => {
            const snapshot = action.payload;
            const dataList = snapshot.docs.map((doc) => {
              return { ...doc.data(), id: doc.id };
            });
            state.selectedDepartmentsList = dataList;
            state.loading = false;
          });
          builder.addCase(emitGetSelectedDepartments.rejected, (state, action) => {
            state.loading = false;
            throw new Error(action.error.message);
          });

    },
    reducers: {},
    });
    
    export default selectedDepartmentSlice.reducer;