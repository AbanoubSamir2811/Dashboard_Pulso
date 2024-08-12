import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Label, TextInput } from "flowbite-react";
import { SubmitHandler, useForm } from "react-hook-form";
import { useState } from "react";
import { z } from "zod";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { emitRegister } from "../Auth/Logic/AuthSlice";
import { useNavigate } from "react-router-dom";

const schema = z
  .object({
    email: z.string().email(),
    password: z.string().min(8, "Password must be at least 8 characters long"),
    confirmPassord: z
      .string()
      .min(8, "Confirm Password must be at least 8 characters long"),
  })
  .refine((data) => data.password === data.confirmPassord, {
    message: "Passwords do not match",
    path: ["confirmPassord"],
  });

type FormFields = z.infer<typeof schema>;

export function SignUp() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({
    resolver: zodResolver(schema),
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const onSubmit: SubmitHandler<FormFields> = async (data) => {
    try {
      await dispatch(emitRegister(data));
      navigate("/");
    } catch (e) {
      setError("root", {
        message: `${e}`,
      });
    }
  };

  return (
    <div className="authBacgound  w-[100%] h-[100vh] flex text-white flex-col gap-[1rem] justify-center items-center mx-auto my-auto ">
      <div className="backdrop-blur-sm bg-gray-300/40 p-5 rounded-md">
        <h1 className="text-[2rem] text-center font-bold">Sign up</h1>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-4 "
        >
          <div>
            {/* Email */}
            <div className="mb-2 block ">
              <Label htmlFor="email" value="Your email" />
            </div>
            <TextInput
              {...register("email")}
              className="w-[50vw]"
              type="email"
              placeholder="name@flowbite.com"
            />
            {errors.email && (
              <div className="text-red-600">{errors.email.message}</div>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="mb-2 block">
              <Label htmlFor="password" value="Your password" />
            </div>
            <div className="relative">
              <TextInput
                {...register("password")}
                placeholder="******************"
                type={showPassword ? "text" : "password"}
              />
              {showPassword ? (
                <FaEye
                  onClick={togglePasswordVisibility}
                  className="absolute text-[2rem] inset-y-1 right-0 pr-3 flex items-center text-slate-700"
                />
              ) : (
                <FaEyeSlash
                  onClick={togglePasswordVisibility}
                  className="absolute text-[2rem] inset-y-1 right-0 pr-3 flex items-center text-slate-700"
                />
              )}
            </div>
            {errors.password && (
              <div className="text-red-600">{errors.password.message}</div>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <div className="mb-2 block">
              <Label htmlFor="confirm_password" value="Confirm password" />
            </div>
            <div className="relative">
              <TextInput
                placeholder="******************"
                {...register("confirmPassord")}
                type={showConfirmPassword ? "text" : "password"}
              />
              {showConfirmPassword ? (
                <FaEye
                  onClick={toggleConfirmPasswordVisibility}
                  className="absolute text-[2rem] inset-y-1 right-0 pr-3 flex items-center text-slate-700"
                />
              ) : (
                <FaEyeSlash
                  onClick={toggleConfirmPasswordVisibility}
                  className="absolute text-[2rem] inset-y-1 right-0 pr-3 flex items-center text-slate-700"
                />
              )}
            </div>
            {errors.confirmPassord && (
              <div className="text-red-600">
                {errors.confirmPassord.message}
              </div>
            )}
          </div>

          {/* Submit */}
          <Button
            className="bg-[#004A5E]"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? "Loading" : "Submit"}
          </Button>
          {errors.root && (
            <div className="text-red-600">{errors.root.message}</div>
          )}
        </form>
        <div className="flex gap-[.7rem] justify-center text-center  mt-4">
          <div>Already have an account</div>
          <div
            onClick={() => navigate("/login")}
            className="cursor-pointer inline text-slate-800 text-[1rem] font-semibold"
          >
            Login
          </div>
        </div>
      </div>
    </div>
  );
}
