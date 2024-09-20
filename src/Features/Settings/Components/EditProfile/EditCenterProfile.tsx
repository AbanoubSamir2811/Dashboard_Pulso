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
  about_us: z.string().min(3, "About Us must be at least 3 characters long"),
});

type FormFields = z.infer<typeof schema>;
function EditCenterProfile() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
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
        setValue("about_us", user.about_us);
      }
    });
  }, []);

  const onSubmit: SubmitHandler<FormFields> = async (data) => {
    try {
      let response = await dispatch(emitUpdateCurrentUserData(data));
      if (response.error) {
        toast.error(response.error);
      } else {
        toast.success("Profile Updated Successfully");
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
          <TextInput disabled type="email" icon={HiMail} value={email} />
        </div>
        {/* Name */}
        <div className="mb-2 block">
          <div className="mb-2 block">
            <Label value="Name" />
          </div>
          <TextInput
            {...register("name")}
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
        {/* about us */}
        <div className="mb-2 block">
          <div className="mb-2 block">
            <Label value="about us" />
          </div>
          <Textarea {...register("about_us")} />
          {errors.about_us && (
            <p className="text-red-500">{errors.about_us.message}</p>
          )}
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

export default EditCenterProfile;
