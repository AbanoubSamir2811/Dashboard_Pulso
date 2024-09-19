import { Button } from "flowbite-react";
import arrow from "../../../assets/down-right.png";
import AppDivider from "../../../Core/globelComponents/AppDivider";
import { cancelEmployment, employment } from "../Logic/DoctorService";
import { useEffect, useState } from "react";

function DoctorCard({
  name,
  email,
  img,
  id,
  centerid,
  onClick,
}: {
  name: string;
  email: string;
  img: string;
  id: string;
  centerid: string;
  onClick: VoidFunction;
}) {
  let CenterId: string | null;
  async function employmentDoctor(doctorId) {
    CenterId = localStorage.getItem("id");
    if (localStorage.getItem("id") == centerid) {
      await cancelEmployment(CenterId, doctorId);
      setEmploy("Employment");
    } else {
      await employment(CenterId, doctorId);
      setEmploy("Cancel employment");
    }
  }

  const [employ, setEmploy] = useState("Employment");
  useEffect(() => {
    CenterId = localStorage.getItem("id");
    if (centerid == CenterId) {
      setEmploy("Cancel employment");
    } else {
      setEmploy("Employment");
    }
  }, []);

  return (
    <>
      <div className="shadow-lg h-fit w-[60%] rounded-[2rem] flex flex-col p-[2rem] gap-[2rem]  border-[.1rem] hover:translate-y-[-.4rem] hover:transition duration-75">
        <div>
          <p className="text-[1.5rem] font-bold">{name?.toUpperCase()}</p>
          <p>{email}</p>
        </div>
        <img
          className="rounded-[2rem] w-[100%] h-[52vh] object-cover mx-auto"
          src={img}
          alt=""
        />
        <AppDivider />
        {/* <div>{info}</div> */}
        <div className="flex justify-between items-center">
          <div className="flex gap-2 ">
            <p
              onClick={onClick}
              className=" text-[.8rem] font-semibold cursor-pointer"
            >
              Open profile
            </p>
            <img className="h-[1.2rem] w-[1.2rem]" src={arrow} alt="" />
          </div>
          <Button onClick={() => employmentDoctor(id)}>{employ}</Button>
        </div>
      </div>
    </>
  );
}

export default DoctorCard;
