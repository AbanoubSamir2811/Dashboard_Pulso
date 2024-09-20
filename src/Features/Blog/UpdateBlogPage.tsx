import { Button, Textarea } from "flowbite-react";
import { SubmitHandler, useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { emitDeleteBlog, emitUpdateBlog } from "./Logic/BlogSlice";
import { useEffect, useState } from "react";
import { AppAlertModal } from "./Components/AppAlertModal";
import SelecteImg from "./SelecteImg";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { listAll, ref } from "@firebase/storage";
import { storage } from "../../Firebase/configs";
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

export default function UpdateBlogPage() {
  const [openModal, setOpenModal] = useState(false);
  const isLoading = useSelector((state) => state.blog.loading);
  const location = useLocation();
  const blog = location.state;
  const [selectedImage, setSelectedImage] = useState<string | null>(blog.imageUrl);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  if (!blog) {
    return <div>No blog data available.</div>;
  }
  const {
    register,
    handleSubmit,
    setError,
    setValue,
    formState: { errors, isSubmitting },
  }  = useForm<FormFields>({
      defaultValues: {
        title: blog.title,
        content: blog.content,
        image: blog.imageUrl,
      },
  });
  const onSubmit: SubmitHandler<FormFields> = async (data) => {
    console.log(data);
    try {
      dispatch(emitUpdateBlog({ ...data, id: blog.id, centerId: blog.centerId, imageUrl: selectedImage }));
      navigate("/blogs");
    } catch (e) {
      setError("root", {
        message: `${e}`,
      });
    }
  };

  async function deleteTheBlog() {
    try {
      dispatch(emitDeleteBlog(blog.id));
      setOpenModal(!openModal);
      navigate("/");
    } catch (e) {
      setError("root", {
        message: `${e}`,
      });
    }
  }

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
    <div className="relative w-[50%] mx-auto my-auto mt-[2rem] ">
       <button 
        onClick={goBack}
        className="absolute top-[-50px] left-0 flex items-center text-gray-600 hover:text-black transition"
      >
        <FaArrowLeft className="mr-2" />
        <span>Back</span>
      </button>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-[1.5rem]"
      >
         <SelecteImg
            errors={errors}
            selectedImage={blog.image? blog.image : selectedImage}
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
            placeholder="Blog title ..."
            rows={1}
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
        <div className="flex gap-[1rem] w-[100%]">
          <Button
            type="submit"
            className="text-white font-bold w-[100%]"
            gradientDuoTone="pinkToOrange"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Loading ..." : "Update"}
          </Button>
          <Button
            color={"red"}
            onClick={() => {
              setOpenModal(!openModal);
            }}
            className="w-[100%]"
            disabled={isSubmitting}
          >
            Delete
          </Button>
        </div>
        <AppAlertModal
          isLoading={isLoading}
          onClickOk={() => {
            deleteTheBlog();
          }}
        openModal={openModal}           
          setOpenModal={() => {
            setOpenModal(!openModal);
          }}
        />
        
      </form>
    </div>
  );
}
