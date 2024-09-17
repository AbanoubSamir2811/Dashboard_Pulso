import { zodResolver } from "@hookform/resolvers/zod";
import { Label, TextInput, Button, Textarea } from "flowbite-react";
import { SubmitHandler, useForm } from "react-hook-form";
import { HiMail } from "react-icons/hi";
import { useDispatch } from "react-redux";
import { z } from "zod";
import { emitUpdateCurrentUserData } from "../../../Auth/Logic/AuthSlice";
import { useEffect, useState } from "react";
import AuthHelper from "../../../Auth/Logic/AuthHelper";
import { toast } from "react-toastify";
import SelecteImg from "../SelecteImg";
import { useNavigate } from "react-router-dom";
import { updateCurrentUserData } from "../../../Auth/Logic/AuthService";
const schema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters long"),
  imageUrl: z
    .union([
      z.instanceof(File).refine((file) => file.size <= 5 * 1024 * 1024, {
        message: "Image size must be 5MB or less",
      }),
      z.null(),
    ])
    .optional(),
  info: z.string().min(3, "Info must be at least 3 characters long"),
  phone: z.string().min(8, "Phone must be at least 8 characters long"),
  reservationRange: z
    .string()
    .min(3, "Reservation Range must be at least 3 characters long"),
  reservationLimit: z.number().min(1, "Reservation Limit must be at least 1"),
  examination_time_range: z
    .number()
    .min(1, "Examination Time Range must be at least 1"),
});

type FormFields = z.infer<typeof schema>;
function EditProfile() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    AuthHelper.getCurrentAuth().then((user) => {
      if (user) {
        setSelectedImage(user.imageUrl);
        setEmail(user.email);
        setValue("name", user.name);
        setValue("phone", user.phone);
        setValue("info", user.info);
        setValue("reservationRange", user.reservationRange);
        setValue("reservationLimit", user.reservationLimit);
        setValue("examination_time_range", user.examination_time_range);
      }
    });
  }, []);

  const onSubmit: SubmitHandler<FormFields> = async (data) => {
    try {
      console.log(data)
      const response = updateCurrentUserData(data);
      if (response.error) {
        toast.error(response.error);
      } else {
        toast.success("Profile Updated Successfully");
        navigate("/");
      }
    } catch (e) {
      toast.error(e);
      setError("root", {
        message: `${e}`,
      });
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setValue("imageUrl", file);
      const imageUrl = URL.createObjectURL(file);
      setSelectedImage(imageUrl);
    }
  };
  return (
    <div>
      <h1 className="text-2xl mb-2">Edit Profile</h1>
      <form
        onSubmit={handleSubmit(onSubmit, (e) => console.log(e))}
        className="border p-3 rounded-md"
      >
        <div className="w-full flex justify-center">
          <SelecteImg
            errors={errors}
            selectedImage={selectedImage}
            handleFileChange={handleFileChange}
          />
        </div>

        {/* Email */}
        <div className="w-full mb-5">
          <div className="mb-2 block">
            <Label htmlFor="email4" value="E-Mail" />
          </div>
          <TextInput
            disabled
            id="email"
            type="email"
            icon={HiMail}
            value={email}
          />
        </div>
        {/* Name */}
        <div className="mb-2 block">
          <div className="mb-2 block">
            <Label value="Name" />
          </div>
          <TextInput
            {...register("name")}
            id="name"
            type="text"
            className=""
            placeholder="Enter Your Full Name"
          />
          {errors.name && <p className="text-red-500">{errors.name.message}</p>}
        </div>
        {/* phone */}
        <div className="mb-2 block">
          <div className="mb-2 block">
            <Label value="Phone" />
          </div>
          <TextInput
            {...register("phone")}
            id="name"
            type="text"
            placeholder="000-000-0000"
          />
          {errors.phone && (
            <p className="text-red-500">{errors.phone.message}</p>
          )}
        </div>
        {/* info */}
        <div className="mb-2 block">
          <div className="mb-2 block">
            <Label value="Info" />
          </div>
          <Textarea {...register("info")} />
          {errors.info && <p className="text-red-500">{errors.info.message}</p>}
        </div>

        {/* reservationRange */}
        <div className="mb-2 block">
          <div className="mb-2 block">
            <Label value="Reservation Range" />
          </div>
          <TextInput
            {...register("reservationRange")}
            placeholder="10:00 AM - 10:00 PM"
          />
          {errors.reservationRange && (
            <p className="text-red-500">{errors.reservationRange.message}</p>
          )}
        </div>

        <div className="grid gap-6 mb-6 md:grid-cols-2">
          {/* examination_time_range */}
          <div className="mb-2 block">
            <div className="mb-2 block">
              <Label value="Examination Time Range" />
            </div>
            <TextInput
              {...register("examination_time_range", {
                valueAsNumber: true,
              })}
              placeholder="30"
              type="number"
            />
            {errors.examination_time_range && (
              <p className="text-red-500">
                {errors.examination_time_range.message}
              </p>
            )}
          </div>
          {/* Reservation Limit */}
          <div className="mb-2 block">
            <div className="mb-2 block">
              <Label value="Reservation Limit" />
            </div>
            <TextInput
              {...register("reservationLimit", {
                valueAsNumber: true,
              })}
              placeholder="10"
              type="number"
            />

            {errors.reservationLimit && (
              <p className="text-red-500">{errors.reservationLimit.message}</p>
            )}
          </div>
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-[100%] h-10 ms-auto mt-3"
          gradientDuoTone="cyanToBlue"
        >
          Save
        </Button>
      </form>
    </div>
  );
}

export default EditProfile;
