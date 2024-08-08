import SideNavBarBtn from "./SideNavBarBtn";

export default function SideNavBarBtnsList() {
  return (
    <div className="text-white flex flex-col gap-[.8rem]">
      <SideNavBarBtn target="" title={"Dashboard"} />
      <SideNavBarBtn target="Expenses" title={"Expenses"} />
      <SideNavBarBtn target="Wallets" title={"Wallets"} />
      <SideNavBarBtn target="Summary" title={"Summary"} />
      <SideNavBarBtn target="Accounts" title={"Accounts"} />
      <SideNavBarBtn target="Settings" title={"Settings"} />
    </div>
  );
}
