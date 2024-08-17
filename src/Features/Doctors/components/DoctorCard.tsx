import arrow from "../../../assets/down-right.png";
import AppDivider from "../../../Core/globelComponents/AppDivider";

function DoctorCard({
  name,
  info,
  img,
  onClick,
}: {
  name: string;
  info: string;
  img: string;
  onClick: VoidFunction;
}) {
  return (
    <>
      <div className="shadow-lg h-fit w-[60%] rounded-[2rem] flex flex-col p-[2rem] gap-[2rem]  border-[.1rem] hover:translate-y-[-.4rem] hover:transition duration-75">
        <div>
          <p className="text-[1.5rem] font-bold">{name?.toUpperCase()}</p>
          {/* <p>{subTitle}</p> */}
        </div>
        <img
          className="rounded-[2rem] w-[100%] h-[40vh] object-cover mx-auto"
          src={img}
          alt=""
        />
        <AppDivider />
        <div>{info}</div>
        <div className="flex justify-between items-center">
          <div className="flex gap-2">
            <p
              onClick={onClick}
              className=" text-[.8rem] font-semibold cursor-pointer"
            >
              Open profile
            </p>
            <img className="h-[1.2rem] w-[1.2rem]" src={arrow} alt="" />
          </div>
        </div>
      </div>
    </>
  );
}

export default DoctorCard;
