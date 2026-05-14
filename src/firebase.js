import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDKNygZ0hll7aoT-4yVuGaGsTmojJM5BR8",
  authDomain: "munaasaba.firebaseapp.com",
  projectId: "munaasaba",
  storageBucket: "munaasaba.firebasestorage.app",
  messagingSenderId: "3418395994",
  appId: "1:3418395994:web:2cddd7b3c474828938cf63"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);