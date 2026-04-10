import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "inventory-77a08.firebaseapp.com",
  databaseURL: "https://inventory-77a08-default-rtdb.firebaseio.com", // ✅ MUST
  projectId: "inventory-77a08",
  storageBucket: "inventory-77a08.firebasestorage.app",
  messagingSenderId: "990066431994",
  appId: "1:990066431994:web:6d66e4bc7ab0329bf03643"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);