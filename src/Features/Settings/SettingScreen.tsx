import ChangePassword from "./Components/ChangePassword/ChangePassword";
import EditProfile from "./Components/EditProfile/EditProfile";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import AppButton from "../../core/globelComponents/AppButton";
import { AppAlertModal } from "../../core/globelComponents/AppAlertModal";

export default function SettingScreen() {
  const [openModal, setOpenModal] = useState(false);
  const navigate = useNavigate();

  function logout() {
    localStorage.clear();
    navigate("/login");
  }

  return (
    <div className="container  p-8 rounded-md bg-white gap-7 mx-auto w-[80%] grid lg:grid-cols-2 md:grid-cols-1">
      <div>
        <EditProfile />
      </div>
      <div>
      <ChangePassword />
        <div className="lg:mt-10 mt-5 ">
          <img className="rounded-md w-full " src="../public/pic2.jpg" alt="" />
        </div>
        <div className="mt-[1.5rem]">
            <AppButton
              bgColor="bg-red-500"
              hoverBgColor="bg-red-900"
              hoverTxtColor="text-white"
              onClick={() => {
                setOpenModal(!openModal);
              }}
              textSize="[.8rem]"
              PXSize="[2rem]"
              PYSize="2"
              text="Logout"
              roundedSize="md"
              width="[100%]"
            />
          </div>
      </div>      
      <AppAlertModal
        message="Are you sure you want to logout"
        isLoading={false}
        onClickOk={() => {
          logout();
        }}
        openModal={openModal}
        setOpenModal={() => {
          setOpenModal(!openModal);
        }}
      />
    </div>
  );
}
