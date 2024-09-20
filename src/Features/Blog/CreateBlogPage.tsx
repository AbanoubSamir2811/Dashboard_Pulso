import { Button, Textarea } from "flowbite-react";
import { SubmitHandler, useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { emitCreateBlog } from "./Logic/BlogSlice";
import SelecteImg from "./SelecteImg";
import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FaArrowLeft } from "react-icons/fa"; 

const schema = z
  .object({
    title: z.string().min(1, "Username is required"),
    image: z
      .instanceof(File, { message: "please select an image" })
      .refine((file) => file.size <= 5 * 1024 * 1024, {
        message: "Image size must be 5MB or less",
      })
      .nullable(),
      content: z.string().min(1, "Info is required"),
      centerId:z.string()
  })
type FormFields = z.infer<typeof schema>;

export default function CreateBlogPage() {
  const id = localStorage.getItem('id');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    setValue,
    formState: { errors, isSubmitting },
  }  = useForm<FormFields>({
    resolver: zodResolver(schema),
  });

  const onSubmit: SubmitHandler<FormFields> = async (data) => {
    console.log(data);
    try {
      await dispatch(emitCreateBlog(data));
      navigate("/blogs");
    } catch (e) {
      setError("root", {
        message: `${e}`,
      });
    }
  };
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setValue("image", file); // Set the image file in the form data
      const imageUrl = URL.createObjectURL(file);
      setSelectedImage(imageUrl);
      // Set the image URL in the form data
    }
  };

  const goBack = () => navigate(-1);

  return (
    <div className="relative w-[60%] mx-auto my-[30px] mt-[2rem]">
        <button 
        onClick={goBack}
        className="absolute top-[-50px] left-0 flex items-center text-gray-600 hover:text-black transition"
      >
        <FaArrowLeft className="mr-2" />
        <span>Back</span>
      </button>
      
      <div className="bg-white border border-gray-300 rounded-[20px] shadow-lg p-6 relative">
         <form
          onSubmit={handleSubmit(onSubmit, (e) => console.log(e))}
          className="flex flex-col gap-[1.5rem]"
        >
          <SelecteImg
            errors={errors}
            selectedImage={selectedImage}
            handleFileChange={handleFileChange}
            {...register("image", {
              required: true,
            })}
          />
          <div className="mx-auto w-[100%]">
            <Textarea
              {...register("title", {
                required: true,
              })}
              placeholder="Blog Title ..."
              rows={1}
            />
          </div>
          <div className="mx-auto w-[100%] hidden">
            <Textarea
              {...register("centerId", {
                required: true,
              })}
              placeholder="Blog title ..."
              rows={1}
              value={id}
            />
          </div>
          {errors.title && (
            <div className="text-red-600">{errors.title.message}</div>
          )}
          <div className="mx-auto w-[100%]">
            <Textarea
              {...register("content", {
                required: true,
              })}
              placeholder="Blog Content ..."
              rows={8}
            />
          </div>
          {errors.content && (
            <div className="text-red-600">{errors.content.message}</div>
          )}
          <Button
            type="submit"
            className="text-white font-bold"
            gradientDuoTone="pinkToOrange"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Loading ..." : "Create"}
          </Button>
        </form>
      </div>
    </div>
  );
}