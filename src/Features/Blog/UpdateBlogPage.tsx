import { Button, Textarea } from "flowbite-react";
import { SubmitHandler, useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { emitDeleteBlog, emitUpdateBlog } from "./Logic/BlogSlice";
import { useState } from "react";
import { AppAlertModal } from "./Components/AppAlertModal";

type FormFields = {
  title: string;
  content: string;
};

export default function UpdateBlogPage() {
  const [openModal, setOpenModal] = useState(false);
  const isLoading = useSelector((state) => state.blog.loading);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const blog = location.state;
  if (!blog) {
    return <div>No blog data available.</div>;
  }
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({
    defaultValues: {
      title: blog.title,
      content: blog.content,
    },
  });
  const onSubmit: SubmitHandler<FormFields> = async (data) => {
    console.log(data);
    try {
      dispatch(emitUpdateBlog({ ...data, id: blog.id, centerId: blog.centerId }));
      navigate("/");
    } catch (e) {
      setError("root", {
        message: `${e}`,
      });
    }
  };

  async function deleteTheBlog() {
    try {
      await dispatch(emitDeleteBlog(blog.id));
      setOpenModal(!openModal);
      navigate("/");
    } catch (e) {
      setError("root", {
        message: `${e}`,
      });
    }
  }

  return (
    <div className="w-[50%] mx-auto my-auto mt-[2rem] ">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-[1.5rem]"
      >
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
        ;
      </form>
    </div>
  );
}
