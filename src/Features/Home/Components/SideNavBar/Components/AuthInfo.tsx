import cover from "../../../../../assets/react.svg";

export default function AuthInfo() {
  return (
    <>
      <div className="flex flex-col gap-[.4rem] text-white">
        <img className="w-[3rem] h-[3rem]" src={cover} alt="" />
        <p className="text-[2rem] font-bold">Center</p>
        <p>samantha@email.com</p>
      </div>
    </>
  );
}
