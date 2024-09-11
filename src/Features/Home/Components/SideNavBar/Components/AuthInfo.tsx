import { useState, useEffect } from "react";
import AuthHelper from "../../../../Auth/Logic/AuthHelper";

export default function AuthInfo() {
  const [authData, setAuthData] = useState(null);

  useEffect(() => {
    const fetchAuthData = async () => {
      const data = await AuthHelper.getCurrentAuth();
      setAuthData(data);
    };

    fetchAuthData();
  }, []);

  return (
    <>
      <div className="flex flex-col gap-[.4rem] text-white justify-center">
        <div className="w-full flex items-center justify-center">
          <img
            className="object-cover w-full h-[8rem] rounded-[1rem]"
            src={authData?.image}
          />
        </div>
        <p className="text-[1.5rem] font-bold">{authData?.name}</p>
        <p>{authData?.email}</p>
      </div>
    </>
  );
}
