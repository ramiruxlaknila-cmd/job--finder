// Import the functions you need from the SDKs you need
import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB3Q90TRQ8yxwINhTT8MCw_HhfpxY_WQSw",
  authDomain: "job-finder-88ff2.firebaseapp.com",
  projectId: "job-finder-88ff2",
  storageBucket: "job-finder-88ff2.firebasestorage.app",
  messagingSenderId: "1072217079747",
  appId: "1:1072217079747:web:462ecc29c4a53273804776"
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);