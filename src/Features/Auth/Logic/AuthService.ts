import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../../../Firebase/configs";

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
