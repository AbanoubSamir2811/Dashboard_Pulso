import arrow from "../../../assets/down-right.png";
import AppDivider from "../../../Core/globelComponents/AppDivider";

function DoctorCard({
  title,
  subTitle,
  img,
}: {
  title: string;
  subTitle: string;
  img: string;
}) {
  return (
    <>
      <div className="h-[90vh] w-[100%] rounded-[2rem] flex flex-col bg-[#F6F7F7] p-[2rem] gap-[2rem]  border-[.1rem] hover:translate-y-[-.4rem] hover:transition duration-75">
        <div>
          <p className="text-[1.5rem] font-bold">{title}</p>
          <p>{subTitle}</p>
        </div>
        <img
          className="rounded-full w-[10rem] h-[10rem] mx-auto"
          src={img}
          alt=""
        />
        <AppDivider />
        <div>
          Lorem ipsum dolor sit amet consecteturt Quidem adipisci quo ratione
          iste officia! Animi saepe obcaecati provident eos commodi excepturi
          nihil quasi temporibus non?
        </div>
        <div className="flex justify-between items-center">
          <div className="flex gap-2">
            <p className="text-[.8rem] font-semibold cursor-pointer">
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
