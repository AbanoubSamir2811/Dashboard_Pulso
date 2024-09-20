import ChangePassword from "./Components/ChangePassword/ChangePassword";
import EditCenterProfile from "./Components/EditProfile/EditCenterProfile";
import EditProfile from "./Components/EditProfile/EditProfile";
import { ToastContainer } from "react-toastify";

export default function SettingScreen() {
  return (
    <>
      <ToastContainer progressStyle={{ background: "blue" }} />

      <div className="container rounded-md bg-white gap-7 mx-auto w-full grid lg:grid-cols-2 md:grid-cols-1">
        <div>
          {localStorage.getItem("role") == "center" ? (
            <EditCenterProfile />
          ) : (
            <EditProfile />
          )}
        </div>
        <div>
          <ChangePassword />
          <div className="lg:mt-10 mt-5 ">
            <img
              className="rounded-md w-full "
              src="../public/pic2.jpg"
              alt=""
            />
          </div>
        </div>
      </div>
    </>
  );
}
