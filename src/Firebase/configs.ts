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
  apiKey: "AIzaSyD3TvY3WKEGnPmbMW72KO7ACHJj4YVaiwE",
  authDomain: "healthy-app-86165.firebaseapp.com",
  projectId: "healthy-app-86165",
  storageBucket: "healthy-app-86165.appspot.com",
  messagingSenderId: "711340199561",
  appId: "1:711340199561:web:7f54cea965ad5427364058",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
export { auth, db, storage };
