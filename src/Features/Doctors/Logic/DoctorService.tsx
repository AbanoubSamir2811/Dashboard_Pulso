import { addDoc, collection, doc, getDocs, onSnapshot, query, setDoc, updateDoc, where } from "firebase/firestore";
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


export async function employment(id , doctorId){
  console.log(id)
  console.log(doctorId)
  const employmentRef = doc(db, 'users', doctorId);

// Update the timestamp field with the value from the server
  await updateDoc(employmentRef, {
    centerId: id
  });
}

export async function cancelEmployment(id , doctorId){
  console.log(id)
  console.log(doctorId)
  const employmentRef = doc(db, 'users', doctorId);

// Update the timestamp field with the value from the server
  await updateDoc(employmentRef, {
    centerId: null
  });
}

export function DoctorsId(callback) {
  const departmentRef = collection(db, "departments");
  const q = query(
    departmentRef,
    where("centerId", "==", localStorage.getItem("id"))
  );
  return new Promise((resolve, reject) => {
    const unsubscribe = onSnapshot(
      q,
      (querySnapshot) => {
        const departments = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        resolve(departments); // Resolve the promise with the current list
      },
      (error) => reject(error) // Reject the promise if there's an error
    );
    return unsubscribe;
  });
}

