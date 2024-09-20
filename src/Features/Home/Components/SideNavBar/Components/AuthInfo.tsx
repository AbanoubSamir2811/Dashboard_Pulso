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
       <div className="flex flex-col gap-[.4rem] text-white justify-center items-center">
        <div className="relative">
          <img
            className="object-cover w-[8rem] h-[8rem] rounded-full border-4 border-transparent shadow-[0_0_0_3px_rgba(239,68,68,1)]"
            src={authData?.imageUrl}
            alt="User Avatar"
          />
        </div>
        <p className="text-[1.5rem] font-bold text-[#CBF2FE]">{authData?.name}</p>
        <p>{authData?.email}</p>
      </div>
    </>
  );
}
