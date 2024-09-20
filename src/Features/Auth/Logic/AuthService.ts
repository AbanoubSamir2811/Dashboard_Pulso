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
} from "firebase/storage";

export async function register({ values }) {
  return await createUserWithEmailAndPassword(
    auth,
    values.email,
    values.password
  ).then((e) => e.user);
}

export async function login({ values }) {
  var user = await signInWithEmailAndPassword(
    auth,
    values.email,
    values.password
  );
  var data = await getUserData(user.user.uid);
  if (data.data().role == "patient") {
    throw new Error("cannot login as patient");
  } else {
    return user.user;
  }
}
export async function getUserData(id) {
  var docRef = await doc(db, "users", id);
  return await getDoc(docRef);
}

export async function updateCurrentUserData({ values }) {
  let id = auth.currentUser.uid;
  let docRef = doc(db, "users", id);
  const userDoc = await getDoc(docRef);
  const currentData = userDoc.data();
  const oldImageUrl = currentData?.imageUrl;
  if (values.imageUrl) {
    if (oldImageUrl) {
      const oldImageRef = ref(storage, oldImageUrl);
      try {
        await deleteObject(oldImageRef);
      } catch (error) {
        throw new Error(error);
      }
    }
    try {
      const newImageUrl = await uploadImageAndGetUrl(values.imageUrl, id);
      values.imageUrl = newImageUrl;
    } catch (error) {
      throw new Error(error);
    }
  }
  return await updateDoc(docRef, { ...values });
}

export async function uploadImageAndGetUrl(imageFile, id) {
  const imageRef = ref(storage, `profileImages/${id}`);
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
