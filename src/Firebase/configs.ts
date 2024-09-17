// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyA1d6S3oFRemJb5C33Nmjb3DdCGHFuJ53E",
//   authDomain: "pulso-app-98458.firebaseapp.com",
//   projectId: "pulso-app-98458",
//   storageBucket: "pulso-app-98458.appspot.com",
//   messagingSenderId: "1014266849135",
//   appId: "1:1014266849135:web:307d01b6c99cfa1eea2a9a",
//   measurementId: "G-2M0NY52GF4",
// };
const firebaseConfig = {
  apiKey: "AIzaSyA1d6S3oFRemJb5C33Nmjb3DdCGHFuJ53E",
  authDomain: "pulso-app-98458.firebaseapp.com",
  projectId: "pulso-app-98458",
  storageBucket: "pulso-app-98458.appspot.com",
  messagingSenderId: "1014266849135",
  appId: "1:1014266849135:web:307d01b6c99cfa1eea2a9a",
  measurementId: "G-2M0NY52GF4",
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { auth, db, storage };
