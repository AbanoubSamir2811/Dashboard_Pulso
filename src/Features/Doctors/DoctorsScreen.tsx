import { useState } from "react";
import DoctorItem from "./components/DoctorCard";
import doctor1 from "../../assets/doctor_1.png";
import { Button, TextInput } from "flowbite-react";
import AllDoctorsCard from "./components/AllDoctorsCard";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { emitDoctor } from "./Logic/DoctorSlice";
import { useNavigate } from "react-router-dom";

const schema = z.object({
  email: z.string().email(),
});

type FormFields = z.infer<typeof schema>;

function DoctorsScreen() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const searchedDoctor = useSelector((state) => state.doctor.doctor);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({
    resolver: zodResolver(schema),
  });

  const onSubmit: SubmitHandler<FormFields> = async (values) => {
    try {
      await dispatch(emitDoctor(values));
    } catch (e) {
      setError("root", {
        message: `${e}`,
      });
    }
  };

  return (
    <div className="pb-[5rem]">
      <h1 className="font-bold text-[2rem] mb-[1rem]">Hire doctors</h1>
      <form onSubmit={handleSubmit(onSubmit, (e) => console.log(e))}>
        <TextInput
          {...register("email")}
          type="text"
          addon={<button type="submit">search</button>}
          className="border-none outline-none w-[100%]"
          placeholder="write doctor email ..."
        />
        {errors.email && (
          <h1 className="text-[1rem] text-red-700">{errors.email.message} </h1>
        )}
        {errors.root && (
          <h1 className="text-[1rem] text-red-700">{errors.root.message} </h1>
        )}
      </form>
      <div className="flex gap-[1.5rem] mt-14">
        {searchedDoctor.name && (
          <DoctorItem
            onClick={() => {
              navigate(`/doctor_profile/${10}`, { state: { id: "1" } });
            }}
            name={searchedDoctor?.name}
            img={searchedDoctor?.imageUrl}
            id={searchedDoctor?.id}
            centerid={searchedDoctor?.centerId}
            email={searchedDoctor?.email}
          />
        )}
        <AllDoctorsCard title="Our Doctors" />
      </div>
    </div>
  );
}

export default DoctorsScreen;
