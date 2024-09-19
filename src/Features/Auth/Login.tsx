import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Label, TextInput } from "flowbite-react";
import { SubmitHandler, useForm } from "react-hook-form";
import { useState } from "react";
import { z } from "zod";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { emitLogin } from "./Logic/AuthSlice";
import { useNavigate } from "react-router-dom";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8, "Password must be at least 8 characters long"),
});

type FormFields = z.infer<typeof schema>;

export function Login() {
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

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const onSubmit: SubmitHandler<FormFields> = async (data) => {
    try {
      await dispatch(emitLogin(data));
      navigate("/");
    } catch (e) {
      setError("root", {
        message: `${e}`,
      });
    }
  };

  return (
    <div className="authBacgound w-[100%] h-[100vh] flex flex-col gap-[1rem] justify-center items-center  mx-auto my-auto ">
      <div className="backdrop-blur-sm bg-gray-300/40 p-5 rounded-md text-white">
        <h1 className="text-[2rem] font-bold text-center">Log in</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div>
            {/* Email */}
            <div className="mb-2 block">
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
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="**********************"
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
        {/* <div className="flex gap-[.7rem] text-center justify-center mt-4">
        <div>Don't have an account</div>
        <div
          onClick={() => navigate("/register")}
          className="cursor-pointer inline text-slate-800 text-[1rem] font-semibold"
        >
          Register
        </div>
      </div> */}
      </div>
    </div>
  );
}
