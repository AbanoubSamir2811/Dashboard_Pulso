import AuthInfo from "./Components/AuthInfo";
import SideNavBarBtnsList from "./Components/SideNavBarBtnsList";

export default function SideNavBar() {
  return (
    <>
      <div className="h-[100vh] w-[25%] flex flex-col gap-[2rem] bg-black p-[2rem] item-center overflow-scroll custom-scrollbar">
        <AuthInfo />
        <SideNavBarBtnsList />
      </div>
    </>
  );
}
