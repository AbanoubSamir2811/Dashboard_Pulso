import {
    collection,
    where,
    getDocs,
    query,
    updateDoc,
    doc,
    deleteDoc,
    setDoc,
    addDoc,
  } from "firebase/firestore";
  import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
  import { useId } from "react";
import { db } from "../../Firebase/configs";
  
  export async function storeDepartments( values) {
    console.log(values.content??'')
    console.log(values.title??'')
    return await addDoc(collection(db, "blogs"), {
      centerId: localStorage.getItem('id'),
      content: values.content ?? "",
      title: values.title ?? "",
    });
  }
  
  export async function updateDepartment({ values }) {
    console.log(values);
    const blogRef = doc(db, "blogs", values.id);
    const id = localStorage.getItem("id");
    if (id != values.centerId) {
      throw new Error("not authrized");
    }
    await updateDoc(blogRef, {
      title: values.title,
      content: values.content,
    });
  }
  
  export async function deleteDepartment(id) {
    const blogRef = doc(db, "blogs", id);
    await deleteDoc(blogRef);
  }
  
  export async function getDepartments() {
    const blogsRef = collection(db, "departments");
    const q = query(
      blogsRef,
      where("non", "==", "non")
    );
    return await getDocs(q);
  }
  
  export async function getSelectedDepartments() {
    
    const docRef = doc(db, 'users', localStorage.getItem("id"));
    const subCollectionRef = collection(docRef, "departments");
  
    // Add a document to the subcollection
   
    const q = query(
      subCollectionRef,
      where("isChecked", "==", true)
    );
    return await getDocs(q)
  
  }
  