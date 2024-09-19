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
import { db, storage } from "../../../Firebase/configs";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { useId } from "react";

export async function register({ values }) {
    let imageUrl = "";
    if (values.image) {
      imageUrl = await uploadImageAndGetUrl(values.image);
    }
    await storeBlog( imageUrl, values);
}

export async function uploadImageAndGetUrl(imageFile) {
  const imageRef = ref(storage, `blogs/${ localStorage.getItem('id')! + Math.random()}`);
  await uploadBytes(imageRef, imageFile);
  return await getDownloadURL(imageRef);
}

export async function storeBlog( imageUrl, values) {
  console.log(values.content??'')
  console.log(values.title??'')
  return await addDoc(collection(db, "blogs"), {
    centerId: localStorage.getItem('id'),
    content: values.content ?? "",
    title: values.title ?? "",
    imageUrl: imageUrl ?? "",
  });
}

export async function updateBlog({ values }) {
  let imageUrl = "";
    if (values.image) {
      imageUrl = await uploadImageAndGetUrl(values.image);
    }
  console.log(values);
  const blogRef = doc(db, "blogs", values.id);
  const id = localStorage.getItem("id");
  if (id != values.centerId) {
    throw new Error("not authrized");
  }
  await updateDoc(blogRef, {
    title: values.title,
    content: values.content,
    imageUrl: imageUrl
  });
}

export async function deleteBlog(id) {
  const blogRef = doc(db, "blogs", id);
  await deleteDoc(blogRef);
}

export async function getBlogs() {
  const blogsRef = collection(db, "blogs");
  const q = query(
    blogsRef,
    where("centerId", "==", localStorage.getItem("id") || "")
  );
  return await getDocs(q);
}

export async function getSearchedBlogs(title) {
  const blogsRef = collection(db, "blogs");
  const q = query(
    blogsRef,
    where("title", ">=", title.toLowerCase()),
    where("title", "<", title.toLowerCase() + "\uf8ff")
  );
  return await getDocs(q);
}
