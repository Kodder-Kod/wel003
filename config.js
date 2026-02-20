import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth"; 
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAwwOwXbyDGfc8t0zEqzFaNUlSNss8S-9o",
  authDomain: "chisendposproduction003.firebaseapp.com",
  databaseURL: "https://chisendposproduction003-default-rtdb.firebaseio.com",
  projectId: "chisendposproduction003",
  storageBucket: "chisendposproduction003.firebasestorage.app",
  messagingSenderId: "1020758219652",
  appId: "1:1020758219652:web:8b87dcf71d6300356a1bd1",
  measurementId: "G-MVJPTERK2N"
};

const app = initializeApp(firebaseConfig);

// Initialize Firebase services using the modular SDK
const db = getDatabase(app);

// Initialize Firebase Auth with React Native persistence
const auth = getAuth(app);

export { db, auth };


