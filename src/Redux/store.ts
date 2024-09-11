import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../Features/Auth/Logic/AuthSlice";
import doctorReducer from "../Features/Doctors/Logic/DoctorSlice";
import departmentReducer from "../Features/Departments/Logic/DepartmentSlice";
import workingHoursReducer from "../Features/WorkingHours/Logic/WorkingHoursSlice";
import reservationReducer from "../Features/Reservations/Logic/ReservationsSlice";
import blogReducer from "../Features/Blog/Logic/BlogSlice";
export const store = configureStore({
  reducer: {
    auth: authReducer,
    doctor: doctorReducer,
    department: departmentReducer,
    workingHours: workingHoursReducer,
    reservation: reservationReducer,
    blog: blogReducer,
  },
});
