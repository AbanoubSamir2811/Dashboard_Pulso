// get current auth

import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../Firebase/configs";

class AuthHelper {
  static async getCurrentAuth() {
    let id = localStorage.getItem("id") ?? "";
    var docRef = doc(db, "users", id);
    var data = await getDoc(docRef);
    return data.data();
  }
}

export default AuthHelper;
