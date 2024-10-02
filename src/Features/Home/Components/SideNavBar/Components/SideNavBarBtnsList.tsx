import { useNavigate } from "react-router-dom";
import AppButton from "../../../../../core/globelComponents/AppButton";
import { AppAlertModal } from "../../../../Blog/Components/AppAlertModal";
import SideNavBarBtn from "./SideNavBarBtn";
import { useEffect, useState } from "react";
import AppDivider from "../../../../../Core/globelComponents/AppDivider";
import { FaSignOutAlt } from "react-icons/fa";
import { AiFillHome } from "react-icons/ai";
import { FaStethoscope } from "react-icons/fa";
import { AiFillSetting } from "react-icons/ai";
import { AiFillCalendar } from "react-icons/ai";
import { AiOutlineFileText } from "react-icons/ai";
import { AiOutlineFolder } from "react-icons/ai";
import ChatListScreen from "../../../../Chat/Ui/ChatListScreen";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../../../../../Firebase/configs";

export default function SideNavBarBtnsList() {
  const [openModal, setOpenModal] = useState(false);
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  function logout() {
    localStorage.clear();
    navigate("/login");
  }

  useEffect(()=>{
    let id = localStorage.getItem("id") ?? "";
    var docRef = doc(db, "users", id);
    onSnapshot(docRef, (doc) => {
      setRole(doc.data().role);
    });
    console.log(role)
  },[role])


  return (
    <div className="text-white flex flex-col gap-[.8rem]">
      <SideNavBarBtn
        target=""
        title={
          <div className="flex items-center gap-2">
            <AiFillHome />
            Dashboard
          </div>
        }
      />

      {role == "center" && (
        <SideNavBarBtn
          target="departments"
          title={
            <div className="flex items-center gap-2">
              <AiOutlineFolder />
              Departments
            </div>
          }
        />
      )}

      {role == "center" && (
        <SideNavBarBtn
          target="doctors"
          title={
            <div className="flex items-center gap-2">
              <FaStethoscope />
              Doctors
            </div>
          }
        />
      )}

      <SideNavBarBtn
        target="reservations"
        title={
          <div className="flex items-center gap-2">
            <AiFillCalendar />
            Reservations
          </div>
        }
      />
      {/* <SideNavBarBtn target="working_hours" title={"Working hours"} /> */}
      {/* <SideNavBarBtn target="Summary" title={"Summary"} />
      <SideNavBarBtn target="Accounts" title={"Accounts"} /> */}
      {/* {localStorage.getItem("role") == "center" && <SideNavBarBtn target="create" title={"Add Blog"} />} */}

      {role == "center" && (
        <SideNavBarBtn
          target="blogs"
          title={
            <div className="flex items-center gap-2">
              <AiOutlineFileText />
              Blogs
            </div>
          }
        />
      )}
      {role == "doctor" && (
        <SideNavBarBtn
          target="chats"
          title={
            <div className="flex items-center gap-2">
              <AiOutlineFileText />
              Chats
            </div>
          }
        />
      )}

      <SideNavBarBtn
        target="setting"
        title={
          <div className="flex items-center gap-2">
            <AiFillSetting />
            Settings
          </div>
        }
      />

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
        PYSize="3"
        text={
          <div className="flex items-center gap-3">
            <FaSignOutAlt />
            Logout
          </div>
        }
        roundedSize="[30px]"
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
