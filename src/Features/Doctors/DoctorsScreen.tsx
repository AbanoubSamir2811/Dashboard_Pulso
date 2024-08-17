import { useState } from "react";
import DoctorItem from "./components/DoctorCard";
import doctor1 from "../../assets/doctor_1.png";
import { TextInput } from "flowbite-react";
import AllDoctorsCard from "./components/AllDoctorsCard";

function DoctorsScreen() {
  const [input, setInput] = useState("");
  function changeData(e) {
    setInput(e.target.value);
  }

  return (
    <div className="pb-[5rem]">
      <h1 className="font-bold text-[2rem] mb-[1rem]">Hire doctors</h1>
      <TextInput
        value={input}
        onChange={changeData}
        id="username3"
        type="text"
        addon={<div>Search</div>}
        className="border-none outline-none w-[100%]"
        placeholder="write doctor email ..."
      />
      <div className="flex  gap-[1.5rem] mt-14">
        <AllDoctorsCard title="Our Doctors" />
        <DoctorItem
          title="Mark goffman"
          subTitle="Cosmetic Dentistry"
          img={doctor1}
        />
      </div>
    </div>
  );
}

export default DoctorsScreen;
