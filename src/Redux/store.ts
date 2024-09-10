import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../Features/Auth/Logic/AuthSlice";
import doctorReducer from "../Features/Doctors/Logic/DoctorSlice";
import departmentReducer from "../Features/Departments/Logic/DepartmentSlice";
import workingHoursReducer from "../Features/WorkingHours/Logic/WorkingHoursSlice";
import authReducer from "../features/Auth/Logic/AuthSlice";
import doctorReducer from "../features/Doctors/Logic/DoctorSlice";
import departmentReducer from "../features/Departments/Logic/DepartmentSlice";
import blogReducer from "../features/Blog/Logic/BlogSlice";
export const store = configureStore({
  reducer: {
    auth: authReducer,
    doctor: doctorReducer,
    department: departmentReducer,
    workingHours: workingHoursReducer,
    blog: blogReducer,
  },
});


