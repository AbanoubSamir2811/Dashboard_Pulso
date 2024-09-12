import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { deleteDepartment, getDepartments, getSelectedDepartments, storeDepartments, updateDepartment } from "./departmentservice";


export const emitCreateDepartment = createAsyncThunk(
  "blog/create",
  async (values) => {
    return await storeDepartments({ values });
  }
);

export const emitSearchBlog = createAsyncThunk("blog/search", async (title) => {
  return await getSearchedBlogs(title);
});

export const emitUpdateBlog = createAsyncThunk(
  "blog/update",
  async (values) => {
    return await updateDepartment({ values });
  }
);
export const emitDeleteBlog = createAsyncThunk("blog/delete", async (id) => {
  return await deleteDepartment(id);
});

export const emitGetBlogs = createAsyncThunk("department/departments", async () => {
  return await getDepartments();
});


export const departmentSlice = createSlice({
  name: "department",
  initialState: {
    departmentsList: [],
    loading: false,
  },
  extraReducers: (builder) => {
    //! =====================
    builder.addCase(emitDeleteBlog.pending, (state, action) => {
      state.loading = true;
    });
    builder.addCase(emitDeleteBlog.fulfilled, (state, action) => {
      state.loading = false;
    });
    builder.addCase(emitDeleteBlog.rejected, (state, action) => {
      state.loading = false;
      throw new Error(action.error.message);
    });
    //! =====================
    builder.addCase(emitCreateDepartment.fulfilled, (state, action) => {});
    builder.addCase(emitCreateDepartment.rejected, (state, action) => {
      console.log(action.error.message)
      throw new Error(action.error.message);
    });
    //! =====================
    builder.addCase(emitUpdateBlog.fulfilled, (state, action) => {});
    builder.addCase(emitUpdateBlog.rejected, (state, action) => {
      throw new Error(action.error.message);
    });
    // //! =====================
    // builder.addCase(emitSearchBlog.fulfilled, (state, action) => {
    //   const snapshot = action.payload;
    //   const dataList = snapshot.docs.map((doc) => {
    //     return { ...doc.data(), id: doc.id };
    //   });
    //   state.departmentsList = dataList;
    //   state.loading = false;
    // });
    // builder.addCase(emitSearchBlog.rejected, (state, action) => {
    //   throw new Error(action.error.message);
    // });
    //! =====================
    builder.addCase(emitGetBlogs.pending, (state, action) => {
      state.loading = true;
    });

    builder.addCase(emitGetBlogs.fulfilled, (state, action) => {
      const snapshot = action.payload;
      const dataList = snapshot.docs.map((doc) => {
        return { ...doc.data(), id: doc.id };
      });
      state.departmentsList = dataList;
      state.loading = false;
    });
    builder.addCase(emitGetBlogs.rejected, (state, action) => {
      state.loading = false;
      throw new Error(action.error.message);
    });

// //! =====================
//   builder.addCase(emitGetSelectedDepartments.pending, (state, action) => {
//     state.loading = true;
//   });

//   builder.addCase(emitGetSelectedDepartments.fulfilled, (state, action) => {
//     const snapshot = action.payload;
//     const dataList = snapshot.docs.map((doc) => {
//       return { ...doc.data(), id: doc.id };
//     });
//     state.departmentsList = dataList;
//     state.loading = false;
//   });
//   builder.addCase(emitGetSelectedDepartments.rejected, (state, action) => {
//     state.loading = false;
//     throw new Error(action.error.message);
//   });
  },
  reducers: {},
  });
export default departmentSlice.reducer;
