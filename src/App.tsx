import { Route, Routes } from "react-router-dom";
import "./App.css";
import HomeScreen from "./Features/Home/HomeScreen";
import DashboardScreen from "./Features/Dashboard/DashboardScreen";
import DepartmentScreen from "./Features/Departments/DepartmentScreen";
import DoctorsScreen from "./Features/Doctors/DoctorsScreen";
import SettingScreen from "./Features/Settings/SettingScreen";

function App() {
  return (
    <>
      <Routes>
        <Route element={<HomeScreen />}>
          <Route path="/" element={<DashboardScreen />} />
          <Route path="/departments" element={<DepartmentScreen />} />
          <Route path="/doctors" element={<DoctorsScreen />} />
          <Route path="/setting" element={<SettingScreen />} />
        </Route>
        <Route path="*" element={<p>Not Found </p>} />
      </Routes>
    </>
  );
}

export default App;
