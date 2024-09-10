import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/Auth/Logic/AuthSlice";
import doctorReducer from "../features/Doctors/Logic/DoctorSlice";
import departmentReducer from "../features/Departments/Logic/DepartmentSlice";
import blogReducer from "../features/Blog/Logic/BlogSlice";
export const store = configureStore({
  reducer: {
    auth: authReducer,
    doctor: doctorReducer,
    department: departmentReducer,
    blog: blogReducer,
  },
});


