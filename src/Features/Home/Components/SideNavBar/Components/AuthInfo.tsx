import { useState, useEffect } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../../../../../Firebase/configs";

export default function AuthInfo() {
  const [authData, setAuthData] = useState(null);

  useEffect(() => {
    let id = localStorage.getItem("id") ?? "";
    var docRef = doc(db, "users", id);
    onSnapshot(docRef, (doc) => {
      setAuthData(doc.data());
    });
  }, []);

  return (
    <>
      <div className="flex flex-col gap-[.4rem] text-white justify-center">
        <div className="w-full flex items-center justify-center">
          <img
            className="object-cover w-full h-[8rem] rounded-[1rem]"
            src={authData?.imageUrl}
          />
        </div>
        <p className="text-[1.5rem] font-bold text-[#CBF2FE] ">{authData?.name}</p>
        <p>{authData?.email}</p>
      </div>
    </>
  );
}
