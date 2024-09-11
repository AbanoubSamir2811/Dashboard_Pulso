// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC93qopqtFv0RpCMUSWn_rKQ9DWajU-Rlg",
  authDomain: "healthify-app-79958.firebaseapp.com",
  projectId: "healthify-app-79958",
  storageBucket: "healthify-app-79958.appspot.com",
  messagingSenderId: "953261019730",
  appId: "1:953261019730:web:e18fb74b62ba927cfd058b",
  measurementId: "G-LNM4JFT2TW",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { auth, db, storage };
