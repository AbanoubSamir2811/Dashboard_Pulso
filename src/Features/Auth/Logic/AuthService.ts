import {
  createUserWithEmailAndPassword,
  EmailAuthProvider,
  reauthenticateWithCredential,
  signInWithEmailAndPassword,
  updatePassword,
} from "firebase/auth";
import { auth, db, storage } from "../../../Firebase/configs";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytes,
} from "@firebase/storage";

export async function register({ values }) {
  return await createUserWithEmailAndPassword(
    auth,
    values.email,
    values.password
  ).then((e) => e.user);
}

export async function login({ values }) {
  return await signInWithEmailAndPassword(
    auth,
    values.email,
    values.password
  ).then((e) => {
    return e.user;
  });
}

export async function updateCurrentUserData({ values }) {
  let id = auth.currentUser.uid;
  let docRef = doc(db, "users", id);
  const userDoc = await getDoc(docRef);
  const currentData = userDoc.data();
  const oldImageUrl = currentData?.imageUrl;
  console.log(values)
  if (values.imageUrl) {
    if (oldImageUrl) {
      const oldImageRef = ref(storage, oldImageUrl);
      try {
        await deleteObject(oldImageRef);
      } catch (error) {
        // throw error;
      }
    }
    const newImageUrl = await uploadImageAndGetUrl(values.imageUrl, localStorage.getItem("id"));
    values.imageUrl = newImageUrl;
  }

  console.log({ ...values });
  return await updateDoc(docRef, { ...values });
}

export async function uploadImageAndGetUrl(imageFile, userId) {
  const imageRef = ref(storage, `users/${userId}/${imageFile.name}`);
  await uploadBytes(imageRef, imageFile);
  return await getDownloadURL(imageRef);
}
export async function updatePasswordFunction({ values }) {
  const user = auth.currentUser;
  if (user) {
    try {
      const credential = EmailAuthProvider.credential(
        user.email,
        values.oldpass
      );
      await reauthenticateWithCredential(user, credential);
      await updatePassword(user, values.newpass);
    } catch (error) {
      throw new Error(error);
    }
  } else {
    throw new Error("User not found");
  }
}
