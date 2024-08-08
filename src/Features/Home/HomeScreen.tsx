import { Outlet } from "react-router-dom";
import SideNavBar from "./Components/SideNavBar/SideNavBar";

export default function HomeScreen() {
  return (
    <div className="flex bg-black">
      <SideNavBar />
      <div className=" bg-black flex w-[100%] justify-center items-center">
        <div className="bg-white w-[100%] py-[2rem] px-[1rem] h-[95vh] rounded-[2rem] overflow-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
