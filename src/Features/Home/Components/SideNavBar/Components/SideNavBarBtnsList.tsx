import { useNavigate } from "react-router-dom";
import AppButton from "../../../../../core/globelComponents/AppButton";
import { AppAlertModal } from "../../../../Blog/Components/AppAlertModal";
import SideNavBarBtn from "./SideNavBarBtn";
import { useState } from "react";
import AppDivider from "../../../../../Core/globelComponents/AppDivider";

export default function SideNavBarBtnsList() {
  const [openModal, setOpenModal] = useState(false);
  const navigate = useNavigate();

  function logout() {
    localStorage.clear();
    navigate("/login");
  }

  return (
    <div className="text-white flex flex-col gap-[.8rem]">
      <SideNavBarBtn target="" title={"Dashboard"} />
      {localStorage.getItem("role") == "center" && <SideNavBarBtn target="departments" title={"Departments"} />}
      {localStorage.getItem("role") == "center" && <SideNavBarBtn target="doctors" title={"Doctors"} />}
      <SideNavBarBtn target="reservations" title={"Reservations"} />
      {/* <SideNavBarBtn target="working_hours" title={"Working hours"} /> */}
      {/* <SideNavBarBtn target="Summary" title={"Summary"} />
      <SideNavBarBtn target="Accounts" title={"Accounts"} /> */}
      {/* {localStorage.getItem("role") == "center" && <SideNavBarBtn target="create" title={"Add Blog"} />} */}
      {localStorage.getItem("role") == "center" && <SideNavBarBtn target="blogs" title={"Blogs"} />}
      {/* <SideNavBarBtn target="blogs" title={"Blogs"} /> */}
      <SideNavBarBtn target="setting" title={"Settings"} />
      <div className="h-[.1rem]" />
      <AppDivider />
      <div className="h-[.1rem]" />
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
