// get current auth

import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../Firebase/configs";

class AuthHelper {
  static async getCurrentAuth() {
    let id = localStorage.getItem("id") ?? "";
    const docRef = doc(db, "users", id);
    const data = await getDoc(docRef);
    return data.data();
  }
}

export default AuthHelper;
