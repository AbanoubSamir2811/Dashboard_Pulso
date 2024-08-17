import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  query,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "../../../Firebase/configs";
import { v4 as uuidv4 } from "uuid";
const departmentCol = "departments";

export function getDepartments(callback) {
  const departmentRef = collection(db, "departments");
  const q = query(
    departmentRef,
    where("center_id", "==", localStorage.getItem("id"))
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

export async function addDepartment({ values }) {
  const departmentRef = doc(db, departmentCol, uuidv4());
  return await setDoc(departmentRef, {
    id: departmentRef.id,
    name: values.name ?? "",
    center_id: localStorage.getItem("id") ?? "",
  });
}

export async function updateDepartment({ values }) {
  const departmentRef = doc(db, departmentCol, values.id);
  return await updateDoc(departmentRef, {
    name: values.name ?? "",
  });
}

export async function deleteDepartment(id: string) {
  const departmentRef = doc(db, departmentCol, id);
  return await deleteDoc(departmentRef);
}
