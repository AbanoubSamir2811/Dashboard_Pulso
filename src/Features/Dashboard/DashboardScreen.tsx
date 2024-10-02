import { useEffect, useState } from "react";
import Reservations from "./Components/Reservation";
import ResverationProgress from "./Components/ResverationProgress";
import { collection, doc, getDoc, onSnapshot, orderBy, query, where } from "firebase/firestore";
import { db } from "../../Firebase/configs";

export default function DashboardScreen() {
  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    const fetchReservationsWithUser = async () => {
      const usersRef = collection(db, "users");
      const reservationRef = collection(db, "reservations");
      let authId = localStorage.getItem("id");

      let q = query(
        reservationRef,
        where(
          localStorage.getItem("role") == "center" ? "center_id" : "doctor_id",
          "==",
          authId
        ),
        orderBy("reservationDateTime", "asc")
      );
      if (status) {
        q = query(q, where("status", "==", status));
      }
      onSnapshot(q, async (querySnapshot) => {
        const data = await Promise.all(
          querySnapshot.docs.map(async (reservationDoc) => {
            const { patient_id, ...rest } = reservationDoc.data();
            const docRef = doc(usersRef, patient_id);
            const docSnap = await getDoc(docRef);
            const userData = docSnap.exists() ? docSnap.data() : null;
            return {
              id: reservationDoc.id,
              user: userData,
              patient_id: patient_id,
              ...rest,
            };
          })
        );
        setReservations(data);
      });
    };

    fetchReservationsWithUser();
    console.log(reservations)

  }, []);
  return (
    <div className="flex flex-col gap-[2rem]">
      <p className="text-[2rem] font-bold">Dashboard</p>
      <Reservations />
      <ResverationProgress reservations={reservations}/>
    </div>
  );
}
