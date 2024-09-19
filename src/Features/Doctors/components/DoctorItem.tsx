import { useEffect, useState } from "react";
import cover from "../../../assets/doctor_1.png";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "../../../Firebase/configs";
import AppDivider from "../../../Core/globelComponents/AppDivider";

function DoctorItem() {
  let [doctors, setDoctors]=useState([]);
  useEffect(() => {
    const usersRef = collection(db, "users");
    const q = query(
      usersRef,
      where("centerId", "==", localStorage.getItem("id"))
    );
    
    new Promise((resolve, reject) => {
      const unsubscribe = onSnapshot(
        q,
        (querySnapshot) => {
          const departments = querySnapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
            
          }));
          resolve(setDoctors(departments)); // Resolve the promise with the current list
          
        },
        (error) => reject(error) // Reject the promise if there's an error
      );
      return unsubscribe;
    });
},[])
  return (
    <div>
      {doctors.map((doctor, index)=><li className="py-3 sm:py-4" key={index}>
        <div className="flex items-center space-x-4">
          <div className="shrink-0">
            <img
              alt="Neil image"
              height="32"
              src={doctor.imageUrl!}
              width="32"
              className="rounded-full"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
              {doctor.name!}
            </p>
            <p className="truncate text-sm text-gray-500 dark:text-gray-400">
              {doctor.email!}
            </p>
          </div>
        </div>
        <br/>
        <AppDivider/>
      </li>)}
    </div>
  );
}

export default DoctorItem;
