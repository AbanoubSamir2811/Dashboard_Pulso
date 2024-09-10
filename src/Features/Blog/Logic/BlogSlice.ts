import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  deleteBlog,
  getBlogs,
  getSearchedBlogs,
  updateBlog,
  register,
} from "../Logic/BlogService";

export const emitCreateBlog = createAsyncThunk(
  "blog/create",
  async (values) => {
    return await register({ values });
  }
);

export const emitSearchBlog = createAsyncThunk("blog/search", async (title) => {
  return await getSearchedBlogs(title);
});

export const emitUpdateBlog = createAsyncThunk(
  "blog/update",
  async (values) => {
    return await updateBlog({ values });
  }
);
export const emitDeleteBlog = createAsyncThunk("blog/delete", async (id) => {
  return await deleteBlog(id);
});

export const emitGetBlogs = createAsyncThunk("blog/blogs", async () => {
  return await getBlogs();
});

export const blogSlice = createSlice({
  name: "blog",
  initialState: {
    blogsList: [],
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
    builder.addCase(emitCreateBlog.fulfilled, (state, action) => {});
    builder.addCase(emitCreateBlog.rejected, (state, action) => {
      console.log(action.error.message)
      throw new Error(action.error.message);
    });
    //! =====================
    builder.addCase(emitUpdateBlog.fulfilled, (state, action) => {});
    builder.addCase(emitUpdateBlog.rejected, (state, action) => {
      throw new Error(action.error.message);
    });
    //! =====================
    builder.addCase(emitSearchBlog.fulfilled, (state, action) => {
      const snapshot = action.payload;
      const dataList = snapshot.docs.map((doc) => {
        return { ...doc.data(), id: doc.id };
      });
      state.blogsList = dataList;
      state.loading = false;
    });
    builder.addCase(emitSearchBlog.rejected, (state, action) => {
      throw new Error(action.error.message);
    });
    //! =====================
    builder.addCase(emitGetBlogs.pending, (state, action) => {
      state.loading = true;
    });

    builder.addCase(emitGetBlogs.fulfilled, (state, action) => {
      const snapshot = action.payload;
      const dataList = snapshot.docs.map((doc) => {
        return { ...doc.data(), id: doc.id };
      });
      state.blogsList = dataList;
      state.loading = false;
    });
    builder.addCase(emitGetBlogs.rejected, (state, action) => {
      state.loading = false;
      throw new Error(action.error.message);
    });
  },
  reducers: {},
});

export default blogSlice.reducer;
