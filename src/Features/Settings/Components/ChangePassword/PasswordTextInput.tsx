import { TextInput } from "flowbite-react";
import { useState } from "react";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
export default function PasswordTextInput({ register }) {
  const [showPassword, setShowPassword] = useState(false);
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div>
      <div className="relative">
        <TextInput
          {...register}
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
    </div>
  );
}
