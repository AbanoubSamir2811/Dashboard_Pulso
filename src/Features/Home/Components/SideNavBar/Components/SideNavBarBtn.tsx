import { NavLink } from "react-router-dom";

export default function SideNavBarBtn({
  title,
  target,
}: {
  title: string;
  target: string;
}) {
  return (
    <NavLink to={`/${target}`}>
      {({ isActive }) => (
        <div
          className={`rounded-[30px] p-3 font-bold transition duration-200 ${
            isActive
              ? "bg-[#CBF2FE] text-black "
              : "bg-black text-white hover:text-black hover:bg-[#CBF2FE]"
          }`}
        >
          <p>{title}</p>
        </div>
      )}
    </NavLink>
  );
}
