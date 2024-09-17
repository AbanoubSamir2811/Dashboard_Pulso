import {
  collection,
  doc,
  getDocs,
  query,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import { v4 as uuidv4 } from "uuid";
import { db } from "../../../Firebase/configs";

const reservationsCol = "reservations";

export async function getReservation({ data }) {
  const reservationRef = collection(db, reservationsCol);
  const doctorId = localStorage.getItem("id");
  const q = query(
    reservationRef,
    where("doctor_id", "==", doctorId)
    // where("date", "==", data.data)
  );
  return await getDocs(q);
}

export async function updateReservationStatue({ values }) {
  const reservationRef = doc(db, reservationsCol, values.id);
  return await updateDoc(reservationRef, {
    status: values.status ?? "",
  });
}

// export async function isValidReservation({ values }) {
//   const { reservationLimit, doctor_id, date } = values;

//   if (!reservationLimit) return false;
//   const reservationRef = collection(db, reservationsCol);
//   const q = query(
//     reservationRef,
//     where("doctor_id", "==", doctor_id),
//     where("date", "==", date)
//   );
//   const querySnapshot = await getDocs(q);
//   return querySnapshot.size < reservationLimit;
// }
// export async function isReservationAtSameDate({ values }) {
//   const { doctor_id, date } = values;

//   const reservationRef = collection(db, reservationsCol);
//   const q = query(
//     reservationRef,
//     where("doctor_id", "==", doctor_id),
//     where("date", "==", date),
//     where("patient_id", "==", localStorage.getItem("id") ?? "")
//   );
//   const querySnapshot = await getDocs(q);
//   return querySnapshot.size > 0;
// }

// export async function addReservation({ values }) {
//   if (await isReservationAtSameDate({ values })) {
//     throw new Error("Reservation Already Exists");
//   }
//   if (!(await isValidReservation({ values }))) {
//     throw "Reservation Limit Exceeded";
//   }
//   const rservationRef = doc(db, reservationsCol, uuidv4());
//   return await setDoc(rservationRef, {
//     id: rservationRef.id,
//     date: values.date ?? "",
//     doctor_id: values.doctor_id ?? "",
//     center_id: values.center_id ?? "",
//     patient_id: localStorage.getItem("id") ?? "",
//     created_at: new Date(Date.now()),
//     statue: "pending",
//   });
// }

// export async function deleteWorkingHours(id: string) {
//   const workingHoursRef = doc(db, reservationsCol, id);
//   return await deleteDoc(workingHoursRef);
// }
