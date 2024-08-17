import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../../Firebase/configs";

export async function getDoctor({ values }) {
  const usersRef = collection(db, "users");
  const q = query(
    usersRef,
    where("email", "==", values.email),
    where("role", "==", "doctor")
  );
  const querySnapshot = await getDocs(q);
  if (!querySnapshot.empty) {
    const doctorData = querySnapshot.docs[0].data();
    return doctorData;
  } else {
    throw new Error("No doctor found with this email");
  }
}
