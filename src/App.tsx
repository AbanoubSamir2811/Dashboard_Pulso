import { Route, Routes } from "react-router-dom";
import "./App.css";
import HomeScreen from "./Features/Home/HomeScreen";
import DashboardScreen from "./Features/Dashboard/DashboardScreen";

function App() {
  return (
    <>
      <Routes>
        <Route element={<HomeScreen />}>
          <Route path="/" element={<DashboardScreen />} />
        </Route>
        <Route path="*" element={<p>Not Found </p>} />
      </Routes>
    </>
  );
}

export default App;
