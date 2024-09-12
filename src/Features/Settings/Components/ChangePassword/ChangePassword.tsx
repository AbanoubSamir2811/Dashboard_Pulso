import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Label, TextInput } from "flowbite-react";
import { SubmitHandler, useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { z } from "zod";
import { emitUpdatePasswordFunction } from "../../../Auth/Logic/AuthSlice";
import { toast } from "react-toastify";
import PasswordTextInput from "./PasswordTextInput";
const schema = z
  .object({
    oldpass: z.string().min(8, "Password must be at least 8 characters long"),
    newpass: z.string().min(8, "Password must be at least 8 characters long"),
    confirmPass: z
      .string()
      .min(8, "Password must be at least 8 characters long"),
  })
  .refine((data) => data.newpass === data.confirmPass, {
    message: "Passwords do not match",
    path: ["confirmPass"],
  });

type FormFields = z.infer<typeof schema>;

function ChangePassword() {
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({
    resolver: zodResolver(schema),
  });

  const onSubmit: SubmitHandler<FormFields> = async (data) => {
    try {
      let response = await dispatch(emitUpdatePasswordFunction(data));
      if (response.error) {
        toast.error(response.error);
      } else {
        toast.success("Password changed successfully");
      }
    } catch (e) {
      toast.error(e);
      console.log("efewfewfwe", e);
      setError("root", {
        message: `${e}`,
      });
    }
  };
  return (
    <div>
      <h1 className="text-2xl my-2 ">Change Password</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="border p-3 rounded-md">
        {/* Old Password */}
        <div className="max-w-md">
          <div className="mb-2 block">
            <Label htmlFor="oldpass" value="Old Password" />
          </div>
          <PasswordTextInput register={register("oldpass")} />
          {errors.oldpass && (
            <p className="text-red-500">{errors.oldpass.message}</p>
          )}
        </div>

        {/* New Password */}

        <div className="max-w-md">
          <div className="mb-2 block">
            <Label htmlFor="newpass" value="New Password" />
          </div>
          <PasswordTextInput register={register("newpass")} />
          {errors.newpass && (
            <p className="text-red-500">{errors.newpass.message}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div className="max-w-md">
          <div className="mb-2 block">
            <Label htmlFor="confirmPass" value="Confirm Password" />
          </div>
          <PasswordTextInput register={register("confirmPass")} />
          {errors.confirmPass && (
            <p className="text-red-500">{errors.confirmPass.message}</p>
          )}
        </div>
        <Button
          disabled={isSubmitting}
          type="submit"
          className="w-[100%] h-10 ms-auto mt-3"
          gradientDuoTone="cyanToBlue"
        >
          {isSubmitting ? "Submitting..." : "Submit"}
        </Button>
        {errors.root && <p className="text-red-500">{errors.root.message}</p>}
      </form>
    </div>
  );
}

export default ChangePassword;
