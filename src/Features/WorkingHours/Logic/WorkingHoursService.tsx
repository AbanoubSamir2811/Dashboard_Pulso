import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import { v4 as uuidv4 } from "uuid";
import { db } from "../../../Firebase/configs";

const workingHoursCol = "workingHours";
const daysCol = "days";

export async function getDaysOfWeek() {
  const daysRef = collection(db, daysCol);
  const q = query(daysRef, orderBy("order", "asc"));
  return await getDocs(q);
}

export async function getWorkingHours(dayId: string) {
  const workingHourstRef = collection(db, workingHoursCol);
  const q = query(
    workingHourstRef,
    where("doctor_id", "==", localStorage.getItem("id")),
    where("day_id", "==", dayId)
  );
  return onSnapshot(q, (querySnapshot) => {
    querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  });
}

export async function addWorkingHours({ values }) {
  const workingHoursRef = doc(db, workingHoursCol, uuidv4());
  return await setDoc(workingHoursRef, {
    id: workingHoursRef.id,
    time: values.time ?? "",
    doctor_id: localStorage.getItem("id") ?? "",
    day_id: values.day_id ?? "",
  });
}

export async function updateWorkingHours({ values }) {
  const workingHoursRef = doc(db, workingHoursCol, values.id);
  return await updateDoc(workingHoursRef, {
    time: values.time ?? "",
  });
}

export async function deleteWorkingHours(id: string) {
  const workingHoursRef = doc(db, workingHoursCol, id);
  return await deleteDoc(workingHoursRef);
}
