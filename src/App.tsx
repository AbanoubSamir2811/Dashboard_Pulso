import { Route, Routes } from "react-router-dom";
import "./App.css";
import HomeScreen from "./Features/Home/HomeScreen";
import DashboardScreen from "./Features/Dashboard/DashboardScreen";
import DepartmentScreen from "./Features/Departments/DepartmentScreen";
import DoctorsScreen from "./Features/Doctors/DoctorsScreen";
import SettingScreen from "./Features/Settings/SettingScreen";
import { Login } from "./Features/Auth/Login";
import { SignUp } from "./Features/Auth/SignUp";
import IsAuthinticated from "./Features/Auth/IsAuthinticated";
import IsNotAuthunticated from "./Features/Auth/IsNotAuthunticated";
import DoctorProfile from "./Features/Doctors/Profile/DoctorProfile";
import WorkingHoursScreen from "./Features/WorkingHours/Ui/WorkingHoursScreen";
import ReservationsScreen from "./Features/Reservations/Ui/ReservationsScreen";
import CreateBlogPage from "./Features/Blog/CreateBlogPage";
import UpdateBlogPage from "./Features/Blog/UpdateBlogPage";
import Blogs from "./Features/Blog/Blogs";
import Departiments from "./Features/Dashboard/Components/Departiments";
import { useEffect, useState } from "react";
import AuthHelper from "./Features/Auth/Logic/AuthHelper";
import IsCenter from "./Features/Auth/IsCenter";
import IsDoctor from "./Features/Auth/IsDoctor";
import ChatListScreen from "./Features/Chat/Ui/ChatListScreen";
import ChatScreen from "./Features/Chat/Ui/ChatScreen";
import JitsiMeetComponent from "./Features/QR Quede/QrQuede";

function App() {
  return (
    <>
      <Routes>
        <Route element={<IsNotAuthunticated />}>
          <Route path="/register" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
        </Route>
        <Route element={<IsAuthinticated />}>
          <Route element={<HomeScreen />}>
            <Route path="/" element={<DashboardScreen />} />
            <Route path="/setting" element={<SettingScreen />} />
            <Route path="/reservations" element={<ReservationsScreen />} />

            <Route element={<IsCenter />}>
              <Route path="/blogs" element={<Blogs />} />
              <Route path="/update" element={<UpdateBlogPage />} />
              <Route path="/create" element={<CreateBlogPage />} />
              <Route path="/departments" element={<Departiments />} />
              <Route path="/doctors" element={<DoctorsScreen />} />
            </Route>

            <Route element={<IsDoctor />}>
              <Route path="/doctor_profile/:id" element={<DoctorProfile />} />
              <Route path="/chats" element={<ChatListScreen />} />
              <Route path="/chat/:patientId" element={<ChatScreen />} />
              <Route path="/qrcode" element={<JitsiMeetComponent />} />
            </Route>
            {/* <Route path="/working_hours" element={<WorkingHoursScreen />} /> */}
            {/* <Route path="/department" element={<Departiments />} /> */}
          </Route>
        </Route>
        <Route path="*" element={<p>Not Found </p>} />
      </Routes>
    </>
  );
}

export default App;
