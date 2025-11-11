// src/firebase/firebaseConfig.js

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDoN9EC3BZLYRs6gxEl_bEdR3srlIxhQJU",
  authDomain: "loan-info-bl-sim.firebaseapp.com",
  databaseURL: "https://loan-info-bl-sim-default-rtdb.firebaseio.com",
  projectId: "loan-info-bl-sim",
  storageBucket: "loan-info-bl-sim.appspot.com",
  messagingSenderId: "665509372965",
  appId: "1:665509372965:web:23caf874a32f5be3a84bcc",
  measurementId: "G-GJPYDND7T5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, analytics, auth, db, storage };
