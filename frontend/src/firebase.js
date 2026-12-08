
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";


const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "telegram-clone-yt-95f74.firebaseapp.com",
  projectId: "telegram-clone-yt-95f74",
  storageBucket: "telegram-clone-yt-95f74.firebasestorage.app",
  messagingSenderId: "467335060554",
  appId: "1:467335060554:web:71675c05961f558adf9ab3",
  measurementId: "G-8B0SGDN0ZM"
};




const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();