import SideNavBarBtn from "./SideNavBarBtn";

export default function SideNavBarBtnsList() {
  return (
    <div className="text-white flex flex-col gap-[.8rem]">
      <SideNavBarBtn target="" title={"Dashboard"} />
      <SideNavBarBtn target="departments" title={"Departments"} />
      <SideNavBarBtn target="reservations" title={"Reservations"} />
      <SideNavBarBtn target="doctors" title={"Doctors"} />
      <SideNavBarBtn target="working_hours" title={"Working hours"} />
      {/* <SideNavBarBtn target="Summary" title={"Summary"} />
      <SideNavBarBtn target="Accounts" title={"Accounts"} /> */}
      <SideNavBarBtn target="create" title={"Add Blog"} />
      <SideNavBarBtn target="blogs" title={"Blogs"} />
      <SideNavBarBtn target="setting" title={"Settings"} />
    </div>
  );
}
